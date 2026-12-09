import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { selectedProjectAssets } from './curation-rules.mjs'
import { createRegistryItemReader, registryEntry, registryIndex, registryItemSchema } from './shadcn-item.mjs'

function writeRegistry(root, preferred, destination) {
  const index = registryIndex(preferred, 'vibe-favorites')
  const readItem = createRegistryItemReader(root)
  const parent = path.dirname(destination)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-registry-'))
  try {
    const write = (name, value) => fs.writeFileSync(path.join(staged, name + '.json'), JSON.stringify(value), { flag: 'wx' })
    write('registry', index)
    for (const entry of index.items) write(entry.name, readItem(entry))
    // Give the published directory normal read/traverse permissions for a static server.
    fs.chmodSync(staged, 0o777 & ~process.umask())
    fs.renameSync(staged, destination)
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
  return { destination, components: preferred.length, indexFile: path.join(destination, 'registry.json') }
}

export function exportShadcn(root, effects, library, output, { registry = false } = {}) {
  const destination = path.resolve(output)
  if (!registry && path.extname(destination) !== '.json') throw new Error('导出文件名需要以 .json 结尾')
  if (fs.lstatSync(destination, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${destination}`)
  const { preferred } = selectedProjectAssets(effects, library)
  if (registry) return writeRegistry(root, preferred, destination)
  if (!preferred.length) throw new Error('请先使用 vibe-dict favorite <slug> 收藏要导出的组件。')

  const readItem = createRegistryItemReader(root)
  const files = []
  const notices = new Map()
  const dependencies = new Set()
  const docs = []
  for (const asset of preferred) {
    const item = readItem(registryEntry(asset))
    for (const file of item.files) {
      if (file.type === 'registry:file') notices.set(file.target, file)
      else files.push(file)
    }
    for (const dependency of item.dependencies) dependencies.add(dependency)
    docs.push(item.docs)
  }
  const block = {
    $schema: registryItemSchema, name: 'vibe-favorites', type: 'registry:block',
    title: 'Vibe Dictionary favorites', dependencies: [...dependencies].sort(),
    files: [...files, ...notices.values()], docs: docs.join('\n'),
  }

  const directory = path.dirname(destination)
  fs.mkdirSync(directory, { recursive: true })
  const temporary = path.join(directory, '.' + randomUUID() + '.tmp')
  try {
    fs.writeFileSync(temporary, JSON.stringify(block, null, 2) + '\n', { flag: 'wx' })
    // Publish complete JSON only if another exporter has not claimed this name.
    fs.linkSync(temporary, destination)
  } finally {
    fs.rmSync(temporary, { force: true })
  }
  return { destination, components: preferred.length, dependencies: block.dependencies }
}
