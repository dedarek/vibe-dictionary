import { useState, useMemo, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Sparkles, Command, X, Copy, Check, Star, RotateCcw,
  Menu, ChevronDown, LayoutGrid, Layers, Ban
} from 'lucide-react'
import { CATEGORIES, EFFECTS, type EffectCategoryId, type EffectItem } from './data/effects'
import { EffectCard } from './components/EffectCard'
import { CurationDeck } from './components/CurationDeck'
import { GlobalCommandPalette } from './components/GlobalCommandPalette'
import { EffectDemoStage } from './demos/DemoRegistry'

const LS_KEY = 'vibe-dict-preferences-v1'

type FilterKey =
  | EffectCategoryId
  | 'all'
  | 'favorites'
  | 'banned'
  | 'scope-vibe'
  | 'scope-ux'
  | 'scope-infra'

const SIDEBAR_GROUPS: Array<{
  scopeKey: 'scope-vibe' | 'scope-ux' | 'scope-infra'
  label: string
  categoryIds: EffectCategoryId[]
}> = [
  {
    scopeKey: 'scope-vibe',
    label: '动效与视觉',
    categoryIds: [
      'visual-style',
      'lighting-texture',
      'animation',
      'mouse-interaction',
      'scroll-effect',
      'text-effect',
      'page-layout',
      'interaction-pattern',
    ],
  },
  {
    scopeKey: 'scope-ux',
    label: 'UI/UX 原理',
    categoryIds: [
      'tactile-precision',
      'responsiveness-motion',
      'state-continuity',
      'architecture-reliability',
      'hci-cognition',
      'info-arch',
      'visual-perception',
      'ergonomics',
      'craft-typography',
      'a11y-inclusive',
      'ai-interaction',
    ],
  },
  {
    scopeKey: 'scope-infra',
    label: '组件基础设施',
    categoryIds: [
      'boardui-base',
      'boardui-ai-blocks',
      'boardui-app-blocks',
      'boardui-charts',
      'boardui-templates',
    ],
  },
]

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterKey>('scope-infra')
  const [viewMode, setViewMode] = useState<'grid' | 'deck'>('grid')
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'scope-vibe': false,
    'scope-ux': false,
    'scope-infra': true,
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [highlightedId, setHighlightedId] = useState<number | null>(null)
  const [expandedEffect, setExpandedEffect] = useState<EffectItem | null>(null)
  const [toast, setToast] = useState<{ text: string; undoId?: number } | null>(null)

  const [favorites, setFavorites] = useState<number[]>([])
  const [deleted, setDeleted] = useState<number[]>([])

  useEffect(() => {
    let active = true
    fetch('/api/preferences')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (!active) return
        const favs = Array.isArray(data.favorites) ? data.favorites : []
        const dels = Array.isArray(data.deleted) ? data.deleted : []
        setFavorites(favs)
        setDeleted(dels)
        localStorage.setItem(LS_KEY, JSON.stringify({ favorites: favs, deleted: dels }))
      })
      .catch(() => {
        try {
          const cached = JSON.parse(localStorage.getItem(LS_KEY) || '{}')
          if (Array.isArray(cached.favorites)) setFavorites(cached.favorites)
          if (Array.isArray(cached.deleted)) setDeleted(cached.deleted)
        } catch {
          // ignore
        }
      })
    return () => {
      active = false
    }
  }, [])

  const persistPreferences = useCallback((nextFavs: number[], nextDels: number[]) => {
    localStorage.setItem(LS_KEY, JSON.stringify({ favorites: nextFavs, deleted: nextDels }))
    fetch('/api/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favorites: nextFavs, deleted: nextDels }),
    }).catch(() => {})
  }, [])

  const favoriteIds = useMemo(() => new Set(favorites), [favorites])
  const deletedIds = useMemo(() => new Set(deleted), [deleted])

  const handleToggleFavorite = useCallback(
    (id: number) => {
      setFavorites((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        persistPreferences(next, deleted)
        return next
      })
    },
    [deleted, persistPreferences]
  )

  const handleDelete = useCallback(
    (effect: EffectItem) => {
      const nextFavs = favorites.filter((x) => x !== effect.id)
      const nextDels = deleted.includes(effect.id) ? deleted : [...deleted, effect.id]
      setFavorites(nextFavs)
      setDeleted(nextDels)
      persistPreferences(nextFavs, nextDels)
      if (expandedEffect?.id === effect.id) setExpandedEffect(null)
      setToast({ text: `已移除并拉黑「${effect.name}」`, undoId: effect.id })
      setTimeout(() => setToast(null), 4000)
    },
    [deleted, expandedEffect, favorites, persistPreferences]
  )

  const handleUndoDelete = useCallback(
    (id: number) => {
      const nextDels = deleted.filter((x) => x !== id)
      setDeleted(nextDels)
      persistPreferences(favorites, nextDels)
      setToast(null)
    },
    [deleted, favorites, persistPreferences]
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
      if (e.key === 'Escape') {
        if (expandedEffect) setExpandedEffect(null)
        if (mobileNavOpen) setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expandedEffect, mobileNavOpen])

  const handleCopy = useCallback((text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setToast({ text: `已复制 ${label} 提示词` })
    setTimeout(() => setToast(null), 2000)
  }, [])

  const handleJumpToEffect = useCallback((effect: EffectItem) => {
    setSelectedCategory('all')
    setViewMode('grid')
    setSearchQuery('')
    setHighlightedId(effect.id)
    setTimeout(() => {
      const el = document.getElementById(effect.slug)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
    setTimeout(() => setHighlightedId(null), 2200)
  }, [])

  const selectFilter = useCallback((key: FilterKey) => {
    setSelectedCategory(key)
    setMobileNavOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const allowedEffects = useMemo(
    () => EFFECTS.filter((e) => !deletedIds.has(e.id)),
    [deletedIds]
  )

  const bannedEffects = useMemo(
    () => EFFECTS.filter((e) => deletedIds.has(e.id)),
    [deletedIds]
  )

  const filteredEffects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (selectedCategory === 'banned') return []
    return allowedEffects.filter((e) => {
      if (selectedCategory === 'favorites' && !favoriteIds.has(e.id)) return false
      if (selectedCategory === 'scope-vibe' && e.id > 85) return false
      if (selectedCategory === 'scope-ux' && (e.id < 86 || e.id > 149)) return false
      if (selectedCategory === 'scope-infra' && e.id < 150) return false
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'favorites' &&
        selectedCategory !== 'scope-vibe' &&
        selectedCategory !== 'scope-ux' &&
        selectedCategory !== 'scope-infra' &&
        e.category !== selectedCategory
      ) {
        return false
      }
      if (!q) return true
      return (
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.aliases && e.aliases.some((a) => a.toLowerCase().includes(q))) ||
        String(e.id) === q
      )
    })
  }, [allowedEffects, favoriteIds, selectedCategory, searchQuery])

  const groupedSections = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: filteredEffects.filter((e) => e.category === cat.id),
    })).filter((g) => g.items.length > 0)
  }, [filteredEffects])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: allowedEffects.length,
      favorites: allowedEffects.filter((e) => favoriteIds.has(e.id)).length,
      banned: bannedEffects.length,
      'scope-vibe': allowedEffects.filter((e) => e.id <= 85).length,
      'scope-ux': allowedEffects.filter((e) => e.id >= 86 && e.id <= 149).length,
      'scope-infra': allowedEffects.filter((e) => e.id >= 150).length,
    }
    for (const c of CATEGORIES) counts[c.id] = 0
    for (const e of allowedEffects) counts[e.category]++
    return counts
  }, [allowedEffects, bannedEffects.length, favoriteIds])

  const categoryById = useMemo(() => {
    return new Map(CATEGORIES.map((c) => [c.id, c]))
  }, [])

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full">
      <nav aria-label="设计素材分类导航" className="p-3 space-y-4">
        <div className="space-y-1">
          <button
            onClick={() => selectFilter('all')}
            className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-zinc-100 text-zinc-950 font-semibold'
                : 'text-zinc-300 hover:bg-white/[0.05]'
            }`}
          >
            <span>全部可用</span>
            <span className="font-mono text-[11px] opacity-75">{categoryCounts.all}</span>
          </button>
          <button
            onClick={() => selectFilter('favorites')}
            className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
              selectedCategory === 'favorites'
                ? 'bg-amber-400 text-zinc-950 font-semibold'
                : 'text-amber-200 hover:bg-amber-500/10'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>已收藏</span>
            </span>
            <span className="font-mono text-[11px] opacity-80">{categoryCounts.favorites}</span>
          </button>
        </div>

        {SIDEBAR_GROUPS.map((group) => {
          const isOpen = openGroups[group.scopeKey] ?? false
          return (
            <div key={group.scopeKey} className="space-y-1">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => selectFilter(group.scopeKey)}
                  className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold tracking-wider uppercase flex items-center justify-between transition-colors cursor-pointer ${
                    selectedCategory === group.scopeKey
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{group.label}</span>
                  <span className="font-mono">{categoryCounts[group.scopeKey]}</span>
                </button>
                <button
                  onClick={() => setOpenGroups((g) => ({ ...g, [group.scopeKey]: !isOpen }))}
                  aria-label={`展开或收起 ${group.label}`}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.04] cursor-pointer"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              {isOpen && (
                <div className="space-y-0.5 pl-1">
                  {group.categoryIds.map((catId) => {
                    const cat = categoryById.get(catId)
                    if (!cat) return null
                    const active = selectedCategory === cat.id
                    return (
                      <button
                        key={cat.id}
                        onClick={() => selectFilter(cat.id)}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-zinc-100 text-zinc-950 font-semibold'
                            : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                        }`}
                      >
                        <span className="truncate">
                          {cat.number}、{cat.title}
                        </span>
                        <span className={`font-mono text-[10px] shrink-0 ${active ? 'text-zinc-700' : 'text-zinc-600'}`}>
                          {categoryCounts[cat.id]}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Sidebar Curation Status Footer */}
      <div className="p-3 border-t border-white/[0.07] space-y-1.5">
        <button
          onClick={() => selectFilter('banned')}
          className={`w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
            selectedCategory === 'banned'
              ? 'bg-rose-500/20 text-rose-200 border border-rose-400/35'
              : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Ban className="w-3.5 h-3.5" />
            <span>已删除黑名单</span>
          </span>
          <span className="font-mono text-[11px]">{categoryCounts.banned}</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-40 h-[57px] border-b border-white/[0.08] bg-[#09090b]/90 backdrop-blur-xl">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              aria-label="打开分类侧边栏"
              className="lg:hidden p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-zinc-100 text-zinc-950 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black tracking-tight text-white">VIBE.DICT</h1>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-mono text-zinc-300 whitespace-nowrap shrink-0">
                  {allowedEffects.length} / {EFFECTS.length}
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 hidden xl:block truncate">
                个人设计系统素材库 · 收藏即优先 · 删除即禁用 · <code className="text-zinc-300">vibe-dict</code> CLI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
            {/* Gallery Grid / Focus Curation Deck Switcher */}
            <div className="hidden sm:flex items-center p-0.5 rounded-xl bg-zinc-900 border border-white/[0.08]">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'grid' ? 'bg-zinc-100 text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>画廊网格</span>
              </button>
              <button
                onClick={() => setViewMode('deck')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'deck' ? 'bg-zinc-100 text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>聚焦策展</span>
              </button>
            </div>

            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="筛选中英文词条..."
                className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-zinc-900 border border-white/[0.08] focus:border-zinc-500 text-xs text-white outline-none placeholder:text-zinc-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={() => setPaletteOpen(true)}
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/[0.08] text-xs text-zinc-300 cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden md:inline">跳转</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Two-Column Body */}
      <div className="flex min-h-[calc(100vh-57px)]">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-white/[0.07] bg-[#0b0b0e] sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto mini-scroll">
          {renderSidebarContent()}
        </aside>

        <AnimatePresence>
          {mobileNavOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileNavOpen(false)}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs lg:hidden"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                className="fixed inset-y-0 left-0 z-50 w-72 bg-[#0b0b0e] border-r border-white/15 overflow-y-auto mini-scroll lg:hidden"
              >
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-white">分类导航</span>
                  <button
                    onClick={() => setMobileNavOpen(false)}
                    className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {renderSidebarContent()}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Stage */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-7 space-y-12">
          {selectedCategory === 'banned' ? (
            <section className="space-y-4 max-w-4xl">
              <div className="border-b border-white/[0.08] pb-3 flex items-baseline justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">已删除黑名单 (NEVER USE)</h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    这里的效果在浏览中隐藏，且通过 <code className="text-zinc-200">vibe-dict prompt</code> 会显式禁止 Agent 使用
                  </p>
                </div>
                <span className="text-xs font-mono text-zinc-500">{bannedEffects.length} 项</span>
              </div>
              {bannedEffects.length === 0 ? (
                <div className="py-16 text-center text-sm text-zinc-500">当前没有被拉黑的设计效果</div>
              ) : (
                <div className="space-y-2">
                  {bannedEffects.map((e) => (
                    <div
                      key={e.id}
                      className="px-4 py-3 rounded-xl bg-[#111114] border border-white/[0.07] flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white">
                          <span className="font-mono text-xs text-zinc-500 mr-2">#{e.id}</span>
                          {e.name}
                        </div>
                        <div className="text-xs text-zinc-400 truncate mt-0.5">{e.description}</div>
                      </div>
                      <button
                        onClick={() => handleUndoDelete(e.id)}
                        className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-zinc-200 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> 恢复
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : viewMode === 'deck' ? (
            <CurationDeck
              items={filteredEffects}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onDelete={handleDelete}
              onCopy={handleCopy}
            />
          ) : groupedSections.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-sm text-zinc-400">
                {selectedCategory === 'favorites'
                  ? '暂无收藏的设计效果，点击卡片右下角星标即可收藏'
                  : '没有找到匹配的动效词条'}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSearchQuery('')
                }}
                className="mt-3 px-4 py-1.5 rounded-xl bg-zinc-100 text-zinc-950 text-xs font-semibold cursor-pointer"
              >
                查看全部可用词条
              </button>
            </div>
          ) : (
            groupedSections.map(({ category, items }) => (
              <section key={category.id} className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-2.5">
                  <div className="flex items-baseline gap-2.5">
                    <h2 className="text-base font-bold text-white tracking-tight">
                      {category.number}、{category.title}
                    </h2>
                    <span className="text-xs font-mono text-zinc-500">{category.subtitle}</span>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">{items.length} 项</span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                  {items.map((effect) => (
                    <EffectCard
                      key={effect.id}
                      effect={effect}
                      highlighted={highlightedId === effect.id}
                      isFavorite={favoriteIds.has(effect.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onDelete={handleDelete}
                      onCopy={handleCopy}
                      onExpand={setExpandedEffect}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </main>
      </div>

      {/* Global Command Palette */}
      <GlobalCommandPalette
        open={paletteOpen}
        favoriteIds={favoriteIds}
        deletedIds={deletedIds}
        onClose={() => setPaletteOpen(false)}
        onSelect={handleJumpToEffect}
      />

      {/* Expanded Focus Modal */}
      <AnimatePresence>
        {expandedEffect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedEffect(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#111114] border border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-400">
                    #{String(expandedEffect.id).padStart(3, '0')}
                  </span>
                  <h3 className="text-base font-bold text-white">{expandedEffect.name}</h3>
                </div>
                <button
                  onClick={() => setExpandedEffect(null)}
                  className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="h-80 w-full bg-[#0b0b0e] border-b border-white/10">
                <EffectDemoStage effectId={expandedEffect.id} />
              </div>
              <div className="p-4 space-y-3">
                <p className="text-sm text-zinc-300">{expandedEffect.description}</p>
                <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-start justify-between gap-3">
                  <code className="text-xs text-zinc-200 leading-relaxed">
                    {expandedEffect.vibePrompt}
                  </code>
                  <button
                    onClick={() =>
                      handleCopy(
                        `${expandedEffect.name} (${expandedEffect.description}): ${expandedEffect.vibePrompt}`,
                        expandedEffect.name
                      )
                    }
                    className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    复制
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-50 px-4 py-2 rounded-xl bg-zinc-900 border border-white/15 text-xs font-medium text-zinc-100 shadow-xl flex items-center gap-3"
          >
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              {toast.text}
            </span>
            {toast.undoId !== undefined && (
              <button
                onClick={() => handleUndoDelete(toast.undoId!)}
                className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> 撤销
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
