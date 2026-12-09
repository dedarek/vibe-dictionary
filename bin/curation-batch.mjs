import { assetStatus } from './catalog-query.mjs'

const states = ['allowed', 'favorite', 'deleted']
const row = {
  type: 'object', required: ['slug', 'to'], additionalProperties: false,
  properties: {
    slug: { type: 'string', minLength: 1, description: 'Catalog slug.' },
    to: { type: 'string', enum: states, description: 'Desired status. Allowed clears both favorite and ban.' },
    from: { type: 'string', enum: states, description: 'Optional expected status. A mismatch aborts the batch unless the target is already reached.' },
  },
}
export const batchInput = {
  type: 'object', required: ['changes'], additionalProperties: false,
  properties: {
    changes: { type: 'array', items: row },
    includeUndo: { type: 'boolean', description: 'Include an undo object for just the changes made by this call. Pass that object to curate_assets to restore their previous statuses.' },
  },
}

export function selectionChanges(effects, current, targetStatus) {
  const changes = []
  for (const asset of effects) {
    const from = assetStatus(asset, current)
    const to = targetStatus(asset, from)
    if (from !== to) changes.push({ asset, from, to })
  }
  return changes
}

export function prepareBatch(input, bySlug) {
  if (!Array.isArray(input?.changes) || Object.keys(input).length !== 1) {
    throw new Error('Expected an object containing only a changes array.')
  }
  const seen = new Set()
  return input.changes.map((change, index) => {
    const label = `changes[${index}]`
    if (!change || typeof change.slug !== 'string' || !states.includes(change.to) ||
        (Object.hasOwn(change, 'from') && !states.includes(change.from)) ||
        Object.keys(change).some(key => !Object.hasOwn(row.properties, key))) {
      throw new Error(`${label}: expected slug, to, and optional from. Status must be one of ${states.join(', ')}.`)
    }
    const asset = bySlug.get(change.slug.trim().toLowerCase())
    if (!asset) throw new Error(`${label}: unknown asset slug: ${change.slug}`)
    if (seen.has(asset.id)) throw new Error(`${label}: duplicate asset: ${asset.slug}`)
    seen.add(asset.id)
    return { asset, from: change.from, to: change.to }
  })
}

export function applyBatch(library, changes, includeUndo = false) {
  let changed = 0
  const undo = includeUndo ? { changes: [] } : undefined
  for (const { asset, from, to } of changes) {
    const current = assetStatus(asset, library)
    if (current === to) continue
    if (from !== undefined && from !== current) {
      throw new Error(`Curation conflict for ${asset.slug}: expected ${from}, found ${current}.`)
    }
    undo?.changes.push({ slug: asset.slug, from: to, to: current })
    library.favorites.delete(asset.id)
    library.deleted.delete(asset.id)
    if (to === 'favorite') library.favorites.add(asset.id)
    if (to === 'deleted') library.deleted.add(asset.id)
    changed++
  }
  return { changed, unchanged: changes.length - changed, ...(undo && { undo }) }
}
