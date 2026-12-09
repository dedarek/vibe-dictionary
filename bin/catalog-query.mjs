export function assetStatus(asset, library) {
  if (library.deleted.has(asset.id)) return 'deleted'
  return library.favorites.has(asset.id) ? 'favorite' : 'allowed'
}

export function queryAssets(effects, library, { category, brand, tag, status = 'all', query, offset = 0, limit }) {
  const normalize = (text) => text?.trim().toLowerCase()
  const categoryKey = normalize(category)
  const brandKey = normalize(brand)
  const tagKey = normalize(tag)
  const needle = normalize(query)

  const matches = effects.filter((asset) => {
    const state = assetStatus(asset, library)
    const matchesStatus = status === 'all' || status === state || (status === 'allowed' && state === 'favorite')
    if (!matchesStatus) return false
    if (categoryKey && normalize(asset.category) !== categoryKey) return false
    if (brandKey && !asset.brands?.some((value) => normalize(value) === brandKey)) return false
    if (tagKey && !asset.tags?.some((value) => normalize(value) === tagKey)) return false
    if (!needle) return true
    return [asset.slug, asset.name, asset.description, asset.vibePrompt, asset.category,
      ...(asset.aliases ?? []), ...(asset.brands ?? []), ...(asset.tags ?? []),
    ].some((value) => normalize(value)?.includes(needle))
  })
  return matches.slice(offset, limit === undefined ? undefined : offset + limit)
}
