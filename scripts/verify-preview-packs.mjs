import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'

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

// Check the browser's import graph. Lucide retains each component's display
// name in production so these checks survive minification and hashed filenames.
const applePack = 'src/demos/BigTechAuthenticCasesDemos.tsx'
const apple = dependencies(applePack, new Set(preview))
const landing = dependencies(applePack, new Set(initial))
dependencies('src/demos/VisualStyleDemos.tsx', landing)
const icons = Object.keys(manifest).find(key => manifest[key].name === 'icons')
const demoIcons = Object.keys(manifest).find(key => manifest[key].name === 'icons-demos')
assert.ok(icons && initial.has(icons) && apple.has(icons), 'Gallery and Apple should reuse the icon chunk')
assert.ok(demoIcons && !landing.has(demoIcons) && !apple.has(demoIcons), 'Startup loads icons used only in other demos')
const bundle = key => fs.readFileSync(path.join(dist, manifest[key].file), 'utf8')
const softSurfaces = 'src/demos/SoftSurfaceDemos.tsx'
assert.ok(manifest[softSurfaces]?.isDynamicEntry, 'Soft-surface spring demos must load on demand')
const includesMotion = keys => [...keys].some(key => bundle(key).includes('data-framer-portal-id'))
assert.ok(includesMotion(dependencies(softSurfaces)), 'Expected the motion runtime in the soft-surface pack')
assert.ok(!includesMotion(landing) && !includesMotion(apple), 'The default gallery and Apple preview load the motion runtime')
const kit = 'src/data/designKit.ts'
assert.ok(manifest[kit]?.isDynamicEntry && [...dependencies(kit)].some(key => bundle(key).includes('deflate-raw')),
  'Expected native ZIP compression in the on-demand kit')
assert.ok(![...initial, ...preview].some(key => bundle(key).includes('deflate-raw')), 'Startup loads kit compression')
assert.ok(bundle(icons).includes('"Wifi"'), 'Expected the reused Wi-Fi glyph in shared icons')
assert.ok(bundle(demoIcons).includes('"GitPullRequest"') && !bundle(icons).includes('"GitPullRequest"'),
  'The pull request glyph belongs with the deferred demos')
for (const pack of ['GitHub', 'OpenAI']) {
  assert.ok(dependencies(`src/demos/authentic/${pack}.tsx`).has(demoIcons), `${pack} must reuse the deferred icons`)
}
for (const group of [icons, demoIcons]) {
  assert.equal((bundle(group).match(/@license lucide-react\b/g) ?? []).length, 1,
    'Keep one Lucide license banner per shared icon chunk')
}
assert.ok([...apple].some(key => bundle(key).includes('"BatteryFull"')), 'Missing Apple battery glyph')
assert.ok(![...initial].some(key => bundle(key).includes('"BatteryFull"')), 'Gallery startup loads the Apple battery glyph')
for (const [label, keys] of [
  ['Gallery startup', initial],
  ['Default gallery with nearby cards', landing],
  ['Apple Control Center cold preview', apple],
]) {
  const files = [...keys].map(key => fs.readFileSync(path.join(dist, manifest[key].file)))
  const bytes = files.reduce((sum, file) => sum + file.length, 0)
  const gzip = files.reduce((sum, file) => sum + gzipSync(file).length, 0)
  console.log(`${label}: ${bytes} JS bytes (${gzip} gzipped) in ${files.length} files.`)
}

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
