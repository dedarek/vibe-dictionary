import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, defaultComponentDirectory, readComponentSnippet } from './add-component.mjs'
import { integrityFile, readIntegrityManifest, readVerifiedAsset } from './asset-integrity.mjs'
import { assetStatus } from './catalog-query.mjs'
import { componentNotices } from './component-notices.mjs'
import { selectedProjectAssets } from './curation-rules.mjs'
import { manifestDependencies } from './dependency-filter.mjs'
import { withSharedMedia } from './shared-media.mjs'

function compareSource(directory, file, expected) {
  const actual = fs.readFileSync(path.join(directory, file))
  if (actual.equals(Buffer.from(expected))) return { source: 'identical' }

  // Individual installs keep media inside --out. Kits share it beside components/.
  for (const mediaBase of ['.', '..']) {
    const staticImports = mediaBase === '..' && actual.includes(' from "../media/')
    if (!staticImports && !actual.includes(`new URL("${mediaBase}/media/`)) continue
    const shared = withSharedMedia(expected, mediaBase, { staticImports })
    if (!shared.media.size || !actual.equals(Buffer.from(shared.code))) continue
    const mediaIssues = []
    for (const [asset, bytes] of shared.media) {
      const target = path.join(directory, mediaBase, asset)
      const stat = fs.lstatSync(target, { throwIfNoEntry: false })
      if (!stat) mediaIssues.push({ file: asset, issue: 'missing' })
      else if (!stat.isFile() || !fs.readFileSync(target).equals(bytes)) mediaIssues.push({ file: asset, issue: 'different' })
    }
    return { source: 'identical', ...(mediaIssues.length && { mediaIssues }) }
  }
  return { source: 'different' }
}

function checkNotice(root, directory, { source, file }, digests) {
  try {
    const expected = readVerifiedAsset(root, source, digests)
    const target = path.join(directory, file)
    const folder = fs.lstatSync(path.dirname(target), { throwIfNoEntry: false })
    if (!folder) return { issue: 'missing' }
    if (!folder.isDirectory()) return { issue: 'wrong-type' }
    const stat = fs.lstatSync(target, { throwIfNoEntry: false })
    if (!stat) return { issue: 'missing' }
    if (!stat.isFile()) return { issue: 'wrong-type' }
    if (!fs.readFileSync(target).equals(expected)) return { issue: 'different' }
  } catch (error) {
    return { issue: 'unavailable', error: error.message }
  }
}

export function parseAuditArgs(args) {
  let directory = path.resolve(defaultComponentDirectory)
  let packageJson
  let from
  let kit
  const requireFavorites = args.includes('--require-favorites')
  const requireNotices = args.includes('--require-notices')
  const exact = args.includes('--exact')
  for (let i = 0; i < args.length; i++) {
    if (['--json', '--require-favorites', '--require-notices', '--exact'].includes(args[i])) continue
    const option = args[i]
    if (!['--out', '--package-json', '--require-from', '--require-kit'].includes(option) || !args[i + 1] || args[i + 1].startsWith('--')) {
      throw new Error('用法: vibe-dict audit [--require-kit <dir|file.zip|file.tgz>] [--require-from <file|->] [--require-favorites] [--exact] [--require-notices] [--out <dir>] [--package-json <file>] [--json]')
    }
    const target = args[++i]
    if (option === '--out') directory = path.resolve(target)
    else if (option === '--package-json') packageJson = path.resolve(target)
    else if (option === '--require-kit') {
      if (kit) throw new Error('--require-kit 只接受一个设计包')
      kit = target
    } else {
      if (from) throw new Error('--require-from 只接受一份清单')
      from = target
    }
  }
  if (exact && !kit && !from && !requireFavorites) {
    throw new Error('--exact 需要用 --require-kit、--require-from 或 --require-favorites 指定预期组件')
  }
  return { directory, packageJson, requireFavorites, requireNotices: requireNotices || !!kit, from, kit, exact }
}

