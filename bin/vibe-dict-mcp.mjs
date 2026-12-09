#!/usr/bin/env node
import { assetFields, assetStatus, countDimensions, queryAssets, statuses } from './catalog-query.mjs'
import { createCatalogSearch } from './catalog-search.mjs'
import { createCurationStore } from './curation.mjs'
import { batchInput } from './curation-batch.mjs'
import { compactRules, selectedAssets } from './curation-rules.mjs'
import { listPresets, usePreset } from './presets.mjs'
import { componentMediaUri, componentSourceUri, contentPage, createProjectResources, McpError, noticeReference, readMcpSnippet } from './mcp-resources.mjs'
import { createProjectPrompts } from './mcp-prompts.mjs'
import { componentBasename } from './component-source.mjs'
import { integrityFile, readIntegrityManifest, readVerifiedAsset, sha256 } from './asset-integrity.mjs'
import { resolveShortlist } from './shortlist.mjs'
import { componentNotices } from './component-notices.mjs'
import { kitComponent } from './kit-format.mjs'
import { mediaMimeType, withSharedMedia } from './shared-media.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const { effects, categories } = JSON.parse(fs.readFileSync(path.join(root, 'src/data/catalog.json'), 'utf8'))
const searchAssets = createCatalogSearch(categories)
const bySlug = new Map(effects.map((asset) => [asset.slug, asset]))
const libraryStore = createCurationStore(root, bySlug)
const resourceMethods = createProjectResources(root, effects, libraryStore)
const projectMethods = { ...resourceMethods, ...createProjectPrompts(effects, bySlug, libraryStore, searchAssets) }
const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']

const describeString = (description) => ({ type: 'string', minLength: 1, description })
const inputSchema = (properties = {}, required = []) => ({
  type: 'object', properties, required, additionalProperties: false,
})
const slugInput = inputSchema({ slug: describeString('Exact catalog slug, such as bento-grid.') }, ['slug'])
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

const summaryFields = ['id', 'slug', 'name', 'description', 'category', 'brands', 'tags', 'status']
function findAssets(filters) {
  const library = libraryStore.read()
  const options = filters.countBy === undefined ? { fields: summaryFields, ...filters } : filters
  return queryAssets(effects, library, options, searchAssets)
}

