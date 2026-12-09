import snippets from './snippets.json'

export interface Snippet {
  slug: string
  componentName: string
  sourceType: 'boardui' | 'demo'
  dependencies: string[]
  code: string
}

export const SNIPPETS = snippets as Readonly<Record<string, Snippet | undefined>>

export function getSnippet(slug: string): Snippet | undefined {
  return Object.hasOwn(SNIPPETS, slug) ? SNIPPETS[slug] : undefined
}
