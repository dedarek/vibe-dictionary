#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const localLibrary = path.resolve('vibe-library.json')
const projectLibrary = path.join(root, 'vibe-library.json')
const { effects } = JSON.parse(fs.readFileSync(path.join(root, 'src/data/catalog.json'), 'utf8'))
const bySlug = new Map(effects.map((asset) => [asset.slug, asset]))
const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const statuses = ['all', 'favorite', 'allowed', 'deleted']

const describeString = (description) => ({ type: 'string', minLength: 1, description })
const inputSchema = (properties = {}, required = []) => ({
  type: 'object', properties, required, additionalProperties: false,
})
const slugInput = inputSchema({ slug: describeString('Exact catalog slug, such as bento-grid.') }, ['slug'])
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

function preferencesPath() {
  return fs.existsSync(localLibrary) ? localLibrary : projectLibrary
}

function assetIds(entries) {
  if (!Array.isArray(entries)) throw new Error('vibe-library.json must contain favorites and deleted arrays.')
  return new Set(entries.map((entry) => bySlug.get(entry)?.id ?? entry))
}

function readLibrary(file = preferencesPath()) {
  let data
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') data = { favorites: [], deleted: [] }
    else if (error instanceof SyntaxError) throw new Error(`Invalid JSON in ${file}.`)
    else throw error
  }

  const deleted = assetIds(data?.deleted)
  const favorites = assetIds(data?.favorites)
  for (const id of deleted) favorites.delete(id)
  return { data, favorites, deleted }
}

function updateLibrary(change) {
  const file = preferencesPath()
  const lock = `${file}.lock`
  let descriptor
  try {
    descriptor = fs.openSync(lock, 'wx')
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`A curation write is in progress for ${file}. Retry the tool call.`)
    throw error
  }

  const temporary = `${file}.${randomUUID()}.tmp`
  try {
    const { data, favorites, deleted } = readLibrary(file)
    const result = change({ favorites, deleted })
    const next = {
      ...data,
      version: data.version ?? 1,
      updatedAt: new Date().toISOString(),
      favorites: [...favorites],
      deleted: [...deleted],
    }
    fs.writeFileSync(temporary, `${JSON.stringify(next, null, 2)}\n`, { flag: 'wx' })
    fs.renameSync(temporary, file)
    return { ...result, preferencesFile: file }
  } finally {
    fs.closeSync(descriptor)
    fs.rmSync(lock)
    fs.rmSync(temporary, { force: true })
  }
}

function assetStatus(asset, library) {
  if (library.deleted.has(asset.id)) return 'deleted'
  return library.favorites.has(asset.id) ? 'favorite' : 'allowed'
}

function assetSummary(asset, library) {
  const { id, slug, name, description, category, brands = [], tags = [] } = asset
  return { id, slug, name, description, category, brands, tags, status: assetStatus(asset, library) }
}

function listAssets({ category, brand, tag, status = 'all', limit }) {
  const library = readLibrary()
  const matches = (value, filter) => filter === undefined || value.toLowerCase() === filter.trim().toLowerCase()
  const results = effects.map((asset) => assetSummary(asset, library)).filter((asset) => (
    matches(asset.category, category) &&
    (brand === undefined || asset.brands.some((value) => matches(value, brand))) &&
    (tag === undefined || asset.tags.some((value) => matches(value, tag))) &&
    (status === 'all' || status === asset.status || (status === 'allowed' && asset.status === 'favorite'))
  ))
  return results.slice(0, limit)
}

function searchAssets({ query }) {
  const library = readLibrary()
  const needle = query.trim().toLowerCase()
  return effects.filter((asset) => [
    asset.slug, asset.name, asset.description, asset.vibePrompt, asset.category,
    ...(asset.aliases ?? []), ...(asset.brands ?? []), ...(asset.tags ?? []),
  ].some((field) => field?.toLowerCase().includes(needle))).map((asset) => assetSummary(asset, library))
}

