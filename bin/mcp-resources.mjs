import { readVerifiedAsset } from './asset-integrity.mjs'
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

  function read({ uri }) {
    if (typeof uri !== 'string' || !uri.trim()) throw new ResourceError(-32602, 'Expected a resource URI.')
    const licenseSource = licenseSources.get(uri)
    if (licenseSource) {
      const text = readVerifiedAsset(root, licenseSource).toString('utf8')
      return { contents: [{ uri, mimeType: license.mimeType, text }] }
    }
    const library = store.read()
    if (uri === rules.uri) {
      const text = compactRules(selectedAssets(effects, library.favorites, library.deleted))
      return { contents: [{ uri, mimeType: rules.mimeType, text }] }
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
      return { contents: [{ uri, mimeType: mediaMimeType(file), blob: bytes.toString('base64') }] }
    }
    const text = sharedInstall ? withSharedMedia(code, '.').code : code
    return { contents: [{ uri, mimeType: source.mimeType, text }] }
  }

  return {
    'resources/list': list,
    'resources/templates/list': ({ cursor }) => {
      if (cursor !== undefined) throw new ResourceError(-32602, 'Invalid resource template list cursor.')
      return { resourceTemplates: [source, image, license, sharedInstallSource] }
    },
    'resources/read': read,
  }
}