function designSystemPrompt({ format = 'full' }) {
  const library = libraryStore.read()
  if (format === 'compact') {
    return compactRules(selectedAssets(effects, library.favorites, library.deleted))
  }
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

function getAssetDetails({ slug }) {
  const asset = requireAsset(slug)
  return { ...asset, status: assetStatus(asset, libraryStore.read()) }
}

function imageReference(slug, file, bytes) {
  return { file, uri: componentMediaUri(slug, file), mimeType: mediaMimeType(file), bytes: bytes.length }
}

function sharedSource(asset, snippet) {
  const { code, media } = withSharedMedia(snippet.code)
  return {
    ...kitComponent(asset, snippet), code, sourceType: snippet.sourceType, sourceFile: null,
    media: [...media].map(([file, bytes]) => imageReference(asset.slug, file, bytes)),
  }
}

function getAssetCode({ slug, pageBytes, cursor, mediaMode }) {
  const asset = getAssetDetails({ slug })
  if (asset.status === 'deleted') throw new Error(`Source is banned by project curation: ${asset.slug}`)
  const sharedPrefix = 'shared/'
  const sharedCursor = cursor?.startsWith(sharedPrefix) ?? false
  const shared = mediaMode === undefined ? sharedCursor : mediaMode === 'shared'
  if (cursor !== undefined && sharedCursor !== shared) throw new Error('Source cursor uses a different media mode.')
  const snippet = readMcpSnippet(root, asset.slug)
  const { componentName, sourceType, dependencies, code } = snippet
  const source = shared ? sharedSource(asset, snippet) : { sourceFile: null, componentName, sourceType, dependencies, code }
  const notices = componentNotices(snippet).map(noticeReference)
  const result = { ...asset, ...source, notices }
  if (pageBytes !== undefined || cursor !== undefined) {
    const { chunk, page } = contentPage(asset.slug, source.code, pageBytes, sharedCursor ? cursor.slice(sharedPrefix.length) : cursor)
    if (shared && page.nextCursor) page.nextCursor = sharedPrefix + page.nextCursor
    return { ...result, code: chunk.toString('utf8'), page }
  }
  return result
}

function fileIntegrity(content) {
  return { bytes: Buffer.byteLength(content), sha256: sha256(content) }
}

function getInstallManifest({ assets, mediaMode = 'embedded', includeIntegrity = false }) {
  const selection = resolveShortlist(assets, bySlug)
  const { deleted } = libraryStore.read()
  const banned = selection.find(asset => deleted.has(asset.id))
  if (banned) throw new Error(`Source is banned by project curation: ${banned.slug}`)

  const digests = selection.length ? readIntegrityManifest(path.join(root, integrityFile)) : null
  const requiredNotices = new Set()
  const images = new Map()
  const components = selection.map(({ slug }) => {
    const snippet = readMcpSnippet(root, slug, digests)
    for (const notice of componentNotices(snippet)) requiredNotices.add(notice)
    let code = snippet.code
    if (mediaMode === 'shared') {
      const shared = withSharedMedia(code, '.')
      code = shared.code
      for (const [file, bytes] of shared.media) {
        if (images.has(file)) continue
        const image = imageReference(slug, file, bytes)
        if (includeIntegrity) image.sha256 = sha256(bytes)
        images.set(file, image)
      }
    }
    return {
      slug, file: componentBasename(slug) + '.tsx', uri: componentSourceUri(slug, mediaMode),
      componentName: snippet.componentName, dependencies: snippet.dependencies,
      ...(includeIntegrity && fileIntegrity(code)),
    }
  })
  const notices = Array.from(requiredNotices, notice => {
    const bytes = readVerifiedAsset(root, notice.source, digests)
    return { ...noticeReference(notice), ...(includeIntegrity && { bytes: bytes.length, sha256: digests[notice.source] }) }
  })
  const dependencies = [...new Set(components.flatMap(component => component.dependencies))].sort()
  return { components, dependencies, notices, ...(mediaMode === 'shared' && { media: [...images.values()] }) }
}

function toggleFavorite({ slug }) {
  const asset = requireAsset(slug)
  return libraryStore.update((library) => {
    if (library.deleted.has(asset.id)) throw new Error(`Restore the banned asset before favoriting it: ${asset.slug}`)
    const favorite = !library.favorites.delete(asset.id)
    if (favorite) library.favorites.add(asset.id)
    return { slug: asset.slug, status: assetStatus(asset, library), favorite }
  })
}

function banAsset({ slug }) {
  const asset = requireAsset(slug)
  return libraryStore.update((library) => {
    library.deleted.add(asset.id)
    library.favorites.delete(asset.id)
    return { slug: asset.slug, status: 'deleted' }
  })
}

const pagination = {
  offset: { type: 'integer', minimum: 0, description: 'Number of filtered matches to skip. Defaults to zero.' },
  limit: { type: 'integer', minimum: 1, description: 'Maximum matches to return. Omit to return all remaining matches.' },
}
const statusFilter = { type: 'string', enum: statuses, description: 'Defaults to all. Allowed includes favorites and excludes banned assets.' }
const catalogFilters = {
  fields: { type: 'array', minItems: 1, uniqueItems: true, items: { type: 'string', enum: assetFields },
    description: 'Return only these fields for each match, in order. Request slug for a shortlist, or add vibePrompt and dependencies to plan implementation. Use with asset rows only (omit countBy).' },
  category: describeString('Exact category ID, such as animation or boardui-ai-blocks.'),
  brand: describeString('Exact brand tag, such as apple or google.'),
  tag: describeString('Exact catalog tag, such as 视觉风格 or 表单.'),
  status: statusFilter,
  availableDependencies: { type: 'array', items: { type: 'string', minLength: 1 },
    description: 'Only match components whose required packages are all in this list. Include host packages such as react and tailwindcss. Compares package names only.' },
  countBy: { type: 'string', enum: countDimensions, description: 'Discover available filter values. Returns totalAssets, withoutValue, totalValues and a page of {value,count} ordered by count. Offset and limit page the values.' },
  ...pagination,
}
const presetId = describeString('Preset ID returned by list_presets, such as apple-minimal.')

const tools = [
  {
    name: 'list_presets',
    description: 'List gallery style presets with their favorite and banned slugs.',
    inputSchema: inputSchema(),
    handler: listPresets,
  },
  {
    name: 'preview_preset',
    description: 'Preview each status change for this project. Pass the revision to apply_preset to apply the reviewed changes.',
    inputSchema: inputSchema({ id: presetId }, ['id']),
    handler: ({ id }) => usePreset(libraryStore, effects, id, { preview: true }),
  },
  {
    name: 'apply_preset',
    description: 'Replace favorites and bans for all known assets with a gallery preset, restoring every other known asset to allowed. Optional expectedRevision guards against a changed preview.',
    inputSchema: inputSchema({ id: presetId, expectedRevision: describeString('Revision returned by preview_preset.') }, ['id']),
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true },
    handler: ({ id, expectedRevision }) => usePreset(libraryStore, effects, id, { expectedRevision }),
  },
  {
    name: 'list_assets',
    description: 'List catalog assets with their curation status. Combine optional filters to narrow results.',
    inputSchema: inputSchema(catalogFilters),
    handler: findAssets,
  },
  {
    name: 'search_assets',
    description: 'Search names, slugs, descriptions, aliases, prompts, categories, brands, and tags. Return matches in relevance order with their project status.',
    inputSchema: inputSchema({ query: describeString('Space-separated terms across catalog fields, e.g. apple slider. Use #403 for an exact ID.'), ...catalogFilters }, ['query']),
    handler: findAssets,
  },
  {
    name: 'get_asset_details',
    description: 'Read a catalog entry, including its interaction hint, design prompt and current project status, without loading source.',
    inputSchema: slugInput,
    handler: getAssetDetails,
  },
  {
    name: 'get_design_system_prompt',
    description: 'Return Markdown design rules from current curation. Use compact for favorite specs, bans and a default allowance. Full also lists every remaining asset.',
    inputSchema: inputSchema({
      format: { type: 'string', enum: ['full', 'compact'], description: 'Defaults to full. Compact matches the gallery rule exports.' },
    }),
    handler: designSystemPrompt,
  },
  {
    name: 'get_install_manifest',
    description: 'Plan an install for a shortlist from list_assets or search_assets. Returns TSX filenames, named exports, package names and license notices. Download multiple URIs with read_resources, or one with resources/read or read_resource. Save component and notice text at file relative to the component directory. With shared images, also decode each media resource blob from base64 and save it at file under the same directory. Checks current bans and package integrity. Writes no files.',
    inputSchema: inputSchema({
      assets: { type: 'array', items: { type: 'object', properties: slugInput.properties, required: ['slug'] },
        description: 'Catalog rows containing slug. Keeps the first occurrence in shortlist order. Extra row fields are ignored.' },
      mediaMode: { type: 'string', enum: ['embedded', 'shared'], description: 'Defaults to embedded images. Use shared for one media file per distinct image across the shortlist.' },
      includeIntegrity: { type: 'boolean', description: 'Include bytes and sha256 for every destination file. Compare with local files to skip matching downloads. Hash UTF-8 text or decoded image bytes.' },
    }, ['assets']),
    handler: getInstallManifest,
  },
  {
    name: 'read_resource',
    description: 'Read a Vibe resource by URI, including files from get_install_manifest. Append each text page as UTF-8 or decode each blob page separately from base64. Repeat with the same URI and page.nextCursor until null.',
    inputSchema: inputSchema({
      uri: describeString('Exact vibe:// URI from a manifest or resource listing.'),
      pageBytes: { type: 'integer', minimum: 4, description: 'Maximum file bytes per page before encoding. Defaults to 8192 on the first read.' },
      cursor: describeString('Previous page.nextCursor for this URI. Retains the page size.'),
    }, ['uri']),
    handler: resourceMethods.readPage,
  },
  {
    name: 'read_resources',
    description: 'Read consecutive manifest or project resources in one byte budget. Each contents entry has the read_resource page format. Drop the first completed URIs, pass the last page.nextCursor if non-null, and repeat with the remaining queue. An error returns no pages.',
    inputSchema: inputSchema({
      uris: { type: 'array', minItems: 1, maxItems: 32, items: describeString('Exact vibe:// resource URI.'),
        description: 'Next 1 to 32 URIs in download order. A cursor resumes the first URI only.' },
      pageBytes: { type: 'integer', minimum: 4, description: 'Total decoded file bytes across this call. Defaults to 8192 on every call.' },
      cursor: describeString('Continuation cursor for the first URI, from read_resources or read_resource.'),
    }, ['uris']),
    handler: resourceMethods.readBatch,
  },
  {
    name: 'get_asset_code',
    description: 'Return metadata and source for a permitted asset. Save each notices entry by reading its URI with resources/read and writing the returned text to file. Project bans are checked on each call. Use pageBytes (e.g. 8192) for large components and pass page.nextCursor until null. With slug alone, code is the full source. If the packaged source is missing or fails verification, the tool returns an error.',
    inputSchema: inputSchema({
      ...slugInput.properties,
      mediaMode: { type: 'string', enum: ['embedded', 'shared'], description: 'Defaults to embedded. Use shared to read TSX without inline image data. Save code at file and read each media URI with resources/read for the image bytes at its file path. The cursor remembers this mode.' },
      pageBytes: { type: 'integer', minimum: 4, description: 'Maximum UTF-8 bytes of code per page. The cursor remembers this budget.' },
      cursor: describeString('Pass the previous page.nextCursor for the same slug to read the next part.'),
    }, ['slug']),
    handler: getAssetCode,
  },
  {
    name: 'curate_assets',
    description: 'Apply a changes list from vibe-dict diff or supply one change per slug in an atomic batch. An empty list makes no changes. Replaying the same targets skips already applied changes. Use from to detect conflicting edits.',
    inputSchema: batchInput,
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true },
    handler: ({ changes, includeUndo }) => libraryStore.curate({ changes }, includeUndo),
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
    if (rule.type === 'boolean' && typeof value !== 'boolean') throw new Error(`${name} must be a boolean.`)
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
        capabilities: { tools: {}, resources: {}, prompts: {}, completions: {} },
        serverInfo: { name: 'vibe-dict-mcp', version: '1.0.0' },
      } })
      break
    case 'ping':
      send({ id, result: {} })
      break
    case 'resources/list':
    case 'resources/templates/list':
    case 'resources/read':
    case 'prompts/list':
    case 'prompts/get':
    case 'completion/complete':
      try {
        send({ id, result: projectMethods[method](params ?? {}) })
      } catch (error) {
        rpcError(id, error instanceof McpError ? error.code : -32603, error.message)
      }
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