function designSystemPrompt() {
  const library = readLibrary()
  const favorites = []
  const allowed = []
  const banned = []
  for (const asset of effects) {
    const reference = `${asset.name} (\`${asset.slug}\`)`
    switch (assetStatus(asset, library)) {
      case 'favorite':
        favorites.push(`- **${reference}**\n  - Spec: ${asset.vibePrompt}`)
        break
      case 'deleted':
        banned.push(`- NEVER USE ${reference}`)
        break
      default:
        allowed.push(`- ${reference} — ${asset.description}`)
    }
  }

  const section = (heading, rule, items) => [`## ${heading}`, rule, '', items.join('\n') || '_None._'].join('\n')
  return [
    '# Personal Design System',
    section('Favorites', 'Prefer these assets and follow their implementation specs.', favorites),
    section('Allowed', 'Use these other permitted assets when they fit the task.', allowed),
    section('Banned (NEVER USE)', 'NEVER USE or recommend any asset listed here.', banned),
  ].join('\n\n')
}

function requireAsset(slug) {
  const asset = bySlug.get(slug.trim().toLowerCase())
  if (!asset) throw new Error(`Unknown asset slug: ${slug}`)
  return asset
}

function readSnippet({ id, slug }) {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(root, 'src/snippets/snippets.json'), 'utf8'))
    const entries = raw.snippets ?? raw
    const entry = Array.isArray(entries)
      ? entries.find((snippet) => snippet?.slug === slug || snippet?.id === id)
      : entries[slug] ?? entries[id]
    if (typeof entry === 'string') return { sourceFile: null, code: entry }
    const code = entry?.code ?? entry?.sourceCode
    if (typeof code === 'string') {
      const { componentName, sourceType, dependencies } = entry
      return { sourceFile: entry.sourceFile ?? entry.file ?? null, componentName, sourceType, dependencies, code }
    }
  } catch {
    // A missing or unreadable snippet index still leaves the catalog and CLI source map available.
  }
  return null
}

function readComponentSource(asset) {
  try {
    const cli = path.join(root, 'bin/vibe-dict.mjs')
    const data = execFileSync(process.execPath, [cli, 'show', asset.slug], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
    const { sourceFile } = JSON.parse(data)
    if (sourceFile) return { sourceFile, code: fs.readFileSync(path.join(root, sourceFile), 'utf8') }
  } catch {
    // Returning the metadata and implementation prompt is useful even without a source file.
  }
  return { sourceFile: null, code: null }
}

function getAssetCode({ slug }) {
  const asset = requireAsset(slug)
  return { ...asset, status: assetStatus(asset, readLibrary()), ...(readSnippet(asset) ?? readComponentSource(asset)) }
}

function toggleFavorite({ slug }) {
  const asset = requireAsset(slug)
  return updateLibrary((library) => {
    if (library.deleted.has(asset.id)) throw new Error(`Restore the banned asset before favoriting it: ${asset.slug}`)
    const favorite = !library.favorites.delete(asset.id)
    if (favorite) library.favorites.add(asset.id)
    return { slug: asset.slug, status: assetStatus(asset, library), favorite }
  })
}

function banAsset({ slug }) {
  const asset = requireAsset(slug)
  return updateLibrary((library) => {
    library.deleted.add(asset.id)
    library.favorites.delete(asset.id)
    return { slug: asset.slug, status: 'deleted' }
  })
}

const tools = [
  {
    name: 'list_assets',
    description: 'List catalog assets with their curation status. Combine optional filters to narrow results.',
    inputSchema: inputSchema({
      category: describeString('Exact category ID, such as animation or boardui-ai-blocks.'),
      brand: describeString('Exact brand tag, such as apple, openai, google, aws, tencent, or linear.'),
      tag: describeString('Exact catalog tag, such as 视觉风格 or 表单.'),
      status: { type: 'string', enum: statuses, description: 'Defaults to all. Allowed includes favorites and excludes banned assets.' },
      limit: { type: 'integer', minimum: 1, description: 'Maximum number of matches to return. Omit to return all matches.' },
    }),
    handler: listAssets,
  },
  {
    name: 'search_assets',
    description: 'Search names, slugs, descriptions, aliases, prompts, categories, brands, and tags. Results identify banned assets.',
    inputSchema: inputSchema({ query: describeString('Case-insensitive text to find in the catalog.') }, ['query']),
    handler: searchAssets,
  },
  {
    name: 'get_design_system_prompt',
    description: 'Return Markdown design rules from current curation: Favorites to prefer, other Allowed assets, and Banned assets marked NEVER USE.',
    inputSchema: inputSchema(),
    handler: designSystemPrompt,
  },
  {
    name: 'get_asset_code',
    description: 'Return an asset’s catalog metadata, vibePrompt, curation status, and source code when available. A null code means to use the vibePrompt as the implementation guide.',
    inputSchema: slugInput,
    handler: getAssetCode,
  },
  {
    name: 'toggle_favorite',
    description: 'Add or remove an asset from Favorites in vibe-library.json. Banned assets must be restored before they can be favorited.',
    inputSchema: slugInput,
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: false },
    handler: toggleFavorite,
  },
  {
    name: 'ban_asset',
    description: 'Persistently ban an asset in vibe-library.json, remove it from Favorites, and mark it NEVER USE in the design rules.',
    inputSchema: slugInput,
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true },
    handler: banAsset,
  },
]

