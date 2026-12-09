import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, readComponentSnippet } from './add-component.mjs'
import { compactRules, selectedAssets } from './curation-rules.mjs'

const notices = [
  ['LICENSE', 'LICENSE'],
  ['src/boardui/LICENSE', 'licenses/BoardUI-MIT.txt'],
  ['src/boardui/components/base/token-input/LICENSE', 'licenses/token-input-Apache-2.0.txt'],
]

export function exportKit(root, effects, library, output) {
  const directory = path.resolve(output)
  if (fs.lstatSync(directory, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${directory}`)

  const chosen = selectedAssets(effects, library.favorites, library.deleted)
  if (chosen.preferred.length !== library.favorites.size || chosen.banned.length !== library.deleted.size) {
    throw new Error('偏好文件含有当前词典无法识别的资产。运行 vibe-dict doctor 查看详情。')
  }
  const parent = path.dirname(directory)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-kit-'))
  try {
    const writeJson = (file, value) => fs.writeFileSync(path.join(staged, file), JSON.stringify(value, null, 2) + '\n')
    fs.mkdirSync(path.join(staged, 'components'))
    const components = chosen.preferred.map(({ id, slug }) => {
      const { code, componentName, dependencies } = readComponentSnippet(root, slug)
      const file = `components/${componentBasename(slug)}.tsx`
      fs.writeFileSync(path.join(staged, file), code, { flag: 'wx' })
      return { id, slug, file, componentName, dependencies }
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
    return { directory, components: components.length, banned: chosen.banned.length, dependencies }
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
}
