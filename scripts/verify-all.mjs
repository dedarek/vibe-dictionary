import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { gzipSync, gunzipSync } from 'node:zlib'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import postcss from 'postcss'
import ts from 'typescript'
import { createServer } from 'vite'
import { checkGalleryKit } from './verify-gallery-kit.mjs'
import { checkGalleryPreferences } from './verify-gallery-preferences.mjs'
import { checkMcpResources } from './verify-mcp-resources.mjs'
import { checkRenderParity, renderExport } from './verify-rendered-exports.mjs'
import { checkSharedMedia, checkSharedMediaAdd } from './verify-shared-media.mjs'
import { checkComponentStyles, checkPackageInstall } from './verify-package-kit.mjs'
import { checkDependencyFilter } from './verify-dependency-filter.mjs'
import { componentBasename } from '../bin/add-component.mjs'
import { storedEntry, zipFileParts } from '../bin/zip-format.mjs'
import { catalogIssues } from '../bin/doctor.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (file) => fs.readFileSync(file, 'utf8')
const readJson = (file) => JSON.parse(read(file))
const { effects } = readJson(path.join(root, 'src/data/catalog.json'))
const snippetsDir = path.join(root, 'public/snippets')
const { values: options } = parseArgs({ options: { 'save-archive': { type: 'string' } } })

function checkCatalog() {
  const issues = catalogIssues(effects)
  assert.equal(issues.length, 0, issues.join('\n'))
  const files = new Set(fs.readdirSync(snippetsDir).filter((file) => file.endsWith('.json')))
  const installNames = new Set()
  for (const { slug } of effects) {
    assert.ok(files.delete(slug + '.json'), `Missing snippet: ${slug}`)
    const filename = componentBasename(slug).toLowerCase() + '.tsx'
    assert.ok(!installNames.has(filename), `Duplicate CLI install filename for ${slug}: ${filename}`)
    installNames.add(filename)
  }
  assert.equal(files.size, 0, `Orphan snippets: ${[...files].join(', ')}`)
}

function checkSelectedInstall({ checkout, project, nested, run }) {
  const directory = path.join(project, 'selected components')
  const prefs = path.join(project, 'selected-install.json')
  const apple = 'case-apple-control-center'
  const appleId = String(effects.find(asset => asset.slug === apple).id)
  const targets = [appleId, 'masonry-layout', apple, 'token-input']
  const cli = (...args) => JSON.parse(run('vibe-dict.mjs', [...args, '--out', directory, '--json'], undefined, nested, prefs))
  const install = (...targets) => cli('add', '--shared-media', ...targets)
  const rejected = (args, message) => assert.throws(() => install(...args), error =>
    error.status === 1 && message.test(JSON.parse(error.stdout).error))

  const preferences = JSON.stringify({ favorites: ['bento-grid', 'token-input'], deleted: ['button'] })
  fs.writeFileSync(prefs, preferences)
  rejected([...targets, 'button', '--force'], /拉黑/)
  rejected([...targets, 'unknown-slug'], /未找到/)
  rejected(['--favorites', ...targets], /--favorites/)
  rejected([...targets, '--favorites'], /--favorites/)
  rejected(['--dry-run'], /指定/)
  const plan = install(...targets, '--dry-run')
  assert.deepEqual(plan.components.map(item => item.slug), [apple, 'masonry-layout', 'token-input'])
  assert.deepEqual(plan.dependencies, [...new Set(plan.components.flatMap(item => item.dependencies))].sort())
  assert.equal(plan.notices.length, 3)
  assert.ok(plan.media.length > 0)
  assert.ok(!fs.existsSync(directory))

  const manifest = path.join(nested, 'receiver package.json')
  const packageCheck = ['--package-json', path.basename(manifest)]
  const ranges = readJson(path.join(checkout, 'package.json')).devDependencies
  const consumer = { dependencies: Object.fromEntries(plan.dependencies.map(name => [name, '*'])) }
  delete consumer.dependencies['lucide-react']
  fs.writeFileSync(manifest, JSON.stringify(consumer))
  const kit = path.join(project, 'dependency-check.zip')
  run('vibe-dict.mjs', ['export-kit', kit, '--zip'], undefined, nested, prefs)
  const shortlist = path.join(project, 'dependency-check.json')
  fs.writeFileSync(shortlist, JSON.stringify(plan.components.map(({ slug }) => ({ slug }))))
  function missingLucide(args, requiredBy) {
    assert.throws(() => install(...args, ...packageCheck), error => {
      assert.equal(error.status, 1)
      const report = JSON.parse(error.stdout)
      assert.equal(report.ok, false)
      assert.equal(report.packageJson, manifest)
      assert.deepEqual(report.missingDependencies, [{ name: 'lucide-react', catalogRange: ranges['lucide-react'], requiredBy }])
      assert.ok([...(report.components ?? [report]), ...report.notices, ...report.media].every(file => file.action === 'blocked'))
      return true
    })
  }
  missingLucide([apple, '--dry-run'], [apple])
  missingLucide(['--favorites'], ['bento-grid'])
  missingLucide(['--kit', kit], ['bento-grid'])
  missingLucide(['--from', shortlist], [apple])
  rejected([apple, '--package-json'], /--package-json/)
  rejected([apple, ...packageCheck, ...packageCheck], /--package-json/)
  rejected([apple, '--package-json', manifest + '.absent'], /ENOENT/)
  assert.ok(!fs.existsSync(directory))
  fs.mkdirSync(directory)
  const last = plan.components.at(-1).destination
  fs.writeFileSync(last, 'local copy')
  missingLucide([...targets, '--force'], [apple])
  assert.deepEqual(fs.readdirSync(directory), [path.basename(last)])
  assert.equal(read(last), 'local copy')
  consumer.peerDependencies = { 'lucide-react': '*' }
  fs.writeFileSync(manifest, JSON.stringify(consumer))
  // Package damage must be caught before a forced batch replaces this local copy
  // or publishes any of the other components' images and notices.
  const snippetFile = 'public/snippets/token-input.json'
  const noticeFile = 'src/boardui/components/base/token-input/LICENSE'
  const manifestFile = 'src/data/asset-integrity.json'
  const missingDigest = readJson(path.join(checkout, manifestFile))
  delete missingDigest[snippetFile]
  const token = readJson(path.join(checkout, snippetFile))
  for (const [file, contents, flags, diagnostic] of [
    [snippetFile, JSON.stringify({ ...token, componentName: 'IncorrectExport' }), [...targets, '--force'], snippetFile],
    [snippetFile, JSON.stringify({ ...token, code: token.code + '// edited' }), ['token-input', '--dry-run'], snippetFile],
    [noticeFile, 'edited notice', ['--favorites', '--force'], noticeFile],
    [manifestFile, JSON.stringify(missingDigest), [...targets, '--force'], snippetFile],
    [manifestFile, '{', [...targets, '--force'], path.join(checkout, manifestFile)],
  ]) {
    const target = path.join(checkout, file)
    const original = fs.readFileSync(target)
    try {
      fs.writeFileSync(target, contents)
      assert.throws(() => install(...flags), error =>
        error.status === 1 && JSON.parse(error.stdout).error.includes(diagnostic))
      if (file !== manifestFile) assert.equal(install(apple, '--dry-run').action, 'create')
      assert.deepEqual(fs.readdirSync(directory), [path.basename(last)])
      assert.equal(read(last), 'local copy')
    } finally {
      fs.writeFileSync(target, original)
    }
  }
  assert.throws(() => install(...targets), error => {
    const report = JSON.parse(error.stdout)
    return error.status === 1 && !report.ok && report.components.at(-1).action === 'conflict'
      && [...report.components.slice(0, -1), ...report.notices, ...report.media].every(item => item.action === 'blocked')
  })
  assert.deepEqual(fs.readdirSync(directory), [path.basename(last)])
  assert.equal(read(last), 'local copy')
  const repaired = install(...targets, '--force', ...packageCheck)
  assert.ok(repaired.ok && repaired.components.at(-1).action === 'replace')
  assert.deepEqual(repaired.missingDependencies, [])
  assert.equal(install(apple, ...packageCheck).action, 'skip')
  assert.equal(read(manifest), JSON.stringify(consumer))
  const replay = install(...targets)
  assert.ok(replay.ok && [...replay.components, ...replay.media, ...replay.notices].every(item => item.action === 'skip'))
  const audit = cli('audit')
  assert.ok(audit.ok && audit.components.length === 3)
  assert.ok(audit.components.every(item => item.status === (item.slug === 'token-input' ? 'favorite' : 'allowed')))
  assert.equal(read(prefs), preferences)
  console.log('Offline multi-component install passed five package integrity checks, mixed ID/slug selection, deduplication, bans, conflicts, repair and replay.')
}

function checkShortlistInstall({ project, nested, run }) {
  const directory = path.join(project, 'shortlist components')
  const prefs = path.join(project, 'shortlist-prefs.json')
  fs.writeFileSync(prefs, '{"favorites":[],"deleted":[]}')
  const cli = (args, input) => run('vibe-dict.mjs', args, input, nested, prefs)
  const add = (args, input) => JSON.parse(cli(['add', '--out', directory, '--shared-media', '--json', ...args], input))
  const piped = (rows, ...args) => add(['--from', '-', ...args], JSON.stringify(rows))
  const fails = (call, message) => assert.throws(call, err => err.status === 1 && message.test(JSON.parse(err.stdout).error))

  for (const [args, diagnostic] of [
    [['--brnad', 'apple'], '--brnad'], [['--brand'], '--brand'],
    [['--tag', '--json'], '--tag'], [['--category='], '--category'],
    [['--search', '  '], '--search'], [['--brand', 'apple', '--brand=google'], '--brand'],
    [['apple'], 'apple'],
  ]) {
    assert.throws(() => cli(['list', '--fields', 'slug', ...args]), error => {
      assert.equal(error.status, 1)
      assert.equal(error.stdout, '')
      assert.ok(error.stderr.includes(diagnostic), error.stderr)
      return true
    })
  }
  fails(() => add(['--from', '-'], ''), /JSON/i)
  assert.ok(!fs.existsSync(directory))
  const applePair = cli(['list', '--brand=apple', '--limit=2', '--fields=slug'])
  assert.deepEqual(add(['--from', '-', '--dry-run'], applePair).components.map(row => row.slug),
    effects.filter(asset => asset.brands?.includes('apple')).slice(0, 2).map(asset => asset.slug))
  const catalogList = cli(['list', '--fields', 'slug'])
  const wholePlan = add(['--from', '-', '--dry-run'], catalogList)
  assert.deepEqual(wholePlan.components.map(c => c.slug), effects.map(e => e.slug))
  assert.deepEqual(piped([]).components, [])
  const ranked = JSON.parse(cli(['list', '--search', 'apple slider', '--limit', '2', '--json']))
  assert.equal(ranked.length, 2)
  const expected = ranked.map(row => row.slug)
  const file = 'ranked picks.json'
  fs.writeFileSync(path.join(nested, file), JSON.stringify([...ranked, ranked[0]]))
  const audit = (source, input, ...flags) => JSON.parse(cli(
    ['audit', '--out', directory, '--require-from', source, '--json', ...flags], input))
  const missingRows = slugs => slugs.map(slug => ({ slug, file: componentBasename(slug) + '.tsx' }))
  const reportFailure = (call, inspect) => assert.throws(call, error => {
    assert.equal(error.status, 1)
    const report = JSON.parse(error.stdout)
    assert.equal(report.ok, false)
    inspect(report)
    return true
  })
  assert.deepEqual(audit('-', '[]').missingRequested, [])
  assert.deepEqual(audit('-', '[]', '--exact').unexpectedComponents, [])
  fails(() => cli(['audit', '--exact', '--out', directory, '--json']), /--exact.*--require/)
  reportFailure(() => audit('-', catalogList), report => {
    assert.deepEqual(report.missingRequested, missingRows(effects.map(asset => asset.slug)))
  })
  reportFailure(() => audit(file), report => assert.deepEqual(report.missingRequested, missingRows(expected)))
  fails(() => audit('-', '[{}]'), /slug/)
  fails(() => audit('-', '[{"slug":"unknown-slug"}]'), /未找到/)
  fails(() => audit(file, undefined, '--require-from', file), /--require-from/)
  cli(['delete', expected[1]])
  fails(() => add(['--from', file, '--force']), /拉黑/)
  cli(['restore', expected[1]])
  const preferences = read(prefs)
  fails(() => piped([...ranked, {}]), /slug/)
  fails(() => piped([...ranked, { slug: 'unknown-asset' }]), /未找到/)
  fails(() => piped({ changes: [] }), /数组/)
  fails(() => add(['--from', '-'], '{'), /JSON/i)
  for (const flags of [['--favorites'], [expected[0]], ['--from', file]]) {
    fails(() => add(['--from', file, ...flags]), /--from/)
  }
  assert.ok(!fs.existsSync(directory))
  const report = add(['--from', file])
  assert.ok(report.ok)
  assert.deepEqual(report.components.map(c => c.slug), expected)
  assert.deepEqual(piped([ranked[0]]).components.map(c => c.action), ['skip'])
  assert.ok(JSON.parse(cli(['audit', '--out', directory, '--require-notices', '--json'])).ok)
  assert.equal(read(prefs), preferences)
  assert.deepEqual(audit(file, undefined, '--require-notices').missingRequested, [])
  fs.unlinkSync(report.components[0].destination)
  assert.ok(JSON.parse(cli(['audit', '--out', directory, '--json'])).ok)
  add(['token-input'])
  cli(['delete', 'token-input'])
  cli(['favorite', expected[0]])
  reportFailure(() => audit(file, undefined, '--require-favorites', '--require-notices'), partial => {
    assert.deepEqual(partial.missingRequested, missingRows([expected[0]]))
    assert.deepEqual(partial.missingFavorites, partial.missingRequested)
    assert.equal(partial.components.find(item => item.slug === 'token-input').status, 'deleted')
    assert.deepEqual(partial.noticeIssues, [])
  })
  cli(['restore', 'token-input'])
  assert.equal(add(['--from', file]).components[0].action, 'create')
  assert.ok(audit(file, undefined, '--require-favorites', '--require-notices').ok)
  // A stale but byte-identical install passes the ordinary audit. In a dedicated
  // directory both the stale component and a locally named TSX need attention.
  const local = path.join(directory, 'LocalWidget.tsx')
  fs.writeFileSync(local, 'export const LocalWidget = () => null')
  assert.ok(audit(file).ok)
  reportFailure(() => audit(file, undefined, '--exact'), result => {
    assert.deepEqual(result.unexpectedComponents, missingRows(['token-input']))
    assert.deepEqual(result.unrecognized, ['LocalWidget.tsx'])
  })
  cli(['favorite', 'token-input'])
  reportFailure(() => audit(file, undefined, '--exact', '--require-favorites'), result => {
    assert.deepEqual(result.unexpectedComponents, [])
    assert.deepEqual(result.unrecognized, ['LocalWidget.tsx'])
  })
  fs.unlinkSync(local)
  assert.ok(audit(file, undefined, '--exact', '--require-favorites').ok)
  const block = path.join(project, 'shortlist-block.json')
  const registry = path.join(project, 'shortlist-registry')
  const exportList = (output, source, input, ...flags) => JSON.parse(cli(
    ['export-shadcn', output, '--from', source, '--json', ...flags], input))
  const preferencesBeforeExport = read(prefs)
  const order = [...ranked].reverse()
  fs.writeFileSync(path.join(nested, file), JSON.stringify([...order, order[0]]))
  assert.equal(exportList(block, file).components, order.length)
  assert.deepEqual(readJson(block).files.filter(f => f.type === 'registry:component').map(f => f.path),
    order.map(row => 'vibe/' + componentBasename(row.slug) + '.tsx'))
  assert.equal(exportList(block, '-', JSON.stringify(order), '--check').ok, true)
  const full = exportList(registry, '-', catalogList, '--registry')
  assert.deepEqual(readJson(full.indexFile).items.map(item => item.name), effects.map(asset => asset.slug))
  assert.equal(exportList(registry, '-', catalogList, '--registry', '--check').ok, true)
  reportFailure(() => exportList(block, '-', JSON.stringify(ranked), '--check'), result =>
    assert.deepEqual(result.issues, [{ file: path.basename(block), issue: 'different' }]))
  assert.equal(read(prefs), preferencesBeforeExport)
  const absent = path.join(project, 'absent-block.json')
  fails(() => exportList(absent, '-', '[]'), /清单为空/)
  assert.equal(exportList(absent, '-', '[]', '--check').ok, true)
  const empty = exportList(path.join(project, 'empty-shortlist-registry'), '-', '[]', '--registry')
  assert.deepEqual(readJson(empty.indexFile).items, [])
  for (const source of ['[{}]', '[{"slug":"unknown-slug"}]']) {
    fails(() => exportList(absent, '-', source), /slug|未找到/)
  }
  fails(() => exportList(absent, file, undefined, '--from', file), /--from/)
  cli(['delete', order.at(-1).slug])
  fails(() => exportList(absent, file), /拉黑/)
  fails(() => exportList(absent, file, undefined, '--registry'), /拉黑/)
  fails(() => exportList(block, file, undefined, '--check'), /拉黑/)
  fails(() => exportList(registry, file, undefined, '--registry', '--check'), /拉黑/)
  assert.equal(fs.existsSync(absent), false)
  console.log(`Offline shadcn exported and checked a ${full.components}-item piped registry and a ranked block. Changed order, duplicate rows, empty lists and later bans passed.`)
  console.log(`Shortlist audit reported ${effects.length} missing components from stdin, caught a partial install alongside a separate ban and passed after repair.`)
  console.log(`Offline add planned ${effects.length} list results from stdin and installed a ranked file shortlist with deduplication, current bans and replay checks.`)
}

