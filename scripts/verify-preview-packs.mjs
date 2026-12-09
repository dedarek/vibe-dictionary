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
for (const key of packs) {
  assert.ok(manifest[key]?.isDynamicEntry, `Missing independent preview pack: ${key}`)
  assert.ok(!initial.has(key), `Gallery startup loads ${key}`)
  for (const dependency of dependencies(key)) {
    assert.ok(dependency === key || !packs.has(dependency), `${key} also loads ${dependency}`)
  }
}
console.log(`Verified independent production loading for ${packs.size} BoardUI preview packs.`)
