import fs from 'node:fs'

export function readShortlist(file, bySlug) {
  const rows = JSON.parse(fs.readFileSync(file === '-' ? 0 : file, 'utf8'))
  return resolveShortlist(rows, bySlug)
}

export function resolveShortlist(rows, bySlug) {
  if (!Array.isArray(rows)) throw new Error('清单需要 list --fields slug 输出的 JSON 数组')
  const assets = new Set()
  for (const [index, row] of rows.entries()) {
    if (typeof row?.slug !== 'string' || !row.slug.trim()) throw new Error(`清单第 ${index + 1} 项缺少有效 slug`)
    const asset = bySlug.get(row.slug)
    if (!asset) throw new Error(`未找到词条: ${row.slug}`)
    assets.add(asset)
  }
  return [...assets]
}
