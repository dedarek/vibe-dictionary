import { readComponentSnippet } from './add-component.mjs'
import { compactRules, selectedAssets } from './curation-rules.mjs'

const rules = {
  uri: 'vibe://project/rules.md', name: 'Project design rules', mimeType: 'text/markdown',
  description: 'Current favorites, implementation prompts and banned assets.',
}
const source = {
  uriTemplate: 'vibe://components/{slug}.tsx', name: 'Component TSX', mimeType: 'text/plain',
  description: 'Standalone TSX for a component allowed by this project. Use a catalog slug.',
}
const pageSize = 50

export class ResourceError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

export function createProjectResources(root, effects, store) {
  const components = effects.map(asset => ({
    uri: source.uriTemplate.replace('{slug}', asset.slug), name: asset.name,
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
    const library = store.read()
    if (uri === rules.uri) {
      const text = compactRules(selectedAssets(effects, library.favorites, library.deleted))
      return { contents: [{ uri, mimeType: rules.mimeType, text }] }
    }
    const asset = effects[positions.get(uri)]
    if (!asset || library.deleted.has(asset.id)) throw new ResourceError(-32002, 'Resource unavailable in this project.')
    const { code } = readComponentSnippet(root, asset.slug)
    return { contents: [{ uri, mimeType: source.mimeType, text: code }] }
  }

  return {
    'resources/list': list,
    'resources/templates/list': ({ cursor }) => {
      if (cursor !== undefined) throw new ResourceError(-32602, 'Invalid resource template list cursor.')
      return { resourceTemplates: [source] }
    },
    'resources/read': read,
  }
}
