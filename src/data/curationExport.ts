import { EFFECTS } from './effects'
import { zipTextFile } from './zipTextFile'

export const exportFiles = ['AGENTS.md', 'CLAUDE.md', '.cursorrules', 'vibe-library.json'] as const

export function exportCuration(
  filename: typeof exportFiles[number],
  favorites: ReadonlySet<string>,
  deleted: ReadonlySet<string>,
): File {
  const banned = EFFECTS.filter(asset => deleted.has(asset.slug))
  const preferred = EFFECTS.filter(asset => favorites.has(asset.slug) && !deleted.has(asset.slug))
  if (filename === 'vibe-library.json') {
    const library = {
      version: 1,
      updatedAt: new Date().toISOString(),
      favorites: preferred.map(asset => asset.id),
      deleted: banned.map(asset => asset.id),
    }
    return new File([JSON.stringify(library, null, 2) + '\n'], filename, { type: 'application/json' })
  }

  const rules = [
    '# Vibe Dictionary design rules',
    'When building UI, prefer the favorites below. All other Vibe Dictionary assets are allowed except those listed as banned.',
    '## Banned',
    banned.map(asset => `- NEVER USE ${asset.name} (\`${asset.slug}\`)`).join('\n') || 'None.',
    '## Favorites',
    preferred.map(asset => `- ${asset.name} (\`${asset.slug}\`) — ${asset.vibePrompt}`).join('\n') || 'None.',
  ].join('\n\n') + '\n'
  if (filename === '.cursorrules') {
    return new File(zipTextFile(filename, rules), 'cursor-rules.zip', { type: 'application/zip' })
  }
  return new File([rules], filename, { type: 'text/markdown;charset=utf-8' })
}
