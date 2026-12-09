import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'
import { createServer } from 'vite'

// Exercise the registered Vite middleware and CLI against one disposable project.
export async function checkGalleryPreferences(root, temp, [a, b, c]) {
  const file = path.join(temp, 'gallery-library.json')
  fs.writeFileSync(file, JSON.stringify({ favorites: [a.slug], deleted: ['future-asset'], label: 'Studio' }))
  const previous = process.env.VIBE_LIBRARY_PATH
  process.env.VIBE_LIBRARY_PATH = file
  let server
  try {
    server = await createServer({
      root, cacheDir: path.join(temp, 'gallery-vite-cache'),
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true, include: [] },
    })
    function request(method, change) {
      return new Promise((resolve, reject) => {
        const req = Object.assign(Readable.from(change ? [JSON.stringify(change)] : []), {
          url: '/api/preferences', method, headers: { 'content-type': 'application/json' },
        })
        const res = {
          statusCode: 200, setHeader() {},
          end(data) { resolve({ status: this.statusCode, data: JSON.parse(data) }) },
        }
        server.middlewares(req, res, reject)
      })
    }

    const asset = (id, from, to) => request('POST', { type: 'asset', id, from, to })
    const original = (await request('GET')).data
    assert.deepEqual(original.favorites, [a.id])
    execFileSync(process.execPath, [path.join(root, 'bin/vibe-dict.mjs'), 'favorite', b.slug])
    const saved = await asset(c.id, 'allowed', 'deleted')
    assert.deepEqual(saved, { status: 200, data: { favorites: [a.id, b.id], deleted: [c.id] } })
    assert.deepEqual(await asset(c.id, 'allowed', 'deleted'), saved)
    const conflict = await asset(c.id, 'allowed', 'favorite')
    assert.equal(conflict.status, 409)
    assert.deepEqual(conflict.data.current, saved.data)
    const empty = { favorites: [], deleted: [] }
    const before = fs.readFileSync(file, 'utf8')
    assert.equal((await request('POST', { type: 'replace', before: original, after: empty })).status, 409)
    assert.equal((await request('POST', empty)).status, 400)
    assert.equal((await asset(-1, 'allowed', 'deleted')).status, 400)
    assert.equal((await request('POST', { type: 'replace', before: saved.data, after: { favorites: [], deleted: [null] } })).status, 400)
    assert.equal(fs.readFileSync(file, 'utf8'), before)
    const imported = { favorites: [a.id, c.id], deleted: [c.id] }
    assert.deepEqual((await request('POST', { type: 'replace', before: saved.data, after: imported })).data,
      { favorites: [a.id], deleted: [c.id] })
    assert.deepEqual((await asset(c.id, 'deleted', 'allowed')).data, { favorites: [a.id], deleted: [] })
    const latest = (await request('GET')).data
    assert.deepEqual((await request('POST', { type: 'replace', before: latest, after: empty })).data, empty)
    const disk = JSON.parse(fs.readFileSync(file, 'utf8'))
    assert.deepEqual(disk.deleted, ['future-asset'])
    assert.equal(disk.label, 'Studio')

    fs.writeFileSync(file + '.lock', '')
    assert.ok((await asset(b.id, 'allowed', 'favorite')).status >= 400)
    assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), disk)
    fs.unlinkSync(file + '.lock')
    fs.writeFileSync(file, '{')
    assert.equal((await request('GET')).status, 500)
    assert.equal((await asset(b.id, 'allowed', 'favorite')).status, 500)
    assert.equal(fs.readFileSync(file, 'utf8'), '{')
    console.log('Gallery and CLI preserved concurrent edits, rejected stale replacements, and respected locked or malformed files.')
  } finally {
    if (previous === undefined) delete process.env.VIBE_LIBRARY_PATH
    else process.env.VIBE_LIBRARY_PATH = previous
    await server?.close()
  }
}