function checkShortlistKit({ project, nested, run }) {
  const prefs = path.join(project, 'shortlist-kit-prefs.json')
  const original = JSON.stringify({ favorites: ['bento-grid'], deleted: ['button'] })
  fs.writeFileSync(prefs, original)
  const destination = path.join(project, 'Ranked kit')
  const file = 'kit selection.json'
  const slugs = ['duotone', 'case-apple-control-center']
  const rows = slugs.map(slug => ({ slug }))
  fs.writeFileSync(path.join(nested, file), JSON.stringify([...rows, rows[0]]))
  const kit = (dir, source, input, ...flags) => JSON.parse(run('vibe-dict.mjs',
    ['export-kit', dir, '--from', source, '--json', ...flags], input, nested, prefs))
  const readKit = file => readJson(path.join(destination, file))
  const flags = ['--package', '--shared-media']
  const result = kit(destination, file, undefined, ...flags)
  assert.equal(result.components, 2)
  assert.ok(result.mediaFiles > 0)
  assert.deepEqual(readKit('manifest.json').components.map(item => item.slug), slugs)
  assert.deepEqual(Object.keys(readKit('package.json').exports), [...slugs.map(s => './' + s), './tailwind.css'])
  const id = slug => effects.find(asset => asset.slug === slug).id
  assert.deepEqual(readKit('vibe-library.json'), { version: 1, favorites: slugs.map(id), deleted: [id('button')] })
  const rules = read(path.join(destination, 'AGENTS.md'))
  for (const slug of [...slugs, 'button']) assert.ok(rules.includes('`' + slug + '`'))
  assert.ok(!rules.includes('`bento-grid`'))
  assert.ok(kit(destination, '-', JSON.stringify(rows), '--check', ...flags).ok)
  assert.throws(() => kit(destination, '-', JSON.stringify([...rows].reverse()), '--check', ...flags), error =>
    error.status === 1 && JSON.parse(error.stdout).issues.some(issue => issue.file === 'manifest.json'))

  const empty = path.join(project, 'Empty ranked kit')
  assert.equal(kit(empty, '-', '[]').components, 0)
  assert.deepEqual(readJson(path.join(empty, 'vibe-library.json')), { version: 1, favorites: [], deleted: [id('button')] })
  assert.ok(kit(empty, '-', '[]', '--check').ok)
  const out = path.join(project, 'received components')
  const install = (source, ...flags) => JSON.parse(run('vibe-dict.mjs',
    ['add', '--kit', source, '--out', out, '--json', ...flags], undefined, nested, prefs))
  const rejectsInstall = (source, flags, check) => assert.throws(() => install(source, ...flags), error =>
    error.status === 1 && check(JSON.parse(error.stdout)))
  const auditKit = (source, ...flags) => JSON.parse(run('vibe-dict.mjs',
    ['audit', '--require-kit', source, '--out', out, '--json', ...flags], undefined, nested, prefs))
  const rejectsAudit = (source, flags, check) => assert.throws(() => auditKit(source, ...flags), error =>
    error.status === 1 && check(JSON.parse(error.stdout)))
  const tarball = destination + '.tgz'
  kit(tarball, file, undefined, '--tarball', '--shared-media', '--lazy', '--component-styles')
  const zip = destination + '.zip'
  kit(zip, file, undefined, '--zip')
  assert.deepEqual(install(empty).components, [])
  const plan = install(destination, '--shared-media', '--dry-run')
  assert.deepEqual(plan.components.map(c => c.slug), slugs)
  assert.ok(plan.media.length)
  assert.equal(fs.existsSync(out), false)
  assert.ok(auditKit(empty).ok)
  rejectsAudit(destination, [], report => {
    assert.deepEqual(report.missingRequested.map(item => item.slug), slugs)
    return !report.ok && !fs.existsSync(out)
  })
  assert.deepEqual(install(tarball, '--shared-media', '--from', file), { ...plan, dryRun: false })
  assert.ok(install(destination, '--shared-media').components.every(c => c.action === 'skip'))
  const cleanAudit = auditKit(tarball, '--require-from', file)
  assert.ok(cleanAudit.ok)
  assert.deepEqual(cleanAudit.missingRequested, [])
  assert.deepEqual(cleanAudit.noticeIssues, [])
  assert.deepEqual(auditKit(zip), cleanAudit)
  for (const source of [destination, zip, tarball]) {
    assert.deepEqual(auditKit(source, '--exact'), { ...cleanAudit, unexpectedComponents: [] })
  }
  rejectsAudit(empty, ['--exact'], report => {
    assert.deepEqual(report.unexpectedComponents, cleanAudit.components.map(({ slug, file }) => ({ slug, file })))
    return !report.ok && !report.missingRequested.length
  })
  const missing = plan.components[1]
  fs.unlinkSync(missing.destination)
  fs.unlinkSync(path.join(out, plan.notices[0].file))
  fs.unlinkSync(path.join(out, plan.media[0].file))
  rejectsAudit(destination, [], report => {
    assert.deepEqual(report.missingRequested, [{ slug: missing.slug, file: path.basename(missing.destination) }])
    assert.deepEqual(report.components[0].mediaIssues, [{ file: plan.media[0].file, issue: 'missing' }])
    return !report.ok && report.noticeIssues[0].issue === 'missing'
  })
  install(tarball, '--shared-media')
  assert.deepEqual(auditKit(destination), cleanAudit)
  const local = plan.components[0].destination
  fs.writeFileSync(local, 'local edit')
  rejectsAudit(zip, [], report => report.components.find(item => item.slug === slugs[0])?.source === 'different')
  rejectsInstall(tarball, [], report => report.components[0].action === 'conflict')
  const wrongOrder = path.join(project, 'reviewed.json')
  fs.writeFileSync(wrongOrder, JSON.stringify([...rows].reverse()))
  rejectsInstall(tarball, ['--from', wrongOrder, '--force'], report => report.selectionMismatch.position === 1)
  rejectsAudit(tarball, ['--require-from', wrongOrder], report => report.selectionMismatch.position === 1)
  fs.appendFileSync(path.join(destination, 'AGENTS.md'), 'changed')
  rejectsInstall(destination, ['--force'], report => report.issues.some(i => i.file === 'AGENTS.md'))
  rejectsAudit(destination, [], report => report.issues.some(i => i.file === 'AGENTS.md'))
  assert.equal(read(local), 'local edit')
  assert.equal(read(prefs), original)
  fs.writeFileSync(prefs, JSON.stringify({ favorites: [], deleted: [slugs[1]] }))
  rejectsInstall(tarball, ['--force'], report => report.bannedSlugs.includes(slugs[1]))
  rejectsAudit(tarball, [], report => report.bannedSlugs.includes(slugs[1]))
  assert.equal(read(local), 'local edit')
  const absent = path.join(project, 'Rejected ranked kit')
  for (const action of [() => kit(absent, file), () => kit(destination, file, undefined, '--check', ...flags)]) {
    assert.throws(action, error => error.status === 1 && JSON.parse(error.stdout).error.includes(slugs[1]))
  }
  assert.ok(!fs.existsSync(absent))
  console.log('Offline shortlist kit preserved ranked npm exports, shared media, portable rules and source preferences. Empty lists, drift and later bans passed.')
}

function checkFavoriteInstall({ project, nested, run }) {
  const directory = path.join(project, 'favorite components')
  const prefs = path.join(project, 'favorite-install.json')
  const select = (favorites, deleted = []) => fs.writeFileSync(prefs, JSON.stringify({ favorites, deleted }))
  const cli = (...args) => JSON.parse(run('vibe-dict.mjs', [...args, '--out', directory, '--json'], undefined, nested, prefs))
  const install = (...flags) => cli('add', '--favorites', '--shared-media', ...flags)

  select([])
  const empty = install()
  assert.deepEqual(empty.components, [])
  assert.deepEqual(empty.notices, [])
  const auditFavorites = (...args) => cli('audit', '--require-favorites', ...args)
  assert.deepEqual(auditFavorites().missingFavorites, [])
  assert.deepEqual(auditFavorites('--require-notices').noticeIssues, [])
  assert.ok(!fs.existsSync(directory))
  const [first, second] = effects
  select([second.slug, first.id], [second.id])
  assert.deepEqual(install('--dry-run').components.map(item => item.slug), [first.slug])
  select(effects.map(item => item.slug).reverse())
  const plan = install('--dry-run')
  const licenses = [
    ['licenses/vibe-dictionary-MIT.txt', 'LICENSE'],
    ['licenses/BoardUI-MIT.txt', 'src/boardui/LICENSE'],
    ['licenses/token-input-Apache-2.0.txt', 'src/boardui/components/base/token-input/LICENSE'],
  ]
  assert.deepEqual(plan.notices, licenses.map(([file]) => ({ file, action: 'create' })))
  assert.deepEqual(plan.components.map(item => item.slug), effects.map(item => item.slug))
  assert.equal(new Set(plan.media.map(image => image.file)).size, plan.media.length)
  const missing = plan.components.map(({ slug, destination }) => ({ slug, file: path.basename(destination) }))
  assert.throws(auditFavorites, error => {
    assert.equal(error.status, 1)
    const report = JSON.parse(error.stdout)
    assert.equal(report.ok, false)
    assert.deepEqual(report.missingFavorites, missing)
    return true
  })
  assert.ok(!fs.existsSync(directory))

  // A conflict on the last component must block the first TSX and every image.
  fs.mkdirSync(directory)
  const unrelated = path.join(directory, 'local.txt')
  fs.writeFileSync(unrelated, 'keep')
  const last = plan.components.at(-1)
  fs.writeFileSync(last.destination, 'local edit')
  assert.throws(install, error => {
    const report = JSON.parse(error.stdout)
    return error.status === 1 && !report.ok && report.components.at(-1).action === 'conflict'
      && report.components.slice(0, -1).every(item => item.action === 'blocked')
      && report.media.every(item => item.action === 'blocked')
  })
  assert.deepEqual(fs.readdirSync(directory).sort(), [path.basename(last.destination), 'local.txt'].sort())
  fs.unlinkSync(last.destination)
  const apache = path.join(directory, licenses[2][0])
  fs.mkdirSync(path.dirname(apache))
  fs.writeFileSync(apache, 'local notice')
  assert.throws(install, error => {
    const report = JSON.parse(error.stdout)
    return error.status === 1 && report.notices[2].action === 'conflict'
      && report.notices.slice(0, 2).every(file => file.action === 'blocked')
      && [...report.components, ...report.media].every(file => file.action === 'blocked')
  })
  assert.deepEqual(fs.readdirSync(directory).sort(), ['licenses', 'local.txt'])
  fs.writeFileSync(last.destination, 'local edit')
  const forced = install('--dry-run', '--force')
  assert.equal(forced.components.at(-1).action, 'replace')
  assert.equal(forced.notices[2].action, 'replace')
  assert.equal(read(apache), 'local notice')
  assert.equal(read(last.destination), 'local edit')
  assert.deepEqual(install('--force'), { ...forced, dryRun: false })
  assert.equal(read(unrelated), 'keep')
  for (const [file, source] of licenses) {
    assert.deepEqual(fs.readFileSync(path.join(directory, file)), fs.readFileSync(path.join(root, source)))
  }
  const audit = cli('audit')
  assert.ok(audit.ok && audit.components.length === effects.length)
  assert.deepEqual(auditFavorites(), { ...audit, missingFavorites: [] })
  assert.deepEqual(auditFavorites('--exact'), { ...audit, missingFavorites: [], unexpectedComponents: [] })
  const auditNotices = () => auditFavorites('--require-notices')
  assert.deepEqual(auditNotices(), { ...audit, missingFavorites: [], noticeIssues: [] })
  const dictionary = path.join(directory, licenses[0][0])
  const board = path.join(directory, licenses[1][0])
  fs.unlinkSync(dictionary)
  fs.writeFileSync(board, 'edited')
  fs.unlinkSync(apache)
  fs.symlinkSync(path.join(root, licenses[2][1]), apache)
  const boardSlugs = effects.map(asset => asset.slug)
    .filter(slug => readJson(path.join(snippetsDir, slug + '.json')).sourceType === 'boardui')
  assert.throws(auditNotices, error => {
    assert.equal(error.status, 1)
    const report = JSON.parse(error.stdout)
    assert.equal(report.ok, false)
    assert.deepEqual(report.noticeIssues, [
      { file: licenses[0][0], issue: 'missing', requiredBy: effects.map(asset => asset.slug) },
      { file: licenses[1][0], issue: 'different', requiredBy: boardSlugs },
      { file: licenses[2][0], issue: 'wrong-type', requiredBy: ['token-input'] },
    ])
    return true
  })
  assert.equal(fs.existsSync(dictionary), false)
  assert.equal(read(board), 'edited')
  assert.ok(fs.lstatSync(apache).isSymbolicLink())
  fs.unlinkSync(apache)
  assert.ok(install('--force').ok)
  assert.ok(auditNotices().ok)
  console.log(`Notice audit verified ${licenses.length} notices across ${audit.components.length} installs, detected three simultaneous issues, and passed after repair.`)
  assert.ok(audit.components.every(item => item.status === 'favorite'))
  assert.deepEqual(fs.readdirSync(path.join(directory, 'media')).sort(), plan.media.map(item => path.basename(item.file)).sort())
  const replay = install()
  assert.ok(replay.ok && [...replay.components, ...replay.media, ...replay.notices].every(file => file.action === 'skip'))
  fs.unlinkSync(plan.components[0].destination)
  assert.equal(cli('audit').ok, true)
  select([first.slug, second.slug], [second.id])
  const manifest = path.join(project, 'consumer-dependencies.json')
  fs.writeFileSync(manifest, '{}')
  assert.throws(() => auditFavorites('--package-json', manifest), error => {
    assert.equal(error.status, 1)
    const report = JSON.parse(error.stdout)
    assert.deepEqual(report.missingFavorites, missing.slice(0, 1))
    assert.equal(report.components.find(item => item.slug === second.slug).status, 'deleted')
    assert.ok(report.missingDependencies.length)
    return true
  })
  console.log(`Favorites audit identified all ${missing.length} missing TSX files before installation and one missing file alongside a ban and missing packages.`)
  console.log(`Installed ${plan.components.length} favorites and ${plan.media.length} distinct images in one offline command. Verified conflict preflight, forced repair, replay and audit.`)
}

function checkAuditReferences(checkout, output, cli) {
  const slug = 'case-apple-control-center'
  const snippetPath = 'public/snippets/' + slug + '.json'
  const packaged = path.join(checkout, snippetPath)
  const installed = path.join(output, 'CaseAppleControlCenter.tsx')
  const packagedNotice = path.join(checkout, 'LICENSE')
  const installedNotice = path.join(output, 'licenses/vibe-dictionary-MIT.txt')
  const manifest = path.join(checkout, 'src/data/asset-integrity.json')
  const originals = new Map([packaged, installed, packagedNotice, installedNotice, manifest].map(file => [file, read(file)]))
  const audit = () => JSON.parse(cli('audit', '--require-notices', '--json'))
  const clean = audit()
  const snippet = JSON.parse(originals.get(packaged))
  try {
    const edited = snippet.code + '\n// project and package edited together\n'
    fs.writeFileSync(installed, edited)
    fs.writeFileSync(packaged, JSON.stringify({ ...snippet, code: edited }))
    for (const file of [packagedNotice, installedNotice]) fs.writeFileSync(file, 'matching edited notice')
    assert.throws(audit, error => {
      assert.equal(error.status, 1)
      const report = JSON.parse(error.stdout)
      assert.equal(report.ok, false)
      const asset = report.components.find(item => item.slug === slug)
      assert.equal(asset.source, 'unavailable')
      assert.ok(asset.error.includes(snippetPath) && asset.error.includes('SHA-256'))
      assert.deepEqual(report.components.filter(item => item.slug !== slug), clean.components.filter(item => item.slug !== slug))
      assert.equal(report.noticeIssues.length, 1)
      const [notice] = report.noticeIssues
      assert.equal(notice.file, 'licenses/vibe-dictionary-MIT.txt')
      assert.equal(notice.issue, 'unavailable')
      assert.match(notice.error, /LICENSE: SHA-256/)
      assert.ok(notice.requiredBy.includes('bento-grid'))
      return true
    })
    fs.writeFileSync(installed, originals.get(installed))
    fs.writeFileSync(packaged, JSON.stringify({ ...snippet, dependencies: [] }))
    assert.throws(() => cli('audit', '--json'), error => error.status === 1 &&
      JSON.parse(error.stdout).components.some(item => item.slug === slug && item.source === 'unavailable' && item.error.includes(snippetPath)))
    fs.writeFileSync(manifest, '{')
    assert.throws(audit, error => error.status === 1 && JSON.parse(error.stdout).error.includes(manifest))
  } finally {
    for (const [file, original] of originals) fs.writeFileSync(file, original)
  }
  assert.deepEqual(audit(), clean)
  console.log('Installed audit rejected matching edits to packaged and installed TSX and notices, changed dependency metadata and a malformed integrity manifest. Restoring the inputs cleared the report.')
}

function checkInstalledAudit({ checkout, project, nested, run, mcp }) {
  const prefs = path.join(project, 'audit-library.json')
  const cli = (...args) => run('vibe-dict.mjs', args, undefined, nested, prefs)
  const output = path.join(nested, 'src/components/vibe')
  const apple = 'case-apple-control-center'
  cli('init')
  for (const slug of [apple, 'bento-grid', 'spring-animation']) cli('add', slug)
  cli('favorite', apple)
  const clean = JSON.parse(cli('audit', '--json'))
  assert.equal(clean.ok, true)
  assert.equal(clean.directory, output)
  assert.equal(clean.preferencesFile, prefs)
  assert.equal(clean.components.length, 3)
  assert.ok(clean.components.every(item => item.source === 'identical'))
  assert.equal(clean.components.find(item => item.slug === apple).status, 'favorite')
  checkAuditReferences(checkout, output, cli)

  const file = path.join(output, 'CaseAppleControlCenter.tsx')
  const shared = path.join(output, 'Shared.tsx')
  fs.writeFileSync(shared, 'export const shared = true\n')
  assert.deepEqual(JSON.parse(cli('audit', '--json')).unrecognized, ['Shared.tsx'])
  const ban = mcp('ban_asset', { slug: apple }, prefs)
  assert.ok(!ban.isError)
  assert.throws(() => cli('audit'), error => error.status === 1 && /源码一致 · 已拉黑/.test(error.stdout))
  const manifest = path.join(nested, 'audit consumer.json')
  fs.writeFileSync(manifest, JSON.stringify({ dependencies: { react: '*' }, devDependencies: { tailwindcss: '*' } }))
  assert.throws(() => cli('audit', '--package-json', path.basename(manifest)), error =>
    error.status === 1 && error.stdout.includes('已拉黑') && error.stdout.includes('缺少声明 lucide-react@')
    && error.stdout.includes('bento-grid, ' + apple))
  assert.throws(() => cli('audit', '--package-json', '--json'), error =>
    error.status === 1 && JSON.parse(error.stdout).error.includes('--package-json'))
  fs.writeFileSync(manifest, '{"dependencies":[]}')
  assert.throws(() => cli('audit', '--package-json', manifest, '--json'), error =>
    error.status === 1 && /dependencies.*object/.test(JSON.parse(error.stdout).error))
  cli('restore', apple)
  fs.writeFileSync(file, '// consumer copy\n')
  fs.utimesSync(file, 1, 1)
  assert.throws(() => cli('audit'), error => error.status === 1 && /源码有差异/.test(error.stdout))
  cli('delete', apple)
  const bento = path.join(output, 'BentoGrid.tsx')
  fs.unlinkSync(bento)
  fs.symlinkSync(shared, bento)
  const snippet = path.join(checkout, 'public/snippets/spring-animation.json')
  const original = read(snippet)
  const selection = read(prefs)
  try {
    fs.writeFileSync(snippet, '{')
    assert.throws(() => cli('audit', '--out', output, '--json'), error => {
      assert.equal(error.status, 1)
      const report = JSON.parse(error.stdout)
      assert.equal(report.ok, false)
      const bySlug = new Map(report.components.map(row => [row.slug, row]))
      assert.equal(bySlug.size, 3)
      assert.equal(bySlug.get(apple).status, 'deleted')
      assert.equal(bySlug.get(apple).source, 'different')
      assert.equal(bySlug.get('bento-grid').source, 'unavailable')
      assert.match(bySlug.get('bento-grid').error, /普通文件/)
      assert.equal(bySlug.get('spring-animation').source, 'unavailable')
      assert.deepEqual(report.unrecognized, ['Shared.tsx'])
      return true
    })
    assert.throws(() => cli('audit'), error => /CaseAppleControlCenter\.tsx: 源码有差异 · 已拉黑/.test(error.stdout))
    assert.equal(read(snippet), '{')
    assert.equal(read(prefs), selection)
    assert.equal(read(file), '// consumer copy\n')
    assert.equal(fs.statSync(file).mtimeMs, 1000)
    assert.ok(fs.lstatSync(bento).isSymbolicLink())
  } finally {
    fs.writeFileSync(snippet, original)
  }
  const missing = path.join(nested, 'absent')
  assert.throws(() => cli('audit', '--out', missing, '--json'), error =>
    error.status === 1 && JSON.parse(error.stdout).error.includes(missing))
  assert.ok(!fs.existsSync(missing))
}

