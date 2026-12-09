import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Trash2, Copy, Check } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import { EffectDemoStage } from '../demos/DemoRegistry'

interface CurationDeckProps {
  items: EffectItem[]
  favoriteIds: Set<number>
  curationReady: boolean
  onToggleFavorite: (id: number) => void
  onDelete: (effect: EffectItem) => void
  onCopy: (text: string, label: string) => void
}

export const CurationDeck: React.FC<CurationDeckProps> = ({
  items,
  favoriteIds,
  curationReady,
  onToggleFavorite,
  onDelete,
  onCopy,
}) => {
  const [index, setIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (index >= items.length && items.length > 0) {
      setIndex(items.length - 1)
    }
  }, [items.length, index])

  const current = items[index]

  useEffect(() => {
    if (!current) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element)?.closest?.('dialog[open]')) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setIndex((i) => (i + 1) % items.length)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setIndex((i) => (i - 1 + items.length) % items.length)
      } else if (curationReady && e.key.toLowerCase() === 'f') {
        e.preventDefault()
        onToggleFavorite(current.id)
      } else if (curationReady && e.key.toLowerCase() === 'd') {
        e.preventDefault()
        onDelete(current)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, curationReady, items.length, onDelete, onToggleFavorite])

  if (!current) {
    return (
      <div className="py-24 text-center text-sm text-zinc-500 dark:text-zinc-400">
        当前筛选下暂无可策展的素材
      </div>
    )
  }

  const isFav = favoriteIds.has(current.id)

  const handleCopy = () => {
    onCopy(`${current.name} (${current.description}): ${current.vibePrompt}`, current.name)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Progress Bar */}
      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="font-mono text-zinc-900 dark:text-zinc-200 font-semibold">
            {index + 1} / {items.length}
          </span>
          <span className="text-zinc-300 dark:text-zinc-600">·</span>
          <span className="font-mono text-[11px] text-zinc-500">
            快捷键: ←/→ 切换 · F 收藏 · D 删除拉黑
          </span>
        </div>
        <div className="w-36 h-1.5 rounded-full bg-zinc-200 dark:bg-white/[0.06] overflow-hidden">
          <div
            className="h-full bg-zinc-900 dark:bg-zinc-200 transition-all duration-200"
            style={{ width: `${((index + 1) / items.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Large Showcase Card */}
      <div
        data-effect-id={current.id}
        className={`rounded-2xl bg-white dark:bg-[#111114] border overflow-hidden shadow-sm transition-colors ${
          isFav ? 'border-amber-400/70 dark:border-amber-400/45' : 'border-zinc-200 dark:border-white/[0.08]'
        }`}
      >
        <div className="relative h-[400px] w-full bg-zinc-50 dark:bg-[#0b0b0e] border-b border-zinc-200 dark:border-white/[0.07] overflow-hidden">
          <EffectDemoStage key={current.id} effectId={current.id} />

          <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2 z-20">
            <span className="px-2.5 py-1 rounded-lg bg-white/90 dark:bg-black/75 backdrop-blur border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-700 dark:text-zinc-300">
              #{String(current.id).padStart(3, '0')}
            </span>
            {isFav && (
              <span className="px-2.5 py-1 rounded-lg bg-amber-400/90 dark:bg-amber-500/20 backdrop-blur border border-amber-500/50 text-xs font-semibold text-zinc-950 dark:text-amber-200">
                ★ 已收藏
              </span>
            )}
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">{current.name}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{current.description}</p>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] border border-zinc-200 dark:border-white/[0.08] text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '已复制 Prompt' : '复制 Prompt'}</span>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200 dark:border-white/[0.06] text-xs font-mono text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {current.vibePrompt}
          </div>

          {/* Tactile Curation Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.09] border border-zinc-200 dark:border-white/[0.08] text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> 上一个
            </button>

            <div className="flex items-center gap-2.5">
              <button
                disabled={!curationReady}
                onClick={() => onDelete(current)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 border border-rose-200 dark:border-rose-400/35 text-xs font-semibold text-rose-700 dark:text-rose-200 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" /> 删除并拉黑 (D)
              </button>
              <button
                disabled={!curationReady}
                onClick={() => onToggleFavorite(current.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  isFav
                    ? 'bg-amber-400 text-zinc-950 border-amber-400'
                    : 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 dark:border-amber-400/35 dark:text-amber-200'
                }`}
              >
                <Star className={`w-4 h-4 ${isFav ? 'fill-zinc-950' : ''}`} />
                {isFav ? '已收藏 ★ (F)' : '收藏 (F)'}
              </button>
            </div>

            <button
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-xs font-semibold cursor-pointer"
            >
              下一个 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
