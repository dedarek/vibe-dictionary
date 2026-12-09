import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (file) => fs.readFileSync(file, 'utf8')
const readJson = (file) => JSON.parse(read(file))
const { effects } = readJson(path.join(root, 'src/data/catalog.json'))
const snippetsDir = path.join(root, 'public/snippets')

function checkCatalog() {
  const ids = new Set()
  const slugs = new Set()
  assert.ok(effects.length, 'Empty catalog')
  for (const { id, slug } of effects) {
    assert.ok(Number.isSafeInteger(id) && id > 0, `Invalid catalog ID: ${id}`)
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(!ids.has(id), `Duplicate catalog ID: ${id}`)
    assert.ok(!slugs.has(slug), `Duplicate catalog slug: ${slug}`)
    ids.add(id)
    slugs.add(slug)
  }
  const files = new Set(fs.readdirSync(snippetsDir).filter((file) => file.endsWith('.json')))
  for (const slug of slugs) assert.ok(files.delete(slug + '.json'), `Missing snippet: ${slug}`)
  assert.equal(files.size, 0, `Orphan snippets: ${[...files].join(', ')}`)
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

async function checkStages(temp) {
  // Load with the gallery's aliases and transforms, without opening a listening port.
  const vite = await createServer({
    root, appType: 'custom', cacheDir: path.join(temp, 'vite-cache'),
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  try {
    const { EffectDemoStage, getDemoEntry } = await vite.ssrLoadModule('/src/demos/DemoRegistry.tsx')
    const render = (effectId) => renderToStaticMarkup(React.createElement(EffectDemoStage, { effectId }))
    const missing = /Demo #-?\d+ not found/
    assert.match(render(-1), missing, 'Expected the unregistered demo fallback for ID -1')
    for (const { id, slug } of effects) {
      const entry = getDemoEntry(id)
      assert.ok(entry, `Missing gallery demo: #${id} ${slug}`)
      const html = render(id)
      assert.ok(html && !missing.test(html), `Missing gallery demo: #${id} ${slug}`)
      assert.equal(entry.current, undefined, `Loaded before entering the viewport: ${slug}`)
      const pending = entry.load()
      assert.equal(entry.load(), pending, `Concurrent loads were not shared: ${slug}`)
      const component = await pending
      assert.ok(typeof component === 'function' || component?.$$typeof === Symbol.for('react.memo'),
        `Invalid demo export: #${id} ${slug}`)
      assert.equal(entry.current, component, `Missing cached demo: ${slug}`)
    }
  } finally {
    await vite.close()
  }
}

function checkExports(temp) {
  // Resolve imports as a consumer would, without the gallery's aliases or source tree.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(temp, 'node_modules'), 'junction')
  const files = effects.map(({ slug }) => {
    const snippet = readJson(path.join(snippetsDir, slug + '.json'))
    assert.equal(snippet.slug, slug, `Mislabeled snippet: ${slug}`)
    assert.ok(snippet.code?.trim(), `Empty snippet: ${slug}`)
    checkImageUrls(slug + '.tsx', snippet.code)
    for (const { fileName: specifier } of ts.preProcessFile(snippet.code).importedFiles) {
      const declared = snippet.dependencies.some((pkg) => specifier === pkg || specifier.startsWith(pkg + '/'))
      assert.ok(declared && !specifier.startsWith('.'), `${slug}: unpackaged import ${specifier}`)
    }
    const file = path.join(temp, slug + '.tsx')
    fs.writeFileSync(file, snippet.code)
    return { file, componentName: snippet.componentName }
  })
  const config = ts.readConfigFile(path.join(root, 'tsconfig.app.json'), ts.sys.readFile)
  if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'))
  const { options, errors } = ts.convertCompilerOptionsFromJson(config.config.compilerOptions, root)
  if (errors.length) throw new Error(ts.formatDiagnostics(errors, ts.createCompilerHost(options)))
  delete options.paths
  delete options.baseUrl
  const program = ts.createProgram(files.map(({ file }) => file), options)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  if (diagnostics.length) throw new Error(ts.formatDiagnostics(diagnostics, ts.createCompilerHost(options)))
  const checker = program.getTypeChecker()
  for (const { file, componentName } of files) {
    const module = checker.getSymbolAtLocation(program.getSourceFile(file))
    const symbol = module && checker.getExportsOfModule(module).find((item) => item.name === componentName)
    const target = symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
    assert.ok(target?.flags & ts.SymbolFlags.Value, `${path.basename(file)}: missing export ${componentName}`)
  }
}

function checkTools(temp) {
  // Give both entry points disposable preferences, including the checkout-relative CLI.
  fs.cpSync(path.join(root, 'bin'), path.join(temp, 'bin'), { recursive: true })
  fs.mkdirSync(path.join(temp, 'src/data'), { recursive: true })
  fs.copyFileSync(path.join(root, 'src/data/catalog.json'), path.join(temp, 'src/data/catalog.json'))
  fs.mkdirSync(path.join(temp, 'public/snippets'), { recursive: true })
  const slug = 'case-apple-control-center'
  const fixture = slug + '.json'
  fs.copyFileSync(path.join(snippetsDir, fixture), path.join(temp, 'public/snippets', fixture))
  fs.writeFileSync(path.join(temp, 'vibe-library.json'), JSON.stringify({ favorites: [], deleted: [] }))
  const run = (script, args, input) => execFileSync(process.execPath, [path.join(temp, 'bin', script), ...args], {
    cwd: temp, encoding: 'utf8', input, timeout: 15_000,
  })
  const cli = (...args) => run('vibe-dict.mjs', args)
  const stats = JSON.parse(cli('stats', '--json'))
  assert.equal(stats.total, effects.length)
  assert.equal(stats.allowed, effects.length)
  cli('add', slug, '--out', 'export')
  const [exportFile] = fs.readdirSync(path.join(temp, 'export'))
  const code = readJson(path.join(snippetsDir, fixture)).code
  assert.ok(read(path.join(temp, 'export', exportFile)) === code, `CLI source mismatch: ${slug}`)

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
  assert.ok(list.tools.some((tool) => tool.name === 'get_asset_code'))
  assert.ok(JSON.parse(source.content[0].text).code === code, `MCP source mismatch: ${slug}`)
  assert.equal(JSON.parse(favorite.content[0].text).favorite, true)
  assert.equal(JSON.parse(cli('show', slug)).favorite, true, 'CLI did not see the MCP favorite')
}

checkCatalog()
checkImageUrls('index.html', read(path.join(root, 'index.html')))
checkSourceImages(path.join(root, 'src'))
checkSourceImages(path.join(root, 'public'))
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'vibe-verify-'))
try {
  await checkStages(temp)
  console.log(`Gallery registry covers all ${effects.length} catalog assets.`)
  checkExports(temp)
  console.log(`All ${effects.length} standalone TSX exports passed type and image checks.`)
  checkTools(temp)
  console.log('CLI and MCP passed source parity and shared curation checks.')
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
