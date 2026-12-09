import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { checkExportDirectory } from './check-export.mjs'
import { selectedProjectAssets } from './curation-rules.mjs'
import { createRegistryItemReader, registryEntry, registryIndex, registryItemSchema } from './shadcn-item.mjs'

export function parseShadcnArgs([output, ...args]) {
  if (!output || output.startsWith('--')) throw new Error('用法: vibe-dict export-shadcn <file.json|dir> [--registry] [--from <file|->] [--check] [--json]')
  const { values } = parseArgs({
    args,
    options: {
      from: { type: 'string', multiple: true },
      registry: { type: 'boolean' },
      check: { type: 'boolean' },
      json: { type: 'boolean' },
    },
  })
  if (values.from && (values.from.length !== 1 || !values.from[0])) throw new Error('--from 需要一份 JSON 清单或 -')
  return { output, from: values.from?.[0], registry: values.registry, check: values.check }
}

function emitRegistry(root, assets, name, write) {
  const index = registryIndex(assets, name)
  write('registry.json', JSON.stringify(index))
  if (!index.items.length) return
  const readItem = createRegistryItemReader(root)
  for (const entry of index.items) write(entry.name + '.json', JSON.stringify(readItem(entry)))
}

function exportRegistry(root, assets, name, destination, check) {
  const report = { destination, components: assets.length, indexFile: path.join(destination, 'registry.json') }
  if (check) {
    const result = checkExportDirectory(destination, ({ write }) => emitRegistry(root, assets, name, write))
    return { ...report, ...result }
  }
  const parent = path.dirname(destination)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-registry-'))
  try {
    emitRegistry(root, assets, name, (file, bytes) => fs.writeFileSync(path.join(staged, file), bytes, { flag: 'wx' }))
    // Give the published directory normal read/traverse permissions for a static server.
    fs.chmodSync(staged, 0o777 & ~process.umask())
    fs.renameSync(staged, destination)
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
  return report
}

export function exportShadcn(root, effects, library, output, { registry, check, shortlist } = {}) {
  const destination = path.resolve(output)
  if (!registry && path.extname(destination) !== '.json') throw new Error('导出文件名需要以 .json 结尾')
  const entry = fs.lstatSync(destination, { throwIfNoEntry: false })
  if (entry && !check) throw new Error(`目标路径已存在: ${destination}`)
  const assets = shortlist ?? selectedProjectAssets(effects, library).preferred
  const name = shortlist ? 'vibe-selection' : 'vibe-favorites'
  const banned = shortlist?.find(asset => library.deleted.has(asset.id))
  if (banned) throw new Error(`拒绝导出: ${banned.slug} 已被用户拉黑`)
  if (registry) return exportRegistry(root, assets, name, destination, check)
  if (!assets.length) {
    if (!check) throw new Error(shortlist ? '清单为空，导出单文件至少需要一个组件。' : '请先使用 vibe-dict favorite <slug> 收藏要导出的组件。')
    const issues = entry ? [{ file: path.basename(destination), issue: 'unexpected' }] : []
    return { destination, components: 0, dependencies: [], ok: !issues.length, issues }
  }

  const readItem = createRegistryItemReader(root)
  const files = []
  const notices = new Map()
  const dependencies = new Set()
  const docs = []
  for (const asset of assets) {
    const item = readItem(registryEntry(asset))
    for (const file of item.files) {
      if (file.type === 'registry:file') notices.set(file.target, file)
      else files.push(file)
    }
    for (const dependency of item.dependencies) dependencies.add(dependency)
    docs.push(item.docs)
  }
  const block = {
    $schema: registryItemSchema, name, type: 'registry:block',
    title: shortlist ? 'Vibe Dictionary selection' : 'Vibe Dictionary favorites',
    dependencies: [...dependencies].sort(),
    files: [...files, ...notices.values()], docs: docs.join('\n'),
  }

  const bytes = Buffer.from(JSON.stringify(block, null, 2) + '\n')
  const report = { destination, components: assets.length, dependencies: block.dependencies }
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
