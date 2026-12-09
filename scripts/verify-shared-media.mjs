import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { build } from 'vite'

export async function checkSharedMedia({ root, directory, report, snippets, audit }) {
  const read = file => fs.readFileSync(path.join(directory, file))
  const { components } = JSON.parse(read('manifest.json'))
  const media = new Set()
  const entry = []
  const mime = { '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' }
  let originalBytes = 0
  let sharedBytes = 0
  let references = 0
  for (const component of components) {
    const source = read(component.file).toString()
    const { code } = JSON.parse(fs.readFileSync(path.join(snippets, component.slug + '.json')))
    originalBytes += Buffer.byteLength(code)
    sharedBytes += Buffer.byteLength(source)
    const referenced = new Set()
    const restored = source.replace(/new URL\("\.\.\/(media\/[a-f0-9]+\.\w+)", import\.meta\.url\)\.href/g, (_, file) => {
      referenced.add(file)
      media.add(file)
      references++
      return JSON.stringify('data:' + mime[path.extname(file)] + ';base64,' + read(file).toString('base64'))
    })
    assert.deepEqual([...referenced], component.media)
    assert.equal(restored === code, true, `Media round trip changed ${component.slug}`)
    assert.doesNotMatch(source, /return "data:image\/[^;]+;base64,/, component.slug)
    if (referenced.size) entry.push(`export { ${component.componentName} as Demo${component.id} } from "./${component.file}"`)
  }
  assert.deepEqual(new Set(fs.readdirSync(path.join(directory, 'media')).map(name => 'media/' + name)), media)
  assert.equal(report.mediaFiles, media.size)
  assert.ok(references > media.size)
  for (const file of media) sharedBytes += read(file).length
  assert.ok(sharedBytes < originalBytes)

  // Build the exported components from a consumer directory under a subpath.
  // Preserve the exports so every referenced image survives tree shaking.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(directory, 'node_modules'), 'junction')
  fs.writeFileSync(path.join(directory, 'entry.ts'), entry.join('\n'))
  const { output } = await build({
    root: directory, configFile: false, envFile: false, base: '/consumer/', logLevel: 'silent',
    esbuild: { jsx: 'automatic' },
    build: {
      write: false, minify: false, assetsInlineLimit: 0,
      rollupOptions: { input: path.join(directory, 'entry.ts'), preserveEntrySignatures: 'strict' },
    },
  })
  const emitted = output.filter(item => item.type === 'asset')
  const js = output.filter(item => item.type === 'chunk').map(item => item.code).join('\n')
  for (const file of media) {
    const bytes = read(file)
    const asset = emitted.find(item => Buffer.from(item.source).equals(bytes))
    assert.ok(asset && js.includes('/consumer/' + asset.fileName), `Missing production URL for ${file}`)
  }

  assert.equal(JSON.parse(audit()).ok, true)
  const [missing, changed] = media
  fs.unlinkSync(path.join(directory, missing))
  fs.appendFileSync(path.join(directory, changed), 'edited')
  assert.throws(audit, error => {
    assert.equal(error.status, 1)
    for (const item of JSON.parse(error.stdout).components) {
      const files = components.find(component => component.slug === item.slug).media
      const issues = files.filter(file => file === missing || file === changed)
        .map(file => ({ file, issue: file === missing ? 'missing' : 'different' }))
      assert.deepEqual(item.mediaIssues ?? [], issues)
      assert.equal(item.source, 'identical')
    }
    return true
  })
  console.log(`Shared-media kit: ${references} references in ${entry.length} components, ${media.size} distinct images. TSX + media: ${sharedBytes} bytes vs ${originalBytes} embedded. Consumer build and audit passed.`)
}