export function auditComponents(root, effects, library, { directory, packageJson, requireFavorites, requireNotices, exact }, shortlist) {
  const declared = packageJson && new Set(manifestDependencies(packageJson))
  const requiredBy = new Map()
  const noticeUsers = new Map()
  const preferred = requireFavorites ? selectedProjectAssets(effects, library).preferred : null
  const files = (requireFavorites || shortlist) && !fs.lstatSync(directory, { throwIfNoEntry: false })
    ? [] : fs.readdirSync(directory, { withFileTypes: true })
  const entries = new Map(files
    .filter(entry => entry.name.endsWith('.tsx'))
    .map(entry => [entry.name, entry]))
  const missingFiles = assets => assets?.map(({ slug }) => ({ slug, file: componentBasename(slug) + '.tsx' }))
    .filter(({ file }) => !entries.has(file))
  const missingFavorites = missingFiles(preferred)
  const missingRequested = missingFiles(shortlist)
  const components = []
  let digests
  for (const asset of effects) {
    const file = componentBasename(asset.slug) + '.tsx'
    const entry = entries.get(file)
    if (!entry) continue
    digests ??= readIntegrityManifest(path.join(root, integrityFile))
    entries.delete(file)
    const identity = { slug: asset.slug, file, status: assetStatus(asset, library) }
    try {
      if (!entry.isFile()) throw new Error('目标不是普通文件')
      const expected = readComponentSnippet(root, asset.slug, digests)
      if (requireNotices) {
        for (const notice of componentNotices(expected)) {
          if (!noticeUsers.has(notice)) noticeUsers.set(notice, [])
          noticeUsers.get(notice).push(asset.slug)
        }
      }
      if (declared) {
        for (const name of expected.dependencies) {
          if (declared.has(name)) continue
          if (!requiredBy.has(name)) requiredBy.set(name, [])
          requiredBy.get(name).push(asset.slug)
        }
      }
      components.push({ ...identity, ...compareSource(directory, file, expected.code) })
    } catch (error) {
      components.push({ ...identity, source: 'unavailable', error: error.message })
    }
  }
  const ok = !missingRequested?.length && !missingFavorites?.length && requiredBy.size === 0 && components.every(item => item.source === 'identical' && !item.mediaIssues && item.status !== 'deleted')
  const report = { ok, directory, preferencesFile: library.preferencesFile, components, unrecognized: [...entries.keys()].sort() }
  if (exact) {
    const expected = new Set([...(preferred ?? []), ...(shortlist ?? [])].map(asset => asset.slug))
    report.unexpectedComponents = components.filter(item => !expected.has(item.slug)).map(({ slug, file }) => ({ slug, file }))
    if (report.unexpectedComponents.length || report.unrecognized.length) report.ok = false
  }
  if (requireNotices) {
    report.noticeIssues = []
    for (const [notice, requiredBy] of noticeUsers) {
      const problem = checkNotice(root, directory, notice, digests)
      if (problem) report.noticeIssues.push({ file: notice.file, ...problem, requiredBy })
    }
    if (report.noticeIssues.length) report.ok = false
  }
  if (requireFavorites) report.missingFavorites = missingFavorites
  if (shortlist) report.missingRequested = missingRequested
  if (packageJson) {
    const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
    report.packageJson = packageJson
    report.missingDependencies = [...requiredBy.keys()].sort().map(name => ({
      name, catalogRange: devDependencies[name], requiredBy: requiredBy.get(name),
    }))
  }
  return report
}

export function printAudit(report) {
  console.log(`组件目录: ${report.directory}\n偏好文件: ${report.preferencesFile}`)
  const sourceLabels = { identical: '源码一致', different: '源码有差异', unavailable: '无法比对' }
  for (const item of report.missingFavorites ?? []) console.log(`缺少收藏组件: ${item.file} · ${item.slug}`)
  for (const item of report.missingRequested ?? []) console.log(`缺少清单组件: ${item.file} · ${item.slug}`)
  for (const item of report.unexpectedComponents ?? []) console.log(`多余的组件: ${item.file} · ${item.slug}`)
  for (const item of report.components) {
    if (item.source === 'identical' && !item.mediaIssues && item.status !== 'deleted') continue
    console.log(`${item.file}: ${sourceLabels[item.source]}${item.status === 'deleted' ? ' · 已拉黑' : ''}${item.error ? ' · ' + item.error : ''}`)
    for (const media of item.mediaIssues ?? []) console.log(`  ${media.file}: ${media.issue === 'missing' ? '缺少图片' : '图片有差异'}`)
  }
  for (const file of report.unrecognized) console.log(`未识别的 TSX: ${file}`)
  const noticeLabels = { missing: '缺失', different: '内容有差异', 'wrong-type': '类型不符', unavailable: '无法读取' }
  for (const notice of report.noticeIssues ?? []) {
    console.log(`许可声明${noticeLabels[notice.issue]}: ${notice.file} · ${notice.requiredBy.join(', ')}${notice.error ? ' · ' + notice.error : ''}`)
  }
  if (report.packageJson) {
    console.log(`依赖清单: ${report.packageJson}`)
    for (const dep of report.missingDependencies) {
      console.log(`缺少声明 ${dep.name}@${dep.catalogRange} · ${dep.requiredBy.join(', ')}`)
    }
  }
  console.log(`已识别 ${report.components.length} 个组件 · ${report.ok ? '检查通过' : '需要复核'}`)
}
