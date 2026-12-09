import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { checkExportDirectory } from './check-export.mjs'
import { selectedProjectAssets } from './curation-rules.mjs'
import { createRegistryItemReader, registryEntry, registryIndex, registryItemSchema } from './shadcn-item.mjs'

function emitRegistry(root, preferred, write) {
  const index = registryIndex(preferred, 'vibe-favorites')
  write('registry.json', JSON.stringify(index))
  if (!index.items.length) return
  const readItem = createRegistryItemReader(root)
  for (const entry of index.items) write(entry.name + '.json', JSON.stringify(readItem(entry)))
}

function exportRegistry(root, preferred, destination, check) {
  const report = { destination, components: preferred.length, indexFile: path.join(destination, 'registry.json') }
  if (check) {
    const result = checkExportDirectory(destination, ({ write }) => emitRegistry(root, preferred, write))
    return { ...report, ...result }
  }
  const parent = path.dirname(destination)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-registry-'))
  try {
    emitRegistry(root, preferred, (file, bytes) => fs.writeFileSync(path.join(staged, file), bytes, { flag: 'wx' }))
    // Give the published directory normal read/traverse permissions for a static server.
    fs.chmodSync(staged, 0o777 & ~process.umask())
    fs.renameSync(staged, destination)
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
  return report
}

export function exportShadcn(root, effects, library, output, { registry = false, check = false } = {}) {
  const destination = path.resolve(output)
  if (!registry && path.extname(destination) !== '.json') throw new Error('导出文件名需要以 .json 结尾')
  const entry = fs.lstatSync(destination, { throwIfNoEntry: false })
  if (entry && !check) throw new Error(`目标路径已存在: ${destination}`)
  const { preferred } = selectedProjectAssets(effects, library)
  if (registry) return exportRegistry(root, preferred, destination, check)
  if (!preferred.length) {
    if (!check) throw new Error('请先使用 vibe-dict favorite <slug> 收藏要导出的组件。')
    const issues = entry ? [{ file: path.basename(destination), issue: 'unexpected' }] : []
    return { destination, components: 0, dependencies: [], ok: !issues.length, issues }
  }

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

  const bytes = Buffer.from(JSON.stringify(block, null, 2) + '\n')
  const report = { destination, components: preferred.length, dependencies: block.dependencies }
  if (check) {
    const issues = []
    const file = path.basename(destination)
    if (!entry) issues.push({ file, issue: 'missing' })
    else if (!entry.isFile()) issues.push({ file, issue: 'wrong-type' })
    else if (!fs.readFileSync(destination).equals(bytes)) issues.push({ file, issue: 'different' })
    return { ...report, ok: !issues.length, issues }
  }

  const directory = path.dirname(destination)
  fs.mkdirSync(directory, { recursive: true })
  const temporary = path.join(directory, '.' + randomUUID() + '.tmp')
  try {
    fs.writeFileSync(temporary, bytes, { flag: 'wx' })
    // Publish complete JSON only if another exporter has not claimed this name.
    fs.linkSync(temporary, destination)
  } finally {
    fs.rmSync(temporary, { force: true })
  }
  return report
}
