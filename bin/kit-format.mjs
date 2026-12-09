import { componentBasename } from './component-source.mjs'
import { compactRules } from './curation-rules.mjs'

export function kitComponent({ id, slug }, { componentName, dependencies }) {
  return { id, slug, file: `components/${componentBasename(slug)}.tsx`, componentName, dependencies }
}

export function kitDocuments(chosen, components) {
  const dependencies = [...new Set(components.flatMap(component => component.dependencies))].sort()
  const json = value => JSON.stringify(value, null, 2) + '\n'
  const documents = {
    'manifest.json': json({ version: 1, components, dependencies }),
    'vibe-library.json': json({
      version: 1, favorites: chosen.preferred.map(asset => asset.id), deleted: chosen.banned.map(asset => asset.id),
    }),
    'AGENTS.md': compactRules(chosen),
  }
  return { documents, dependencies }
}
