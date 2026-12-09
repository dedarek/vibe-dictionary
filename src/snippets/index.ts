import { snippetIssue } from '../../bin/component-source.mjs'

export interface Snippet {
  slug: string
  componentName: string
  sourceType: 'boardui' | 'demo'
  dependencies: string[]
  code: string
}

export async function getSnippet(slug: string, signal: AbortSignal): Promise<Snippet> {
  const url = `${import.meta.env.BASE_URL}snippets/${encodeURIComponent(slug)}.json`
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Source request failed (${response.status})`)
  const snippet = await response.json()
  const issue = snippetIssue(snippet, slug)
  if (issue) throw new Error(issue)
  return snippet
}
