import React, { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowRight, Star } from 'lucide-react'
import { EFFECTS, CATEGORIES, type EffectItem } from '../data/effects'

interface GlobalCommandPaletteProps {
  open: boolean
  favoriteIds: Set<number>
  deletedIds: Set<number>
  onClose: () => void
  onSelect: (effect: EffectItem) => void
}

export const GlobalCommandPalette: React.FC<GlobalCommandPaletteProps> = ({
  open,
  favoriteIds,
  deletedIds,
  onClose,
  onSelect,
}) => {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const catMap = useMemo(() => {
    const m: Record<string, string> = {}
    for (const c of CATEGORIES) m[c.id] = `${c.number}、${c.title}`
    return m
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const allowed = EFFECTS.filter((e) => !deletedIds.has(e.id))
    if (!q) return allowed.slice(0, 16)
    return allowed.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.aliases && e.aliases.some((a) => a.toLowerCase().includes(q))) ||
        (e.tags && e.tags.some((t) => t.toLowerCase().includes(q))) ||
        (e.brands && e.brands.some((b) => b.toLowerCase().includes(q))) ||
        String(e.id) === q ||
        catMap[e.category]?.toLowerCase().includes(q)
    )
  }, [query, catMap, deletedIds])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/40 dark:bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 dark:border-white/10">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onClose()
                  if (e.key === 'Enter' && results[0]) {
                    onSelect(results[0])
                    onClose()
                  }
                }}
                placeholder="搜索 244 个设计资产（如 apple、openai、数据图表、Hitstop）..."
                className="flex-1 bg-transparent text-sm text-zinc-900 dark:text-white outline-none placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
              />
              <button onClick={onClose} className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto mini-scroll p-2 space-y-1">
              {results.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500">未找到匹配的特效词条</div>
              ) : (
                results.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => {
                      onSelect(e)
                      onClose()
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 flex items-center justify-between gap-3 group cursor-pointer transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-400">
                          #{String(e.id).padStart(3, '0')}
                        </span>
                        {favoriteIds.has(e.id) && (
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />
                        )}
                        <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate">{e.name}</span>
                        <span className="text-[10px] text-zinc-500 shrink-0">{catMap[e.category]}</span>
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">{e.description}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white shrink-0" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
