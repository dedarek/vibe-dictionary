import React, { useState } from 'react'
import { Copy, Check, Maximize2, Star, Trash2 } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import { EffectDemoStage } from '../demos/DemoRegistry'

const REAL_SOURCE_IDS = new Set([
  ...Array.from({ length: 49 }, (_, i) => 150 + i),
  199, 200, 209, 211, 212, 213, 214, 215, 216, 217, 235,
])

interface EffectCardProps {
  effect: EffectItem
  highlighted?: boolean
  isFavorite?: boolean
  activeTag?: string | null
  onSelectTag?: (tag: string) => void
  onToggleFavorite: (id: number) => void
  onDelete: (effect: EffectItem) => void
  onCopy: (text: string, label: string) => void
  onExpand: (effect: EffectItem) => void
}

export const EffectCard: React.FC<EffectCardProps> = React.memo(
  ({
    effect,
    highlighted,
    isFavorite,
    activeTag,
    onSelectTag,
    onToggleFavorite,
    onDelete,
    onCopy,
    onExpand,
  }) => {
    const [copied, setCopied] = useState(false)

    const [primaryTitle, chineseTitle] = effect.name.includes(' · ')
      ? effect.name.split(' · ')
      : [effect.name, null]

    const isRealSource = REAL_SOURCE_IDS.has(effect.id)

    const handleCopy = () => {
      const payload = `${effect.name} (${effect.description}): ${effect.vibePrompt}`
      onCopy(payload, effect.name)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }

    return (
      <article
        id={effect.slug}
        data-effect-id={effect.id}
        className={`group rounded-2xl bg-white dark:bg-[#111114] border transition-all duration-200 flex flex-col overflow-hidden ${
          highlighted
            ? 'border-zinc-900 dark:border-zinc-200 ring-2 ring-zinc-900/15 dark:ring-white/20 shadow-lg'
            : isFavorite
              ? 'border-amber-400/70 dark:border-amber-400/45 shadow-[0_2px_10px_rgba(245,158,11,0.08)]'
              : 'border-zinc-200/90 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Interactive Stage */}
        <div className="relative h-64 w-full overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.07] bg-zinc-50 dark:bg-[#0b0b0e]">
          <EffectDemoStage effectId={effect.id} />

          {/* Top-left badges */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 z-20">
            <span className="px-2 py-0.5 rounded-md bg-white/85 dark:bg-black/70 backdrop-blur-md border border-zinc-200 dark:border-white/10 text-[10px] font-mono text-zinc-600 dark:text-zinc-400 shadow-2xs">
              #{String(effect.id).padStart(3, '0')}
            </span>
            {isRealSource && (
              <span className="px-1.5 py-0.5 rounded-md bg-zinc-900/85 dark:bg-white/10 backdrop-blur-md text-[10px] font-mono text-white dark:text-zinc-200">
                源码
              </span>
            )}
            {isFavorite && (
              <span className="px-2 py-0.5 rounded-md bg-amber-400/90 dark:bg-amber-500/25 backdrop-blur-md border border-amber-500/50 text-[10px] font-semibold text-zinc-950 dark:text-amber-200">
                ★ 已收藏
              </span>
            )}
          </div>

          {/* Expand button */}
          <button
            onClick={() => onExpand(effect)}
            title="放大专注体验"
            aria-label={`放大查看 ${effect.name}`}
            className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-lg bg-white/85 dark:bg-black/65 hover:bg-white dark:hover:bg-black/90 backdrop-blur-md border border-zinc-200 dark:border-white/10 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-2xs"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Metadata, Clickable Tags & Curation Footer */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div className="min-w-0">
              <h3 className="text-[14px] font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight leading-snug truncate">
                {primaryTitle}
              </h3>
              {chineseTitle && (
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium mt-0.5">
                  {chineseTitle}
                </div>
              )}
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed line-clamp-2">
              {effect.description}
            </p>

            {/* Clickable Tags */}
            {effect.tags && effect.tags.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1">
                {effect.tags.slice(0, 3).map((tag) => {
                  const isActive = activeTag === tag
                  return (
                    <button
                      key={tag}
                      onClick={() => onSelectTag?.(tag)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                          : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] dark:text-zinc-400'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="pt-2.5 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between gap-2">
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono truncate">
              ↳ {effect.interactionHint}
            </span>
            <div className="shrink-0 flex items-center gap-1">
              <button
                onClick={() => onToggleFavorite(effect.id)}
                title={isFavorite ? '取消收藏' : '收藏效果'}
                aria-label={isFavorite ? `取消收藏 ${effect.name}` : `收藏 ${effect.name}`}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-300'
                    : 'bg-zinc-50 hover:bg-amber-50 border-zinc-200 text-zinc-500 hover:text-amber-600 dark:bg-white/[0.03] dark:hover:bg-amber-500/15 dark:border-white/[0.08] dark:text-zinc-400 dark:hover:text-amber-300'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-500 dark:fill-amber-300' : ''}`} />
              </button>
              <button
                onClick={() => onDelete(effect)}
                title="删除（不再显示且 AI 严禁使用）"
                aria-label={`删除 ${effect.name}`}
                className="p-1.5 rounded-lg bg-zinc-50 hover:bg-rose-50 border border-zinc-200 hover:border-rose-300 text-zinc-500 hover:text-rose-600 dark:bg-white/[0.03] dark:hover:bg-rose-500/20 dark:border-white/[0.08] dark:hover:border-rose-400/40 dark:text-zinc-400 dark:hover:text-rose-300 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleCopy}
                title="复制 Vibe Coding 提示词"
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-[11px] font-medium text-zinc-700 dark:bg-white/[0.04] dark:hover:bg-white/[0.1] dark:border-white/[0.08] dark:text-zinc-300 dark:hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-300">已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Prompt</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </article>
    )
  }
)
