export function assetStatus(asset, library) {
  if (library.deleted.has(asset.id)) return 'deleted'
  return library.favorites.has(asset.id) ? 'favorite' : 'allowed'
}

export function queryAssets(effects, library, { category, brand, tag, status = 'all', query, offset = 0, limit }, searchAssets) {
  const normalize = (text) => text?.trim().toLowerCase()
  const categoryKey = normalize(category)
  const brandKey = normalize(brand)
  const tagKey = normalize(tag)

  const filtered = effects.filter((asset) => {
    const state = assetStatus(asset, library)
    const matchesStatus = status === 'all' || status === state || (status === 'allowed' && state === 'favorite')
    if (!matchesStatus) return false
    if (categoryKey && normalize(asset.category) !== categoryKey) return false
    if (brandKey && !asset.brands?.some((value) => normalize(value) === brandKey)) return false
    if (tagKey && !asset.tags?.some((value) => normalize(value) === tagKey)) return false
    return true
  })
  return searchAssets(filtered, query).slice(offset, limit === undefined ? undefined : offset + limit)
}
