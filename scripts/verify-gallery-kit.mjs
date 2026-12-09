import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { checkKit } from '../bin/export-kit.mjs'

export async function checkGalleryKit(vite, root, temp, effects) {
  const { exportDesignKit } = await vite.ssrLoadModule('/src/data/designKit.ts')
  const originalFetch = globalThis.fetch
  const requested = []
  let damaged = false
  globalThis.fetch = async (address, { signal }) => {
    signal.throwIfAborted()
    const [, slug] = /^\/snippets\/([a-z0-9-]+)\.json$/.exec(address)
    requested.push(slug)
    if (damaged) return Response.json({ slug, code: 'partial', dependencies: [] })
    return new Response(fs.readFileSync(path.join(root, 'public/snippets', slug + '.json')))
  }
  const signal = new AbortController().signal
  const slugs = assets => new Set(assets.map(a => a.slug))
  try {
    const banned = [effects[0]]
    for (const [name, preferred, deleted] of [
      ['mixed', effects.slice(0, 7), banned], ['bans-only', [], banned], ['all', effects, []],
    ]) {
      requested.length = 0
      const file = await exportDesignKit(slugs(preferred), slugs(deleted), signal)
      assert.equal(file.name, 'vibe-design-kit.zip')
      assert.deepEqual(requested, preferred.filter(asset => !deleted.includes(asset)).map(a => a.slug))
      const zip = path.join(temp, name + '.zip')
      const directory = path.join(temp, 'gallery-kit-' + name)
      fs.writeFileSync(zip, Buffer.from(await file.arrayBuffer()))
      fs.mkdirSync(directory)
      if (process.platform === 'win32') execFileSync('tar', ['-xf', zip, '-C', directory])
      else execFileSync('unzip', ['-q', zip, '-d', directory])
      const library = {
        favorites: new Set(preferred.filter(asset => !deleted.includes(asset)).map(a => a.id)),
        deleted: new Set(deleted.map(a => a.id)),
      }
      assert.deepEqual(checkKit(root, effects, library, directory).issues, [])
    }
    damaged = true
    await assert.rejects(exportDesignKit(slugs(banned), new Set(), signal), /Missing component name/)
    damaged = false
    await assert.rejects(exportDesignKit(slugs(banned), new Set(), AbortSignal.abort()), { name: 'AbortError' })
    console.log(`Gallery ZIP matched CLI kits for a mixed selection, bans alone and all ${effects.length} favorites. Damaged and cancelled exports rejected.`)
  } finally {
    globalThis.fetch = originalFetch
  }
}
