import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, readComponentSnippet } from './add-component.mjs'
import { compactRules, selectedProjectAssets } from './curation-rules.mjs'
import { withSharedMedia } from './shared-media.mjs'

const notices = [
  ['LICENSE', 'LICENSE'],
  ['src/boardui/LICENSE', 'licenses/BoardUI-MIT.txt'],
  ['src/boardui/components/base/token-input/LICENSE', 'licenses/token-input-Apache-2.0.txt'],
]

function emitKit(root, chosen, sharedMedia, { mkdir, write }) {
  mkdir('components')
  const writtenMedia = new Set()
  const components = chosen.preferred.map(({ id, slug }) => {
    const snippet = readComponentSnippet(root, slug)
    const file = `components/${componentBasename(slug)}.tsx`
    const component = { id, slug, file, componentName: snippet.componentName, dependencies: snippet.dependencies }
    let code = snippet.code
    if (sharedMedia) {
      const shared = withSharedMedia(code)
      code = shared.code
      component.media = [...shared.media.keys()]
      for (const [asset, bytes] of shared.media) {
        if (writtenMedia.has(asset)) continue
        if (!writtenMedia.size) mkdir('media')
        write(asset, bytes)
        writtenMedia.add(asset)
      }
    }
    write(file, code)
    return component
  })
  const dependencies = [...new Set(components.flatMap(component => component.dependencies))].sort()
  const writeJson = (file, value) => write(file, JSON.stringify(value, null, 2) + '\n')
  writeJson('manifest.json', { version: 1, components, dependencies })
  writeJson('vibe-library.json', {
    version: 1, favorites: chosen.preferred.map(asset => asset.id), deleted: chosen.banned.map(asset => asset.id),
  })
  write('AGENTS.md', compactRules(chosen))
  mkdir('licenses')
  for (const [source, target] of notices) write(target, fs.readFileSync(path.join(root, source)))
  return { components: components.length, banned: chosen.banned.length, dependencies,
    ...(sharedMedia && { mediaFiles: writtenMedia.size }) }
}

export function checkKit(root, effects, library, output, sharedMedia = false) {
  const directory = path.resolve(output)
  const chosen = selectedProjectAssets(effects, library)
  const issues = []
  const directories = new Set()
  const remaining = new Map()

  // Enumerate only expected, real directories. One issue identifies an entire
  // missing or replaced subtree, including a symlink at the kit root.
  function inspect(file, isDirectory) {
    const entry = remaining.get(file)
    remaining.delete(file)
    if (!entry) issues.push({ file, issue: 'missing' })
    else if (!(isDirectory ? entry.isDirectory() : entry.isFile())) issues.push({ file, issue: 'wrong-type' })
    else return true
    return false
  }
  function mkdir(file) {
    if (file !== '.' && !directories.has(path.posix.dirname(file))) return
    if (!inspect(file, true)) return
    directories.add(file)
    for (const entry of fs.readdirSync(path.join(directory, file), { withFileTypes: true })) {
      remaining.set(path.posix.join(file, entry.name), entry)
    }
  }
  function write(file, bytes) {
    if (!directories.has(path.posix.dirname(file)) || !inspect(file, false)) return
    if (!fs.readFileSync(path.join(directory, file)).equals(Buffer.from(bytes))) issues.push({ file, issue: 'different' })
  }

  remaining.set('.', fs.lstatSync(directory, { throwIfNoEntry: false }))
  mkdir('.')
  const summary = emitKit(root, chosen, sharedMedia, { mkdir, write })
  for (const file of remaining.keys()) issues.push({ file, issue: 'unexpected' })
  issues.sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : 0)
  return { directory, preferencesFile: library.preferencesFile, ...summary, ok: !issues.length, issues }
}

export function exportKit(root, effects, library, output, sharedMedia = false) {
  const directory = path.resolve(output)
  if (fs.lstatSync(directory, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${directory}`)

  const chosen = selectedProjectAssets(effects, library)
  const parent = path.dirname(directory)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-kit-'))
  try {
    const summary = emitKit(root, chosen, sharedMedia, {
      mkdir: file => fs.mkdirSync(path.join(staged, file)),
      write: (file, bytes) => fs.writeFileSync(path.join(staged, file), bytes, { flag: 'wx' }),
    })
    fs.renameSync(staged, directory)
    return { directory, ...summary }
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
}
