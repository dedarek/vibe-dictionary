import { readVerifiedAsset, sha256 } from './asset-integrity.mjs'
import { readComponentSnippet } from './add-component.mjs'
import { allComponentNotices } from './component-notices.mjs'
import { compactRules, selectedAssets } from './curation-rules.mjs'
import { mediaMimeType, withSharedMedia } from './shared-media.mjs'

const rules = {
  uri: 'vibe://project/rules.md', name: 'Project design rules', mimeType: 'text/markdown',
  description: 'Current favorites, implementation prompts and banned assets.',
}
const source = {
  uriTemplate: 'vibe://components/{slug}.tsx', name: 'Component TSX', mimeType: 'text/plain',
  description: 'Standalone TSX for a component allowed by this project. Use a catalog slug.',
}
const sharedInstallSource = {
  ...source, uriTemplate: source.uriTemplate + '?media=shared', name: 'Component TSX with shared images',
  description: 'TSX for an install alongside a media/ directory. Use the image paths from get_install_manifest.',
}
export function componentSourceUri(slug, mediaMode = 'embedded') {
  const template = mediaMode === 'shared' ? sharedInstallSource : source
  return template.uriTemplate.replace('{slug}', slug)
}
export function componentMediaUri(slug, file) {
  return `vibe://components/${slug}/${file}`
}
const image = {
  uriTemplate: componentMediaUri('{slug}', 'media/{filename}'), name: 'Component image',
  description: 'Original image bytes for a permitted component. Use a URI returned by get_asset_code with mediaMode shared.',
}
const license = {
  uriTemplate: 'vibe://licenses/{filename}', name: 'Component license notice', mimeType: 'text/plain',
  description: 'Packaged license text. Use the URI and destination file returned in get_asset_code notices.',
}
export const resourceTemplates = [source, image, license, sharedInstallSource]
export function noticeReference({ file }) {
  return { file, uri: 'vibe://' + file }
}
const licenseSources = new Map(allComponentNotices.map(notice => [noticeReference(notice).uri, notice.source]))
const pageSize = 50

export class ResourceError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

export { ResourceError as McpError }

export function contentPage(key, content, pageBytes, cursor) {
  const text = typeof content === 'string'
  const bytes = text ? Buffer.from(content) : content
  const digest = sha256(bytes)
  let offset = 0
  if (cursor !== undefined) {
    const parts = /^(.+):([a-f0-9]{64}):([1-9]\d*):([1-9]\d*)$/.exec(cursor)
    if (!parts || parts[1] !== key) throw new Error(`Invalid source cursor for ${key}.`)
    if (parts[2] !== digest) throw new Error('Source changed. Restart without the cursor.')
    offset = Number(parts[3])
    pageBytes ??= Number(parts[4])
    if (offset >= bytes.length || (text && (bytes[offset] & 0xc0) === 0x80) ||
        !Number.isSafeInteger(Number(parts[4])) || Number(parts[4]) < 4) {
      throw new Error(`Invalid source cursor for ${key}.`)
    }
  }

  pageBytes ??= 8192
  let end = Math.min(bytes.length, offset + pageBytes)
  // Keep a UTF-8 scalar intact even when the requested cut falls inside it.
  while (text && end < bytes.length && (bytes[end] & 0xc0) === 0x80) end--
  return {
    chunk: bytes.subarray(offset, end),
    page: {
      offset, totalBytes: bytes.length,
      nextCursor: end < bytes.length ? `${key}:${digest}:${end}:${pageBytes}` : null,
    },
  }
}

export function readMcpSnippet(root, slug, digests) {
  return readComponentSnippet(root, slug, digests)
}

