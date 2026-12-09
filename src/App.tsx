import { useState, useMemo, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Sparkles, Command, X, Copy, Check, Star, RotateCcw,
  Menu, ChevronDown, LayoutGrid, Layers, Ban, Sun, Moon, SlidersHorizontal
} from 'lucide-react'
import { CATEGORIES, EFFECTS, type EffectItem } from './data/effects'
import { EffectCard } from './components/EffectCard'
import { CurationDeck } from './components/CurationDeck'
import { GlobalCommandPalette } from './components/GlobalCommandPalette'
import { PresetSwitcherModal } from './components/PresetSwitcherModal'
import { EffectDemoStage } from './demos/DemoRegistry'

const LS_KEY = 'vibe-dict-preferences-v1'

type FilterKey =
  | 'all'
  | 'favorites'
  | 'banned'
  | 'brand:apple'
  | 'brand:google'
  | 'brand:openai'
  | 'brand:aws'
  | 'brand:tencent'
  | 'brand:linear'
  | 'brand:figma'
  | 'brand:notion'
  | 'brand:stripe'
  | 'base:form'
  | 'base:nav'
  | 'base:data'
  | 'base:ai'
  | 'base:feedback'
  | 'base:templates'
  | 'ux:visual'
  | 'ux:motion'
  | 'ux:scroll-text-layout'
  | 'ux:patterns'
  | 'pack:authentic'
  | 'pack:origin'
  | 'pack:magic'
  | 'pack:bits'
  | 'pack:bigtech'

const BRAND_SECTIONS: Array<{ key: FilterKey; brand: string; label: string; subtitle: string }> = [
  { key: 'pack:authentic', brand: 'authentic', label: '★ 大厂原版 Case', subtitle: 'Big Tech Design Systems' },
  { key: 'brand:apple', brand: 'apple', label: 'Apple · 苹果风格', subtitle: 'Apple HIG · Liquid Glass & Spring' },
  { key: 'brand:google', brand: 'google', label: 'Google · Material 3', subtitle: 'Material 3 · Gemini & Elevation' },
  { key: 'brand:openai', brand: 'openai', label: 'OpenAI · AI 原生', subtitle: 'ChatGPT · Agents & Composers' },
  { key: 'brand:aws', brand: 'aws', label: 'AWS · 云控制台', subtitle: 'Cloudscape · Tables & Reliability' },
  { key: 'brand:tencent', brand: 'tencent', label: '腾讯 · TDesign / 微信', subtitle: 'TDesign · Mobile & Enterprise' },
  { key: 'brand:linear', brand: 'linear', label: 'Linear / Vercel · 极简开发', subtitle: 'Linear / Vercel · Command & Speed' },
  { key: 'brand:figma', brand: 'figma', label: 'Figma · 设计面板', subtitle: 'Layers, Layout & Properties' },
  { key: 'brand:notion', brand: 'notion', label: 'Notion · 文档与数据库', subtitle: 'Blocks, Views & Properties' },
  { key: 'brand:stripe', brand: 'stripe', label: 'Stripe · 支付与账单', subtitle: 'Payments, Billing & Workbench' },
]

const BASE_SECTIONS: Array<{ key: FilterKey; label: string; subtitle: string }> = [
  { key: 'base:form', label: '表单与输入', subtitle: 'Forms & Inputs' },
  { key: 'base:nav', label: '导航与浮层', subtitle: 'Navigation & Overlays' },
  { key: 'base:data', label: '数据与图表', subtitle: 'Tables, Grids & Charts' },
  { key: 'base:ai', label: 'AI 智能体组件', subtitle: 'AI Agentic Blocks' },
  { key: 'base:feedback', label: '反馈与状态', subtitle: 'Feedback & Status' },
  { key: 'base:templates', label: '整页模板', subtitle: 'Full-Page Templates' },
]

