export const hostPackages = new Set(['react', 'react-dom', 'tailwindcss'])

export function componentBasename(slug) {
  return slug.split('-').map(word => word.replace(/^\d*[a-z]/, prefix => prefix.toUpperCase())).join('')
}

export function snippetIssue(snippet, slug) {
  if (snippet?.slug !== slug) return 'Snippet slug must match its filename.'
  if (typeof snippet.code !== 'string' || !snippet.code.trim()) return 'Missing TSX source.'
  if (typeof snippet.componentName !== 'string' || !snippet.componentName.trim()) return 'Missing component name.'
  if (!['demo', 'boardui'].includes(snippet.sourceType)) return 'Unknown snippet source type.'
  if (!Array.isArray(snippet.dependencies) || !snippet.dependencies.every(dep => typeof dep === 'string' && dep.trim())) {
    return 'Invalid snippet dependencies.'
  }
}
