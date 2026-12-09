import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { componentBasename } from '../bin/add-component.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const [dist = 'dist', base = '/'] = process.argv.slice(2)
const read = file => fs.readFileSync(file, 'utf8')
const readJson = file => JSON.parse(read(file))
const { effects } = readJson(path.join(root, 'src/data/catalog.json'))
const { devDependencies } = readJson(path.join(root, 'package.json'))
const dir = path.resolve(dist, 'r')
const server = await createServer({
  root, base, server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
})

function request(url, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = Object.assign(Readable.from([]), { url: base + 'r/' + url, method, headers: {} })
    const res = {
      statusCode: 200, setHeader() {},
      end(body) { resolve({ status: this.statusCode, body }) },
    }
    server.middlewares(req, res, error => reject(error ?? new Error('Missing registry route: ' + url)))
  })
}

try {
  const index = readJson(path.join(dir, 'registry.json'))
  assert.deepEqual(index.items.map(entry => entry.name), effects.map(asset => asset.slug))
  assert.ok(index.items.every(item => !Object.hasOwn(item, 'files')), 'Source leaked into discovery index')
  assert.deepEqual(JSON.parse((await request('registry.json')).body), index)
  assert.deepEqual(fs.readdirSync(dir).sort(), ['registry.json', ...effects.map(asset => asset.slug + '.json')].sort())
  const notice = name => read(path.join(root, name))
  const projectLicense = notice('LICENSE')
  const boardLicense = notice('src/boardui/LICENSE')
  const tokenLicense = notice('src/boardui/components/base/token-input/LICENSE')
  for (const asset of effects) {
    const filename = asset.slug + '.json'
    const snippet = readJson(path.join(root, 'public/snippets', filename))
    const item = readJson(path.join(dir, filename))
    const response = await request(filename + '?v=1')
    assert.equal(response.status, 200)
    assert.deepEqual(JSON.parse(response.body), item, asset.slug)
    const file = 'vibe/' + componentBasename(asset.slug) + '.tsx'
    assert.equal(item.name, asset.slug)
    assert.equal(item.title, asset.name)
    assert.equal(item.type, 'registry:component')
    assert.deepEqual(item.files[0], { type: item.type, path: file, target: '@components/' + file, content: snippet.code })
    assert.ok(item.docs.includes(snippet.componentName))
    assert.deepEqual(item.dependencies, snippet.dependencies
      .filter(dep => !['react', 'react-dom', 'tailwindcss'].includes(dep))
      .map(dep => dep + '@' + devDependencies[dep]))
    const licenses = [projectLicense]
    if (snippet.sourceType === 'boardui') licenses.push(boardLicense)
    if (snippet.code.includes('Apache License, Version 2.0')) licenses.push(tokenLicense)
    assert.deepEqual(item.files.slice(1).map(f => f.content), licenses)
    assert.ok(item.files.slice(1).every(f => f.type === 'registry:file' && f.target === '@components/' + f.path && f.path.startsWith('vibe/licenses/')))
  }
  assert.deepEqual(await request('registry.json', 'HEAD'), { status: 200, body: undefined })
  assert.equal((await request('not-a-dictionary-asset.json')).status, 404)
  console.log(`Verified ${effects.length} shadcn items, dependency ranges, sources and notices across dev and static output at ${base}r/.`)
} finally {
  await server.close()
}
