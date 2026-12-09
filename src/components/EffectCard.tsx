import React, { useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { UNSAFE_PortalProvider } from 'react-aria'
import { Copy, Check, Maximize2, Star, Trash2, X } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import { EffectDemoStage } from '../demos/DemoRegistry'
import { CodePreviewPanel } from './CodePreviewPanel'

const REAL_SOURCE_IDS = new Set([
  71, 73,
  ...Array.from({ length: 49 }, (_, i) => 150 + i),
  199, 200, 209, 211, 212, 213, 214, 215, 216, 217, 235,
])
const VIEWS = ['Preview', 'Code'] as const

interface EffectCardProps {
  effect: EffectItem
  highlighted?: boolean
  isFavorite?: boolean
  activeTag?: string | null
  onSelectTag?: (tag: string) => void
  curationReady: boolean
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
    curationReady,
    onToggleFavorite,
    onDelete,
    onCopy,
    onExpand,
  }) => {
    const [copied, setCopied] = useState(false)
    const [isExpanded, setIsExpanded] = useState(false)
    const [view, setView] = useState<(typeof VIEWS)[number]>('Preview')
    const dialog = useRef<HTMLDialogElement>(null)
    const titleId = useId()

    useLayoutEffect(() => {
      if (isExpanded && dialog.current && !dialog.current.open) dialog.current.showModal()
    }, [isExpanded])

    const handleExpand = () => {
      if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) {
        onExpand(effect)
        return
      }
      setView('Preview')
      setIsExpanded(true)
    }

    const [primaryTitle, chineseTitle] = effect.name.includes(' · ')
      ? effect.name.split(' · ')
      : [effect.name, null]

    const isRealSource = REAL_SOURCE_IDS.has(effect.id)
    const needsFixedStage =
      effect.category === 'boardui-charts' ||
      effect.category === 'boardui-templates' ||
      effect.category === 'scroll-effect' ||
      effect.id <= 42
    const isAuthentic = effect.category === 'big-tech-authentic'
    const stageLayoutClass =
      effect.category === 'boardui-templates'
        ? 'h-72 overflow-hidden'
        : needsFixedStage
          ? 'h-56 overflow-hidden'
          : isAuthentic ? 'py-5 px-4'
          : 'min-h-[124px] max-h-[440px] py-5 px-4 flex items-center justify-center overflow-x-hidden overflow-y-auto [&>div]:h-auto'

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
        tabIndex={-1}
        className={`group break-inside-avoid mb-5 rounded-2xl bg-white dark:bg-[#111114] border transition-all duration-200 flex flex-col overflow-hidden ${
          highlighted
            ? 'border-zinc-900 dark:border-zinc-200 ring-2 ring-zinc-900/15 dark:ring-white/20 shadow-lg'
            : isFavorite
              ? 'border-amber-400/70 dark:border-amber-400/45 shadow-[0_2px_10px_rgba(245,158,11,0.08)]'
              : 'border-zinc-200/90 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Interactive Stage (Dynamic height for UI components, fixed for canvas/charts/templates) */}
        <div
          className={`relative w-full border-b border-zinc-100 dark:border-white/[0.06] bg-zinc-50/45 dark:bg-white/[0.015] ${stageLayoutClass}`}
        >
          <EffectDemoStage effectId={effect.id} dynamicHeight={!needsFixedStage} />

          {/* Expand button */}
          <button
            onClick={handleExpand}
            title="放大专注体验"
            aria-label={`放大查看 ${effect.name}`}
            className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-lg bg-white/85 dark:bg-black/65 hover:bg-white dark:hover:bg-black/90 backdrop-blur-md border border-zinc-200 dark:border-white/10 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white pointer-fine:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer shadow-2xs"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
        {isExpanded && createPortal(
          <dialog
            ref={dialog}
            aria-labelledby={titleId}
            onClose={() => setIsExpanded(false)}
            onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
            className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-visible rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm [.dark_&]:border-white/15 [.dark_&]:bg-[#111114] [.dark_&]:text-zinc-100 [.dark_&]:backdrop:bg-black/80"
          >
            <div className="max-h-[calc(100dvh-2rem)] overflow-auto rounded-[inherit]">
              <header className="sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-zinc-200 bg-white px-4 py-2 sm:grid-cols-[minmax(0,1fr)_auto_auto] [.dark_&]:border-white/10 [.dark_&]:bg-[#111114]">
                <h3 id={titleId} className="text-sm font-semibold">{effect.name}</h3>
                <div aria-label="Effect view" role="group" className="col-span-2 row-start-2 flex w-fit gap-0.5 rounded-lg bg-zinc-100 p-0.5 sm:col-span-1 sm:col-start-2 sm:row-start-1 [.dark_&]:bg-white/10">
                  {VIEWS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={view === item}
                      onClick={() => setView(item)}
                      className="min-h-10 rounded-md px-3 text-xs font-semibold text-zinc-600 hover:text-zinc-900 aria-pressed:bg-white aria-pressed:text-zinc-950 aria-pressed:shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-500 [.dark_&]:text-zinc-400 [.dark_&]:hover:text-white [.dark_&]:aria-pressed:bg-zinc-700 [.dark_&]:aria-pressed:text-white"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Close effect"
                  onClick={() => dialog.current?.close()}
                  className="col-start-2 row-start-1 inline-flex size-11 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-500 sm:col-start-3 [.dark_&]:hover:bg-white/10 [.dark_&]:hover:text-white"
                >
                  <X aria-hidden className="size-4" />
                </button>
              </header>
              <div hidden={view !== 'Preview'}>
                <UNSAFE_PortalProvider getContainer={() => dialog.current!}>
                  <div className={`w-full border-b border-zinc-200 bg-zinc-50 [.dark_&]:border-white/10 [.dark_&]:bg-[#0b0b0e] ${isAuthentic ? 'p-4' : 'h-80'}`}>
                    <EffectDemoStage effectId={effect.id} dynamicHeight={isAuthentic} />
                  </div>
                </UNSAFE_PortalProvider>
                <div className="space-y-3 p-4">
                  <p className="text-sm text-zinc-600 [.dark_&]:text-zinc-300">{effect.description}</p>
                  <div className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 [.dark_&]:border-white/10 [.dark_&]:bg-black/40">
                    <code className="min-w-0 text-xs leading-relaxed text-zinc-700 [.dark_&]:text-zinc-200">{effect.vibePrompt}</code>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer [.dark_&]:bg-zinc-100 [.dark_&]:text-zinc-950 [.dark_&]:hover:bg-white"
                    >
                      {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
                      {copied ? '已复制' : '复制'}
                    </button>
                  </div>
                </div>
              </div>
              {view === 'Code' && <CodePreviewPanel key={effect.slug} effect={effect} />}
            </div>
          </dialog>,
          document.body,
        )}

        {/* Metadata, Clickable Tags & Curation Footer */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center flex-wrap gap-1.5 mb-1.5">
              <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                #{String(effect.id).padStart(3, '0')}
              </span>
              {effect.category === 'big-tech-authentic' && (
                <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-500/20 text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                  原版 Case
                </span>
              )}
              {isRealSource && (
                <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/10 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                  源码
                </span>
              )}
              {isFavorite && (
                <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-[10px] font-semibold text-amber-800 dark:text-amber-200">
                  ★ 已收藏
                </span>
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-[14px] font-semibold text-zinc-900 [.dark_&]:text-zinc-100 tracking-tight leading-snug truncate">
                {primaryTitle}
              </h3>
              {chineseTitle && (
                <div className="text-[11px] text-zinc-500 [.dark_&]:text-zinc-400 font-medium mt-0.5">
                  {chineseTitle}
                </div>
              )}
            </div>
            <p className="text-xs text-zinc-600 [.dark_&]:text-zinc-400 mt-1.5 leading-relaxed line-clamp-2">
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
                          ? 'bg-zinc-900 text-white [.dark_&]:bg-zinc-100 [.dark_&]:text-zinc-950'
                          : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600 [.dark_&]:bg-white/[0.06] [.dark_&]:hover:bg-white/[0.12] [.dark_&]:text-zinc-400'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="pt-2.5 border-t border-zinc-100 [.dark_&]:border-white/[0.06] flex items-center justify-between gap-2">
            <span className="text-[10px] text-zinc-400 [.dark_&]:text-zinc-500 font-mono truncate">
              ↳ {effect.interactionHint}
            </span>
            <div className="shrink-0 flex items-center gap-1">
              <button
                disabled={!curationReady}
                onClick={() => onToggleFavorite(effect.id)}
                title={isFavorite ? '取消收藏' : '收藏效果'}
                aria-label={isFavorite ? `取消收藏 ${effect.name}` : `收藏 ${effect.name}`}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-amber-50 border-amber-300 text-amber-600 [.dark_&]:bg-amber-500/20 [.dark_&]:border-amber-400/45 [.dark_&]:text-amber-300'
                    : 'bg-zinc-50 hover:bg-amber-50 border-zinc-200 text-zinc-500 hover:text-amber-600 [.dark_&]:bg-white/[0.03] [.dark_&]:hover:bg-amber-500/15 [.dark_&]:border-white/[0.08] [.dark_&]:text-zinc-400 [.dark_&]:hover:text-amber-300'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-500 [.dark_&]:fill-amber-300' : ''}`} />
              </button>
              <button
                disabled={!curationReady}
                onClick={() => onDelete(effect)}
                title="删除（不再显示且 AI 严禁使用）"
                aria-label={`删除 ${effect.name}`}
                className="p-1.5 rounded-lg bg-zinc-50 hover:bg-rose-50 border border-zinc-200 hover:border-rose-300 text-zinc-500 hover:text-rose-600 [.dark_&]:bg-white/[0.03] [.dark_&]:hover:bg-rose-500/20 [.dark_&]:border-white/[0.08] [.dark_&]:hover:border-rose-400/40 [.dark_&]:text-zinc-400 [.dark_&]:hover:text-rose-300 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleCopy}
                title="复制 Vibe Coding 提示词"
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-[11px] font-medium text-zinc-700 [.dark_&]:bg-white/[0.04] [.dark_&]:hover:bg-white/[0.1] [.dark_&]:border-white/[0.08] [.dark_&]:text-zinc-300 [.dark_&]:hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span className="text-emerald-600 [.dark_&]:text-emerald-300">已复制</span>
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