// Match literal remote image paths, including extensionless image attributes and CSS URLs.
// Ordinary links, SVG namespaces and embedded data URIs are valid.
function checkImageUrls(file, source) {
  const patterns = [
    /(?:https?:\/\/|(?<=["'`(])\/\/)[^\s"'<>\\()`]+?\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)(?=[?#\s"'<>\\()`]|$)/i,
    /(?:\b(?:src|poster|avatar(?:Url)?|image(?:Url)?)\s*[:=]|<image\b[^>]*?\b(?:xlink:?)?href\s*=)\s*\{?\s*["'`]\s*(?:https?:)?\/\/[^\s"'`]+/i,
    /\bsrcset\s*[:=]\s*\{?\s*["'`](?:[^"'`]*?,)?\s*(?:https?:)?\/\/[^\s"'`]+/i,
    /\burl\(\s*["'`]?\s*(?:https?:)?\/\/[^\s"'`)]+/i,
  ]
  for (const pattern of patterns) {
    const match = pattern.exec(source)
    if (!match) continue
    const line = source.slice(0, match.index).split('\n').length
    throw new Error(`${file}:${line}: external image URL: ${match[0]}`)
  }
}

function checkSourceImages(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (file !== snippetsDir) checkSourceImages(file)
    } else if (/\.(?:[jt]sx?|css|html|svg|json)$/.test(entry.name)) {
      checkImageUrls(path.relative(root, file), read(file))
    }
  }
}

async function checkBoardStyleStates(vite, temp) {
  const dir = path.join(temp, 'board-states')
  fs.mkdirSync(dir)
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(dir, 'node_modules'), 'junction')
  async function renderedStyles(slug, props) {
    const snippet = readJson(path.join(snippetsDir, slug + '.json'))
    const file = path.join(dir, slug + '.tsx')
    fs.writeFileSync(file, snippet.code)
    const mod = await vite.ssrLoadModule('/@fs/' + file.replaceAll(path.sep, '/'))
    const html = renderToStaticMarkup(React.createElement(mod[snippet.componentName], props))
    const css = html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/)?.[1]
    assert.ok(css, `Missing rendered stylesheet for ${slug}`)
    return postcss.parse(css)
  }

  const button = await renderedStyles('button', { variant: 'secondary', children: 'Save' })
  const states = []
  button.walkRules(rule => {
    if (rule.selector.startsWith('.aria-disabled')) return
    rule.walkDecls('background-color', decl => {
      const match = /^var\(--color-background-primary-(default|hover|active|disabled)\)$/.exec(decl.value)
      if (match) states.push(match[1])
    })
  })
  assert.deepEqual(states, ['default', 'hover', 'active', 'disabled'], 'Incorrect secondary button state precedence')

  const accordion = await renderedStyles('accordion', { variant: 'contained', children: null })
  for (const surface of ['primary', 'secondary']) {
    const selector = `.dark\\:bg-background-${surface}-default:where(.dark, .dark *)`
    const rule = accordion.nodes.find(node => node.type === 'rule' && node.selector === selector)
    assert.ok(rule, `Missing class-based dark surface for the accordion: ${surface}`)
  }
  console.log('Standalone Button state precedence and Accordion theme selectors passed.')
}

async function checkDemoVisibility(vite) {
  const { observeDemo } = await vite.ssrLoadModule('/src/demos/observeDemo.ts')
  const observers = []
  const original = Object.getOwnPropertyDescriptor(globalThis, 'IntersectionObserver')
  try {
    delete globalThis.IntersectionObserver
    let mounts = 0
    const mount = () => { mounts++ }
    observeDemo({}, mount)
    assert.equal(mounts, 1, 'Mount immediately when viewport observation is unavailable')

    globalThis.IntersectionObserver = class {
      targets = new Set()
      constructor(report, options) {
        assert.equal(options.rootMargin, '500px')
        this.report = entries => report(entries, this)
        observers.push(this)
      }
      observe(target) { this.targets.add(target) }
      unobserve(target) { this.targets.delete(target) }
    }
    const targets = effects.map(() => ({}))
    const cancel = targets.map(target => observeDemo(target, mount))
    assert.equal(observers.length, 1)
    const [viewport] = observers
    assert.equal(viewport.targets.size, effects.length)
    viewport.report(targets.map(target => ({ target, isIntersecting: false })))
    assert.equal(mounts, 1, 'Distant cards stay deferred')
    cancel[0]()
    const visible = targets.slice(0, 4).map(target => ({ target, isIntersecting: true }))
    viewport.report(visible)
    viewport.report(visible)
    assert.equal(mounts, 4, 'Only the three still-subscribed cards mount, once each')
    cancel.forEach(stop => stop())
    assert.equal(viewport.targets.size, 0)
  } finally {
    if (original) Object.defineProperty(globalThis, 'IntersectionObserver', original)
    else delete globalThis.IntersectionObserver
  }
}

async function checkStages(temp, renderedExports) {
  // Load with the gallery's aliases and transforms, without opening a listening port.
  const vite = await createServer({
    root, appType: 'custom', cacheDir: path.join(temp, 'vite-cache'),
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  try {
    await checkDemoVisibility(vite)
    await checkGalleryKit(vite, root, temp, effects)
    await checkBoardStyleStates(vite, temp)
    const { EFFECTS, searchAssets } = await vite.ssrLoadModule('/src/data/effects.ts')
    const { default: previewAssets } = await vite.ssrLoadModule('/src/data/catalog.json?preview-index')
    assert.deepEqual(EFFECTS, effects, 'Gallery must retain every catalog field in source order')
    assert.deepEqual(previewAssets, effects.map(({ id, slug, name, category }) => ({ id, slug, name, category })),
      'Standalone preview routes must match the gallery catalog')
    for (const asset of EFFECTS) {
      assert.equal(searchAssets(EFFECTS, asset.slug)[0], asset, `Exact slug must rank first: ${asset.slug}`)
    }
    assert.deepEqual(searchAssets(EFFECTS, '  '), EFFECTS)
    const buttonHits = searchAssets(EFFECTS, 'ＢＵＴＴＯＮ')
    assert.equal(buttonHits[0].slug, 'button')
    assert.ok(buttonHits.findIndex(a => a.slug === 'magnetic-button') < buttonHits.findIndex(a => a.slug === 'horizontal-scroll'))
    const { assetHref, parseAssetRoute } = await vite.ssrLoadModule('/src/data/useAssetRoute.ts')
    const { EffectCard } = await vite.ssrLoadModule('/src/components/EffectCard.tsx')
    for (const effect of effects) {
      const { slug } = effect
      const card = renderToStaticMarkup(React.createElement(EffectCard, { effect }))
      assert.ok(card.includes('href="' + assetHref(slug) + '"'), `Missing preview link on ${slug}`)
      for (const view of ['Preview', 'Code']) {
        const link = new URL(assetHref(slug, view), 'https://example.test/vibe-dictionary/?ref=gallery')
        assert.equal(link.pathname + link.search, '/vibe-dictionary/?ref=gallery')
        assert.deepEqual(parseAssetRoute(link.hash), { slug, view })
      }
    }
    assert.equal(parseAssetRoute('#section'), null)
    assert.equal(parseAssetRoute('#/asset/invalid/extra').slug, '')
    const { BIGTECH_AUTHENTIC_EFFECTS } = await vite.ssrLoadModule('/src/data/bigTechAuthenticPack.ts')
    const cases = new Map(effects.filter(asset => asset.category === 'big-tech-authentic').map(asset => [asset.slug, asset]))
    for (const asset of BIGTECH_AUTHENTIC_EFFECTS) {
      assert.deepEqual(asset, cases.get(asset.slug), `Authentic pack differs from catalog: ${asset.slug}`)
      cases.delete(asset.slug)
    }
    assert.equal(cases.size, 0, `Missing from authentic pack: ${[...cases.keys()].join(', ')}`)
    console.log(`All ${BIGTECH_AUTHENTIC_EFFECTS.length} authentic case records match the catalog.`)
    const { exportCuration } = await vite.ssrLoadModule('/src/data/curationExport.ts')
    const [favorite, banned, allowed] = effects
    const selected = new Set([favorite.slug, banned.slug])
    const deleted = new Set([banned.slug])
    const rules = await exportCuration('AGENTS.md', selected, deleted).text()
    assert.ok(rules.includes(favorite.vibePrompt), 'Missing favorite spec')
    assert.ok(rules.includes(`NEVER USE ${banned.name} (\`${banned.slug}\`)`), 'Missing ban')
    assert.equal(rules.split(`\`${banned.slug}\``).length, 2, 'Conflicting favorite and ban')
    assert.ok(!rules.includes(`\`${allowed.slug}\``), 'Expanded uncurated catalog')
    assert.equal(await exportCuration('CLAUDE.md', selected, deleted).text(), rules)
    const archive = exportCuration('.cursorrules', selected, deleted)
    assert.equal(archive.name, 'cursor-rules.zip')
    const bytes = Buffer.from(await archive.arrayBuffer())
    const start = 30 + bytes.readUInt16LE(26)
    const directory = bytes.readUInt32LE(bytes.length - 6)
    assert.equal(bytes.toString('utf8', 30, start), '.cursorrules')
    assert.equal(bytes.toString('utf8', start, directory), rules)
    assert.equal(bytes.readUInt32LE(directory), 0x02014b50)
    const backup = JSON.parse(await exportCuration('vibe-library.json', selected, deleted).text())
    assert.deepEqual(backup.favorites, [favorite.id])
    assert.deepEqual(backup.deleted, [banned.id])
    assert.equal(backup.version, 1)
    console.log('All four gallery exports passed curation and ban-precedence checks.')
    const { EffectDemoStage, getDemoEntry } = await vite.ssrLoadModule('/src/demos/DemoRegistry.tsx')
    const render = (effect) => renderToStaticMarkup(React.createElement(EffectDemoStage, { effect }))
    const missing = /Demo #-?\d+ not found/
    assert.match(render({ id: -1, slug: 'missing' }), missing, 'Expected the unregistered demo fallback for ID -1')
    for (const effect of previewAssets) {
      const { id, slug } = effect
      const entry = getDemoEntry(effect)
      assert.ok(entry, `Missing gallery demo: #${id} ${slug}`)
      const html = render(effect)
      assert.ok(html && !missing.test(html), `Missing gallery demo: #${id} ${slug}`)
      assert.equal(entry.current, undefined, `Loaded before entering the viewport: ${slug}`)
      const pending = entry.load()
      assert.equal(entry.load(), pending, `Concurrent loads were not shared: ${slug}`)
      const component = await pending
      assert.ok(typeof component === 'function' || component?.$$typeof === Symbol.for('react.memo'),
        `Invalid demo export: #${id} ${slug}`)
      assert.equal(entry.current, component, `Missing cached demo: ${slug}`)
      if (renderedExports.has(slug)) checkRenderParity(slug, component, renderedExports.get(slug))
    }
    console.log(`Initial markup matched the gallery for all ${renderedExports.size} standalone studio demos.`)
    return { rules, backup }
  } finally {
    await vite.close()
  }
}

async function checkExports(temp) {
  // Resolve imports as a consumer would, without the gallery's aliases or source tree.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(temp, 'node_modules'), 'junction')
  fs.writeFileSync(path.join(temp, 'package.json'), '{"type":"module"}')
  const files = effects.map(({ slug }) => {
    const snippet = readJson(path.join(snippetsDir, slug + '.json'))
    assert.equal(snippet.slug, slug, `Mislabeled snippet: ${slug}`)
    assert.ok(snippet.code?.trim(), `Empty snippet: ${slug}`)
    const families = new Set(Array.from(snippet.code.matchAll(/\.bt-study\[data-family="([a-z]+)"\]/g), m => m[1]))
    assert.ok(families.size <= 1, `${slug}: standalone source includes styles from multiple study families`)
    checkImageUrls(slug + '.tsx', snippet.code)
    assert.doesNotMatch(snippet.code, /import\.meta\.env\.BASE_URL|["'`(]\/(?:images|avatars|brand|ai-chat|templates|carousel)\/[^"'()`\s]+\.(?:jpg|png|svg|webp)/,
      `${slug}: standalone export depends on gallery media paths`)
    for (const { fileName: specifier } of ts.preProcessFile(snippet.code).importedFiles) {
      const declared = snippet.dependencies.some((pkg) => specifier === pkg || specifier.startsWith(pkg + '/'))
      assert.ok(declared && !specifier.startsWith('.'), `${slug}: unpackaged import ${specifier}`)
    }
    const file = path.join(temp, slug + '.tsx')
    fs.writeFileSync(file, snippet.code)
    return { file, slug, componentName: snippet.componentName, sourceType: snippet.sourceType }
  })
  const config = ts.readConfigFile(path.join(root, 'tsconfig.app.json'), ts.sys.readFile)
  if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'))
  const { options, errors } = ts.convertCompilerOptionsFromJson(config.config.compilerOptions, root)
  if (errors.length) throw new Error(ts.formatDiagnostics(errors, ts.createCompilerHost(options)))
  delete options.paths
  delete options.baseUrl
  Object.assign(options, {
    noImplicitAny: true, noUnusedLocals: true, noUnusedParameters: true, verbatimModuleSyntax: true,
    noEmit: false, allowImportingTsExtensions: false,
  })
  const program = ts.createProgram(files.map(({ file }) => file), options)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  if (diagnostics.length) throw new Error(ts.formatDiagnostics(diagnostics, ts.createCompilerHost(options)))
  const emitted = program.emit()
  assert.ok(!emitted.emitSkipped && !emitted.diagnostics.length, ts.formatDiagnostics(emitted.diagnostics, ts.createCompilerHost(options)))
  const checker = program.getTypeChecker()
  const rendered = new Map()
  for (const { file, slug, componentName, sourceType } of files) {
    const module = checker.getSymbolAtLocation(program.getSourceFile(file))
    const symbol = module && checker.getExportsOfModule(module).find((item) => item.name === componentName)
    const target = symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
    assert.ok(target?.flags & ts.SymbolFlags.Value, `${path.basename(file)}: missing export ${componentName}`)
    try {
      const esm = await import(pathToFileURL(path.join(temp, slug + '.js')).href)
      assert.ok(esm[componentName], `Missing runtime export ${componentName}`)
      if (sourceType === 'demo') rendered.set(slug, renderExport(slug, esm[componentName]))
    } catch (cause) {
      throw new Error(`Failed to load or render standalone ${slug} (${componentName}).`, { cause })
    }
  }
  return rendered
}

function installTools(temp, project, env) {
  function npm(args, cwd, input) {
    const cli = process.env.npm_execpath
    return execFileSync(cli ? process.execPath : 'npm', cli ? [cli, ...args] : args, {
      cwd, encoding: 'utf8', input, stdio: 'pipe', timeout: 60_000,
      env: { ...env, npm_config_cache: path.join(temp, 'npm-cache'), npm_config_offline: 'true' },
    })
  }
  const [archive] = JSON.parse(npm(['pack', '--json', '--ignore-scripts', '--pack-destination', temp], root))
  const expected = [
    'package.json', 'src/data/catalog.json', 'src/data/design-presets.json', 'src/data/snippet-dependencies.json', 'src/data/asset-integrity.json', 'LICENSE', 'src/boardui/LICENSE',
    'src/boardui/components/base/token-input/LICENSE', 'README.md', 'README.zh-CN.md', 'CHANGELOG.md', 'CONTRIBUTING.md',
    ...fs.readdirSync(path.join(root, 'bin')).filter(name => name.endsWith('.mjs')).map(name => 'bin/' + name),
    ...effects.map(({ slug }) => `public/snippets/${slug}.json`),
  ]
  assert.deepEqual(archive.files.map(file => file.path).sort(), expected.sort(), 'Unexpected npm archive contents')
  fs.writeFileSync(path.join(project, 'package.json'), '{"name":"vibe-consumer","private":true}')
  const download = './vibe-dictionary.tgz'
  const archiveFile = path.join(project, download)
  fs.renameSync(path.join(temp, archive.filename), archiveFile)
  npm(['install', '--offline', '--save-dev', '--ignore-scripts', '--no-audit', '--no-fund', download], project)
  const { packages } = readJson(path.join(project, 'package-lock.json'))
  assert.deepEqual(Object.keys(packages), ['', 'node_modules/' + archive.name])
  assert.equal(packages['node_modules/' + archive.name].integrity, archive.integrity)
  const stats = JSON.parse(npm(['exec', '--', 'vibe-dict', 'stats', '--json'], project))
  assert.equal(stats.total, effects.length)
  assert.equal(stats.preferencesFile, path.join(project, 'vibe-library.json'))
  const ping = '{"jsonrpc":"2.0","id":1,"method":"ping"}\n'
  assert.deepEqual(JSON.parse(npm(['exec', '--', 'vibe-dict-mcp'], project, ping)).result, {})
  console.log(`Offline npm install passed for both commands (${archive.size} compressed bytes, zero runtime dependencies).`)
  return { checkout: path.join(project, 'node_modules', archive.name), archiveFile }
}

function checkSourcePages(mcp, installedSnippets) {
  const slug = 'chat-starter'
  const file = path.join(installedSnippets, slug + '.json')
  const original = read(file)
  const snippet = JSON.parse(original)
  const get = args => {
    const reply = mcp('get_asset_code', { slug, ...args })
    assert.ok(!reply.isError, reply.content[0].text.slice(0, 200))
    return JSON.parse(reply.content[0].text)
  }
  function reconstruct(expected, pageBytes) {
    const chunks = []
    const total = Buffer.byteLength(expected)
    let offset = 0
    let cursor
    do {
      const part = get(cursor ? { cursor } : { pageBytes })
      assert.equal(part.page.offset, offset)
      assert.equal(part.page.totalBytes, total)
      assert.equal(part.componentName, snippet.componentName)
      assert.deepEqual(part.dependencies, snippet.dependencies)
      const size = Buffer.byteLength(part.code)
      assert.ok(size > 0 && size <= pageBytes, `Invalid page size: ${size}`)
      offset += size
      chunks.push(part.code)
      cursor = part.page.nextCursor
      if (offset < total) assert.equal(typeof cursor, 'string')
      else assert.equal(cursor, null)
    } while (cursor)
    assert.equal(chunks.join(''), expected)
    return chunks.length
  }
  const count = reconstruct(snippet.code, 8192)
  const details = mcp('get_asset_details', { slug }).content[0].text
  const full = mcp('get_asset_code', { slug }).content[0].text
  assert.deepEqual(JSON.parse(details), { ...effects.find(asset => asset.slug === slug), status: 'allowed' })
  console.log(`MCP ${slug} details: ${Buffer.byteLength(details)} bytes; full source response: ${Buffer.byteLength(full)} bytes.`)
  const cursor = get({ pageBytes: 8192 }).page.nextCursor
  assert.deepEqual(get({ cursor }), get({ cursor }), 'Retry returned different source')
  const fails = (args, pattern) => {
    const reply = mcp('get_asset_code', { slug, ...args })
    assert.equal(reply.isError, true)
    assert.match(reply.content[0].text, pattern)
  }
  fails({ slug: 'case-apple-control-center', cursor }, /Invalid source cursor/)
  fails({ cursor: 'invalid' }, /Invalid source cursor/)
  fails({ pageBytes: 3 }, /integer of at least 4/)
  const unicode = 'Aé中🦊\r\nZ'
  const manifest = path.resolve(installedSnippets, '../../src/data/asset-integrity.json')
  const originalManifest = read(manifest)
  const changed = JSON.stringify({ ...snippet, code: unicode })
  try {
    fs.writeFileSync(file, changed)
    fails({ cursor }, /SHA-256/)
    // Model a newly generated package so the old cursor sees verified, changed source.
    const digests = JSON.parse(originalManifest)
    digests[`public/snippets/${slug}.json`] = createHash('sha256').update(changed).digest('hex')
    fs.writeFileSync(manifest, JSON.stringify(digests))
    fails({ cursor }, /Source changed/)
    assert.equal(reconstruct(unicode, 4), 4)
    assert.deepEqual(get({ pageBytes: 128 }).page, { offset: 0, totalBytes: Buffer.byteLength(unicode), nextCursor: null })
    assert.equal(get({}).page, undefined)
  } finally {
    fs.writeFileSync(file, original)
    fs.writeFileSync(manifest, originalManifest)
  }
  console.log(`MCP reconstructed ${slug} (${Buffer.byteLength(snippet.code)} bytes in ${count} pages) and preserved UTF-8 boundaries.`)
}

function checkMcpAssetAccess({ project, nested, run }) {
  const prefs = path.join(project, 'mcp-access.json')
  const call = (name, args) => ({ name, arguments: args })
  function session(calls) {
    const input = calls.map((params, id) => JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params })).join('\n')
    const output = run('vibe-dict-mcp.mjs', [], input + '\n', nested, prefs)
    const replies = output.trimEnd().split('\n').map(line => JSON.parse(line))
    assert.deepEqual(replies.map(r => r.id), calls.map((_, i) => i))
    return replies.map(r => r.result)
  }
  function assertBanned(reply, slug) {
    assert.deepEqual(reply, { isError: true, content: [{ type: 'text', text: `Source is banned by project curation: ${slug}` }] })
  }
  const allBanned = JSON.stringify({ favorites: effects.map(a => a.id), deleted: effects.map(a => a.slug) })
  fs.writeFileSync(prefs, allBanned)
  const replies = session(effects.flatMap(({ slug }) => [
    call('get_asset_details', { slug }), call('get_asset_code', { slug }),
  ]))
  for (const [i, asset] of effects.entries()) {
    assert.deepEqual(JSON.parse(replies[2 * i].content[0].text), { ...asset, status: 'deleted' })
    assertBanned(replies[2 * i + 1], asset.slug)
  }
  assert.equal(read(prefs), allBanned)

  const slug = 'case-apple-control-center'
  fs.writeFileSync(prefs, JSON.stringify({ favorites: [slug], deleted: [] }))
  const [first] = session([call('get_asset_code', { slug, pageBytes: 128 })])
  const page = JSON.parse(first.content[0].text)
  const cursor = page.page.nextCursor
  assert.ok(cursor)
  const [favorite, ban, blocked, blockedResume, restore, resumed] = session([
    call('get_asset_details', { slug }), call('ban_asset', { slug }),
    call('get_asset_code', { slug, pageBytes: 128 }), call('get_asset_code', { slug, cursor }),
    call('curate_assets', { changes: [{ slug, to: 'allowed' }] }), call('get_asset_code', { slug, cursor }),
  ])
  assert.equal(JSON.parse(favorite.content[0].text).status, 'favorite')
  assert.equal(JSON.parse(ban.content[0].text).status, 'deleted')
  assertBanned(blocked, slug)
  assertBanned(blockedResume, slug)
  assert.equal(JSON.parse(restore.content[0].text).changed, 1)
  const next = JSON.parse(resumed.content[0].text)
  assert.equal(next.status, 'allowed')
  assert.equal(next.page.offset, Buffer.byteLength(page.code))
  assert.ok(readJson(path.join(snippetsDir, slug + '.json')).code.startsWith(page.code + next.code))
  console.log(`Verified metadata and project bans for all ${effects.length} assets, including MCP cursor access after a ban and restoration.`)
}

function checkCurationCommands({ project, nested, run }) {
  const file = path.join(project, 'command-library.json')
  const cli = (...args) => JSON.parse(run('vibe-dict.mjs', [...args, '--json'], undefined, nested, file))
  const [a, b, c] = effects
  const inputs = [c.slug, String(b.id), a.slug, b.slug]
  const shortlist = path.join(project, 'curation-shortlist.json')
  const shortlistJson = JSON.stringify([c, b, a, b].map(({ slug }) => ({ slug })))
  fs.writeFileSync(shortlist, shortlistJson)
  const seed = JSON.stringify({ favorites: [b.id], deleted: [a.slug], label: 'Project' })
  const expected = {
    favorite: [[c, 'allowed', 'favorite'], [a, 'deleted', 'favorite']],
    unfavorite: [[b, 'favorite', 'allowed']],
    delete: [[c, 'allowed', 'deleted'], [b, 'favorite', 'deleted']],
    restore: [[a, 'deleted', 'allowed']],
  }
  for (const [command, rows] of Object.entries(expected)) {
    fs.writeFileSync(file, seed)
    fs.utimesSync(file, 1, 1)
    const plan = cli(command, ...inputs, '--dry-run')
    assert.deepEqual(plan, { changes: rows.map(([asset, from, to]) => ({ slug: asset.slug, from, to })) })
    assert.deepEqual(cli(command, '--from', shortlist, '--dry-run'), plan)
    assert.throws(() => cli(command, ...inputs, '--dry-run', '--print-undo'), /--print-undo/)
    for (const args of [[...inputs, '--dryrun'], [...inputs, 'missing-slug'], [], [a.slug, '--from', shortlist], ['--from', shortlist, '--from', shortlist]]) {
      assert.throws(() => cli(command, ...args), error => error.status === 1 && !!JSON.parse(error.stdout).error)
    }
    assert.equal(read(file), seed)
    assert.equal(fs.statSync(file).mtimeMs, 1000)
    const report = cli(command, ...inputs)
    assert.equal(report.changed, rows.length)
    assert.equal(report.unchanged, 3 - rows.length)
    const applied = readJson(file)
    assert.equal(applied.label, 'Project')
    fs.utimesSync(file, 1, 1)
    assert.equal(cli(command, ...inputs).changed, 0)
    assert.equal(fs.statSync(file).mtimeMs, 1000)
    fs.writeFileSync(file, seed)
    run('vibe-dict.mjs', ['curate', '-'], JSON.stringify(plan), nested, file)
    assert.deepEqual(readJson(file).favorites, applied.favorites)
    assert.deepEqual(readJson(file).deleted, applied.deleted)
    fs.writeFileSync(file, seed)
    const piped = JSON.parse(run('vibe-dict.mjs', [command, '--from', '-', '--json'], shortlistJson, nested, file))
    assert.deepEqual(piped, report)
    assert.deepEqual(readJson(file).favorites, applied.favorites)
    assert.deepEqual(readJson(file).deleted, applied.deleted)
    fs.writeFileSync(file, seed)
    const undo = cli(command, '--from', shortlist, '--print-undo')
    assert.deepEqual(undo.changes, rows.map(([asset, from, to]) => ({ slug: asset.slug, from: to, to: from })))
    assert.deepEqual(cli(command, ...inputs, '--print-undo'), { changes: [] })
    const redo = run('vibe-dict.mjs', ['curate', '-', '--print-undo'], JSON.stringify(undo), nested, file)
    assert.deepEqual(JSON.parse(redo), plan)
    assert.deepEqual(readJson(file).favorites, [b.id])
    assert.deepEqual(readJson(file).deleted, [a.id])
  }
  console.log('All four curation commands passed read-only previews, mixed ID/slug batches, invalid input, guarded plan replay and no-op timestamp checks.')
}

function checkCurationShortlist({ project, nested, run }) {
  const file = path.join(project, 'status-library.json')
  const apple = effects.filter(asset => asset.brands?.includes('apple'))
  const other = effects.find(asset => !asset.brands?.includes('apple'))
  const seed = JSON.stringify({ favorites: [apple[0].slug], deleted: [...apple.slice(1).map(asset => asset.id), other.slug] })
  fs.writeFileSync(file, seed)
  const command = (args, input) => run('vibe-dict.mjs', args, input, nested, file)
  const list = (...args) => JSON.parse(command(['list', '--json', ...args]))
  assert.deepEqual(list('--status', 'favorite'), list('--favorites').map(row => ({ ...row, status: 'favorite' })))
  assert.deepEqual(list('--status', 'allowed'), list().map(row => ({ ...row, status: row.favorite ? 'favorite' : 'allowed' })))
  assert.equal(list('--status', 'all').length, effects.length)
  const rows = list('--status', 'deleted', '--brand', 'apple')
  assert.deepEqual(rows.map(row => row.slug), apple.slice(1).map(asset => asset.slug))
  assert.ok(rows.every(row => row.status === 'deleted' && !row.favorite))
  assert.equal(list('--status', 'deleted', '--brand', 'apple', '--count-by', 'category').totalAssets, rows.length)
  assert.match(command(['list', '--status', 'deleted', '--limit', '1']), /^✕ #/)
  for (const flags of [['--status', 'typo'], ['--status', 'all', '--favorites'], ['--status=all', '--status=deleted']]) {
    assert.throws(() => list(...flags), error => error.status === 1 && !error.stdout && error.stderr.includes('--status'))
  }
  const restore = ['restore', '--from', '-', '--json']
  for (const input of ['', '{}', JSON.stringify([...rows, { slug: 'missing-slug' }])]) {
    assert.throws(() => command(restore, input), error => error.status === 1 && !!JSON.parse(error.stdout).error)
  }
  assert.equal(JSON.parse(command(restore, '[]')).changed, 0)
  const plan = command([...restore, '--dry-run'], JSON.stringify(rows))
  assert.deepEqual(JSON.parse(plan).changes, rows.map(({ slug }) => ({ slug, from: 'deleted', to: 'allowed' })))
  assert.equal(read(file), seed)
  command(['curate', '-'], plan)
  assert.deepEqual(list('--status', 'deleted', '--fields', 'slug'), [{ slug: other.slug }])
  assert.deepEqual(list('--favorites', '--fields', 'slug'), [{ slug: apple[0].slug }])
  console.log(`Restored ${rows.length} Apple components from a filtered blacklist and preserved the unrelated ban and favorite.`)
}

function checkBatchCuration({ project, nested, run, mcp }) {
  const file = path.join(project, 'batch-library.json')
  const input = path.join(project, 'changes.json')
  const cli = (payload, source = '-') => {
    const body = JSON.stringify(payload)
    if (source !== '-') fs.writeFileSync(source, body)
    return JSON.parse(run('vibe-dict.mjs', ['curate', source, '--json'], source === '-' ? body : undefined, nested, file))
  }
  const call = payload => mcp('curate_assets', payload, file)
  const states = ['favorite', 'deleted', 'allowed']
  const seed = {
    favorites: ['future-component', effects[0].slug], deleted: [999999, effects[0].id],
    version: 1, label: 'Preserve this project field',
  }
  fs.writeFileSync(file, JSON.stringify(seed))
  // Start with mixed slug/ID entries and a ban that takes precedence over a favorite.
  let current = effects.map((_, index) => index === 0 ? 'deleted' : 'allowed')
  for (let pass = 0; pass < 3; pass++) {
    const targets = effects.map((_, index) => states[(index + pass) % states.length])
    const changes = effects.map(({ slug }, i) => ({ slug, from: current[i], to: targets[i] }))
    const changed = targets.filter((to, i) => to !== current[i]).length
    const report = { changed, unchanged: effects.length - changed, preferencesFile: file }
    if (pass === 1) assert.deepEqual(JSON.parse(call({ changes }).content[0].text), report)
    else assert.deepEqual(cli({ changes }, pass === 0 ? input : '-'), report)
    const saved = readJson(file)
    assert.deepEqual(new Set(saved.favorites), new Set(['future-component', ...effects.filter((_, i) => targets[i] === 'favorite').map(a => a.id)]))
    assert.deepEqual(new Set(saved.deleted), new Set([999999, ...effects.filter((_, i) => targets[i] === 'deleted').map(a => a.id)]))
    assert.equal(saved.label, seed.label)
    const before = read(file)
    fs.utimesSync(file, 1, 1)
    assert.deepEqual(JSON.parse(call({ changes }).content[0].text), { ...report, changed: 0, unchanged: effects.length })
    assert.equal(read(file), before)
    assert.equal(fs.statSync(file).mtimeMs, 1000)
    current = targets
  }

  const before = read(file)
  const [first, second] = effects
  const change = { slug: first.slug, to: 'favorite' }
  const invalid = [
    [{ changes: [change, { slug: second.slug, from: 'deleted', to: 'allowed' }] }, /Curation conflict/],
    [{ changes: [change, { slug: first.slug.toUpperCase(), to: 'deleted' }] }, /duplicate asset/],
    [{ changes: [change, { slug: 'absent-from-catalog', to: 'allowed' }] }, /unknown asset slug/],
    [{ changes: [change, { slug: second.slug, to: 'all' }] }, /status/i],
    [{ changes: [change, { ...change, form: 'deleted' }] }, /changes\[1\]/],
    [{ changes: null }, /changes array/],
  ]
  for (const [payload, reason] of invalid) {
    const reply = call(payload)
    assert.equal(reply.isError, true)
    assert.match(reply.content[0].text, reason)
    assert.throws(() => cli(payload), error => error.status === 1 && reason.test(JSON.parse(error.stdout).error))
    assert.equal(read(file), before)
  }
  fs.writeFileSync(file + '.lock', '')
  assert.match(call({ changes: [change] }).content[0].text, /Curation is locked/)
  assert.equal(read(file), before)
  fs.unlinkSync(file + '.lock')
  console.log(`Installed CLI/MCP passed atomic batches across all ${effects.length} assets, including replay, conflict and rollback checks.`)

  // One asset is already banned when the agent applies the batch. Its next
  // edit belongs to the user and must survive undoing the agent's changes.
  fs.writeFileSync(file, JSON.stringify({ favorites: [second.id], deleted: [first.id], label: seed.label }))
  const banAll = { changes: effects.map(({ slug }) => ({ slug, to: 'deleted' })), includeUndo: true }
  const applied = JSON.parse(call(banAll).content[0].text)
  assert.equal(applied.changed, effects.length - 1)
  assert.deepEqual(applied.undo.changes, effects.slice(1).map(({ slug, id }) => ({
    slug, from: 'deleted', to: id === second.id ? 'favorite' : 'allowed',
  })))
  assert.deepEqual(JSON.parse(call(banAll).content[0].text).undo, { changes: [] })
  const last = effects.at(-1)
  cli({ changes: [first, last].map(({ slug }) => ({ slug, to: 'favorite' })) })
  const conflicted = read(file)
  assert.throws(() => cli(applied.undo), error => error.status === 1 && JSON.parse(error.stdout).error.includes(last.slug))
  assert.equal(read(file), conflicted)
  cli({ changes: [{ slug: last.slug, to: 'deleted' }] })
  assert.equal(cli(applied.undo).changed, applied.changed)
  assert.deepEqual(new Set(readJson(file).favorites), new Set([first.id, second.id]))
  assert.deepEqual(readJson(file).deleted, [])
  assert.equal(readJson(file).label, seed.label)
  assert.equal(JSON.parse(call(applied.undo).content[0].text).changed, 0)
  console.log(`Undid ${applied.changed} actual edits from a ${effects.length}-asset MCP batch through the CLI, preserving a later favorite and rejecting a conflicting undo atomically.`)
}

function checkCurationDiff({ project, nested, run, mcp, backup }) {
  const file = path.join(project, 'diff-project.json')
  const snapshot = path.join(nested, 'gallery backup.json')
  const cli = (args, body) => run('vibe-dict.mjs', args, body, nested, file)
  const diff = target => JSON.parse(cli(['diff', '-', '--json'], JSON.stringify(target)))
  const apply = plan => JSON.parse(cli(['curate', '-', '--json'], JSON.stringify(plan)))
  const [favorite, banned, restored, concurrent] = effects
  const seed = { favorites: [banned.slug, 'future-favorite'], deleted: [restored.id, 999999], label: 'project metadata' }
  fs.writeFileSync(file, JSON.stringify(seed))
  fs.writeFileSync(snapshot, JSON.stringify(backup))
  const before = read(file)
  const plan = JSON.parse(cli(['diff', path.basename(snapshot), '--json']))
  assert.deepEqual(plan.changes, [
    { slug: favorite.slug, from: 'allowed', to: 'favorite' },
    { slug: banned.slug, from: 'favorite', to: 'deleted' },
    { slug: restored.slug, from: 'deleted', to: 'allowed' },
  ])
  assert.ok(cli(['diff', snapshot]).includes(restored.slug + ': deleted → allowed'))
  assert.deepEqual(diff({ favorites: [favorite.slug, banned.slug, favorite.id], deleted: [banned.id] }), plan)
  for (const target of [{ favorites: [], deleted: ['unknown-ban'] }, { favorites: [999998], deleted: [] }, { favorites: [] }]) {
    assert.throws(() => diff(target), error => error.status === 1 && Boolean(JSON.parse(error.stdout).error))
  }
  assert.equal(read(file), before)
  cli(['favorite', concurrent.slug])
  assert.equal(apply(plan).changed, 3)
  const saved = readJson(file)
  assert.deepEqual(new Set(saved.favorites), new Set(['future-favorite', concurrent.id, favorite.id]))
  assert.deepEqual(new Set(saved.deleted), new Set([999999, banned.id]))
  assert.equal(saved.label, seed.label)
  assert.equal(apply(plan).changed, 0)
  cli(['unfavorite', concurrent.slug])

  const empty = diff(backup)
  assert.deepEqual(empty, { changes: [] })
  fs.utimesSync(file, 1, 1)
  assert.equal(apply(empty).changed, 0)
  assert.deepEqual(JSON.parse(mcp('curate_assets', empty, file).content[0].text), { changed: 0, unchanged: 0, preferencesFile: file })
  assert.equal(fs.statSync(file).mtimeMs, 1000)

  const all = diff({ favorites: effects.map(asset => asset.slug), deleted: [] })
  assert.equal(all.changes.length, effects.length - 1)
  cli(['delete', effects.at(-1).slug])
  const conflicting = read(file)
  assert.throws(() => apply(all), error => /Curation conflict/.test(JSON.parse(error.stdout).error))
  assert.equal(read(file), conflicting)
  cli(['restore', effects.at(-1).slug])
  assert.equal(JSON.parse(mcp('curate_assets', all, file).content[0].text).changed, all.changes.length)
  assert.deepEqual(diff({ favorites: effects.map(asset => asset.id), deleted: [] }), { changes: [] })
  assert.deepEqual(readJson(snapshot), backup)
  console.log(`Gallery snapshot diff and offline CLI/MCP application passed across ${effects.length} assets, including conflicts and empty-plan replay.`)
}

function checkRuleSync({ project, nested, run, mcp }) {
  const prefs = path.join(project, 'rules-preferences.json')
  const dir = path.join(project, 'agent instructions')
  const target = path.join(dir, 'AGENTS.md')
  const cli = (...args) => run('vibe-dict.mjs', args, undefined, nested, prefs)
  const sync = (file, ...flags) => JSON.parse(cli('sync-rules', file, ...flags, '--json'))
  const drift = (file, action) => assert.throws(() => sync(file, '--check'), error =>
    error.status === 1 && JSON.parse(error.stdout).action === action)
  const begin = '<!-- vibe-dict:begin -->'
  const end = '<!-- vibe-dict:end -->'
  const block = () => begin + '\n' + cli('prompt', '--compact') + end
  cli('init')
  drift(target, 'create')
  assert.ok(!fs.existsSync(dir))
  assert.equal(sync(target).action, 'create')
  assert.equal(read(target), block() + '\n')
  const prefix = ['\uFEFF# 工程约定', '````md', begin, '```', '# Vibe Dictionary design rules', end, '````', 'Preserve these two spaces.  '].join('\r\n')
  const suffix = '\r\n\r\nKeep this footer without a final newline.'
  fs.writeFileSync(target, prefix, { mode: 0o600 })
  fs.chmodSync(target, 0o640)
  const link = path.join(dir, 'CLAUDE.md')
  fs.symlinkSync('AGENTS.md', link)
  drift(link, 'update')
  assert.equal(read(target), prefix)
  assert.equal(sync(link).action, 'update')
  const expected = () => prefix + '\r\n\r\n' + block().replaceAll('\n', '\r\n')
  assert.equal(read(target), expected() + '\r\n')
  fs.writeFileSync(target, expected() + suffix)
  const all = effects.map(asset => asset.id)
  fs.writeFileSync(prefs, JSON.stringify({ favorites: all, deleted: [] }))
  drift(target, 'update')
  sync(target)
  assert.equal(read(target), expected() + suffix)
  const response = mcp('curate_assets', { changes: effects.map(({ slug }) => ({ slug, to: 'deleted' })) }, prefs)
  assert.ok(!response.isError, response.content[0].text)
  sync(link)
  assert.equal(fs.readlinkSync(link), 'AGENTS.md')
  assert.equal(read(target), expected() + suffix)
  assert.equal(fs.statSync(target).mode & 0o777, 0o640)
  fs.utimesSync(target, 1, 1)
  assert.equal(sync(target, '--check').action, 'unchanged')
  assert.equal(sync(target).action, 'unchanged')
  assert.equal(fs.statSync(target).mtimeMs, 1000)

  const cursor = path.join(dir, '.cursorrules')
  fs.writeFileSync(cursor, cli('prompt', '--compact'))
  sync(cursor)
  assert.equal(read(cursor), block() + '\n')
  fs.writeFileSync(cursor, 'Local instructions\n')
  fs.writeFileSync(cursor + '.vibe-dict.lock', 'another writer')
  assert.throws(() => sync(cursor), error => /EEXIST/.test(JSON.parse(error.stdout).error))
  assert.equal(read(cursor), 'Local instructions\n')
  assert.equal(read(cursor + '.vibe-dict.lock'), 'another writer')
  fs.unlinkSync(cursor + '.vibe-dict.lock')
  for (const content of [begin, end, end + '\n' + begin, block() + '\n' + block(), '# Vibe Dictionary design rules\n\nOld snapshot.']) {
    fs.writeFileSync(cursor, content)
    assert.throws(() => sync(cursor), error => error.status === 1 && /mark/i.test(JSON.parse(error.stdout).error))
    assert.equal(read(cursor), content)
  }
  fs.writeFileSync(prefs, JSON.stringify({ favorites: [], deleted: ['unknown-ban'] }))
  const before = read(target)
  assert.throws(() => sync(target), error => /doctor/.test(JSON.parse(error.stdout).error))
  assert.equal(read(target), before)
  console.log(`Offline rule sync matched compact exports for all ${effects.length} favorites and bans. CI drift, file boundaries, permissions, symlinks and replay passed.`)
}

function checkPresets({ project, nested, run, mcp }) {
  const file = path.join(project, 'preset-library.json')
  const cli = (...args) => JSON.parse(run('vibe-dict.mjs', ['preset', ...args, '--json'], undefined, nested, file))
  const call = (name, args) => {
    const reply = mcp(name, args, file)
    assert.ok(!reply.isError, reply.content[0].text)
    return JSON.parse(reply.content[0].text)
  }
  const presets = cli('list')
  assert.deepEqual(presets, readJson(path.join(root, 'src/data/design-presets.json')))
  assert.deepEqual(call('list_presets', {}), presets)
  assert.equal(new Set(presets.map(preset => preset.id)).size, presets.length)
  const bySlug = new Map(effects.map(asset => [asset.slug, asset.id]))
  fs.writeFileSync(file, JSON.stringify({ favorites: ['future-slug'], deleted: [990001], label: 'preserve' }))
  for (const [index, preset] of presets.entries()) {
    const slugs = [...preset.favorites, ...preset.deleted]
    assert.ok(slugs.every(slug => bySlug.has(slug)), preset.id)
    assert.equal(new Set(slugs).size, slugs.length, preset.id)
    const before = read(file)
    const preview = cli('preview', preset.id)
    assert.deepEqual(call('preview_preset', { id: preset.id }), preview)
    assert.equal(read(file), before)
    const prior = JSON.parse(before)
    const expectedChanges = effects.flatMap(({ slug, id }) => {
      const from = prior.deleted.includes(id) ? 'deleted' : prior.favorites.includes(id) ? 'favorite' : 'allowed'
      const to = preset.deleted.includes(slug) ? 'deleted' : preset.favorites.includes(slug) ? 'favorite' : 'allowed'
      return from === to ? [] : [{ slug, from, to }]
    })
    assert.deepEqual(preview.changes, expectedChanges)
    const args = { id: preset.id, expectedRevision: preview.revision }
    const result = index % 2 ? cli('apply', preset.id, '--expect', preview.revision) : call('apply_preset', args)
    assert.deepEqual(result, { ...preview, preview: false })
    const saved = readJson(file)
    assert.deepEqual(new Set(saved.favorites), new Set(['future-slug', ...preset.favorites.map(slug => bySlug.get(slug))]))
    assert.deepEqual(new Set(saved.deleted), new Set([990001, ...preset.deleted.map(slug => bySlug.get(slug))]))
    assert.equal(saved.label, 'preserve')
    fs.utimesSync(file, 1, 1)
    assert.deepEqual(call('apply_preset', args).changes, [])
    assert.equal(fs.statSync(file).mtimeMs, 1000)
  }

  const { id } = presets[0]
  const { revision } = cli('preview', id)
  run('vibe-dict.mjs', ['favorite', 'case-apple-control-center'], undefined, nested, file)
  const before = read(file)
  assert.throws(() => cli('apply', id, '--expect', revision), err => /differ from the preview/.test(JSON.parse(err.stdout).error))
  assert.equal(mcp('apply_preset', { id, expectedRevision: revision }, file).isError, true)
  assert.throws(() => cli('apply', 'unknown-preset'), err => err.status === 1 && /Unknown preset/.test(JSON.parse(err.stdout).error))
  fs.writeFileSync(file + '.lock', '')
  assert.equal(mcp('apply_preset', { id }, file).isError, true)
  assert.equal(read(file), before)
  console.log(`Verified ${presets.length} offline presets across CLI and MCP, including preview, replacement, stale review and replay.`)
}

async function checkTools(temp, { rules: galleryRules, backup }) {
  const project = path.join(temp, 'consumer project')
  const nested = path.join(project, 'src', 'nested')
  fs.mkdirSync(nested, { recursive: true })
  const env = { ...process.env }
  delete env.VIBE_LIBRARY_PATH
  const { checkout, archiveFile } = installTools(temp, project, env)
  const installedSnippets = path.join(checkout, 'public/snippets')
  const slug = 'case-apple-control-center'
  const fixture = slug + '.json'
  const defaults = JSON.stringify({ favorites: [slug], deleted: [] })
  const checkoutFile = path.join(checkout, 'vibe-library.json')
  const projectFile = path.join(project, 'vibe-library.json')
  const run = (script, args, input, cwd = nested, override) => execFileSync(process.execPath, [path.join(checkout, 'bin', script), ...args], {
    cwd, encoding: 'utf8', input, timeout: 15_000, stdio: 'pipe',
    maxBuffer: 1024 * 1024 + Buffer.byteLength(JSON.stringify(effects, null, 2)) * 2,
    env: override ? { ...env, VIBE_LIBRARY_PATH: override } : env,
  })
  const cli = (...args) => run('vibe-dict.mjs', args)
  const mcp = (name, args, override) => {
    const request = { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }
    return JSON.parse(run('vibe-dict-mcp.mjs', [], JSON.stringify(request) + '\n', nested, override)).result
  }
  const board = JSON.parse(cli('show', '159'))
  checkMcpAssetAccess({ project, nested, run })
  checkMcpResources({ effects, project, nested, run, installedSnippets })
  await checkExportKit({ project, nested, run, installedSnippets, galleryRules })
  checkShadcnExport({ project, nested, run, installedSnippets })
  checkSelectedInstall({ checkout, project, nested, run })
  checkShortlistInstall({ project, nested, run })
  checkShortlistKit({ project, nested, run })
  checkFavoriteInstall({ project, nested, run })
  checkInstalledAudit({ checkout, project, nested, run, mcp })
  checkCurationCommands({ project, nested, run })
  checkCurationShortlist({ project, nested, run })
  checkBatchCuration({ project, nested, run, mcp })
  checkCurationDiff({ project, nested, run, mcp, backup })
  checkPresets({ project, nested, run, mcp })
  checkRuleSync({ project, nested, run, mcp })
  assert.equal(board.sourceFile, null)
  assert.equal(readJson(path.join(checkout, board.snippetFile)).slug, board.slug)
  cli('favorite', slug)
  assert.equal(JSON.parse(cli('stats', '--json')).preferencesFile, projectFile)
  assert.ok(!fs.existsSync(checkoutFile))
  fs.unlinkSync(projectFile)
  fs.writeFileSync(checkoutFile, defaults)
  const fallback = JSON.parse(cli('stats', '--json'))
  assert.equal(fallback.favorites, 1)
  assert.equal(fallback.preferencesFile, checkoutFile)
  run('vibe-dict.mjs', ['init'], undefined, project)
  const stats = JSON.parse(cli('stats', '--json'))
  assert.equal(stats.total, effects.length)
  assert.equal(stats.allowed, effects.length)
  assert.equal(stats.favorites, 0)
  assert.equal(stats.preferencesFile, projectFile)

  const full = cli('prompt')
  const compact = cli('prompt', '--compact')
  const prompt = args => {
    const response = mcp('get_design_system_prompt', args)
    assert.ok(!response.isError, response.content[0].text)
    return response.content[0].text
  }
  assert.equal(prompt({ format: 'compact' }), compact)
  assert.equal(prompt({ format: 'full' }), prompt({}))
  assert.ok(full.includes(effects.at(-1).slug) && prompt({}).includes(effects.at(-1).slug))
  assert.equal(mcp('get_design_system_prompt', { format: 'typo' }).isError, true)
  assert.match(cli('export-skill'), /vibe-dict prompt --compact/)
  const [preferred, banned] = effects
  const projectRules = JSON.stringify({ favorites: [banned.slug, preferred.id], deleted: [banned.id] })
  const emptyLibrary = read(projectFile)
  fs.writeFileSync(projectFile, projectRules)
  assert.equal(cli('prompt', '--compact'), galleryRules)
  assert.equal(prompt({ format: 'compact' }), galleryRules)
  assert.equal(read(projectFile), projectRules)
  fs.writeFileSync(projectFile, emptyLibrary)
  console.log(`Gallery, installed CLI and MCP compact rules match. Empty curation: ${Buffer.byteLength(compact)} compact vs ${Buffer.byteLength(full)} full CLI bytes.`)

  const cliList = (...args) => JSON.parse(cli('list', '--json', ...args))
  const mcpRows = (name, args) => {
    const reply = mcp(name, args)
    assert.ok(!reply.isError, reply.content[0].text)
    return JSON.parse(reply.content[0].text)
  }
  // Read the full pipe, including the final record and closing JSON delimiters.
  checkDependencyFilter({ effects, installedSnippets, nested, cliList, mcpRows, mcp })
  assert.deepEqual(cliList(), effects.map((asset) => ({ ...asset, favorite: false })))
  const ids = (rows) => rows.map(({ id }) => id)
  for (const dimension of ['brand', 'category', 'tag']) {
    const report = cliList('--count-by', dimension)
    assert.deepEqual(mcpRows('list_assets', { countBy: dimension, status: 'allowed' }), report)
    const labels = effects.map(asset => dimension === 'category' ? [asset.category] : asset[dimension + 's'] ?? [])
    const spellings = labels.flat().map(value => value.trim()).filter(Boolean)
    const keys = [...new Set(spellings.map(value => value.toLowerCase()))].sort()
    const values = keys.map(key => ({
      value: spellings.find(value => value.toLowerCase() === key),
      count: labels.filter(row => row.some(value => value.trim().toLowerCase() === key)).length,
    }))
      .sort((a, b) => b.count - a.count)
    assert.deepEqual(report, { countBy: dimension, totalAssets: effects.length, totalValues: keys.length,
      withoutValue: labels.filter(row => !row.some(value => value.trim())).length, values })
    assert.deepEqual(cliList('--count-by', dimension, '--offset', '1', '--limit', '3'), { ...report, values: values.slice(1, 4) })
    assert.deepEqual(mcpRows('list_assets', { countBy: dimension, offset: keys.length }), { ...report, values: [] })
  }
  const brandCounts = mcpRows('list_assets', { countBy: 'brand' })
  console.log(`MCP brand discovery for ${effects.length} assets: ${Buffer.byteLength(JSON.stringify(brandCounts))} response-text bytes vs ${Buffer.byteLength(JSON.stringify(mcpRows('list_assets', {})))} for full listings.`)
  const filtered = cliList('--category', 'big-tech-authentic', '--search', '苹果 滑块', '--count-by', 'tag')
  const search = { category: 'big-tech-authentic', query: '苹果 滑块', status: 'allowed' }
  assert.ok(filtered.totalAssets > 0 && filtered.values.length > 0)
  assert.deepEqual(mcpRows('search_assets', { ...search, countBy: 'tag' }), filtered)
  for (const { value, count } of filtered.values) {
    assert.equal(mcpRows('search_assets', { ...search, tag: value }).length, count)
  }
  assert.equal(cliList('--search', 'no-such-control', '--count-by', 'tag').totalAssets, 0)
  assert.throws(() => cliList('--count-by'), /--count-by/)
  assert.throws(() => cliList('--count-by', 'slug'), /brand、category 或 tag/)
  assert.equal(mcp('list_assets', { countBy: 'slug' }).isError, true)
  const appleIds = ids(effects.filter((asset) => asset.brands?.includes('apple')))
  const page = { offset: 2, limit: 5 }
  assert.deepEqual(ids(cliList('--brand', 'APPLE', '--offset', '2', '--limit', '5')), appleIds.slice(2, 7))
  assert.deepEqual(ids(mcpRows('list_assets', { brand: 'APPLE', ...page })), appleIds.slice(2, 7))
  assert.deepEqual(cliList('--offset', String(effects.length)), [])
  assert.deepEqual(ids(cliList('--offset', '3')), ids(effects.slice(3)))
  const buttons = cliList('--search', 'button')
  assert.equal(buttons[0].slug, 'button')
  const fields = ['vibePrompt', 'slug', 'aliases']
  const projected = buttons.slice(2, 7).map(({ vibePrompt, slug, aliases = [] }) => ({ vibePrompt, slug, aliases }))
  assert.deepEqual(JSON.parse(cli('list', '--search', 'button', '--offset', '2', '--limit', '5', '--fields', fields.join(', '))), projected)
  const found = mcpRows('search_assets', { query: 'button', ...page, fields })
  assert.deepEqual(found, projected)
  assert.deepEqual(Object.keys(found[0]), fields)
  for (const invalid of [null, [], 'slug', ['slug', 'slug'], ['code'], ['__proto__']]) {
    assert.equal(mcp('list_assets', { fields: invalid, offset: effects.length }).isError, true)
  }
  assert.throws(() => cliList('--fields', 'slug,'), /distinct fields/)
  assert.throws(() => cliList('--fields'), /--fields/)
  assert.throws(() => cliList('--count-by', 'tag', '--fields', 'slug'), /countBy/)
  assert.equal(mcp('list_assets', { countBy: 'tag', fields }).isError, true)
  assert.deepEqual(ids(mcpRows('search_assets', { query: 'ＢＵＴＴＯＮ', ...page })), ids(buttons.slice(2, 7)))
  assert.equal(cliList('--search', 'button', '--brand', 'linear', '--limit', '1')[0].slug, 'magnetic-button')
  const searchIds = ids(cliList('--search', 'case-apple-'))
  assert.ok(searchIds.length > page.offset)
  assert.deepEqual(ids(mcpRows('search_assets', { query: 'CASE-APPLE-', ...page })), searchIds.slice(2, 7))
  assert.deepEqual(cliList('--search', slug).map((asset) => asset.slug), [slug])
  for (const query of ['  SLIDER　Apple  ', '苹果 滑块', '＃０４０３', 'system-controls 亮度', 'center case apple control']) {
    const rows = cliList('--search', query)
    assert.ok(rows.some(asset => asset.slug === slug), `Missing Control Center for ${query}`)
    assert.deepEqual(ids(mcpRows('search_assets', { query })), ids(rows))
    assert.deepEqual(ids(mcpRows('search_assets', { query, offset: 1, limit: 2 })), ids(rows.slice(1, 3)))
  }
  assert.deepEqual(cliList('--search', '#0403').map(a => a.slug), [slug])
  assert.deepEqual(cliList('--search', 'apple no-such-control'), [])
  assert.deepEqual(cliList('--search', '苹果 滑块', '--brand', 'figma'), [])
  for (const args of [['--limit', '0'], ['--offset=-1'], ['--limit', '1.5']]) {
    assert.throws(() => cliList(...args), /需要大于或等于/)
  }
  assert.throws(() => cliList('--offset'), /--offset/)
  assert.throws(() => cliList('--offset', '-1'), /--offset/)
  assert.equal(mcp('list_assets', { offset: -1 }).isError, true)
  assert.equal(mcp('search_assets', { query: slug, limit: 0 }).isError, true)
  checkSourcePages(mcp, installedSnippets)
  const snippet = readJson(path.join(snippetsDir, fixture))
  const code = snippet.code
  const outputDir = path.join(nested, 'export')
  const dest = path.join(outputDir, 'CaseAppleControlCenter.tsx')
  const add = (...args) => JSON.parse(cli('add', slug, '--out', outputDir, '--json', ...args))
  const plan = add('--dry-run')
  assert.deepEqual(plan, {
    slug, dryRun: true, destination: dest, action: 'create', componentName: snippet.componentName,
    notices: [{ file: 'licenses/vibe-dictionary-MIT.txt', action: 'create' }],
    importStatement: "import { AppleControlCenter } from './CaseAppleControlCenter'", dependencies: snippet.dependencies,
  })
  assert.ok(!fs.existsSync(outputDir), 'Preview created a directory')
  assert.deepEqual(add(), { ...plan, dryRun: false })
  assert.equal(read(dest), code)
  fs.utimesSync(dest, 1, 1)
  assert.equal(add('--force').action, 'skip')
  assert.equal(fs.statSync(dest).mtimeMs, 1000, 'Identical source was rewritten')
  fs.writeFileSync(dest, '// local edits')
  for (const flags of [[], ['--dry-run']]) {
    assert.throws(() => add(...flags), error => error.status === 1 && JSON.parse(error.stdout).action === 'conflict')
    assert.equal(read(dest), '// local edits')
  }
  assert.equal(add('--force', '--dry-run').action, 'replace')
  assert.equal(read(dest), '// local edits')
  assert.equal(add('--force').action, 'replace')
  assert.equal(read(dest), code)
  assert.deepEqual(fs.readdirSync(outputDir).sort(), [path.basename(dest), 'licenses'])
  const noticesDir = path.join(outputDir, 'licenses')
  fs.rmSync(noticesDir, { recursive: true })
  fs.symlinkSync(project, noticesDir, 'junction')
  assert.throws(() => add('--force'), error => error.status === 1 && /普通目录/.test(JSON.parse(error.stdout).error))
  assert.ok(!fs.existsSync(path.join(project, 'vibe-dictionary-MIT.txt')))
  fs.unlinkSync(noticesDir)
  assert.deepEqual(add().notices, plan.notices)
  const noticeFile = path.join(outputDir, plan.notices[0].file)
  fs.writeFileSync(noticeFile, 'edited notice')
  assert.throws(add, error => {
    const report = JSON.parse(error.stdout)
    return error.status === 1 && report.action === 'conflict' && report.sourceAction === 'skip'
      && report.notices[0].action === 'conflict'
  })
  assert.equal(read(noticeFile), 'edited notice')
  assert.equal(add('--force').action, 'skip')
  assert.equal(read(noticeFile), read(path.join(root, 'LICENSE')))
  fs.unlinkSync(dest)
  fs.symlinkSync(projectFile, dest)
  const beforeLink = read(projectFile)
  assert.throws(() => add('--force'), error => error.status === 1 && /普通文件/.test(JSON.parse(error.stdout).error))
  assert.equal(read(projectFile), beforeLink)
  assert.ok(fs.lstatSync(dest).isSymbolicLink())
  console.log('Installed CLI passed component preview, import, repeat install, conflict and explicit replacement checks.')

  const messages = [
    { id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'verify', version: '1' } } },
    { method: 'notifications/initialized' },
    { id: 2, method: 'tools/list' },
    { id: 3, method: 'tools/call', params: { name: 'get_asset_code', arguments: { slug } } },
    { id: 4, method: 'tools/call', params: { name: 'toggle_favorite', arguments: { slug } } },
  ]
  const input = messages.map((msg) => JSON.stringify({ jsonrpc: '2.0', ...msg })).join('\n') + '\n'
  const replies = run('vibe-dict-mcp.mjs', [], input).trim().split('\n').map((line) => JSON.parse(line))
  assert.deepEqual(replies.map((msg) => msg.id), [1, 2, 3, 4])
  for (const msg of replies) {
    assert.ok(msg.jsonrpc === '2.0' && msg.result && !msg.result.isError, `MCP request ${msg.id} failed`)
  }
  const [hello, list, source, favorite] = replies.map((msg) => msg.result)
  assert.equal(hello.protocolVersion, '2025-03-26')
  assert.deepEqual(hello.capabilities.resources, {})
  assert.deepEqual(hello.capabilities.prompts, {})
  assert.deepEqual(hello.capabilities.completions, {})
  assert.ok(list.tools.some((tool) => tool.name === 'get_asset_code'))
  assert.equal(list.tools.find(tool => tool.name === 'get_asset_details').annotations.readOnlyHint, true)
  const batch = list.tools.find(tool => tool.name === 'curate_assets')
  assert.equal(batch.annotations.idempotentHint, true)
  assert.deepEqual(batch.inputSchema.properties.changes.items.required, ['slug', 'to'])
  assert.ok(JSON.parse(source.content[0].text).code === code, `MCP source mismatch: ${slug}`)
  assert.equal(JSON.parse(favorite.content[0].text).favorite, true)
  assert.equal(JSON.parse(cli('show', slug)).favorite, true, 'CLI did not see the MCP favorite')
  assert.deepEqual(cliList('--count-by', 'brand', '--favorites'), mcpRows('list_assets', { countBy: 'brand', status: 'favorite' }))
  assert.equal(cliList('--count-by', 'brand', '--favorites').totalAssets, 1)
  assert.deepEqual(cliList('--favorites', '--fields', 'slug,status,favorite'), [{ slug, status: 'favorite', favorite: true }])
  const id = effects.find(asset => asset.slug === slug).id
  const imported = JSON.stringify({ version: 1, favorites: [id], deleted: [slug], label: 'Studio' })
  fs.writeFileSync(projectFile, imported)
  run('vibe-dict.mjs', ['init'], undefined, project)
  assert.equal(read(projectFile), imported, 'init changed an existing library')
  assert.equal(JSON.parse(cli('show', slug)).favorite, false)
  assert.equal(JSON.parse(cli('show', slug)).deleted, true)
  assert.deepEqual(cliList('--search', slug), [])
  assert.deepEqual(cliList('--search', slug, '--fields', 'slug'), [])
  assert.deepEqual(mcpRows('search_assets', { query: slug, fields: ['favorite', 'status'] }), [{ favorite: false, status: 'deleted' }])
  const appleDependencies = readJson(path.join(installedSnippets, fixture)).dependencies
  assert.deepEqual(mcpRows('search_assets', { query: slug, status: 'allowed', availableDependencies: appleDependencies }), [])
  assert.equal(mcpRows('search_assets', { query: slug, status: 'deleted', availableDependencies: appleDependencies })[0].slug, slug)
  assert.equal(cliList('--search', slug, '--count-by', 'brand').totalAssets, 0)
  assert.deepEqual(mcpRows('search_assets', { query: slug, status: 'deleted', countBy: 'brand' }).values, [{ value: 'apple', count: 1 }])
  assert.deepEqual(cliList('--search', 'apple #403'), [])
  assert.equal(mcpRows('search_assets', { query: 'apple #403' })[0].status, 'deleted')
  assert.equal(mcpRows('search_assets', { query: slug })[0].status, 'deleted')
  const appleAllowed = mcpRows('search_assets', { query: 'apple' }).filter(row => row.status !== 'deleted')
  assert.deepEqual(mcpRows('search_assets', { query: 'apple', status: 'allowed', ...page }), appleAllowed.slice(page.offset, page.offset + page.limit))
  assert.deepEqual(mcpRows('search_assets', { query: slug, status: 'allowed' }), [])
  assert.equal(mcpRows('search_assets', { query: slug, status: 'deleted' })[0].slug, slug)
  assert.deepEqual(ids(mcpRows('list_assets', { status: 'allowed' })), ids(effects.filter((asset) => asset.id !== id)))
  assert.throws(() => cli('add', slug, '--out', 'blocked', '--force'), /已被用户拉黑/)
  assert.ok(!fs.existsSync(path.join(nested, 'blocked')))
  cli('restore', slug)
  assert.equal(JSON.parse(mcp('get_asset_code', { slug }).content[0].text).status, 'allowed')
  assert.equal(readJson(projectFile).label, 'Studio')

  const beforeLock = read(projectFile)
  fs.writeFileSync(projectFile + '.lock', '')
  assert.throws(() => cli('delete', slug), /Curation is locked/)
  assert.match(mcp('toggle_favorite', { slug }).content[0].text, /Curation is locked/)
  assert.equal(read(projectFile), beforeLock)
  fs.unlinkSync(projectFile + '.lock')

  for (const invalid of ['{', '{"favorites": []}']) {
    fs.writeFileSync(projectFile, invalid)
    assert.throws(() => cli('favorite', slug), /Invalid JSON|must be an array/)
    assert.equal(mcp('ban_asset', { slug }).isError, true)
    assert.equal(read(projectFile), invalid)
  }
  const customFile = path.join(project, 'client.json')
  assert.throws(() => run('vibe-dict.mjs', ['stats'], undefined, nested, customFile), /Run vibe-dict init/)
  run('vibe-dict.mjs', ['init'], undefined, nested, customFile)
  assert.equal(JSON.parse(mcp('toggle_favorite', { slug }, customFile).content[0].text).favorite, true)
  assert.equal(readJson(customFile).favorites[0], id)
  const pinned = JSON.parse(run('vibe-dict.mjs', ['stats', '--json'], undefined, nested, checkoutFile))
  assert.equal(pinned.preferencesFile, checkoutFile)
  assert.equal(JSON.parse(mcp('get_asset_code', { slug }, checkoutFile).content[0].text).status, 'favorite')
  assert.equal(read(checkoutFile), defaults, 'Project commands modified the checkout library')

  fs.writeFileSync(projectFile, imported)
  const healthy = JSON.parse(cli('doctor', '--json'))
  assert.equal(healthy.ok, true)
  assert.deepEqual(healthy.issues, [])
  assert.equal(healthy.assets, effects.length)
  assert.equal(healthy.validSnippets, effects.length)
  assert.equal(healthy.preferencesFile, projectFile)
  assert.match(cli('doctor'), /检查通过/)
  const pinnedDoctor = JSON.parse(run('vibe-dict.mjs', ['doctor', '--json'], undefined, nested, checkoutFile))
  assert.equal(pinnedDoctor.preferencesFile, checkoutFile)

  function failedDoctor() {
    try {
      cli('doctor', '--json')
    } catch (error) {
      assert.equal(error.status, 1)
      const report = JSON.parse(error.stdout)
      assert.equal(report.ok, false)
      return report
    }
    assert.fail('doctor accepted a damaged installation')
  }
  const integrityFile = path.join(checkout, 'src/data/asset-integrity.json')
  const originalIntegrity = read(integrityFile)
  const checksums = JSON.parse(originalIntegrity)
  delete checksums['LICENSE']
  for (const invalid of [null, '{', JSON.stringify(checksums), JSON.stringify({ ...checksums, LICENSE: 'invalid' })]) {
    if (invalid === null) fs.unlinkSync(integrityFile)
    else fs.writeFileSync(integrityFile, invalid)
    const report = failedDoctor()
    assert.equal(report.validSnippets, 0)
    assert.deepEqual(report.issues.map(issue => issue.path), [integrityFile])
  }
  fs.writeFileSync(integrityFile, originalIntegrity)
  const appleFile = path.join(installedSnippets, 'case-apple-control-center.json')
  const tokenFile = path.join(installedSnippets, 'token-input.json')
  const boardNotice = path.join(checkout, 'src/boardui/LICENSE')
  const apacheNotice = path.join(checkout, 'src/boardui/components/base/token-input/LICENSE')
  const originals = [appleFile, tokenFile, boardNotice, apacheNotice].map(file => [file, read(file)])
  fs.writeFileSync(appleFile, JSON.stringify({ ...readJson(appleFile), code: 'export function AppleControlCenter() { return null }' }, null, 2) + '\n')
  fs.writeFileSync(tokenFile, JSON.stringify({ ...readJson(tokenFile), componentName: 'OtherExport' }, null, 2) + '\n')
  fs.appendFileSync(boardNotice, '\nEdited notice\n')
  fs.unlinkSync(apacheNotice)
  const mismatch = failedDoctor()
  assert.equal(mismatch.validSnippets, effects.length - 2)
  assert.deepEqual(mismatch.issues.map(issue => issue.path).sort(), originals.map(([file]) => file).sort())
  assert.ok(mismatch.issues.filter(issue => issue.path !== apacheNotice).every(issue => issue.message.includes('SHA-256')))
  for (const [file, original] of originals) fs.writeFileSync(file, original)
  assert.deepEqual(JSON.parse(cli('doctor', '--json')), healthy)
  console.log(`Offline doctor verified ${effects.length} snippet checksums and all three notices, detected edited source, metadata and notices, and passed after restoration.`)
  const foreignLibrary = JSON.stringify({ favorites: ['retired-demo'], deleted: [999999] })
  const indexFile = path.join(checkout, 'src/data/snippet-dependencies.json')
  const originalIndex = read(indexFile)
  fs.writeFileSync(indexFile, '[]')
  assert.deepEqual(failedDoctor().issues.map(issue => issue.path), [indexFile])
  fs.writeFileSync(indexFile, originalIndex)
  fs.writeFileSync(projectFile, foreignLibrary)
  const foreign = failedDoctor()
  assert.deepEqual(foreign.issues.map(issue => issue.message), [
    'Unknown asset in favorites: retired-demo', 'Unknown asset in deleted: 999999',
  ])
  assert.equal(read(projectFile), foreignLibrary)
  const [missing, malformed, empty, mislabeled] = effects.map(asset => path.join(installedSnippets, asset.slug + '.json'))
  fs.unlinkSync(missing)
  fs.writeFileSync(malformed, '{')
  fs.writeFileSync(empty, JSON.stringify({ ...readJson(empty), code: ' ' }))
  fs.writeFileSync(mislabeled, JSON.stringify({ ...readJson(mislabeled), slug: 'other' }))
  const orphan = path.join(installedSnippets, 'orphan-test.json')
  fs.copyFileSync(path.join(installedSnippets, fixture), orphan)
  fs.writeFileSync(projectFile, 'broken')
  const damaged = failedDoctor()
  assert.equal(damaged.validSnippets, effects.length - 4)
  assert.deepEqual(damaged.issues.map(issue => issue.path).sort(), [missing, malformed, empty, mislabeled, orphan, projectFile].sort())
  assert.equal(read(projectFile), 'broken')
  assert.equal(read(malformed), '{')
  assert.ok(!fs.existsSync(missing))

  const catalogFile = path.join(checkout, 'src/data/catalog.json')
  fs.writeFileSync(catalogFile, JSON.stringify({ effects: [...effects, effects[0]] }))
  const duplicates = failedDoctor().issues.filter(issue => issue.area === 'catalog')
  assert.equal(duplicates.length, 2)
  assert.match(duplicates[0].message, /Duplicate catalog ID/)
  assert.match(duplicates[1].message, /Duplicate catalog slug/)
  fs.unlinkSync(catalogFile)
  const incomplete = failedDoctor()
  assert.equal(incomplete.assets, null)
  assert.ok(incomplete.issues.some(issue => issue.path === catalogFile))
  assert.ok(incomplete.issues.some(issue => issue.path === projectFile))
  console.log('CLI doctor located the active library and reported damaged files without changing them.')
  return archiveFile
}

function checkDamagedExportInputs(installedSnippets, slug, exercise) {
  const checkout = path.resolve(installedSnippets, '../..')
  const snippet = `public/snippets/${slug}.json`
  const changed = { ...readJson(path.join(checkout, snippet)), componentName: 'IncorrectExport' }
  for (const [file, contents] of [
    [snippet, JSON.stringify(changed)],
    ['src/boardui/components/base/token-input/LICENSE', 'Edited Apache notice'],
  ]) {
    const target = path.join(checkout, file)
    const original = fs.readFileSync(target)
    try {
      fs.writeFileSync(target, contents)
      exercise(operation => assert.throws(operation, error => {
        assert.equal(error.status, 1)
        const { error: message } = JSON.parse(error.stdout)
        assert.ok(message.includes(file) && message.includes('SHA-256'), message)
        return true
      }))
    } finally {
      fs.writeFileSync(target, original)
    }
  }
}

function checkShadcnExport({ project, nested, run, installedSnippets }) {
  const preferences = path.join(project, 'shadcn-selection.json')
  const directory = path.join(project, 'shadcn exports')
  const file = name => path.join(directory, name + '.json')
  const select = (favorites, deleted = []) => fs.writeFileSync(preferences, JSON.stringify({ favorites, deleted }))
  const exportTo = (name, ...flags) => JSON.parse(run('vibe-dict.mjs', ['export-shadcn', file(name), ...flags, '--json'], undefined, nested, preferences))
  const registryDir = path.join(project, 'team registries')
  const registry = (name, ...flags) => JSON.parse(run('vibe-dict.mjs', [
    'export-shadcn', path.join(registryDir, name), '--registry', ...flags, '--json',
  ], undefined, nested, preferences))
  function expectDrift(check, issues) {
    assert.throws(check, error => {
      assert.equal(error.status, 1)
      const report = JSON.parse(error.stdout)
      assert.equal(report.ok, false)
      assert.deepEqual(report.issues, issues)
      return true
    })
  }
  const fails = (name, message) => assert.throws(() => exportTo(name), error =>
    error.status === 1 && message.test(JSON.parse(error.stdout).error))

  const apple = 'case-apple-control-center'
  select(['token-input', apple], ['token-input'])
  const curated = registry('mixed')
  assert.equal(curated.components, 1)
  assert.equal(curated.indexFile, path.join(curated.destination, 'registry.json'))
  assert.deepEqual(fs.readdirSync(curated.destination).sort(), [apple + '.json', 'registry.json'])
  assert.deepEqual(readJson(curated.indexFile).items.map(item => item.name), [apple])
  const appleFile = path.join(curated.destination, apple + '.json')
  const curatedApple = read(appleFile)
  exportTo('Apple')
  const mixed = readJson(file('Apple'))
  assert.deepEqual(mixed.files.map(f => f.path), ['vibe/CaseAppleControlCenter.tsx', 'vibe/licenses/vibe-dictionary-MIT.txt'])
  assert.deepEqual(mixed.dependencies, ['lucide-react@' + readJson(path.join(root, 'package.json')).devDependencies['lucide-react']])
  const original = read(file('Apple'))
  fails('Apple', /已存在/)
  assert.equal(read(file('Apple')), original)

  select(effects.map(asset => asset.id).reverse())
  assert.throws(() => registry('mixed'), error => error.status === 1 && /已存在/.test(JSON.parse(error.stdout).error))
  assert.equal(read(appleFile), curatedApple)
  const full = registry('all')
  assert.equal(full.components, effects.length)
  const index = readJson(full.indexFile)
  assert.deepEqual(index.items.map(item => item.name), effects.map(asset => asset.slug))
  assert.deepEqual(fs.readdirSync(full.destination).sort(), ['registry.json', ...effects.map(a => a.slug + '.json')].sort())
  const report = exportTo('All')
  assert.deepEqual(registry('all', '--check'), { ...full, ok: true, issues: [] })
  assert.deepEqual(exportTo('All', '--check'), { ...report, ok: true, issues: [] })
  const block = readJson(file('All'))
  assert.equal(block.$schema, 'https://ui.shadcn.com/schema/registry-item.json')
  assert.equal(block.type, 'registry:block')
  assert.equal(report.components, effects.length)
  const packages = readJson(path.join(root, 'package.json')).devDependencies
  const dependencies = new Set()
  for (const [position, { slug }] of effects.entries()) {
    const snippet = readJson(path.join(installedSnippets, slug + '.json'))
    const componentPath = 'vibe/' + componentBasename(slug) + '.tsx'
    assert.deepEqual(block.files[position], {
      type: 'registry:component', path: componentPath, target: '@components/' + componentPath, content: snippet.code,
    })
    const entry = index.items[position]
    const item = readJson(path.join(full.destination, slug + '.json'))
    assert.ok(!Object.hasOwn(entry, 'files'))
    assert.deepEqual(item, {
      $schema: block.$schema, ...entry,
      files: [block.files[position], ...block.files.slice(effects.length).filter(f =>
        f.path.endsWith('/vibe-dictionary-MIT.txt') ||
        (snippet.sourceType === 'boardui' && f.path.endsWith('/BoardUI-MIT.txt')) ||
        (slug === 'token-input' && f.path.endsWith('/token-input-Apache-2.0.txt')))],
      dependencies: snippet.dependencies.filter(dep => !['react', 'react-dom', 'tailwindcss'].includes(dep)).map(dep => dep + '@' + packages[dep]),
      docs: `Import the named export ${snippet.componentName} from ${componentPath} under your components alias.`,
    }, slug)
    assert.ok(block.docs.includes(snippet.componentName + ' from ' + componentPath))
    for (const dep of snippet.dependencies) {
      if (!['react', 'react-dom', 'tailwindcss'].includes(dep)) dependencies.add(dep + '@' + packages[dep])
    }
  }
  assert.deepEqual(block.dependencies, [...dependencies].sort())
  assert.deepEqual(report.dependencies, block.dependencies)
  const notices = block.files.slice(effects.length)
  assert.deepEqual(notices.map(f => f.content), [
    read(path.join(root, 'LICENSE')), read(path.join(root, 'src/boardui/LICENSE')),
    read(path.join(root, 'src/boardui/components/base/token-input/LICENSE')),
  ])
  assert.equal(new Set(block.files.map(f => f.target)).size, block.files.length)
  assert.ok(notices.every(f => f.type === 'registry:file' && f.target === '@components/' + f.path))

  select([apple], [apple])
  fails('Empty', /favorite/)
  expectDrift(() => exportTo('Apple', '--check'), [{ file: 'Apple.json', issue: 'unexpected' }])
  assert.equal(exportTo('Empty', '--check').ok, true)
  const empty = registry('empty')
  assert.deepEqual(readJson(empty.indexFile).items, [])
  assert.deepEqual(fs.readdirSync(empty.destination), ['registry.json'])
  assert.equal(registry('empty', '--check').ok, true)
  // The index is current, but yesterday's now-banned item is still directly installable.
  fs.copyFileSync(empty.indexFile, curated.indexFile)
  fs.utimesSync(appleFile, 1, 1)
  expectDrift(() => registry('mixed', '--check'), [{ file: apple + '.json', issue: 'unexpected' }])
  assert.equal(read(appleFile), curatedApple)
  assert.equal(fs.statSync(appleFile).mtimeMs, 1000)

  select([apple, 'token-input'])
  fs.unlinkSync(appleFile)
  fs.symlinkSync(file('Apple'), appleFile)
  expectDrift(() => registry('mixed', '--check'), [
    { file: apple + '.json', issue: 'wrong-type' }, { file: 'registry.json', issue: 'different' },
    { file: 'token-input.json', issue: 'missing' },
  ])
  expectDrift(() => registry('absent/tree', '--check'), [{ file: '.', issue: 'missing' }])
  assert.equal(fs.existsSync(path.join(registryDir, 'absent')), false)
  fs.symlinkSync(full.destination, path.join(registryDir, 'linked'))
  expectDrift(() => registry('linked', '--check'), [{ file: '.', issue: 'wrong-type' }])
  fs.unlinkSync(path.join(registryDir, 'linked'))
  expectDrift(() => exportTo('Apple', '--check'), [{ file: 'Apple.json', issue: 'different' }])
  expectDrift(() => exportTo('absent/Block', '--check'), [{ file: 'Block.json', issue: 'missing' }])
  assert.equal(read(file('Apple')), original)
  assert.ok(fs.lstatSync(appleFile).isSymbolicLink())
  select(['unknown-future-slug'])
  fails('Unknown', /doctor/)
  assert.throws(() => registry('unknown'), error => error.status === 1 && /doctor/.test(JSON.parse(error.stdout).error))
  select([apple, 'token-input'])
  checkDamagedExportInputs(installedSnippets, 'token-input', rejects => {
    rejects(() => exportTo('Incomplete'))
    rejects(() => exportTo('All', '--check'))
    rejects(() => registry('incomplete'))
    rejects(() => registry('all', '--check'))
  })
  assert.deepEqual(fs.readdirSync(directory).sort(), ['All.json', 'Apple.json'])
  assert.deepEqual(fs.readdirSync(registryDir).sort(), ['all', 'empty', 'mixed'])
  console.log(`Verified ${effects.length} individual shadcn registry exports, mixed bans, empty selection and failed export cleanup.`)
  console.log('Offline shadcn checks verified full block and registry bytes and detected a banned item behind an up-to-date index.')
  console.log(`Offline shadcn block matched ${effects.length} TSX files, ${dependencies.size} dependency ranges and ${notices.length} distinct notices.`)
}

async function checkExportKit({ project, nested, run, installedSnippets, galleryRules }) {
  const prefs = path.join(project, 'kit-selection.json')
  const output = path.join(project, 'Design kits')
  const kit = name => path.join(output, name)
  const exportTo = (name, ...flags) => JSON.parse(run('vibe-dict.mjs', ['export-kit', kit(name), ...flags, '--json'], undefined, nested, prefs))
  const check = (name, ...flags) => exportTo(name, '--check', ...flags)
  const verifyReceived = (name, flags = [], input) => JSON.parse(run('vibe-dict.mjs', ['verify-kit', kit(name), '--json', ...flags], input, nested, prefs))
  function drift(name, flags = []) {
    let issues
    assert.throws(() => check(name, ...flags), error => {
      assert.equal(error.status, 1)
      const report = JSON.parse(error.stdout)
      assert.equal(report.ok, false)
      issues = report.issues
      return true
    })
    return issues
  }
  const setSelection = (favorites, deleted) => fs.writeFileSync(prefs, JSON.stringify({ favorites, deleted, label: 'private' }))
  const [favorite, banned] = effects
  setSelection([favorite.slug, banned.slug], [banned.id])
  const original = read(prefs)
  const mixed = exportTo('Mixed')
  assert.equal(read(prefs), original)
  assert.equal(mixed.components, 1)
  assert.equal(mixed.banned, 1)
  assert.equal(read(kit('Mixed/AGENTS.md')), galleryRules)
  assert.equal(run('vibe-dict.mjs', ['prompt', '--compact'], undefined, kit('Mixed')), galleryRules)
  assert.deepEqual(readJson(kit('Mixed/vibe-library.json')), { version: 1, favorites: [favorite.id], deleted: [banned.id] })
  const componentFile = componentBasename(favorite.slug) + '.tsx'
  assert.deepEqual(fs.readdirSync(kit('Mixed/components')), [componentFile])
  assert.throws(() => exportTo('Mixed'), error => error.status === 1 && /已存在/.test(JSON.parse(error.stdout).error))
  assert.equal(read(kit('Mixed/components/' + componentFile)), readJson(path.join(installedSnippets, favorite.slug + '.json')).code)

  assert.deepEqual(check('Mixed'), { ...mixed, preferencesFile: prefs, ok: true, issues: [] })
  assert.deepEqual(drift('Absent/kit'), [{ file: '.', issue: 'missing' }])
  assert.ok(!fs.existsSync(kit('Absent')))
  const rootLink = kit('Linked')
  fs.symlinkSync(kit('Mixed'), rootLink, 'junction')
  assert.deepEqual(drift('Linked'), [{ file: '.', issue: 'wrong-type' }])
  assert.throws(() => verifyReceived('Linked'), error => error.status === 1 && JSON.parse(error.stdout).error.includes('Linked'))
  fs.unlinkSync(rootLink)

  // A missing favorite, modified manifest, stale notice and linked directory
  // must be visible together, even when the remaining TSX files are pristine.
  const damaged = kit('Damaged')
  fs.cpSync(kit('Mixed'), damaged, { recursive: true })
  fs.unlinkSync(path.join(damaged, 'components', componentFile))
  fs.writeFileSync(path.join(damaged, 'manifest.json'), '{}')
  fs.writeFileSync(path.join(damaged, 'components/Other.tsx'), '')
  fs.rmSync(path.join(damaged, 'licenses'), { recursive: true })
  fs.symlinkSync(kit('Mixed/licenses'), path.join(damaged, 'licenses'), 'junction')
  fs.unlinkSync(path.join(damaged, 'LICENSE'))
  fs.symlinkSync(kit('Mixed/LICENSE'), path.join(damaged, 'LICENSE'))
  fs.utimesSync(path.join(damaged, 'manifest.json'), 1, 1)
  assert.deepEqual(drift('Damaged'), [
    { file: 'LICENSE', issue: 'wrong-type' },
    { file: 'components/' + componentFile, issue: 'missing' },
    { file: 'components/Other.tsx', issue: 'unexpected' },
    { file: 'licenses', issue: 'wrong-type' },
    { file: 'manifest.json', issue: 'different' },
  ].sort((a, b) => a.file < b.file ? -1 : 1))
  assert.equal(read(path.join(damaged, 'manifest.json')), '{}')
  assert.equal(fs.statSync(path.join(damaged, 'manifest.json')).mtimeMs, 1000)
  assert.throws(() => verifyReceived('Damaged'), error => error.status === 1 && JSON.parse(error.stdout).error.includes('manifest.json'))
  const damagedManifest = readJson(kit('Mixed/manifest.json'))
  damagedManifest.components[0].file = '../unrelated.tsx'
  fs.writeFileSync(path.join(damaged, 'manifest.json'), JSON.stringify(damagedManifest))
  assert.throws(() => verifyReceived('Damaged'), error => {
    assert.equal(error.status, 1)
    assert.deepEqual(JSON.parse(error.stdout).issues, drift('Damaged'))
    return true
  })
  fs.unlinkSync(path.join(damaged, 'vibe-library.json'))
  fs.symlinkSync(kit('Mixed/vibe-library.json'), path.join(damaged, 'vibe-library.json'))
  assert.throws(() => verifyReceived('Damaged'), error => error.status === 1 && JSON.parse(error.stdout).error.includes('vibe-library.json'))
  assert.equal(read(prefs), original)
  fs.rmSync(damaged, { recursive: true })

  setSelection([], [favorite.slug])
  assert.deepEqual(drift('Mixed'), [
    { file: 'AGENTS.md', issue: 'different' },
    { file: 'components/' + componentFile, issue: 'unexpected' },
    { file: 'manifest.json', issue: 'different' },
    { file: 'vibe-library.json', issue: 'different' },
  ])
  setSelection(effects.map(asset => asset.slug).reverse(), [])
  const all = exportTo('All')
  assert.deepEqual(check('All'), { ...all, preferencesFile: prefs, ok: true, issues: [] })
  const manifest = readJson(kit('All/manifest.json'))
  assert.equal(all.components, effects.length)
  assert.equal(fs.readdirSync(kit('All/components')).length, effects.length)
  assert.deepEqual(manifest.components.map(item => item.slug), effects.map(asset => asset.slug))
  for (const item of manifest.components) {
    const snippet = readJson(path.join(installedSnippets, item.slug + '.json'))
    assert.deepEqual(fs.readFileSync(kit('All/' + item.file)), Buffer.from(snippet.code))
    assert.equal(item.componentName, snippet.componentName)
    assert.deepEqual(item.dependencies, snippet.dependencies)
  }
  assert.deepEqual(manifest.dependencies, [...new Set(manifest.components.flatMap(item => item.dependencies))].sort())
  assert.deepEqual(all.dependencies, manifest.dependencies)
  const audit = JSON.parse(run('vibe-dict.mjs', ['audit', '--out', 'components', '--json'], undefined, kit('All')))
  assert.equal(audit.components.length, effects.length)
  assert.ok(audit.ok && audit.components.every(item => item.status === 'favorite'))
  const consumer = path.join(project, 'audit package.json')
  const auditPackages = () => JSON.parse(run('vibe-dict.mjs',
    ['audit', '--out', 'components', '--package-json', consumer, '--json'], undefined, kit('All')))
  const catalogRanges = readJson(path.join(root, 'package.json')).devDependencies
  fs.writeFileSync(consumer, '{"dependencies":{"react":"*","tailwindcss":"*"}}')
  assert.throws(auditPackages, error => {
    assert.equal(error.status, 1)
    const report = JSON.parse(error.stdout)
    const missing = manifest.dependencies.filter(name => !['react', 'tailwindcss'].includes(name))
    assert.deepEqual(report, { ...audit, ok: false, packageJson: consumer, missingDependencies: missing.map(name => ({
      name, catalogRange: catalogRanges[name],
      requiredBy: manifest.components.filter(component => component.dependencies.includes(name)).map(component => component.slug),
    })) })
    return true
  })
  const declared = {}
  const fields = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']
  manifest.dependencies.forEach((name, index) => {
    const field = fields[index % fields.length]
    declared[field] ??= {}
    declared[field][name] = '*'
  })
  fs.writeFileSync(consumer, JSON.stringify(declared))
  assert.deepEqual(auditPackages(), { ...audit, packageJson: consumer, missingDependencies: [] })
  assert.equal(read(consumer), JSON.stringify(declared))
  console.log(`Dependency audit checked ${manifest.dependencies.length} package names across ${audit.components.length} installed components.`)
  for (const [target, source] of [
    ['LICENSE', 'LICENSE'], ['licenses/BoardUI-MIT.txt', 'src/boardui/LICENSE'],
    ['licenses/token-input-Apache-2.0.txt', 'src/boardui/components/base/token-input/LICENSE'],
  ]) assert.equal(read(kit('All/' + target)), read(path.join(root, source)))

  setSelection([], effects.map(asset => asset.id))
  assert.equal(exportTo('Bans only').banned, effects.length)
  assert.ok(check('Bans only').ok)
  assert.deepEqual(fs.readdirSync(kit('Bans only/components')), [])
  assert.deepEqual(readJson(kit('Bans only/manifest.json')).dependencies, [])

  setSelection(['future-asset'], [])
  assert.throws(() => exportTo('Unknown'), error => error.status === 1 && /doctor/.test(JSON.parse(error.stdout).error))
  setSelection([favorite.id, banned.id], [])
  checkDamagedExportInputs(installedSnippets, banned.slug, rejects => {
    rejects(() => exportTo('Interrupted', '--shared-media', '--package'))
    rejects(() => check('All'))
    rejects(() => exportTo('Interrupted.zip', '--zip'))
    rejects(() => exportTo('Interrupted.tgz', '--tarball'))
    assert.deepEqual(fs.readdirSync(output).sort(), ['All', 'Bans only', 'Mixed'])
  })
  setSelection(effects.map(asset => asset.id), effects.map(asset => asset.id))
  assert.equal(exportTo('Shared banned', '--shared-media').mediaFiles, 0)
  assert.ok(!fs.existsSync(kit('Shared banned/media')))
  assert.deepEqual(fs.readdirSync(kit('Shared banned/components')), [])
  setSelection(effects.map(asset => asset.id), [])
  const shared = exportTo('Shared', '--shared-media')
  assert.deepEqual(check('Shared', '--shared-media'), { ...shared, preferencesFile: prefs, ok: true, issues: [] })
  assert.ok(drift('Shared').some(issue => issue.file === 'manifest.json' && issue.issue === 'different'))
  checkSharedMediaAdd({
    kit: kit('Shared'), directory: path.join(project, 'individual components'),
    cli: (...args) => JSON.parse(run('vibe-dict.mjs', [...args, '--json'], undefined, nested, prefs)),
  })
  await checkSharedMedia({
    root, directory: kit('Shared'), report: shared, snippets: installedSnippets,
    audit: () => run('vibe-dict.mjs', ['audit', '--out', 'components', '--json'], undefined, kit('Shared')),
  })
  const mediaIssues = drift('Shared', ['--shared-media']).filter(issue => issue.file.startsWith('media/'))
  assert.deepEqual(mediaIssues.map(item => item.issue).sort(), ['different', 'missing'])
  const complete = exportTo('Package', '--package')
  assert.deepEqual(check('Package', '--package'), { ...complete, preferencesFile: prefs, ok: true, issues: [] })
  const pkg = readJson(kit('Package/package.json'))
  assert.equal(pkg.private, true)
  assert.equal(complete.packageVersion, pkg.version)
  assert.match(pkg.version, /^0\.0\.0-kit-[a-f0-9]{16}$/)
  assert.deepEqual(pkg.exports, {
    ...Object.fromEntries(manifest.components.map(c => ['./' + c.slug, './' + c.file])),
    './tailwind.css': './tailwind.css',
  })
  const ranges = readJson(path.join(root, 'package.json')).devDependencies
  for (const dep of ['react', 'react-dom', 'tailwindcss']) assert.equal(pkg.peerDependencies[dep], ranges[dep])
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), all.dependencies.filter(dep => !(dep in pkg.peerDependencies)))
  for (const [dep, range] of Object.entries(pkg.dependencies)) assert.equal(range, ranges[dep])
  fs.writeFileSync(kit('Package/package.json'), '{}')
  assert.deepEqual(drift('Package', ['--package']), [{ file: 'package.json', issue: 'different' }])
  setSelection(['case-apple-control-center', 'duotone', 'bento-grid'], ['bento-grid'])
  const lazyFlags = ['--lazy', '--shared-media', '--component-styles']
  const sample = exportTo('Installable', ...lazyFlags)
  assert.ok(check('Installable', ...lazyFlags).ok)
  assert.notEqual(complete.packageVersion, sample.packageVersion)
  const tarball = exportTo('Installable.tgz', '--tarball', ...lazyFlags)
  assert.equal(tarball.packageVersion, sample.packageVersion)
  assert.ok(check('Installable.tgz', '--tarball', ...lazyFlags).ok)
  assert.ok(check('Installable.tgz', '--tarball', ...lazyFlags, '--package-name', '@vibe-dictionary/kit').ok)
  assert.deepEqual(drift('Installable', [...lazyFlags, '--package-name', 'studio-controls']),
    [{ file: 'lazy.ts', issue: 'different' }, { file: 'package.json', issue: 'different' }])
  const renamed = exportTo('Controls.zip', '--zip', '--package-name', 'studio-controls', ...lazyFlags)
  assert.equal(renamed.packageName, 'studio-controls')
  assert.notEqual(renamed.packageVersion, sample.packageVersion)
  assert.ok(check('Controls.zip', '--zip', '--package-name', 'studio-controls', ...lazyFlags).ok)
  assert.equal(verifyReceived('Controls.zip').packageVersion, renamed.packageVersion)

  setSelection(['bento-grid'], [])
  const layoutName = ['--package-name', '@studio/layout', '--component-styles']
  const layoutDir = exportTo('Layout', ...layoutName)
  const layoutTar = exportTo('Layout.tgz', '--tarball', ...layoutName)
  assert.equal(verifyReceived('Layout').packageName, '@studio/layout')
  assert.equal(verifyReceived('Mixed').ok, true)
  assert.equal(verifyReceived('Installable').packageVersion, sample.packageVersion)
  assert.ok(check('Layout.tgz', '--tarball', ...layoutName).ok)
  assert.equal(layoutDir.packageVersion, layoutTar.packageVersion)
  assert.equal(readJson(kit('Layout/package.json')).name, '@studio/layout')
  for (const args of [[''], ['../layout'], ['@studio/'], ['Studio'], ['a'.repeat(215)], ['node_modules'],
    ['react'], ['lucide-react'], ['a', '--package-name', 'b']]) {
    assert.throws(() => exportTo('Invalid.tgz', '--tarball', '--package-name', ...args),
      error => error.status === 1 && JSON.parse(error.stdout).error.includes('--package-name'))
    assert.ok(!fs.existsSync(kit('Invalid.tgz')))
  }
  await checkPackageInstall(root, kit('Installable'), path.join(project, 'package-consumer'), tarball.archive, layoutTar.archive)
  setSelection([], ['bento-grid'])
  exportTo('Empty package', '--component-styles')
  const empty = readJson(kit('Empty package/package.json'))
  assert.deepEqual(empty.exports, { './tailwind.css': './tailwind.css' })
  assert.deepEqual(empty.dependencies, {})
  assert.deepEqual(empty.peerDependencies, {})
  exportTo('Empty lazy package', '--lazy')
  assert.equal(verifyReceived('Empty lazy package').ok, true)
  assert.equal(verifyReceived('Empty lazy package', ['--from', '-'], '[]').selectionMismatch, null)
  assert.equal(read(kit('Empty lazy package/lazy.ts')), 'export const componentLoaders = {\n} as const\n')
  // A recipient can unpack the archive with a standard ZIP reader and run the
  // ordinary directory check, including binary media and npm package metadata.
  const shortlist = path.join(project, 'zip-shortlist.json')
  const ordered = effects.toReversed().map(({ slug }) => ({ slug }))
  fs.writeFileSync(shortlist, JSON.stringify([...ordered, ordered[0]]))
  const flags = ['--from', shortlist, '--shared-media', '--lazy', '--component-styles']
  assert.throws(() => exportTo('Banned.zip', '--zip', ...flags),
    error => error.status === 1 && JSON.parse(error.stdout).error.includes('bento-grid'))
  assert.ok(!fs.existsSync(kit('Banned.zip')))
  assert.throws(() => exportTo('Banned.tgz', '--tarball', ...flags),
    error => error.status === 1 && JSON.parse(error.stdout).error.includes('bento-grid'))
  assert.ok(!fs.existsSync(kit('Banned.tgz')))
  setSelection([], [])
  const fullTar = exportTo('Catalog.tgz', '--tarball', ...flags)
  assert.equal(fullTar.components, effects.length)
  assert.equal(fullTar.bytes, fs.statSync(fullTar.archive).size)
  assert.ok(check('Catalog.tgz', '--tarball', ...flags).ok)
  const untarred = kit('Extracted tarball')
  fs.mkdirSync(untarred)
  execFileSync('tar', ['-xzf', fullTar.archive, '-C', untarred])
  assert.deepEqual(fs.readdirSync(untarred), ['package'])
  assert.ok(check('Extracted tarball/package', ...flags).ok)
  const received = verifyReceived('Extracted tarball/package')
  assert.equal(received.ok, true)
  assert.equal(received.components, effects.length)
  assert.equal(received.packageVersion, fullTar.packageVersion)
  assert.equal(received.mediaFiles, fullTar.mediaFiles)
  const { directory: extractedDirectory, ...directoryReport } = received
  assert.equal(extractedDirectory, path.join(untarred, 'package'))
  const zip = exportTo('Catalog.zip', '--zip', ...flags)
  const beforeArchiveCheck = fs.readdirSync(output)
  assert.deepEqual(verifyReceived('Catalog.zip'), { archive: zip.archive, ...directoryReport })
  assert.deepEqual(verifyReceived('Catalog.tgz'), { archive: fullTar.archive, ...directoryReport })
  for (const name of ['Catalog.zip', 'Catalog.tgz', 'Extracted tarball/package']) {
    assert.equal(verifyReceived(name, ['--from', shortlist]).selectionMismatch, null)
  }
  const [first, second] = ordered
  for (const [name, rows, mismatch] of [
    ['Catalog.zip', [second, first, ...ordered.slice(2)], { position: 1, expected: second.slug, actual: first.slug }],
    ['Catalog.tgz', ordered.slice(0, -1), { position: ordered.length, expected: null, actual: ordered.at(-1).slug }],
    ['Empty lazy package', [first], { position: 1, expected: first.slug, actual: null }],
  ]) {
    assert.throws(() => verifyReceived(name, ['--from', '-'], JSON.stringify(rows)), error => {
      const report = JSON.parse(error.stdout)
      assert.equal(error.status, 1)
      assert.equal(report.ok, false)
      assert.deepEqual(report.selectionMismatch, mismatch)
      assert.deepEqual(report.issues, [])
      return true
    })
  }
  assert.deepEqual(fs.readdirSync(output), beforeArchiveCheck)
  assert.equal(verifyReceived('Layout.tgz').packageName, '@studio/layout')
  setSelection([], ['case-apple-control-center'])
  const beforeVerify = read(prefs)
  for (const target of ['Extracted tarball/package', 'Catalog.tgz', 'Catalog.zip']) {
    assert.throws(() => verifyReceived(target), error => {
      const result = JSON.parse(error.stdout)
      assert.equal(error.status, 1)
      assert.equal(result.ok, false)
      assert.deepEqual(result.issues, [])
      assert.deepEqual(result.bannedSlugs, ['case-apple-control-center'])
      return true
    })
  }
  assert.equal(read(prefs), beforeVerify)
  setSelection([], [])
  await checkComponentStyles(root, path.join(untarred, 'package'), path.join(project, 'tailwind consumer'))
  const packageAudit = () => JSON.parse(run('vibe-dict.mjs', ['audit', '--out',
    path.join(untarred, 'package/components'), '--require-from', shortlist, '--json'], undefined, nested, prefs))
  assert.ok(packageAudit().ok)
  const packedComponents = readJson(path.join(untarred, 'package/manifest.json')).components
  const loaders = read(path.join(untarred, 'package/lazy.ts'))
  const keys = [...loaders.matchAll(/^  "([^"]+)":/gm)].map(match => match[1])
  assert.deepEqual(keys, ordered.map(row => row.slug))
  const [image] = packedComponents.find(component => component.media.length).media
  const imagePath = path.join(untarred, 'package', image)
  const payload = gunzipSync(fs.readFileSync(fullTar.archive))
  const imageOffset = payload.indexOf(fs.readFileSync(imagePath))
  assert.ok(imageOffset > 0)
  payload[imageOffset] ^= 1
  const altered = kit('Altered.tgz')
  fs.writeFileSync(altered, gzipSync(payload))
  assert.throws(() => verifyReceived('Altered.tgz'), error => {
    assert.equal(error.status, 1)
    assert.deepEqual(JSON.parse(error.stdout).issues, [{ file: image, issue: 'different' }])
    return true
  })
  const firstHeader = payload.subarray(0, 512) // The first entry is the components directory.
  for (const invalid of [Buffer.concat([firstHeader, payload]), payload.subarray(0, -512)]) {
    fs.writeFileSync(altered, gzipSync(invalid))
    assert.throws(() => verifyReceived('Altered.tgz'), error =>
      error.status === 1 && /Duplicate|Truncated/.test(JSON.parse(error.stdout).error))
  }
  fs.unlinkSync(imagePath)
  assert.throws(() => verifyReceived('Extracted tarball/package'), error => {
    assert.equal(error.status, 1)
    assert.deepEqual(JSON.parse(error.stdout).issues, [{ file: image, issue: 'missing' }])
    return true
  })
  assert.throws(packageAudit, error => {
    assert.equal(error.status, 1)
    const affected = JSON.parse(error.stdout).components.filter(component => component.mediaIssues)
    assert.deepEqual(affected.map(component => component.slug).sort(),
      packedComponents.filter(component => component.media.includes(image)).map(component => component.slug).sort())
    assert.ok(affected.every(component => component.source === 'identical'
      && component.mediaIssues.length === 1 && component.mediaIssues[0].file === image && component.mediaIssues[0].issue === 'missing'))
    return true
  })
  assert.throws(() => exportTo('Catalog.tgz', '--tarball'), error => error.status === 1 && /已存在/.test(error.stdout))
  const changed = fs.readFileSync(fullTar.archive)
  changed[changed.length - 1] ^= 1
  fs.writeFileSync(fullTar.archive, changed)
  assert.deepEqual(drift('Catalog.tgz', ['--tarball', ...flags]), [{ file: 'Catalog.tgz', issue: 'different' }])
  assert.deepEqual(drift('Missing.tgz', ['--tarball']), [{ file: 'Missing.tgz', issue: 'missing' }])
  for (const [file, flags, reason] of [
    ['Wrong.zip', ['--tarball'], /\.tgz/],
    ['Ambiguous.tgz', ['--tarball', '--zip'], /--zip.*--tarball/],
  ]) {
    assert.throws(() => exportTo(file, ...flags), error => error.status === 1 && reason.test(error.stdout))
    assert.ok(!fs.existsSync(kit(file)))
  }
  const emptyTar = exportTo('Empty.tgz', '--tarball')
  assert.equal(emptyTar.components, 0)
  assert.ok(verifyReceived('Empty.tgz').ok)
  assert.ok(check('Empty.tgz', '--tarball').ok)
  console.log(`Offline npm tarball: ${fullTar.bytes} bytes for ${fullTar.components} components and ${fullTar.mediaFiles} shared images. Extracted files matched the npm kit.`)
  assert.equal(zip.components, effects.length)
  assert.equal(zip.bytes, fs.statSync(zip.archive).size)
  assert.ok(check('Catalog.zip', '--zip', ...flags).ok)
  assert.throws(() => exportTo('Catalog.zip', '--zip'), error => /已存在/.test(error.stdout))
  const extracted = kit('Unpacked')
  fs.mkdirSync(extracted)
  if (process.platform === 'win32') execFileSync('tar', ['-xf', zip.archive, '-C', extracted])
  else execFileSync('unzip', ['-q', zip.archive, '-d', extracted])
  assert.ok(check('Unpacked', ...flags).ok)
  assert.equal(verifyReceived('Unpacked').ok, true)
  console.log(`Recipient verification matched ${received.components} components and ${received.mediaFiles} shared images in extracted ZIP and npm kits. It identified a receiving-project ban and a missing image.`)
  assert.deepEqual(readJson(path.join(extracted, 'manifest.json')).components.map(c => c.slug), ordered.map(c => c.slug))
  fs.truncateSync(zip.archive, zip.bytes - 1)
  assert.deepEqual(drift('Catalog.zip', ['--zip', ...flags]), [{ file: 'Catalog.zip', issue: 'different' }])
  assert.equal(fs.statSync(zip.archive).size, zip.bytes - 1)
  assert.deepEqual(drift('Absent/kit.zip', ['--zip']), [{ file: 'kit.zip', issue: 'missing' }])
  assert.ok(!fs.existsSync(kit('Absent')))
  const emptyZip = exportTo('Empty.zip', '--zip')
  assert.equal(emptyZip.components, 0)
  assert.ok(verifyReceived('Empty.zip').ok)
  // A well-formed archive with edited contents reports the affected file.
  const entries = fs.readdirSync(kit('Mixed'), { recursive: true }).map(relative => {
    const file = path.join(kit('Mixed'), relative)
    const name = relative.split(path.sep).join('/')
    if (fs.statSync(file).isDirectory()) return storedEntry(name + '/', Buffer.alloc(0))
    return storedEntry(name, name === 'LICENSE' ? Buffer.from('changed') : fs.readFileSync(file))
  })
  const alteredZip = kit('Altered.zip')
  const encode = items => Buffer.concat(zipFileParts(items))
  fs.writeFileSync(alteredZip, encode(entries))
  assert.throws(() => verifyReceived('Altered.zip'), error => {
    assert.equal(error.status, 1)
    assert.deepEqual(JSON.parse(error.stdout).issues, [{ file: 'LICENSE', issue: 'different' }])
    return true
  })
  const disagreement = encode(entries)
  const centralStart = disagreement.readUInt32LE(disagreement.length - 6)
  disagreement[centralStart + 46] ^= 1
  for (const [invalid, reason] of [
    [encode([...entries, entries[0]]), /Duplicate/],
    [disagreement, /headers/],
    [encode([{ ...storedEntry('bad-crc', Buffer.from('original')), data: Buffer.from('modified') }]), /checksum/],
    [encode(entries).subarray(0, -1), /headers/],
    [encode([{ ...storedEntry('entry', Buffer.alloc(0)), size: 129 * 1024 * 1024 }]), /128 MiB/],
  ]) {
    fs.writeFileSync(alteredZip, invalid)
    assert.throws(() => verifyReceived('Altered.zip'), error => error.status === 1 && reason.test(JSON.parse(error.stdout).error))
  }
  assert.ok(check('Empty.zip', '--zip').ok)
  console.log(`Offline ZIP: ${zip.bytes} bytes, ${zip.components} components and ${zip.mediaFiles} shared images. Direct and extracted verification matched. Modified contents, malformed headers and over-limit entries were detected.`)
  console.log(`Kit check matched all ${effects.length} embedded and shared-media components and detected selection, file, directory and image drift.`)
  console.log(`Offline kit exported all ${all.components} sources byte-for-byte with ${all.dependencies.length} distinct dependencies. Ban precedence, rules, notices and failed exports passed.`)
}

checkCatalog()
for (const page of ['index.html', 'preview.html']) checkImageUrls(page, read(path.join(root, page)))
checkSourceImages(path.join(root, 'src'))
checkSourceImages(path.join(root, 'public'))
const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'vibe-verify-')))
try {
  await checkGalleryPreferences(root, temp, effects)
  const exportsDir = path.join(temp, 'exports')
  fs.mkdirSync(exportsDir)
  const rendered = await checkExports(exportsDir)
  console.log(`All ${effects.length} standalone TSX exports passed type, image and runtime import checks.`)
  const galleryExports = await checkStages(temp, rendered)
  console.log(`Gallery registry covers all ${effects.length} catalog assets.`)
  const archive = await checkTools(temp, galleryExports)
  console.log('CLI and MCP passed source parity, project isolation, and curation write checks.')
  if (options['save-archive']) {
    const destination = path.resolve(options['save-archive'])
    fs.mkdirSync(path.dirname(destination), { recursive: true })
    fs.copyFileSync(archive, destination)
    console.log(`Saved verified offline tools to ${destination}`)
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
