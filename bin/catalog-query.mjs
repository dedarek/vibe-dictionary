import { dependenciesForSlug, matchingDependencySlugs } from './dependency-filter.mjs'

export function assetStatus(asset, library) {
  if (library.deleted.has(asset.id)) return 'deleted'
  return library.favorites.has(asset.id) ? 'favorite' : 'allowed'
}

const normalize = text => text?.trim().toLowerCase()
export const statuses = ['all', 'favorite', 'allowed', 'deleted']
export const countDimensions = ['brand', 'category', 'tag']
export const assetFields = [
  'id', 'slug', 'name', 'description', 'category', 'brands', 'tags', 'aliases',
  'interactionHint', 'vibePrompt', 'status', 'favorite', 'dependencies',
]

function projectAsset(asset, library, fields) {
  const row = {}
  for (const field of fields) {
    switch (field) {
      case 'status': row.status = assetStatus(asset, library); break
      case 'favorite': row.favorite = assetStatus(asset, library) === 'favorite'; break
      case 'dependencies': row.dependencies = dependenciesForSlug(asset.slug); break
      case 'aliases':
      case 'brands':
      case 'tags': row[field] = asset[field] ?? []; break
      default: row[field] = asset[field]
    }
  }
  return row
}

export function queryAssets(effects, library, { category, brand, tag, status = 'all', query, offset = 0, limit, countBy, fields, availableDependencies }, searchAssets) {
  if (fields !== undefined) {
    if (countBy !== undefined) throw new Error('Select either fields or countBy for a query.')
    if (!Array.isArray(fields) || !fields.length || !fields.every(field => assetFields.includes(field)) || new Set(fields).size !== fields.length) {
      throw new Error('Select one or more distinct fields from: ' + assetFields.join(', '))
    }
  }
  const categoryKey = normalize(category)
  const brandKey = normalize(brand)
  const tagKey = normalize(tag)
  const compatible = availableDependencies === undefined ? null : matchingDependencySlugs(availableDependencies)

  const filtered = effects.filter((asset) => {
    if (compatible && !compatible.has(asset.slug)) return false
    const state = assetStatus(asset, library)
    const matchesStatus = status === 'all' || status === state || (status === 'allowed' && state === 'favorite')
    if (!matchesStatus) return false
    if (categoryKey && normalize(asset.category) !== categoryKey) return false
    if (brandKey && !asset.brands?.some((value) => normalize(value) === brandKey)) return false
    if (tagKey && !asset.tags?.some((value) => normalize(value) === tagKey)) return false
    return true
  })
  const matches = searchAssets(filtered, query)
  const end = limit === undefined ? undefined : offset + limit
  if (countBy === undefined) {
    const page = matches.slice(offset, end)
    return fields ? page.map(asset => projectAsset(asset, library, fields)) : page
  }
  if (!countDimensions.includes(countBy)) throw new Error('--count-by 需要指定 brand、category 或 tag')

  const counts = new Map()
  let withoutValue = 0
  for (const asset of matches) {
    const labels = countBy === 'category' ? [asset.category] : asset[countBy === 'brand' ? 'brands' : 'tags'] ?? []
    // A filter is case-insensitive and matches an asset once, even with repeated labels.
    const seen = new Set()
    for (const label of labels) {
      const key = normalize(label)
      if (!key || seen.has(key)) continue
      seen.add(key)
      if (!counts.has(key)) counts.set(key, { value: label.trim(), count: 0 })
      counts.get(key).count++
    }
    if (!seen.size) withoutValue++
  }
  // Stable sorting by count preserves lexical order for ties across pages.
  const values = [...counts.keys()].sort().map(key => counts.get(key))
  values.sort((a, b) => b.count - a.count)
  return { countBy, totalAssets: matches.length, withoutValue, totalValues: values.length, values: values.slice(offset, end) }
}
