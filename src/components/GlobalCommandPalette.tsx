import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Search, X, ArrowRight, Star } from 'lucide-react'
import { EFFECTS, CATEGORIES, searchAssets, type EffectItem } from '../data/effects'

interface GlobalCommandPaletteProps {
  favoriteIds: Set<number>
  deletedIds: Set<number>
  onClose: () => void
  onSelect: (effect: EffectItem) => void
}

const categoryTitles = new Map(CATEGORIES.map(category => [category.id, category.title]))
const optionId = (id: number) => 'jump-option-' + id

export function GlobalCommandPalette({ favoriteIds, deletedIds, onClose, onSelect }: GlobalCommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const results = useMemo(() => {
    const allowed = EFFECTS.filter(effect => !deletedIds.has(effect.id))
    return query.trim() ? searchAssets(allowed, query) : allowed.slice(0, 16)
  }, [query, deletedIds])
  const activeIndex = Math.min(index, results.length - 1)
  const active = results[activeIndex]

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  useEffect(() => {
    if (active) document.getElementById(optionId(active.id))?.scrollIntoView({ block: 'nearest' })
  }, [active])

  function select(effect: EffectItem) {
    onSelect(effect)
    onClose()
  }

  return (
    <dialog ref={dialog} aria-label="跳转到资产"
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      className="mx-auto mt-[12dvh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm dark:border-white/15 dark:bg-zinc-900 dark:text-white dark:backdrop:bg-black/70">
      <div className="flex items-center gap-3 border-b border-zinc-200 px-4 dark:border-white/10">
        <Search aria-hidden className="size-4 text-zinc-400" />
        <input
          role="combobox" aria-expanded={true} aria-controls="jump-results" aria-autocomplete="list"
          aria-activedescendant={active ? optionId(active.id) : undefined}
          aria-label="搜索全部可用资产" placeholder="搜索全部可用资产"
          value={query}
          onChange={event => { setQuery(event.target.value); setIndex(0) }}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229 || !active) return
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault()
              const step = event.key === 'ArrowDown' ? 1 : -1
              setIndex(Math.max(0, Math.min(activeIndex + step, results.length - 1)))
            } else if (event.key === 'Enter') {
              event.preventDefault()
              select(active)
            }
          }}
          className="min-h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-400"
        />
        <button type="button" aria-label="关闭搜索" onClick={onClose} className="grid size-11 cursor-pointer place-items-center text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
          <X aria-hidden className="size-4" />
        </button>
      </div>

      <div className="mini-scroll max-h-[min(20rem,60dvh)] overflow-y-auto overscroll-contain p-2">
        <ul id="jump-results" role="listbox" aria-label="匹配的资产">
          {results.map(effect => (
            <li key={effect.id} id={optionId(effect.id)} role="option" aria-selected={effect === active}
              onClick={() => select(effect)}
              className="group flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-zinc-50 aria-selected:bg-zinc-100 dark:hover:bg-white/5 dark:aria-selected:bg-white/10">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">#{String(effect.id).padStart(3, '0')}</span>
                  {favoriteIds.has(effect.id) && <Star aria-label="已收藏" className="size-3 shrink-0 fill-amber-500 text-amber-500" />}
                  <span className="truncate text-sm font-semibold">{effect.name}</span>
                  <span className="shrink-0 text-[10px] text-zinc-500 dark:text-zinc-400">{categoryTitles.get(effect.category)}</span>
                </div>
                <div className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">{effect.description}</div>
              </div>
              <ArrowRight aria-hidden className="size-3.5 shrink-0 text-zinc-400 group-aria-selected:text-zinc-700 dark:group-aria-selected:text-white" />
            </li>
          ))}
        </ul>
        {!results.length && <p role="status" className="py-8 text-center text-xs text-zinc-500 dark:text-zinc-400">未找到匹配的特效词条</p>}
      </div>
    </dialog>
  )
}
