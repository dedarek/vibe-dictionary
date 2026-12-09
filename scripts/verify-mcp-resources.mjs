import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { componentBasename } from '../bin/add-component.mjs'
import { checkMcpPrompts } from './verify-mcp-prompts.mjs'

export function checkMcpResources({ effects, project, nested, run, installedSnippets }) {
  const prefs = path.join(project, 'resource-library.json')
  const select = (favorites, deleted) => fs.writeFileSync(prefs, JSON.stringify({ favorites, deleted }))
  function session(messages) {
    const lines = messages.map(([method, params], id) => JSON.stringify({ jsonrpc: '2.0', id, method, params }))
    const output = run('vibe-dict-mcp.mjs', [], lines.join('\n') + '\n', nested, prefs)
    const replies = output.trimEnd().split('\n').map(line => JSON.parse(line))
    assert.deepEqual(replies.map(r => r.id), messages.map((_, i) => i))
    return replies
  }
  const call = (method, params) => session([[method, params]])[0]
  const rules = 'vibe://project/rules.md'
  const uriFor = slug => `vibe://components/${slug}.tsx`
  const read = uri => ['resources/read', { uri }]
  const toolRead = (uri, args) => ['tools/call', { name: 'read_resource', arguments: { uri, ...args } }]
  const batchRead = (uris, args) => ['tools/call', { name: 'read_resources', arguments: { uris, ...args } }]
  function readPage(uri, args) {
    const { result } = call(...toolRead(uri, args))
    assert.ok(!result.isError, result.content[0].text.slice(0, 200))
    return JSON.parse(result.content[0].text)
  }
  const slugs = effects.map(asset => asset.slug)
  const manifest = (assets, mediaMode, includeIntegrity) => ['tools/call', { name: 'get_install_manifest', arguments: { assets, mediaMode, includeIntegrity } }]
  const fingerprint = content => ({
    bytes: Buffer.byteLength(content), sha256: createHash('sha256').update(content).digest('hex'),
  })
  select(['case-apple-control-center'], [])
  checkMcpPrompts({ effects, session, compactRules: run('vibe-dict.mjs', ['prompt', '--compact'], undefined, nested, prefs) })
  select(slugs, [])
  const [template, imageTemplate, licenseTemplate, installTemplate] = call('resources/templates/list').result.resourceTemplates
  assert.equal(template.uriTemplate, uriFor('{slug}'))
  assert.equal(imageTemplate.uriTemplate, 'vibe://components/{slug}/media/{filename}')
  assert.equal(licenseTemplate.uriTemplate, 'vibe://licenses/{filename}')
  assert.equal(installTemplate.uriTemplate, uriFor('{slug}') + '?media=shared')
  const listed = []
  let cursor
  let firstPage
  do {
    const page = call('resources/list', { cursor }).result
    assert.ok(page.resources.length > 0 && page.resources.length <= 50)
    assert.ok(page.resources.every(resource => resource.name && !('text' in resource)))
    firstPage ??= page
    listed.push(...page.resources.map(r => r.uri))
    cursor = page.nextCursor
    assert.ok(listed.length <= slugs.length + 1)
  } while (cursor)
  assert.deepEqual(listed, [rules, ...slugs.map(uriFor)])
  if (firstPage.nextCursor) {
    const anchor = effects[firstPage.resources.length - 2]
    select(slugs, [anchor.slug])
    const next = call('resources/list', { cursor: firstPage.nextCursor }).result
    assert.equal(next.resources[0].uri, listed[firstPage.resources.length])
  }

  select([], [])
  assert.deepEqual(call('resources/list').result.resources.map(r => r.uri), [rules])
  const plan = (rows, mode, includeIntegrity) => JSON.parse(call(...manifest(rows, mode, includeIntegrity)).result.content[0].text)
  const allRows = slugs.map(slug => ({ slug }))
  const expected = JSON.parse(run('vibe-dict.mjs', ['add', '--from', '-', '--dry-run', '--json'], JSON.stringify(allRows), nested, prefs))
  const all = plan(allRows)
  assert.deepEqual(all.components, expected.components.map(item => ({
    slug: item.slug, file: path.basename(item.destination), uri: uriFor(item.slug),
    componentName: item.componentName, dependencies: item.dependencies,
  })))
  assert.deepEqual(all.dependencies, expected.dependencies)
  assert.deepEqual(all.notices, expected.notices.map(({ file }) => ({ file, uri: 'vibe://' + file })))
  assert.deepEqual(plan([]), { components: [], dependencies: [], notices: [] })
  assert.deepEqual(plan([], 'shared'), { ...plan([]), media: [] })
  assert.equal(call(...manifest([], 'unknown')).result.isError, true)
  assert.equal(call(...manifest([], 'shared', 'false')).result.isError, true)
  assert.deepEqual(plan(allRows, 'embedded', false), all)
  const embeddedFiles = plan(allRows, 'embedded', true)

  const sharedDirectory = path.join(project, 'mcp-manifest-shared')
  const shared = plan([...allRows, allRows[0]], 'shared')
  assert.deepEqual(shared.components, all.components.map(item => ({ ...item, uri: item.uri + '?media=shared' })))
  assert.deepEqual(shared.notices, all.notices)
  assert.deepEqual(shared.dependencies, all.dependencies)
  const cliDirectory = path.join(project, 'cli-manifest-shared')
  const cliShared = JSON.parse(run('vibe-dict.mjs', ['add', '--from', '-', '--shared-media', '--out', cliDirectory, '--json'],
    JSON.stringify(allRows), nested, prefs))
  assert.deepEqual(shared.media.map(item => item.file), cliShared.media.map(item => item.file))
  const verified = plan([...allRows, allRows[0]], 'shared', true)
  const installFiles = [...verified.components, ...verified.notices, ...verified.media]
  // Replay the tool-only client loop across server restarts. Check every page
  // against disk, including resumed binary blobs and multibyte TSX text.
  const budget = 65536
  let batchCalls = 0
  let completedFiles = 0
  let fileOffset = 0
  let batchCursor
  while (completedFiles < installFiles.length) {
    const queue = installFiles.slice(completedFiles, completedFiles + 32)
    const args = { pageBytes: budget, cursor: batchCursor }
    const { result } = call(...batchRead(queue.map(item => item.uri), args))
    assert.ok(!result.isError, result.content[0].text.slice(0, 200))
    const { contents, completed } = JSON.parse(result.content[0].text)
    assert.ok(contents.length > 0 && contents.length <= queue.length)
    batchCursor = contents.at(-1).page.nextCursor ?? undefined
    assert.equal(completed, contents.length - (batchCursor ? 1 : 0))
    let used = 0
    for (const [i, part] of contents.entries()) {
      const item = queue[i]
      assert.equal(part.uri, item.uri)
      assert.equal(part.page.offset, fileOffset)
      assert.equal(part.page.totalBytes, item.bytes)
      const bytes = item.mimeType ? Buffer.from(part.blob, 'base64') : Buffer.from(part.text)
      assert.ok(bytes.length > 0)
      used += bytes.length
      const end = fileOffset + bytes.length
      const original = fs.readFileSync(path.join(cliDirectory, item.file))
      assert.ok(bytes.equals(original.subarray(fileOffset, end)), item.file)
      assert.equal(part.page.nextCursor === null, end === original.length)
      fileOffset = part.page.nextCursor === null ? 0 : end
    }
    assert.ok(used <= budget)
    completedFiles += completed
    batchCalls++
  }
  assert.ok(batchCalls < installFiles.length)
  console.log(`MCP batch reads matched all ${completedFiles} CLI files in ${batchCalls} calls at ${budget} file bytes per call.`)

  const notice = verified.notices[0]
  const noticePair = [notice.uri, rules]
  for (const spare of [0, 1, 2, 3, 4]) {
    const { contents, completed } = JSON.parse(call(...batchRead(noticePair, { pageBytes: notice.bytes + spare })).result.content[0].text)
    assert.equal(completed, 1)
    assert.equal(contents.length, spare === 4 ? 2 : 1)
  }
  for (const invalid of [null, [], [null], [' '], Array(33).fill(rules)]) {
    assert.ok(call(...batchRead(invalid)).result.isError)
  }
  assert.ok(call(...batchRead([rules], { pageBytes: 3 })).result.isError)
  const oversized = embeddedFiles.components.find(item => item.bytes > 8192)
  const defaultBatch = JSON.parse(call(...batchRead([oversized.uri])).result.content[0].text)
  assert.deepEqual(defaultBatch, { completed: 0, contents: [readPage(oversized.uri)] })
  assert.ok(call(...batchRead([rules], { cursor: defaultBatch.contents[0].page.nextCursor })).result.isError)
  for (let start = 0; start < installFiles.length; start += 4) {
    const batch = installFiles.slice(start, start + 4)
    const replies = session(batch.map(item => read(item.uri)))
    for (const [index, item] of batch.entries()) {
      const { file, uri, bytes, sha256, mimeType } = item
      const [resource] = replies[index].result.contents
      assert.equal(resource.uri, uri)
      const content = 'blob' in resource ? Buffer.from(resource.blob, 'base64') : Buffer.from(resource.text)
      assert.ok(content.equals(fs.readFileSync(path.join(cliDirectory, file))), file)
      assert.deepEqual(fingerprint(content), { bytes, sha256 }, file)
      if (mimeType) assert.equal(resource.mimeType, mimeType)
      const target = path.join(sharedDirectory, file)
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, content, { flag: 'wx' })
    }
  }
  // A client can plan a repair using just the manifest and its installed files.
  const needsDownload = ({ file, bytes, sha256 }) => {
    const target = path.join(sharedDirectory, file)
    if (!fs.existsSync(target)) return true
    const local = fingerprint(fs.readFileSync(target))
    return local.bytes !== bytes || local.sha256 !== sha256
  }
  assert.deepEqual(installFiles.filter(needsDownload), [])
  const damaged = [verified.components[0], verified.notices[0], verified.media[0]]
  for (const { file } of damaged.slice(0, 2)) {
    const target = path.join(sharedDirectory, file)
    const bytes = fs.readFileSync(target)
    bytes[0] ^= 1
    fs.writeFileSync(target, bytes)
  }
  fs.unlinkSync(path.join(sharedDirectory, damaged[2].file))
  const repairs = installFiles.filter(needsDownload)
  assert.deepEqual(repairs, damaged)
  const replacements = session(repairs.map(item => read(item.uri)))
  for (const [index, { file }] of repairs.entries()) {
    const [resource] = replacements[index].result.contents
    fs.writeFileSync(path.join(sharedDirectory, file), 'blob' in resource ? Buffer.from(resource.blob, 'base64') : resource.text)
  }
  assert.deepEqual(installFiles.filter(needsDownload), [])
  const sharedAudit = JSON.parse(run('vibe-dict.mjs', ['audit', '--out', sharedDirectory, '--require-from', '-', '--require-notices', '--json'],
    JSON.stringify(allRows), nested, prefs))
  assert.ok(sharedAudit.ok && sharedAudit.components.length === slugs.length)
  console.log(`Shared MCP manifest matched ${installFiles.length} installed files and repaired a changed TSX, changed notice and missing image in three resource reads.`)

  const directory = path.join(project, 'mcp-manifest-install')
  const picks = ['token-input', 'masonry-layout', 'case-apple-control-center']
  const rows = picks.map(slug => ({ slug, status: 'allowed' }))
  const toolPlan = plan(rows, 'shared', true)
  const toolFiles = [...toolPlan.components, ...toolPlan.media, ...toolPlan.notices]
  const toolDir = path.join(project, 'tool-only-install')
  for (const item of toolFiles) {
    let cursor
    let offset = 0
    const chunks = []
    do {
      const part = readPage(item.uri, { cursor })
      assert.equal(part.uri, item.uri)
      assert.equal(part.page.offset, offset)
      assert.equal(part.page.totalBytes, item.bytes)
      const bytes = item.mimeType ? Buffer.from(part.blob, 'base64') : Buffer.from(part.text)
      assert.ok(bytes.length > 0 && bytes.length <= 8192)
      chunks.push(bytes)
      offset += bytes.length
      cursor = part.page.nextCursor
    } while (cursor)
    const content = Buffer.concat(chunks)
    assert.deepEqual(fingerprint(content), { bytes: item.bytes, sha256: item.sha256 }, item.file)
    assert.ok(content.equals(fs.readFileSync(path.join(cliDirectory, item.file))), item.file)
    const target = path.join(toolDir, item.file)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content, { flag: 'wx' })
  }
  assert.ok(JSON.parse(run('vibe-dict.mjs', ['audit', '--out', toolDir, '--require-from', '-', '--require-notices', '--json'],
    JSON.stringify(rows), nested, prefs)).ok)
  console.log(`Tool-only MCP install reproduced ${toolFiles.length} CLI files and passed shortlist and license audit.`)
  const selected = plan([...rows, rows[0]])
  assert.deepEqual(selected.components.map(item => item.slug), picks)
  const files = [...selected.components, ...selected.notices]
  const resources = session(files.map(({ uri }) => read(uri)))
  for (const [index, { file, uri }] of files.entries()) {
    const [resource] = resources[index].result.contents
    assert.equal(resource.uri, uri)
    const target = path.join(directory, file)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, resource.text, { flag: 'wx' })
  }
  const audit = JSON.parse(run('vibe-dict.mjs', ['audit', '--out', directory, '--require-from', '-', '--require-notices', '--json'],
    JSON.stringify(rows), nested, prefs))
  assert.ok(audit.ok && audit.components.length === picks.length)
  assert.equal(fs.readFileSync(prefs, 'utf8'), JSON.stringify({ favorites: [], deleted: [] }))
  for (const invalid of [null, [null], [{}], [{ slug: 'unknown-asset' }]]) {
    assert.equal(call(...manifest(invalid)).result.isError, true)
  }
  select([], [picks[2]])
  assert.match(call(...manifest(rows)).result.content[0].text, /banned.*case-apple-control-center/)
  assert.match(call(...manifest(rows, 'shared')).result.content[0].text, /banned.*case-apple-control-center/)
  assert.equal(call(...read(uriFor(picks[2]) + '?media=shared')).error.code, -32002)
  select([], [])
  console.log(`MCP install manifest matched the CLI plan for ${slugs.length} components. Audit passed for three components installed from manifest URIs with their notices.`)
  const sharedCode = (slug, args = {}) => ['tools/call', { name: 'get_asset_code', arguments: { slug, mediaMode: 'shared', ...args } }]
  let imageComponents = 0
  let embeddedBytes = 0
  let sharedBytes = 0
  const noticeSources = new Map([
    ['licenses/vibe-dictionary-MIT.txt', '../LICENSE'],
    ['licenses/BoardUI-MIT.txt', '../src/boardui/LICENSE'],
    ['licenses/token-input-Apache-2.0.txt', '../src/boardui/components/base/token-input/LICENSE'],
  ])
  const noticeUris = new Map()
  for (let start = 0; start < slugs.length; start += 4) {
    const batch = slugs.slice(start, start + 4)
    const replies = session(batch.map(slug => read(uriFor(slug))))
    const sources = session(batch.flatMap(slug => [
      sharedCode(slug), sharedCode(slug, { mediaMode: 'embedded', pageBytes: 4 }),
    ]))
    for (const [i, slug] of batch.entries()) {
      const snippet = JSON.parse(fs.readFileSync(path.join(installedSnippets, slug + '.json'), 'utf8'))
      assert.deepEqual(replies[i].result.contents, [{ uri: uriFor(slug), mimeType: template.mimeType, text: snippet.code }])
      assert.deepEqual(embeddedFiles.components[start + i], { ...all.components[start + i], ...fingerprint(snippet.code) })
      const { file, media, code, notices } = JSON.parse(sources[i * 2].result.content[0].text)
      const expectedFiles = ['licenses/vibe-dictionary-MIT.txt']
      if (snippet.sourceType === 'boardui') expectedFiles.push('licenses/BoardUI-MIT.txt')
      if (slug === 'token-input') expectedFiles.push('licenses/token-input-Apache-2.0.txt')
      assert.deepEqual(notices.map(notice => notice.file), expectedFiles, slug)
      assert.deepEqual(JSON.parse(sources[i * 2 + 1].result.content[0].text).notices, notices, slug)
      for (const notice of notices) {
        assert.equal(notice.uri, licenseTemplate.uriTemplate.replace('{filename}', path.basename(notice.file)))
        noticeUris.set(notice.file, notice.uri)
      }
      assert.equal(file, 'components/' + componentBasename(slug) + '.tsx')
      if (!media.length) {
        assert.equal(code === snippet.code, true, slug)
        continue
      }
      const images = session(media.map(item => read(item.uri)))
      const dataUris = new Map()
      for (const [n, item] of media.entries()) {
        const [resource] = images[n].result.contents
        assert.equal(resource.uri, item.uri)
        assert.equal(resource.uri, 'vibe://components/' + slug + '/' + item.file)
        assert.equal(resource.mimeType, item.mimeType)
        const bytes = Buffer.from(resource.blob, 'base64')
        assert.equal(bytes.length, item.bytes)
        assert.equal(path.parse(item.file).name, createHash('sha256').update(bytes).digest('hex'))
        dataUris.set(item.file, JSON.stringify('data:' + resource.mimeType + ';base64,' + resource.blob))
      }
      const used = new Set()
      const restored = code.replace(/new URL\("\.\.\/(media\/[^"]+)", import\.meta\.url\)\.href/g, (_, file) => {
        used.add(file)
        return dataUris.get(file)
      })
      assert.deepEqual([...used], media.map(item => item.file))
      assert.equal(restored === snippet.code, true, 'MCP media round trip: ' + slug)
      imageComponents++
      embeddedBytes += Buffer.byteLength(snippet.code)
      sharedBytes += Buffer.byteLength(code)
    }
  }
  assert.ok(sharedBytes < embeddedBytes)
  console.log(`Shared MCP source for ${imageComponents} image-bearing components: ${sharedBytes} vs ${embeddedBytes} embedded TSX bytes.`)
  assert.equal(noticeUris.size, noticeSources.size)
  for (const [file, uri] of noticeUris) {
    const [resource] = call(...read(uri)).result.contents
    assert.equal(resource.uri, uri)
    assert.equal(resource.mimeType, 'text/plain')
    assert.deepEqual(Buffer.from(resource.text), fs.readFileSync(new URL(noticeSources.get(file), import.meta.url)))
    assert.deepEqual(embeddedFiles.notices.find(entry => entry.file === file), { file, uri, ...fingerprint(resource.text) })
  }
  console.log(`All ${slugs.length} components returned matching notice paths in embedded and shared mode; ${noticeUris.size} distinct MCP reads reproduced the original license bytes.`)

  const slug = 'masonry-layout'
  const full = JSON.parse(call(...sharedCode(slug)).result.content[0].text)
  const first = JSON.parse(call(...sharedCode(slug, { pageBytes: 128 })).result.content[0].text)
  const { uri, file } = first.media[0]
  const cursorArgs = { cursor: first.page.nextCursor }
  const snippetFile = path.join(installedSnippets, slug + '.json')
  const originalSnippet = fs.readFileSync(snippetFile)
  const checkout = path.resolve(installedSnippets, '../..')
  const licenseFile = path.join(checkout, 'LICENSE')
  const originalLicense = fs.readFileSync(licenseFile)
  const licenseRead = read('vibe://licenses/vibe-dictionary-MIT.txt')
  const nextImage = { cursor: readPage(uri, { pageBytes: 5 }).page.nextCursor }
  const firstImage = Buffer.from(call(...read(uri)).result.contents[0].blob, 'base64')
  assert.deepEqual(Buffer.from(readPage(uri, nextImage).blob, 'base64'), firstImage.subarray(5, 10))
  const embeddedUri = uriFor(slug)
  const embedded = readPage(embeddedUri, { pageBytes: 1024 })
  assert.deepEqual(embedded.text, JSON.parse(originalSnippet).code.slice(0, embedded.text.length))
  const wrongUri = call(...toolRead(embeddedUri + '?media=shared', { cursor: embedded.page.nextCursor }))
  assert.ok(wrongUri.result.isError)
  assert.match(wrongUri.result.content[0].text, /cursor/i)
  assert.ok(call(...toolRead('file:///package.json')).result.isError)
  assert.ok(call(...toolRead(uri, { pageBytes: 3 })).result.isError)
  try {
    // An edit to metadata alone leaves the TSX and its media hashes intact.
    fs.writeFileSync(snippetFile, JSON.stringify({ ...JSON.parse(originalSnippet), componentName: 'Edited' }))
    fs.appendFileSync(licenseFile, 'edited notice')
    assert.match(call(...read(uriFor(slug) + '?media=shared')).error.message, /masonry-layout\.json: SHA-256/)
    for (const [asset, diagnostic] of [[slug, /masonry-layout\.json: SHA-256/], ['token-input', /LICENSE: SHA-256/]]) {
      const reply = call(...manifest([{ slug: asset }]))
      assert.equal(reply.result.isError, true)
      assert.match(reply.result.content[0].text, diagnostic)
    }
    for (const [request, message] of [
      [toolRead(uri, nextImage), /masonry-layout\.json: SHA-256/],
      [toolRead(licenseRead[1].uri), /LICENSE: SHA-256/],
      [batchRead([uri], nextImage), /masonry-layout\.json: SHA-256/],
    ]) {
      const { result } = call(...request)
      assert.ok(result.isError)
      assert.match(result.content[0].text, message)
    }
    const [embedded, shared, resumed, source, image, license, details] = session([
      sharedCode(slug, { mediaMode: 'embedded' }), sharedCode(slug), sharedCode(slug, cursorArgs),
      read(uriFor(slug)), read(uri), licenseRead,
      ['tools/call', { name: 'get_asset_details', arguments: { slug } }],
    ])
    for (const reply of [embedded, shared, resumed]) {
      assert.equal(reply.result.isError, true)
      assert.match(reply.result.content[0].text, /masonry-layout\.json: SHA-256/)
    }
    for (const reply of [source, image, license]) {
      assert.equal(reply.error.code, -32603)
      assert.match(reply.error.message, reply === license ? /LICENSE: SHA-256/ : /masonry-layout\.json: SHA-256/)
    }
    assert.equal(JSON.parse(details.result.content[0].text).slug, slug)
    fs.unlinkSync(snippetFile)
    const missing = call(...sharedCode(slug, { mediaMode: 'embedded' }))
    assert.equal(missing.result.isError, true)
    assert.match(missing.result.content[0].text, /ENOENT.*masonry-layout\.json/)
  } finally {
    fs.writeFileSync(snippetFile, originalSnippet)
    fs.writeFileSync(licenseFile, originalLicense)
  }
  assert.deepEqual(call(...licenseRead).result.contents[0].text, originalLicense.toString('utf8'))
  const [next, mixed, foreign, banned, stale, denied] = session([
    sharedCode(slug, { ...cursorArgs, mediaMode: undefined }), sharedCode(slug, { ...cursorArgs, mediaMode: 'embedded' }),
    read('vibe://components/case-apple-control-center/' + file),
    ['tools/call', { name: 'ban_asset', arguments: { slug } }], read(uri), sharedCode(slug, cursorArgs),
  ])
  const page = JSON.parse(next.result.content[0].text)
  assert.equal(page.page.offset, Buffer.byteLength(first.code))
  assert.equal(first.code + page.code, full.code.slice(0, first.code.length + page.code.length))
  assert.equal(page.page.totalBytes, Buffer.byteLength(full.code))
  assert.deepEqual(page.media, first.media)
  assert.equal(mixed.result.isError, true)
  assert.equal(foreign.error.code, -32002)
  assert.ok(!banned.result.isError)
  assert.equal(stale.error.code, -32002)
  assert.equal(denied.result.isError, true)

  const bannedPage = call(...toolRead(uri, nextImage))
  assert.ok(bannedPage.result.isError)
  assert.match(bannedPage.result.content[0].text, /unavailable/)
  assert.ok(call(...batchRead([uri], nextImage)).result.isError)
  const failedBatch = call(...batchRead([licenseRead[1].uri, uri])).result
  assert.equal(failedBatch.isError, true)
  assert.deepEqual(failedBatch.content, [{ type: 'text', text: 'Resource unavailable in this project.' }])
  const rulesPage = readPage(rules, { pageBytes: 16 })
  const apple = 'case-apple-control-center'
  select([apple], [])
  const [before, ban, after, blocked, current] = session([
    ['resources/list'], ['tools/call', { name: 'ban_asset', arguments: { slug: apple } }],
    ['resources/list'], read(uriFor(apple)), read(rules),
  ])
  assert.deepEqual(before.result.resources.map(r => r.uri), [rules, uriFor(apple)])
  assert.ok(!ban.result.isError)
  assert.deepEqual(after.result.resources.map(r => r.uri), [rules])
  assert.equal(blocked.error.code, -32002)
  const compact = run('vibe-dict.mjs', ['prompt', '--compact'], undefined, nested, prefs)
  assert.deepEqual(current.result.contents, [{ uri: rules, mimeType: 'text/markdown', text: compact }])

  const staleRules = call(...toolRead(rules, { cursor: rulesPage.page.nextCursor }))
  assert.ok(staleRules.result.isError)
  assert.match(staleRules.result.content[0].text, /changed/)
  select(slugs, effects.map(asset => asset.id))
  assert.deepEqual(call('resources/list').result.resources.map(r => r.uri), [rules])
  for (const reply of session(slugs.map(slug => read(uriFor(slug))))) {
    assert.equal(reply.error.code, -32002)
    assert.ok(!reply.result)
  }
  for (const [method, params, code] of [
    ['resources/list', { cursor: 'unknown' }, -32602],
    ['resources/templates/list', { cursor: 'unknown' }, -32602],
    ['resources/read', {}, -32602],
    ['resources/read', { uri: 'file:///package.json' }, -32002],
    ['resources/read', { uri: 'vibe://licenses/unknown.txt' }, -32002],
  ]) assert.equal(call(method, params).error.code, code)
  fs.writeFileSync(prefs, '{')
  const [invalid, ping] = session([read(rules), ['ping']])
  assert.equal(invalid.error.code, -32603)
  assert.deepEqual(ping.result, {})
  console.log(`MCP resources matched all ${slugs.length} packaged sources, compact rules, favorite pagination and project bans.`)
}