export function createProjectResources(root, effects, store) {
  const components = effects.map(asset => ({
    uri: componentSourceUri(asset.slug), name: asset.name,
    description: asset.description, mimeType: source.mimeType,
  }))
  const positions = new Map(components.map(({ uri }, index) => [uri, index]))

  function list({ cursor }) {
    const resources = []
    let start = 0
    if (cursor === undefined) resources.push(rules)
    else {
      const previous = positions.get(cursor)
      if (previous === undefined) throw new ResourceError(-32602, 'Invalid resource list cursor.')
      // Anchor to catalog order even if the previous favorite has since been removed.
      start = previous + 1
    }
    const { favorites, deleted } = store.read()
    for (let i = start; i < effects.length; i++) {
      const { id } = effects[i]
      if (!favorites.has(id) || deleted.has(id)) continue
      if (resources.length === pageSize) return { resources, nextCursor: resources.at(-1).uri }
      resources.push(components[i])
    }
    return { resources }
  }

  function resourceContent(uri) {
    if (typeof uri !== 'string' || !uri.trim()) throw new ResourceError(-32602, 'Expected a resource URI.')
    const licenseSource = licenseSources.get(uri)
    if (licenseSource) {
      const text = readVerifiedAsset(root, licenseSource).toString('utf8')
      return { mimeType: license.mimeType, content: text }
    }
    const library = store.read()
    if (uri === rules.uri) {
      const text = compactRules(selectedAssets(effects, library.favorites, library.deleted))
      return { mimeType: rules.mimeType, content: text }
    }
    const media = /^vibe:\/\/components\/([a-z0-9-]+)\/(media\/[a-f0-9]{64}\.[a-z]+)$/.exec(uri)
    const sharedInstall = /^vibe:\/\/components\/([a-z0-9-]+)\.tsx\?media=shared$/.exec(uri)
    const slug = media?.[1] ?? sharedInstall?.[1]
    const sourceUri = slug ? componentSourceUri(slug) : uri
    const asset = effects[positions.get(sourceUri)]
    if (!asset || library.deleted.has(asset.id)) throw new ResourceError(-32002, 'Resource unavailable in this project.')
    const { code } = readMcpSnippet(root, asset.slug)
    if (media) {
      const file = media[2]
      const bytes = withSharedMedia(code).media.get(file)
      if (!bytes) throw new ResourceError(-32002, 'Image unavailable for this component.')
      return { mimeType: mediaMimeType(file), content: bytes }
    }
    const text = sharedInstall ? withSharedMedia(code, '.').code : code
    return { mimeType: source.mimeType, content: text }
  }

  function readPage({ uri, pageBytes, cursor }) {
    const { mimeType, content } = resourceContent(uri)
    const { chunk, page } = contentPage(uri, content, pageBytes, cursor)
    const data = typeof content === 'string' ? { text: chunk.toString('utf8') } : { blob: chunk.toString('base64') }
    return { uri, mimeType, ...data, page }
  }

  return {
    'resources/list': list,
    'resources/templates/list': ({ cursor }) => {
      if (cursor !== undefined) throw new ResourceError(-32602, 'Invalid resource template list cursor.')
      return { resourceTemplates }
    },
    'resources/read': ({ uri }) => {
      const { mimeType, content } = resourceContent(uri)
      const data = typeof content === 'string' ? { text: content } : { blob: content.toString('base64') }
      return { contents: [{ uri, mimeType, ...data }] }
    },
    readPage,
    readBatch({ uris, pageBytes = 8192, cursor }) {
      if (!Array.isArray(uris) || !uris.length || uris.length > 32 ||
          !uris.every(uri => typeof uri === 'string' && uri.trim())) {
        throw new Error('uris must contain 1 to 32 non-empty URI strings.')
      }
      const contents = []
      let completed = 0
      let remaining = pageBytes
      for (const uri of uris) {
        // Start a new page only when a full UTF-8 scalar can fit.
        if (remaining < 4) break
        const part = readPage({ uri, pageBytes: remaining, cursor: completed === 0 ? cursor : undefined })
        contents.push(part)
        if (part.page.nextCursor !== null) break
        completed++
        remaining -= part.page.totalBytes - part.page.offset
      }
      return { contents, completed }
    },
  }
}
