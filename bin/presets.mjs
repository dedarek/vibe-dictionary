import { createHash } from 'node:crypto'
import fs from 'node:fs'
import { assetStatus } from './catalog-query.mjs'
import { applyBatch } from './curation-batch.mjs'

export function listPresets() {
  return JSON.parse(fs.readFileSync(new URL('../src/data/design-presets.json', import.meta.url), 'utf8'))
}

export function usePreset(store, effects, id, { preview = false, expectedRevision } = {}) {
  const preset = listPresets().find(item => item.id === id)
  if (!preset) throw new Error('Unknown preset: ' + id)
  const favorites = new Set(preset.favorites)
  const deleted = new Set(preset.deleted)

  function plan(library) {
    const changes = []
    for (const asset of effects) {
      const from = assetStatus(asset, library)
      const to = deleted.has(asset.slug) ? 'deleted' : favorites.has(asset.slug) ? 'favorite' : 'allowed'
      if (from !== to) changes.push({ asset, from, to })
    }
    const rows = changes.map(({ asset, from, to }) => ({ slug: asset.slug, from, to }))
    const revision = createHash('sha256').update(JSON.stringify([id, rows])).digest('hex')
    if (!preview && changes.length) {
      if (expectedRevision !== undefined && revision !== expectedRevision) {
        throw new Error('Preset changes differ from the preview. Preview the preset again.')
      }
      applyBatch(library, changes)
    }
    return { preset: id, preview, revision, changes: rows }
  }

  if (preview) {
    const library = store.read()
    return { ...plan(library), preferencesFile: library.preferencesFile }
  }
  return store.update(plan, report => report.changes.length > 0)
}