function validateArguments(args, schema) {
  if (!isObject(args)) throw new Error('Tool arguments must be a JSON object.')
  for (const name of schema.required) {
    if (!Object.hasOwn(args, name)) throw new Error(`Missing required argument: ${name}`)
  }
  for (const [name, value] of Object.entries(args)) {
    if (!Object.hasOwn(schema.properties, name)) throw new Error(`Unknown argument: ${name}`)
    const rule = schema.properties[name]
    if (rule.type === 'string' && (typeof value !== 'string' || value.trim() === '')) {
      throw new Error(`${name} must be a non-empty string.`)
    }
    if (rule.enum && !rule.enum.includes(value)) throw new Error(`${name} must be one of: ${rule.enum.join(', ')}`)
    if (rule.type === 'integer' && (!Number.isSafeInteger(value) || value < rule.minimum)) {
      throw new Error(`${name} must be an integer of at least ${rule.minimum}.`)
    }
  }
}

function callTool(tool, args) {
  try {
    validateArguments(args, tool.inputSchema)
    const output = tool.handler(args)
    return { content: [{ type: 'text', text: typeof output === 'string' ? output : JSON.stringify(output) }] }
  } catch (error) {
    return { content: [{ type: 'text', text: error.message }], isError: true }
  }
}

function send(payload) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...payload })}\n`)
}

function rpcError(id, code, message) {
  send({ id, error: { code, message } })
}

const lines = createInterface({ input: process.stdin, crlfDelay: Infinity, terminal: false })
for await (const line of lines) {
  if (!line.trim()) continue
  let request
  try {
    request = JSON.parse(line)
  } catch {
    rpcError(null, -32700, 'Parse error')
    continue
  }

  if (!isObject(request) || request.jsonrpc !== '2.0' || typeof request.method !== 'string') {
    rpcError(null, -32600, 'Invalid request')
    continue
  }
  if (!Object.hasOwn(request, 'id')) continue // Includes notifications/initialized.
  const { id, method, params } = request
  if (id !== null && typeof id !== 'number' && typeof id !== 'string') {
    rpcError(null, -32600, 'Invalid request ID')
    continue
  }
  if (params !== undefined && !isObject(params)) {
    rpcError(id, -32602, 'Parameters must be a JSON object')
    continue
  }

  switch (method) {
    case 'initialize':
      send({ id, result: {
        protocolVersion: versions.includes(params?.protocolVersion) ? params.protocolVersion : versions[0],
        capabilities: { tools: {} },
        serverInfo: { name: 'vibe-dict-mcp', version: '1.0.0' },
      } })
      break
    case 'ping':
      send({ id, result: {} })
      break
    case 'tools/list':
      send({ id, result: { tools: tools.map(({ handler, ...definition }) => ({
        ...definition,
        annotations: definition.annotations ?? { readOnlyHint: true },
      })) } })
      break
    case 'tools/call': {
      const tool = tools.find(({ name }) => name === params?.name)
      if (!tool) rpcError(id, -32602, 'Unknown tool name')
      else send({ id, result: callTool(tool, params.arguments === undefined ? {} : params.arguments) })
      break
    }
    default:
      rpcError(id, -32601, 'Method not found')
  }
}
