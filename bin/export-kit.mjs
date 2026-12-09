import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { readComponentSnippet } from './add-component.mjs'
import { hostPackages } from './component-source.mjs'
import { selectedProjectAssets } from './curation-rules.mjs'
import { kitComponent, kitDocuments } from './kit-format.mjs'
import { withSharedMedia } from './shared-media.mjs'

const notices = [
  ['LICENSE', 'LICENSE'],
  ['src/boardui/LICENSE', 'licenses/BoardUI-MIT.txt'],
  ['src/boardui/components/base/token-input/LICENSE', 'licenses/token-input-Apache-2.0.txt'],
]

const packageName = '@vibe-dictionary/kit'

function packageManifest(root, components, packages) {
  const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  const dependencies = {}
  const peerDependencies = {}
  for (const name of packages) {
    const range = devDependencies[name]
    if (!range) throw new Error(`Missing package version for ${name}`)
    const target = hostPackages.has(name) ? peerDependencies : dependencies
    target[name] = range
  }
  return {
    name: packageName, private: true, type: 'module',
    exports: {
      ...Object.fromEntries(components.map(({ slug, file }) => ['./' + slug, './' + file])),
      './tailwind.css': './tailwind.css',
    },
    files: ['components', 'media', 'tailwind.css', 'manifest.json', 'vibe-library.json', 'AGENTS.md', 'licenses', 'LICENSE'],
    dependencies, peerDependencies,
  }
}

function emitKit(root, chosen, options, { mkdir, write: writeFile }) {
  // Older callers pass the shared-media flag as the fifth argument.
  const { sharedMedia, npmPackage } = typeof options === 'boolean' ? { sharedMedia: options } : options
  const digest = npmPackage ? createHash('sha256') : null
  function write(file, bytes) {
    // Frame paths and contents so identical packs receive the same npm version.
    digest?.update(file + '\0' + Buffer.byteLength(bytes) + '\0').update(bytes)
    writeFile(file, bytes)
  }
  mkdir('components')
  const writtenMedia = new Set()
  const components = chosen.preferred.map(asset => {
    const snippet = readComponentSnippet(root, asset.slug)
    const component = kitComponent(asset, snippet)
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
    write(component.file, code)
    return component
  })
  const { documents, dependencies } = kitDocuments(chosen, components)
  for (const [file, text] of Object.entries(documents)) write(file, text)
  mkdir('licenses')
  for (const [source, target] of notices) write(target, fs.readFileSync(path.join(root, source)))
  let packageVersion
  if (npmPackage) {
    write('tailwind.css', components.length ? '@source "./components";\n' : '/* No favorite components. */\n')
    const manifest = packageManifest(root, components, dependencies)
    const revision = digest.update(JSON.stringify(manifest)).digest('hex').slice(0, 16)
    packageVersion = '0.0.0-kit-' + revision
    writeFile('package.json', JSON.stringify({ ...manifest, version: packageVersion }, null, 2) + '\n')
  }
  return { components: components.length, banned: chosen.banned.length, dependencies,
    ...(sharedMedia && { mediaFiles: writtenMedia.size }), ...(npmPackage && { packageName, packageVersion }) }
}

export function checkKit(root, effects, library, output, options = {}) {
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
  const summary = emitKit(root, chosen, options, { mkdir, write })
  for (const file of remaining.keys()) issues.push({ file, issue: 'unexpected' })
  issues.sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : 0)
  return { directory, preferencesFile: library.preferencesFile, ...summary, ok: !issues.length, issues }
}

export function exportKit(root, effects, library, output, options = {}) {
  const directory = path.resolve(output)
  if (fs.lstatSync(directory, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${directory}`)

  const chosen = selectedProjectAssets(effects, library)
  const parent = path.dirname(directory)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-kit-'))
  try {
    const summary = emitKit(root, chosen, options, {
      mkdir: file => fs.mkdirSync(path.join(staged, file)),
      write: (file, bytes) => fs.writeFileSync(path.join(staged, file), bytes, { flag: 'wx' }),
    })
    fs.renameSync(staged, directory)
    return { directory, ...summary }
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
}
