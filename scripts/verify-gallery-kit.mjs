import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { checkKit, verifyKit } from '../bin/export-kit.mjs'

export async function checkGalleryKit(vite, root, temp, effects) {
  const { exportDesignKit } = await vite.ssrLoadModule('/src/data/designKit.ts')
  const originalFetch = globalThis.fetch
  const nativeCompression = globalThis.CompressionStream
  class UnsupportedCompression {
    constructor() {
      throw new TypeError('Unsupported format')
    }
  }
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
    const sizes = {}
    for (const [name, preferred, deleted, compression] of [
      ['mixed', effects.slice(0, 7), banned, nativeCompression], ['bans-only', [], banned, nativeCompression],
      ['all', effects, [], nativeCompression], ['stored', effects, [], undefined],
      ['unsupported-format', effects.slice(0, 7), banned, UnsupportedCompression],
    ]) {
      globalThis.CompressionStream = compression
      requested.length = 0
      const file = await exportDesignKit(slugs(preferred), slugs(deleted), signal)
      sizes[name] = file.size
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
      const report = verifyKit(root, effects, library, zip)
      assert.equal(report.ok, true)
      assert.equal(report.components, requested.length)
      assert.deepEqual(checkKit(root, effects, library, directory).issues, [])
      if (name === 'all') {
        const out = path.join(temp, 'installed gallery ZIP')
        const prefs = path.join(temp, 'gallery-recipient.json')
        const original = JSON.stringify({ favorites: ['case-apple-control-center'], deleted: [] })
        fs.writeFileSync(prefs, original)
        const cli = (...args) => JSON.parse(execFileSync(process.execPath,
          [path.join(root, 'bin/vibe-dict.mjs'), ...args, '--out', out, '--json'], {
            cwd: temp, encoding: 'utf8', env: { ...process.env, VIBE_LIBRARY_PATH: prefs },
          }))
        const installed = cli('add', '--kit', zip, '--shared-media')
        assert.deepEqual(installed.components.map(c => c.slug), requested)
        const audit = cli('audit', '--require-kit', zip)
        assert.ok(audit.ok && audit.components.length === requested.length)
        assert.deepEqual(audit.missingRequested, [])
        assert.deepEqual(audit.noticeIssues, [])
        assert.deepEqual(audit.unrecognized, [])
        assert.equal(fs.readFileSync(prefs, 'utf8'), original)
        assert.deepEqual(fs.readdirSync(out).filter(name => !name.endsWith('.tsx')).sort(), ['licenses', 'media'])
        console.log(`Installed ${installed.components.length} components, ${installed.media.length} images and ${installed.notices.length} notices directly from the gallery ZIP and audited their bytes.`)
      }
    }
    assert.ok(sizes.all < sizes.stored / 2, 'Expected native compression to at least halve the full design kit')
    console.log(`All ${effects.length} favorites: ${sizes.stored} bytes stored, ${sizes.all} bytes compressed. Both archives matched the CLI export.`)
    const controller = new AbortController()
    globalThis.CompressionStream = class extends nativeCompression {
      constructor(format) {
        super(format)
        queueMicrotask(() => controller.abort())
      }
    }
    await assert.rejects(exportDesignKit(slugs(banned), new Set(), controller.signal), { name: 'AbortError' })
    globalThis.CompressionStream = nativeCompression
    damaged = true
    await assert.rejects(exportDesignKit(slugs(banned), new Set(), signal), /Missing component name/)
    damaged = false
    await assert.rejects(exportDesignKit(slugs(banned), new Set(), AbortSignal.abort()), { name: 'AbortError' })
    console.log(`Gallery ZIP matched CLI kits for a mixed selection, bans alone and all ${effects.length} favorites. Damaged and cancelled exports rejected.`)
  } finally {
    globalThis.fetch = originalFetch
    globalThis.CompressionStream = nativeCompression
  }
}