const UX_SECTIONS: Array<{ key: FilterKey; label: string; subtitle: string }> = [
  { key: 'ux:visual', label: '视觉风格与光影', subtitle: 'Visual Style & Lighting (1–20)' },
  { key: 'ux:motion', label: '动效与鼠标交互', subtitle: 'Motion & Mouse Physics (21–42)' },
  { key: 'ux:scroll-text-layout', label: '滚动、文字与布局', subtitle: 'Scroll, Typography & Layout (43–72)' },
  { key: 'ux:patterns', label: '交互模式与 UX 原理', subtitle: 'Interaction & HCI Principles (73–149)' },
]

const PACK_SECTIONS: Array<{ key: FilterKey; label: string; subtitle: string }> = [
  { key: 'pack:origin', label: '精选表单与输入', subtitle: 'Forms, Steppers & Inputs (25)' },
  { key: 'pack:magic', label: '光影与微动效组件', subtitle: 'Beams, Shimmer & Dock (25)' },
  { key: 'pack:bits', label: '高交互动效组件', subtitle: 'Text, Tilt & Kinetic UI (25)' },
  { key: 'pack:bigtech', label: '现代产品交互模式', subtitle: 'Modern Product Patterns (25)' },
]

const TAG_SYNONYMS: Record<string, string> = {
  forms: '表单',
  form: '表单',
  input: '表单',
  inputs: '表单',
  motion: '动效',
  animation: '动效',
  spring: '动效',
  navigation: '导航',
  nav: '导航',
  cards: '卡片',
  card: '卡片',
  bento: '布局',
  layout: '布局',
  grid: '布局',
  glass: '玻璃质感',
  translucency: '玻璃质感',
  slider: '滑块',
  sliders: '滑块',
  range: '滑块',
  text: '排版',
  typography: '排版',
  charts: '数据图表',
  chart: '数据图表',
  ai: 'AI 智能体',
  agent: 'AI 智能体',
  chat: 'AI 智能体',
  feedback: '反馈',
  toast: '反馈',
  alert: '反馈',
  alerts: '反馈',
  switch: '控件',
  toggle: '控件',
  button: '控件',
  buttons: '控件',
  table: '表格筛选',
  filter: '表格筛选',
  filters: '表格筛选',
  status: '状态',
  badge: '状态',
  badges: '状态',
  code: '代码/CLI',
  cli: '代码/CLI',
  image: '图片媒体',
  media: '图片媒体',
  '交互手感': '交互手感',
  '视觉风格': '视觉风格',
  '光影质感': '光影质感',
  '鼠标交互': '鼠标交互',
  'UX 原理': 'UX 原理',
  '原版源码': '原版源码',
}

function normalizeTag(raw: string): string {
  const key = raw.trim().toLowerCase()
  return TAG_SYNONYMS[key] || TAG_SYNONYMS[raw.trim()] || raw.trim()
}

function matchesFilter(e: EffectItem, key: FilterKey): boolean {
  if (key === 'all') return true
  if (key === 'pack:authentic') return e.category === 'big-tech-authentic'
  if (key === 'pack:origin') return e.category === 'origin-ui-pack'
  if (key === 'pack:magic') return e.category === 'magic-ui-pack'
  if (key === 'pack:bits') return e.category === 'react-bits-pack'
  if (key === 'pack:bigtech') return e.category === 'big-tech-patterns'
  if (key.startsWith('brand:')) return (e.brands || []).includes(key.slice(6))
  if (key === 'base:form') return (e.tags || []).includes('表单')
  if (key === 'base:nav') return (e.tags || []).includes('导航')
  if (key === 'base:data') return (e.tags || []).includes('数据图表')
  if (key === 'base:ai') return (e.tags || []).includes('AI 智能体')
  if (key === 'base:feedback') return (e.tags || []).includes('反馈')
  if (key === 'base:templates') return e.category === 'boardui-templates'
  if (key === 'ux:visual') return e.id >= 1 && e.id <= 20
  if (key === 'ux:motion') return e.id >= 21 && e.id <= 42
  if (key === 'ux:scroll-text-layout') return e.id >= 43 && e.id <= 72
  if (key === 'ux:patterns') return e.id >= 73 && e.id <= 149
  return true
}

