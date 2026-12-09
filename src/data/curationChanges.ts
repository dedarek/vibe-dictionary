export type Preferences = { favorites: number[]; deleted: number[] }
type Status = 'favorite' | 'allowed' | 'deleted'
export type CurationChange =
  | { type: 'asset'; id: number; from: Status; to: Status }
  | { type: 'replace'; before: Preferences; after: Preferences }

export class InvalidChange extends Error {}
export class CurationConflict extends Error {
  constructor(readonly current: Preferences) {
    super('策展已在别处修改。已载入最新结果，请重新选择。')
  }
}

export function readSelection(value: unknown, known?: ReadonlySet<number>): Preferences {
  function ids(entries: unknown): number[] {
    if (!Array.isArray(entries) || !entries.every(id => Number.isSafeInteger(id) && id > 0 && (!known || known.has(id)))) {
      throw new InvalidChange('收藏和黑名单需要有效的资产编号。')
    }
    return [...new Set<number>(entries)]
  }
  const input = value as Partial<Preferences> | null
  const deleted = ids(input?.deleted)
  const banned = new Set(deleted)
  return { favorites: ids(input?.favorites).filter(id => !banned.has(id)), deleted }
}

function sameIds(a: number[], b: number[]) {
  const other = new Set(b)
  return a.length === b.length && a.every(id => other.has(id))
}

export function applyChange(current: Preferences, change: CurationChange, known: ReadonlySet<number>): Preferences {
  if (change?.type === 'replace') {
    const before = readSelection(change.before)
    const after = readSelection(change.after, known)
    if (sameIds(after.favorites, current.favorites) && sameIds(after.deleted, current.deleted)) return current
    if (!sameIds(before.favorites, current.favorites) || !sameIds(before.deleted, current.deleted)) {
      throw new CurationConflict(current)
    }
    return {
      favorites: [...after.favorites, ...current.favorites.filter(id => !known.has(id))],
      deleted: [...after.deleted, ...current.deleted.filter(id => !known.has(id))],
    }
  }
  const statuses = ['allowed', 'favorite', 'deleted']
  if (change?.type !== 'asset' || !known.has(change.id) || !statuses.includes(change.from) || !statuses.includes(change.to)) {
    throw new InvalidChange('无效的策展操作，请刷新画廊后重试。')
  }
  const { id, from, to } = change
  const actual = current.deleted.includes(id) ? 'deleted' : current.favorites.includes(id) ? 'favorite' : 'allowed'
  if (actual === to) return current
  if (actual !== from) throw new CurationConflict(current)
  const favorites = current.favorites.filter(value => value !== id)
  const deleted = current.deleted.filter(value => value !== id)
  if (to === 'favorite') favorites.push(id)
  if (to === 'deleted') deleted.push(id)
  return { favorites, deleted }
}
