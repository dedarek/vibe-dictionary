import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const dist = process.argv[2] ?? 'dist'
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'))
const directory = 'src/boardui/components/application/docs/previews'
const groups = ['basics', 'forms', 'pickers', 'overlays', 'tables', 'workspace', 'charts', 'chat']
const packs = new Set(groups.map(group => `${directory}/${group}.tsx`))

// Follow only static imports. Vite preloads this entire closure for a dynamic import.
function dependencies(key, seen = new Set()) {
  if (seen.has(key)) return seen
  seen.add(key)
  for (const dependency of manifest[key].imports ?? []) dependencies(dependency, seen)
  return seen
}

const initial = dependencies('index.html')
const preview = dependencies('preview.html')
assert.ok(manifest['preview.html'].isEntry, 'Missing standalone preview page')
assert.ok(!preview.has('index.html') && !initial.has('preview.html'), 'Preview and gallery must boot independently')
const { effects } = JSON.parse(fs.readFileSync(new URL('../src/data/catalog.json', import.meta.url), 'utf8'))
// Use catalog content, independent of minified identifiers and chunk names.
const prompts = effects.map(effect => effect.vibePrompt).filter(prompt => /^[\w ,.-]{32,}$/.test(prompt))
assert.ok(prompts.length, 'Expected catalog prompts suitable for bundle checks')
const previewJs = [...preview].map(key => fs.readFileSync(path.join(dist, manifest[key].file), 'utf8')).join('')
assert.ok(prompts.every(prompt => !previewJs.includes(prompt)), 'Standalone previews load gallery prompts')
console.log(`Standalone preview startup: ${Buffer.byteLength(previewJs)} JS bytes, no gallery prompts.`)
for (const key of packs) {
  assert.ok(manifest[key]?.isDynamicEntry, `Missing independent preview pack: ${key}`)
  assert.ok(!initial.has(key) && !preview.has(key), `Startup loads ${key}`)
  for (const dependency of dependencies(key)) {
    assert.ok(dependency === key || !packs.has(dependency), `${key} also loads ${dependency}`)
  }
}
console.log(`Verified independent production loading for ${packs.size} BoardUI preview packs.`)

const brandPacks = Object.keys(manifest).filter(key =>
  key === 'src/demos/BigTechAuthenticCasesDemos.tsx' || key.startsWith('src/demos/authentic/'),
).filter(key => manifest[key].isDynamicEntry)
for (const brand of ['VSCode', 'AntDesign', 'GitHub']) {
  assert.ok(brandPacks.includes(`src/demos/authentic/${brand}.tsx`), `Missing lazy brand pack: ${brand}`)
}
for (const pack of brandPacks) {
  assert.ok(!initial.has(pack) && !preview.has(pack), `Startup loads ${pack}`)
  const loaded = dependencies(pack)
  assert.deepEqual(brandPacks.filter(key => loaded.has(key)), [pack], `Coupled packs: ${pack}`)
}
console.log(`Verified independent production loading for ${brandPacks.length} authentic brand packs.`)

// A brand can pull another brand's CSS through a shared JS dependency.
// Inspect the whole static import closure, including the initial gallery.
const studyFamilies = {
  'index.html': [],
  'preview.html': [],
  'src/demos/BigTechAuthenticCasesDemos.tsx': ['apple'],
  'src/demos/authentic/Google.tsx': ['google'],
  'src/demos/authentic/OpenAI.tsx': ['openai'],
  'src/demos/authentic/AWS.tsx': ['aws'],
  'src/demos/authentic/Tencent.tsx': ['tencent', 'wechat'],
  'src/demos/authentic/LinearVercel.tsx': ['linear', 'vercel'],
}
for (const [entry, expected] of Object.entries(studyFamilies)) {
  const families = new Set()
  for (const key of dependencies(entry)) {
    const source = fs.readFileSync(path.join(dist, manifest[key].file), 'utf8')
    for (const match of source.matchAll(/\.bt-study\[data-family="([a-z]+)"\]/g)) families.add(match[1])
  }
  assert.deepEqual([...families].sort(), expected, `Unexpected study styles loaded by ${entry}`)
}
console.log('Verified on-demand loading of eight study family styles in six production packs.')
