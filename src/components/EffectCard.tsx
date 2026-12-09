import React, { useState } from 'react'
import { Copy, Check, Maximize2, Star, Trash2 } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import { EffectDemoStage } from '../demos/DemoRegistry'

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
        className={`group rounded-2xl bg-zinc-900/75 border transition-all duration-300 flex flex-col overflow-hidden ${
          highlighted
            ? 'border-indigo-400 ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-500/20'
            : isFavorite
              ? 'border-amber-400/45 hover:border-amber-400/70'
              : 'border-white/10 hover:border-white/20'
        }`}
      >
        {/* Interactive Stage */}
        <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-zinc-950">
          <EffectDemoStage effectId={effect.id} />

          {/* Top-left index + favorite tag */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300">
              #{String(effect.id).padStart(2, '0')}
            </span>
            {isFavorite && (
              <span className="px-2 py-0.5 rounded-md bg-amber-500/25 backdrop-blur-md border border-amber-400/50 text-[10px] font-semibold text-amber-200">
                ★ 已收藏
              </span>
            )}
          </div>

          {/* Expand button */}
          <button
            onClick={() => onExpand(effect)}
            title="放大专注体验"
            aria-label={`放大查看 ${effect.name}`}
            className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/60 hover:bg-black/85 backdrop-blur-md border border-white/10 text-zinc-300 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Metadata & Curation Actions */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-[15px] font-bold text-white tracking-tight leading-snug">
                {effect.name}
              </h3>
              <div className="shrink-0 flex items-center gap-1">
                <button
                  onClick={() => onToggleFavorite(effect.id)}
                  title={isFavorite ? '取消收藏' : '收藏效果'}
                  aria-label={isFavorite ? `取消收藏 ${effect.name}` : `收藏 ${effect.name}`}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    isFavorite
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                      : 'bg-white/5 hover:bg-amber-500/15 border-white/10 text-zinc-400 hover:text-amber-300'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-300' : ''}`} />
                </button>
                <button
                  onClick={() => onDelete(effect)}
                  title="删除（不再显示且 AI 不选用）"
                  aria-label={`删除 ${effect.name}`}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 text-zinc-400 hover:text-rose-300 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleCopy}
                  title="复制 Vibe Coding 提示词"
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-400/40 text-[11px] font-medium text-zinc-300 hover:text-indigo-200 transition-colors cursor-pointer"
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
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{effect.description}</p>
            <div className="mt-2 text-[10px] text-indigo-300/75 font-mono">
              ↳ {effect.interactionHint}
            </div>
          </div>
        </div>
      </article>
    )
  }
)
