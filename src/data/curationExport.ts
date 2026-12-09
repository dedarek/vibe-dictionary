import { EFFECTS } from './effects'
import { zipTextFiles } from './zipTextFile'
import { compactRules, selectedAssets } from '../../bin/curation-rules.mjs'

export const exportFiles = ['AGENTS.md', 'CLAUDE.md', '.cursorrules', 'vibe-library.json'] as const

export function exportCuration(
  filename: typeof exportFiles[number],
  favorites: ReadonlySet<string>,
  deleted: ReadonlySet<string>,
): File {
  const selection = selectedAssets(EFFECTS, favorites, deleted, 'slug')
  if (filename === 'vibe-library.json') {
    const library = {
      version: 1,
      updatedAt: new Date().toISOString(),
      favorites: selection.preferred.map(asset => asset.id),
      deleted: selection.banned.map(asset => asset.id),
    }
    return new File([JSON.stringify(library, null, 2) + '\n'], filename, { type: 'application/json' })
  }

  const rules = compactRules(selection)
  if (filename === '.cursorrules') {
    return new File(zipTextFiles([[filename, rules]]), 'cursor-rules.zip', { type: 'application/zip' })
  }
  return new File([rules], filename, { type: 'text/markdown;charset=utf-8' })
}
