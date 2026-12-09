import React, { useState } from 'react'
import { Copy, Check, Maximize2, Star, Trash2 } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import { EffectDemoStage } from '../demos/DemoRegistry'

const REAL_SOURCE_IDS = new Set([
  ...Array.from({ length: 49 }, (_, i) => 150 + i),
  199,
  200,
  209,
  211,
  212,
  213,
  214,
  215,
  216,
  217,
  235,
])

interface EffectCardProps {
  effect: EffectItem
  highlighted?: boolean
  isFavorite?: boolean
  onToggleFavorite: (id: number) => void
  onDelete: (effect: EffectItem) => void
  onCopy: (text: string, label: string) => void
  onExpand: (effect: EffectItem) => void
}

export const EffectCard: React.FC<EffectCardProps> = React.memo(
  ({ effect, highlighted, isFavorite, onToggleFavorite, onDelete, onCopy, onExpand }) => {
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
        className={`group rounded-2xl bg-[#111114] border transition-all duration-200 flex flex-col overflow-hidden ${
          highlighted
            ? 'border-zinc-200 ring-2 ring-white/20 shadow-xl'
            : isFavorite
              ? 'border-amber-400/40 hover:border-amber-400/65'
              : 'border-white/[0.07] hover:border-white/[0.16]'
        }`}
      >
        {/* Interactive Stage */}
        <div className="relative h-64 w-full overflow-hidden border-b border-white/[0.07] bg-[#0b0b0e]">
          <EffectDemoStage effectId={effect.id} />

          {/* Top-left badges */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 z-20">
            <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-400">
              #{String(effect.id).padStart(3, '0')}
            </span>
            {isRealSource && (
              <span className="px-1.5 py-0.5 rounded-md bg-white/[0.07] backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300">
                源码
              </span>
            )}
            {isFavorite && (
              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 backdrop-blur-md border border-amber-400/45 text-[10px] font-semibold text-amber-200">
                ★ 已收藏
              </span>
            )}
          </div>

          {/* Expand button */}
          <button
            onClick={() => onExpand(effect)}
            title="放大专注体验"
            aria-label={`放大查看 ${effect.name}`}
            className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-lg bg-black/65 hover:bg-black/90 backdrop-blur-md border border-white/10 text-zinc-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Metadata & Curation Footer */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-[14px] font-semibold text-zinc-100 tracking-tight leading-snug truncate">
                  {primaryTitle}
                </h3>
                {chineseTitle && (
                  <div className="text-[11px] text-zinc-400 font-medium mt-0.5">{chineseTitle}</div>
                )}
              </div>
            </div>
            <p className="text-xs text-zinc-400/90 mt-1.5 leading-relaxed line-clamp-2">
              {effect.description}
            </p>
          </div>

          <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
            <span className="text-[10px] text-zinc-500 font-mono truncate">
              ↳ {effect.interactionHint}
            </span>
            <div className="shrink-0 flex items-center gap-1">
              <button
                onClick={() => onToggleFavorite(effect.id)}
                title={isFavorite ? '取消收藏' : '收藏效果'}
                aria-label={isFavorite ? `取消收藏 ${effect.name}` : `收藏 ${effect.name}`}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-amber-500/20 border-amber-400/45 text-amber-300'
                    : 'bg-white/[0.03] hover:bg-amber-500/15 border-white/[0.08] text-zinc-400 hover:text-amber-300'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-300' : ''}`} />
              </button>
              <button
                onClick={() => onDelete(effect)}
                title="删除（不再显示且 AI 严禁使用）"
                aria-label={`删除 ${effect.name}`}
                className="p-1.5 rounded-lg bg-white/[0.03] hover:bg-rose-500/20 border border-white/[0.08] hover:border-rose-400/40 text-zinc-400 hover:text-rose-300 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleCopy}
                title="复制 Vibe Coding 提示词"
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-[11px] font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-300">已复制</span>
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