export function App() {
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>('brand:apple')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'deck'>('grid')
  const [darkMode, setDarkMode] = useState(false)
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    brands: true,
    base: true,
    packs: true,
    ux: false,
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [presetModalOpen, setPresetModalOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [highlightedId, setHighlightedId] = useState<number | null>(null)
  const [expandedEffect, setExpandedEffect] = useState<EffectItem | null>(null)
  const [toast, setToast] = useState<{ text: string; undoId?: number } | null>(null)

  const [favorites, setFavorites] = useState<number[]>([])
  const [deleted, setDeleted] = useState<number[]>([])
  const [preferencesReady, setPreferencesReady] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  useEffect(() => {
    let active = true
    function readCachedPreferences() {
      if (!active) return
      try {
        const cached = JSON.parse(localStorage.getItem(LS_KEY) || '{}')
        if (Array.isArray(cached.favorites)) setFavorites(cached.favorites)
        if (Array.isArray(cached.deleted)) setDeleted(cached.deleted)
      } catch {
        // A missing or unreadable browser library starts empty.
      }
    }
    if (import.meta.env.PROD) {
      readCachedPreferences()
      setPreferencesReady(true)
      return
    }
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
      .catch(readCachedPreferences)
      .finally(() => { if (active) setPreferencesReady(true) })
    return () => {
      active = false
    }
  }, [])

  const persistPreferences = useCallback((nextFavs: number[], nextDels: number[]) => {
    localStorage.setItem(LS_KEY, JSON.stringify({ favorites: nextFavs, deleted: nextDels }))
    if (import.meta.env.PROD) return
    fetch('/api/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favorites: nextFavs, deleted: nextDels }),
    }).catch(() => {})
  }, [])

  const favoriteIds = useMemo(() => new Set(favorites), [favorites])
  const deletedIds = useMemo(() => new Set(deleted), [deleted])

  const slugById = useMemo(() => new Map(EFFECTS.map((e) => [e.id, e.slug])), [])
  const idBySlug = useMemo(() => new Map(EFFECTS.map((e) => [e.slug, e.id])), [])

  const activeFavoriteSlugs = useMemo(
    () => favorites.map((id) => slugById.get(id)).filter((s): s is string => Boolean(s)),
    [favorites, slugById]
  )
  const activeDeletedSlugs = useMemo(
    () => deleted.map((id) => slugById.get(id)).filter((s): s is string => Boolean(s)),
    [deleted, slugById]
  )

  const handleApplyPreset = useCallback(
    (favSlugs: string[], delSlugs: string[]) => {
      const nextFavs = favSlugs.map((s) => idBySlug.get(s)).filter((id): id is number => id !== undefined)
      const nextDels = delSlugs.map((s) => idBySlug.get(s)).filter((id): id is number => id !== undefined)
      setFavorites(nextFavs)
      setDeleted(nextDels)
      persistPreferences(nextFavs, nextDels)
      setPresetModalOpen(false)
      setToast({ text: `已应用风格预设（收藏 ${nextFavs.length} 项，屏蔽 ${nextDels.length} 项）` })
      setTimeout(() => setToast(null), 3000)
    },
    [idBySlug, persistPreferences]
  )

  const handleResetCuration = useCallback(() => {
    setFavorites([])
    setDeleted([])
    persistPreferences([], [])
    setPresetModalOpen(false)
    setToast({ text: '已重置全部收藏与黑名单' })
    setTimeout(() => setToast(null), 2500)
  }, [persistPreferences])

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
    setSelectedFilter('all')
    setActiveTag(null)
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
    setSelectedFilter(key)
    setActiveTag(null)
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

  const sectionBaseEffects = useMemo(() => {
    if (selectedFilter === 'banned') return []
    if (selectedFilter === 'favorites') return allowedEffects.filter((e) => favoriteIds.has(e.id))
    return allowedEffects.filter((e) => matchesFilter(e, selectedFilter))
  }, [allowedEffects, favoriteIds, selectedFilter])

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const e of sectionBaseEffects) {
      const seen = new Set<string>()
      for (const raw of e.tags || []) {
        const tag = normalizeTag(raw)
        if (seen.has(tag)) continue
        seen.add(tag)
        counts.set(tag, (counts.get(tag) || 0) + 1)
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({ tag, count }))
  }, [sectionBaseEffects])

  const frequentTags = availableTags.slice(0, 8)
  const moreTags = availableTags.slice(8)
  const selectedMoreTag = moreTags.some(({ tag }) => tag === activeTag) ? activeTag : null

  const filteredEffects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return sectionBaseEffects.filter((e) => {
      if (activeTag && !(e.tags || []).some((t) => normalizeTag(t) === activeTag)) return false
      if (!q) return true
      return (
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.aliases && e.aliases.some((a) => a.toLowerCase().includes(q))) ||
        (e.tags && e.tags.some((t) => t.toLowerCase().includes(q) || normalizeTag(t).toLowerCase().includes(q))) ||
        (e.brands && e.brands.some((b) => b.toLowerCase().includes(q))) ||
        String(e.id) === q
      )
    })
  }, [sectionBaseEffects, activeTag, searchQuery])

  const activeHeader = useMemo(() => {
    if (selectedFilter === 'all') return { title: '全部可用资产', subtitle: 'All Curated Assets' }
    if (selectedFilter === 'favorites') return { title: '★ 已收藏资产', subtitle: 'Prioritized for AI Agents' }
    if (selectedFilter === 'banned') return { title: '已删除黑名单', subtitle: 'NEVER USE' }
    const found =
      BRAND_SECTIONS.find((x) => x.key === selectedFilter) ||
      BASE_SECTIONS.find((x) => x.key === selectedFilter) ||
      PACK_SECTIONS.find((x) => x.key === selectedFilter) ||
      UX_SECTIONS.find((x) => x.key === selectedFilter)
    return found ? { title: found.label, subtitle: found.subtitle } : { title: '设计资产', subtitle: '' }
  }, [selectedFilter])

  const groupedSections = useMemo(() => {
    if (selectedFilter !== 'all' && selectedFilter !== 'favorites') {
      const authentic = filteredEffects.filter((e) => e.category === 'big-tech-authentic')
      const others = filteredEffects.filter((e) => e.category !== 'big-tech-authentic')
      const result: Array<{ category: { id: string; title: string; subtitle: string }; items: EffectItem[] }> = []
      if (authentic.length > 0) {
        result.push({
          category: { id: 'big-tech-authentic', title: '大厂原版设计 Case', subtitle: 'Official Design Systems' },
          items: authentic,
        })
      }
      if (others.length > 0) {
        result.push({
          category: {
            id: 'unified-gallery',
            title: authentic.length > 0 ? '相关扩展组件与原理' : activeHeader.title,
            subtitle: authentic.length > 0 ? 'Related Components & Patterns' : activeHeader.subtitle,
          },
          items: others,
        })
      }
      return result
    }
    const groups = CATEGORIES.map((cat) => ({
      category: cat,
      items: filteredEffects.filter((e) => e.category === cat.id),
    })).filter((g) => g.items.length > 0)
    return groups.sort((a, b) => {
      if (a.category.id === 'big-tech-authentic') return -1
      if (b.category.id === 'big-tech-authentic') return 1
      return 0
    })
  }, [filteredEffects, selectedFilter, activeHeader])

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      all: allowedEffects.length,
      favorites: allowedEffects.filter((e) => favoriteIds.has(e.id)).length,
      banned: bannedEffects.length,
    }
    for (const b of BRAND_SECTIONS) map[b.key] = allowedEffects.filter((e) => matchesFilter(e, b.key)).length
    for (const b of BASE_SECTIONS) map[b.key] = allowedEffects.filter((e) => matchesFilter(e, b.key)).length
    for (const p of PACK_SECTIONS) map[p.key] = allowedEffects.filter((e) => matchesFilter(e, p.key)).length
    for (const u of UX_SECTIONS) map[u.key] = allowedEffects.filter((e) => matchesFilter(e, u.key)).length
    return map
  }, [allowedEffects, bannedEffects.length, favoriteIds])

  const renderSidebarGroup = (
    groupKey: string,
    groupTitle: string,
    items: Array<{ key: FilterKey; label: string }>
  ) => {
    const isOpen = openGroups[groupKey] ?? false
    return (
      <div className="space-y-1">
        <button
          onClick={() => setOpenGroups((g) => ({ ...g, [groupKey]: !isOpen }))}
          className="w-full px-2.5 py-1.5 rounded-lg text-[11px] font-bold tracking-wider uppercase flex items-center justify-between text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 cursor-pointer"
        >
          <span>{groupTitle}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div className="space-y-0.5 pl-1">
            {items.map((item) => {
              const active = selectedFilter === item.key
              return (
                <button
                  key={item.key}
                  onClick={() => selectFilter(item.key)}
                  className={`w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white font-semibold dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  <span
                    className={`font-mono text-[10px] shrink-0 ${
                      active ? 'text-zinc-300 dark:text-zinc-600' : 'text-zinc-400 dark:text-zinc-600'
                    }`}
                  >
                    {counts[item.key] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full">
      <nav aria-label="设计素材分类导航" className="p-3 space-y-4">
        <div className="space-y-1">
          <button
            onClick={() => selectFilter('all')}
            className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-zinc-900 text-white font-semibold dark:bg-zinc-100 dark:text-zinc-950'
                : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/[0.05]'
            }`}
          >
            <span>全部可用</span>
            <span className="font-mono text-[11px] opacity-75">{counts.all}</span>
          </button>
          <button
            onClick={() => selectFilter('favorites')}
            className={`w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
              selectedFilter === 'favorites'
                ? 'bg-amber-400 text-zinc-950 font-semibold'
                : 'text-amber-700 hover:bg-amber-50 dark:text-amber-200 dark:hover:bg-amber-500/10'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>已收藏</span>
            </span>
            <span className="font-mono text-[11px] opacity-80">{counts.favorites}</span>
          </button>
        </div>

        {renderSidebarGroup('brands', '大厂风格区', BRAND_SECTIONS)}
        {renderSidebarGroup('base', '基础组件区', BASE_SECTIONS)}
        {renderSidebarGroup('packs', '开源扩展包', PACK_SECTIONS)}
        {renderSidebarGroup('ux', '动效与 UX 原理', UX_SECTIONS)}
      </nav>

      {/* Sidebar Curation Status Footer */}
      <div className="p-3 border-t border-zinc-200 dark:border-white/[0.07]">
        <button
          onClick={() => selectFilter('banned')}
          className={`w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
            selectedFilter === 'banned'
              ? 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/35'
              : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 dark:hover:text-zinc-300 dark:hover:bg-white/[0.04]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Ban className="w-3.5 h-3.5" />
            <span>已删除黑名单</span>
          </span>
          <span className="font-mono text-[11px]">{counts.banned}</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F7F7F8] text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 transition-colors">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-40 h-[57px] border-b border-zinc-200 dark:border-white/[0.08] bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-xl">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              aria-label="打开分类侧边栏"
              className="lg:hidden p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 hidden lg:flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black tracking-tight text-zinc-900 dark:text-white">VIBE.DICT</h1>
                <span className="hidden lg:inline px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/10 text-[11px] font-mono text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0">
                  {allowedEffects.length} / {EFFECTS.length}
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 hidden xl:block truncate">
                个人设计系统素材库 · 大厂风格与组件策展 · <code className="text-zinc-700 dark:text-zinc-300">vibe-dict</code> CLI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 lg:flex-initial justify-end">
            {/* Gallery Grid / Focus Curation Deck Switcher */}
            <div className="hidden sm:flex items-center p-0.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08]">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white text-zinc-950 shadow-2xs font-semibold dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>画廊网格</span>
              </button>
              <button
                onClick={() => setViewMode('deck')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  viewMode === 'deck'
                    ? 'bg-white text-zinc-950 shadow-2xs font-semibold dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>聚焦策展</span>
              </button>
            </div>

            <div className="relative min-w-0 flex-1 lg:w-52">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="筛选词条 / 标签..."
                className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] focus:border-zinc-400 dark:focus:border-zinc-500 text-xs text-zinc-900 dark:text-white outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={() => setPresetModalOpen(true)}
              disabled={!preferencesReady}
              title="风格预设与策展导出"
              aria-label="风格预设与策展导出"
              aria-haspopup="dialog"
              className="shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              <span className="hidden md:inline">预设</span>
            </button>

            <button
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? '切换浅色画廊' : '切换暗色画廊'}
              aria-label="切换明暗主题"
              className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setPaletteOpen(true)}
              aria-label="跳转到素材"
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              <span className="hidden md:inline">跳转</span>
              <kbd className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-white/10 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-transparent">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </header>

      {/* Two-Column Body */}
      <div className="flex min-h-[calc(100vh-57px)]">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-zinc-200 dark:border-white/[0.07] bg-white dark:bg-[#0b0b0e] sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto mini-scroll">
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
                className="fixed inset-0 z-50 bg-black/40 dark:bg-black/70 backdrop-blur-xs lg:hidden"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                className="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-[#0b0b0e] border-r border-zinc-200 dark:border-white/15 overflow-y-auto mini-scroll lg:hidden"
              >
                <div className="px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">分类导航</span>
                  <button
                    onClick={() => setMobileNavOpen(false)}
                    className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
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
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-7 space-y-8">
          {/* Active Section Header + Clickable Tag Bar */}
          {selectedFilter !== 'banned' && (
            <div className="space-y-3 border-b border-zinc-200 dark:border-white/[0.08] pb-4">
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
                    {activeHeader.title}
                  </h2>
                  <span className="text-xs font-mono text-zinc-500">{activeHeader.subtitle}</span>
                </div>
                <span className="text-xs font-mono text-zinc-500">{filteredEffects.length} 项</span>
              </div>

              {availableTags.length > 0 && (
                <div role="group" aria-label="按标签筛选" className="flex min-w-0 items-center gap-1.5">
                  <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto whitespace-nowrap py-1 px-0.5 [&>button]:shrink-0">
                    <button
                      aria-pressed={activeTag === null}
                      onClick={() => setActiveTag(null)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                        activeTag === null
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold'
                          : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:bg-white/[0.04] dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10'
                      }`}
                    >
                      全部 ({sectionBaseEffects.length})
                    </button>
                    {frequentTags.map(({ tag, count }) => (
                      <button
                        key={tag}
                        aria-pressed={activeTag === tag}
                        onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                          activeTag === tag
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-semibold'
                            : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:bg-white/[0.04] dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10'
                        }`}
                      >
                        {tag} ({count})
                      </button>
                    ))}
                  </div>
                  {moreTags.length > 0 && (
                    <select
                      aria-label="更多标签"
                      value={selectedMoreTag ?? ''}
                      onChange={event => setActiveTag(event.target.value || null)}
                      className="w-24 shrink-0 truncate rounded-full border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      <option value="">{selectedMoreTag ? '全部标签' : `+${moreTags.length} 更多`}</option>
                      {moreTags.map(({ tag, count }) => <option key={tag} value={tag}>{tag} ({count})</option>)}
                    </select>
                  )}
                </div>
              )}
            </div>
          )}

          {selectedFilter === 'banned' ? (
            <section className="space-y-4 max-w-4xl">
              <div className="border-b border-zinc-200 dark:border-white/[0.08] pb-3 flex items-baseline justify-between">
                <div>
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white">已删除黑名单 (NEVER USE)</h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    这里的效果在浏览中隐藏，且通过 <code className="text-zinc-800 dark:text-zinc-200">vibe-dict prompt</code> 会显式禁止 Agent 使用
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
                      className="px-4 py-3 rounded-xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/[0.07] flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                          <span className="font-mono text-xs text-zinc-400 mr-2">#{e.id}</span>
                          {e.name}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">{e.description}</div>
                      </div>
                      <button
                        onClick={() => handleUndoDelete(e.id)}
                        className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer"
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
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {selectedFilter === 'favorites'
                  ? '暂无收藏的设计效果，点击卡片右下角星标即可收藏'
                  : '没有找到匹配的动效词条'}
              </p>
              <button
                onClick={() => {
                  setSelectedFilter('all')
                  setActiveTag(null)
                  setSearchQuery('')
                }}
                className="mt-3 px-4 py-1.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 text-xs font-semibold cursor-pointer"
              >
                查看全部可用词条
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {groupedSections.map(({ category, items }) => (
                <section key={category.id} className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2.5">
                      <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 tracking-tight">
                        {category.title}
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400">{category.subtitle}</span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">{items.length} 项</span>
                  </div>

                  <div className="columns-1 md:columns-2 2xl:columns-3 gap-5">
                    {items.map((effect) => (
                      <EffectCard
                        key={effect.id}
                        effect={effect}
                        highlighted={highlightedId === effect.id}
                        isFavorite={favoriteIds.has(effect.id)}
                        activeTag={activeTag}
                        onSelectTag={(t) => {
                          const norm = normalizeTag(t)
                          setActiveTag((prev) => (prev === norm ? null : norm))
                        }}
                        onToggleFavorite={handleToggleFavorite}
                        onDelete={handleDelete}
                        onCopy={handleCopy}
                        onExpand={setExpandedEffect}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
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

      {/* Preset Switcher & Import/Export Modal */}
      <PresetSwitcherModal
        isOpen={presetModalOpen}
        onClose={() => setPresetModalOpen(false)}
        activeFavorites={activeFavoriteSlugs}
        activeDeleted={activeDeletedSlugs}
        onApplyPreset={handleApplyPreset}
        onResetCuration={handleResetCuration}
      />

      {/* Expanded Focus Modal */}
      <AnimatePresence>
        {expandedEffect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedEffect(null)}
            className="fixed inset-0 z-50 bg-black/50 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-400">
                    #{String(expandedEffect.id).padStart(3, '0')}
                  </span>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">{expandedEffect.name}</h3>
                </div>
                <button
                  onClick={() => setExpandedEffect(null)}
                  className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className={`w-full bg-zinc-50 dark:bg-[#0b0b0e] border-b border-zinc-200 dark:border-white/10 ${expandedEffect.category === 'big-tech-authentic' ? 'p-4' : 'h-80'}`}>
                <EffectDemoStage effectId={expandedEffect.id} dynamicHeight={expandedEffect.category === 'big-tech-authentic'} />
              </div>
              <div className="p-4 space-y-3">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">{expandedEffect.description}</p>
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/10 flex items-start justify-between gap-3">
                  <code className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed">
                    {expandedEffect.vibePrompt}
                  </code>
                  <button
                    onClick={() =>
                      handleCopy(
                        `${expandedEffect.name} (${expandedEffect.description}): ${expandedEffect.vibePrompt}`,
                        expandedEffect.name
                      )
                    }
                    className="shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-xs font-semibold cursor-pointer"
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
            className="fixed bottom-5 right-5 z-50 px-4 py-2 rounded-xl bg-zinc-900 text-white border border-white/15 text-xs font-medium shadow-xl flex items-center gap-3"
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
