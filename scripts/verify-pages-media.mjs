import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const [dist = 'dist', base = '/vibe-dictionary/'] = process.argv.slice(2)
assert.ok(base.startsWith('/') && base.endsWith('/'), 'Expected the build base, including its trailing slash')
const assets = path.join(dist, 'assets')
const previewHtml = fs.readFileSync(path.join(dist, 'preview.html'), 'utf8')
const previewScript = previewHtml.match(/<script\b[^>]*\bsrc="([^"]+)"/)?.[1]
assert.ok(previewScript?.startsWith(base + 'assets/'), `Preview entry outside deployment base: ${previewScript}`)
assert.ok(fs.statSync(path.join(dist, previewScript.slice(base.length))).isFile())
const images = new Set()
// Check the emitted URLs so this also covers tree-shaken vendor code, JSX props,
// image lists and CSS backgrounds after Vite has substituted the deployment base.
const imagePath = /["'`(](\/(?:[\w.%~-]+\/)*[\w.%~-]+\.(?:avif|gif|jpe?g|png|svg|webp))(?=["'`)#?])/gi
for (const file of fs.readdirSync(assets).filter(name => /\.(js|css)$/.test(name))) {
  const bundle = fs.readFileSync(path.join(assets, file), 'utf8')
  for (const [, url] of bundle.matchAll(imagePath)) {
    assert.ok(url.startsWith(base), `${file}: image outside deployment base ${base}: ${url}`)
    const output = path.join(dist, decodeURIComponent(url.slice(base.length)))
    assert.ok(fs.statSync(output, { throwIfNoEntry: false })?.isFile(), `${file}: missing image ${url}`)
    images.add(url)
  }
}
assert.ok(images.size, 'No image paths found in build output')
console.log(`Verified ${images.size} emitted image URLs under ${base}.`)

// The visionOS study loads all three studio photos across its Library and Explore views.
let studioBytes = 0
for (const name of ['portrait', 'abstract-art', 'macro-watch']) {
  const file = `images/${name}.jpg`
  assert.ok(images.has(base + file), `Missing studio photo URL: ${file}`)
  studioBytes += fs.statSync(path.join(dist, file)).size
}
assert.ok(studioBytes <= 900 * 1024, `Studio photos exceed 900 KiB combined: ${studioBytes} bytes`)
console.log(`Studio photo payload: ${studioBytes} bytes.`)

// The archive mirrors former public paths. A smaller derivative can reuse a path.
const archive = fileURLToPath(new URL('./media-archive/', import.meta.url))
const publishedOriginals = []
for (const name of fs.readdirSync(archive, { recursive: true })) {
  const original = path.join(archive, name)
  const source = fs.statSync(original)
  if (!source.isFile()) continue
  const published = path.join(dist, name)
  const stat = fs.statSync(published, { throwIfNoEntry: false })
  if (!stat?.isFile() || stat.size !== source.size) continue
  if (fs.readFileSync(published).equals(fs.readFileSync(original))) publishedOriginals.push(name)
}
assert.deepEqual(publishedOriginals, [], 'Pages includes archived media at its former public path')
