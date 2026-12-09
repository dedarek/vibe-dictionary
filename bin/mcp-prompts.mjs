import { compactRules, selectedAssets } from './curation-rules.mjs'
import { componentSourceUri, McpError, resourceTemplates } from './mcp-resources.mjs'

const rules = { name: 'design-system', description: 'Use the current project’s favorites, design specifications and bans.' }
const implement = {
  name: 'implement-component', description: 'Implement a permitted catalog component using its design and interaction specifications.',
  arguments: [{ name: 'slug', description: 'Catalog slug, for example case-apple-control-center.', required: true }],
}
const prompts = [rules, implement]
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value)

export function createProjectPrompts(effects, bySlug, store, searchAssets) {
  function get({ name, arguments: args = {} }) {
    const prompt = prompts.find(item => item.name === name)
    if (!prompt) throw new McpError(-32602, 'Unknown prompt name.')
    if (!isRecord(args) || Object.keys(args).some(key => !prompt.arguments?.some(arg => arg.name === key))) {
      throw new McpError(-32602, 'Unexpected prompt arguments.')
    }
    const { favorites, deleted } = store.read()
    let text
    if (prompt === rules) {
      text = compactRules(selectedAssets(effects, favorites, deleted))
    } else {
      if (typeof args.slug !== 'string' || !args.slug.trim()) throw new McpError(-32602, 'Expected a catalog slug.')
      const asset = bySlug.get(args.slug.trim().toLowerCase())
      if (!asset || deleted.has(asset.id)) throw new McpError(-32602, 'Component unavailable in this project.')
      text = [
        `Implement ${asset.name} (\`${asset.slug}\`).`,
        asset.description, asset.vibePrompt, `Verify the interaction: ${asset.interactionHint}`,
        `Use the catalog TSX at ${componentSourceUri(asset.slug)}. Get its named export, dependencies and required license notices with get_install_manifest(${JSON.stringify({ assets: [{ slug: asset.slug }] })}).`,
      ].join('\n\n')
    }
    return { description: prompt.description, messages: [{ role: 'user', content: { type: 'text', text } }] }
  }

  function complete({ ref, argument }) {
    if (typeof argument?.name !== 'string' || typeof argument.value !== 'string') {
      throw new McpError(-32602, 'Expected an argument name and text to complete.')
    }
    if (ref?.type === 'ref/resource') {
      const template = resourceTemplates.find(item => item.uriTemplate === ref.uri)
      const variables = template?.uriTemplate.match(/\{\w+\}/g)
      if (!variables?.includes('{' + argument.name + '}')) throw new McpError(-32602, 'Unknown resource template argument.')
      if (argument.name !== 'slug') return { completion: { values: [], total: 0, hasMore: false } }
    } else if (ref?.type !== 'ref/prompt' || ref.name !== implement.name || argument.name !== 'slug') {
      throw new McpError(-32602, 'Unknown prompt argument.')
    }
    const { deleted } = store.read()
    const matches = searchAssets(effects.filter(asset => !deleted.has(asset.id)), argument.value)
    const values = matches.slice(0, 100).map(asset => asset.slug)
    return { completion: { values, total: matches.length, hasMore: matches.length > values.length } }
  }

  return {
    'prompts/list': ({ cursor }) => {
      if (cursor !== undefined) throw new McpError(-32602, 'Invalid prompt list cursor.')
      return { prompts }
    },
    'prompts/get': get,
    'completion/complete': complete,
  }
}
