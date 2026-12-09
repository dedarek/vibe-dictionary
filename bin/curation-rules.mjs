// Gallery selections use slugs. The project store normalizes its selections to IDs.
export function selectedAssets(effects, favorites, deleted, key = 'id') {
  const preferred = []
  const banned = []
  for (const asset of effects) {
    if (deleted.has(asset[key])) banned.push(asset)
    else if (favorites.has(asset[key])) preferred.push(asset)
  }
  return { preferred, banned }
}

export function compactRules({ preferred, banned }) {
  return [
    '# Vibe Dictionary design rules',
    'When building UI, prefer the favorites below. All other Vibe Dictionary assets are allowed except those listed as banned.',
    '## Banned',
    banned.map(asset => `- NEVER USE ${asset.name} (\`${asset.slug}\`)`).join('\n') || 'None.',
    '## Favorites',
    preferred.map(asset => `- ${asset.name} (\`${asset.slug}\`) — ${asset.vibePrompt}`).join('\n') || 'None.',
  ].join('\n\n') + '\n'
}

// Offline exports must account for every preference, including entries from newer catalogs.
export function selectedProjectAssets(effects, library) {
  const chosen = selectedAssets(effects, library.favorites, library.deleted)
  if (chosen.preferred.length !== library.favorites.size || chosen.banned.length !== library.deleted.size) {
    throw new Error('偏好文件含有当前词典无法识别的资产。运行 vibe-dict doctor 查看详情。')
  }
  return chosen
}
