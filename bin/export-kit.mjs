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

export function exportKit(root, effects, library, output, sharedMedia = false) {
  const directory = path.resolve(output)
  if (fs.lstatSync(directory, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${directory}`)

  const chosen = selectedProjectAssets(effects, library)
  const parent = path.dirname(directory)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-kit-'))
  try {
    const writeJson = (file, value) => fs.writeFileSync(path.join(staged, file), JSON.stringify(value, null, 2) + '\n')
    fs.mkdirSync(path.join(staged, 'components'))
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
          if (!writtenMedia.size) fs.mkdirSync(path.join(staged, 'media'))
          fs.writeFileSync(path.join(staged, asset), bytes, { flag: 'wx' })
          writtenMedia.add(asset)
        }
      }
      fs.writeFileSync(path.join(staged, file), code, { flag: 'wx' })
      return component
    })
    const dependencies = [...new Set(components.flatMap(component => component.dependencies))].sort()
    writeJson('manifest.json', { version: 1, components, dependencies })
    writeJson('vibe-library.json', {
      version: 1, favorites: chosen.preferred.map(asset => asset.id), deleted: chosen.banned.map(asset => asset.id),
    })
    fs.writeFileSync(path.join(staged, 'AGENTS.md'), compactRules(chosen))
    fs.mkdirSync(path.join(staged, 'licenses'))
    for (const [source, target] of notices) fs.copyFileSync(path.join(root, source), path.join(staged, target))
    fs.renameSync(staged, directory)
    return { directory, components: components.length, banned: chosen.banned.length, dependencies,
      ...(sharedMedia && { mediaFiles: writtenMedia.size }) }
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
}
