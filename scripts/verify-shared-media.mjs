import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { build } from 'vite'

export function checkSharedMediaAdd({ kit, directory, cli }) {
  const { components } = JSON.parse(fs.readFileSync(path.join(kit, 'manifest.json')))
  const illustrated = components.filter(component => component.media.length)
  const sample = illustrated.find(component => component.media.length >= 2)
  const add = (slug, ...flags) => cli('add', slug, '--out', directory, '--shared-media', ...flags)
  const audit = () => cli('audit', '--out', directory)
  const preview = add(sample.slug, '--dry-run')
  assert.deepEqual(preview.media, sample.media.map(file => ({ file, action: 'create' })))
  assert.ok(!fs.existsSync(directory))
  const plain = components.find(component => !component.media.length)
  assert.deepEqual(add(plain.slug).media, [])
  assert.ok(!fs.existsSync(path.join(directory, 'media')))

  const seen = new Set()
  let installed = 0
  for (const item of illustrated) {
    const result = add(item.slug)
    assert.equal(result.action, 'create')
    assert.deepEqual(result.media, item.media.map(file => ({ file, action: seen.has(file) ? 'skip' : 'create' })))
    const actual = fs.readFileSync(result.destination, 'utf8')
    const kitSource = fs.readFileSync(path.join(kit, item.file), 'utf8')
    assert.equal(actual, kitSource.replaceAll('new URL("../media/', 'new URL("./media/'))
    installed += Buffer.byteLength(actual)
    for (const file of item.media) seen.add(file)
  }
  assert.equal(fs.readdirSync(path.join(directory, 'media')).length, seen.size)
  for (const file of seen) {
    const bytes = fs.readFileSync(path.join(directory, file))
    assert.deepEqual(bytes, fs.readFileSync(path.join(kit, file)))
    installed += bytes.length
  }
  assert.equal(audit().ok, true)

  const [missing, changed] = sample.media
  fs.unlinkSync(path.join(directory, missing))
  fs.writeFileSync(path.join(directory, changed), 'edited')
  assert.throws(audit, error => {
    const row = JSON.parse(error.stdout).components.find(item => item.slug === sample.slug)
    return error.status === 1 && row.mediaIssues.some(i => i.file === missing && i.issue === 'missing')
      && row.mediaIssues.some(i => i.file === changed && i.issue === 'different')
  })
  assert.throws(() => add(sample.slug), error => {
    const report = JSON.parse(error.stdout)
    return error.status === 1 && report.action === 'conflict'
      && report.media.find(image => image.file === missing).action === 'blocked'
  })
  assert.ok(!fs.existsSync(path.join(directory, missing)))
  const repair = add(sample.slug, '--force', '--dry-run')
  assert.equal(repair.action, 'skip')
  assert.deepEqual(repair.media.slice(0, 2), [{ file: missing, action: 'create' }, { file: changed, action: 'replace' }])
  assert.equal(fs.readFileSync(path.join(directory, changed), 'utf8'), 'edited')
  assert.deepEqual(add(sample.slug, '--force'), { ...repair, dryRun: false })
  assert.ok(add(sample.slug).media.every(image => image.action === 'skip'))
  assert.equal(audit().ok, true)
  console.log(`Individual offline installs: ${illustrated.length} image-bearing components, ${seen.size} images, ${installed} TSX + image bytes. Verified deduplication, conflict and repair.`)
}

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
