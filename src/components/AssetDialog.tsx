import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Copy, X } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import type { AssetView } from '../data/useAssetRoute'
import { CodePreviewPanel } from './CodePreviewPanel'
import { PreviewViewport } from './PreviewViewport'

const views: AssetView[] = ['Preview', 'Code']

interface Props {
  effect?: EffectItem
  unavailable: string
  view: AssetView
  onSelectView: (slug: string, view: AssetView) => void
  onClose: () => void
}

export function AssetDialog({ effect, unavailable, view, onSelectView, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const [visitedPreview, setVisitedPreview] = useState(view === 'Preview')
  useEffect(() => {
    if (view === 'Preview') setVisitedPreview(true)
  }, [view])

  const native = typeof HTMLDialogElement !== 'undefined' && !!HTMLDialogElement.prototype.showModal

  useLayoutEffect(() => {
    const element = dialog.current!
    const title = document.title
    if (effect) document.title = effect.name + ' · Vibe Dictionary'
    if (native) element.showModal()
    else element.focus()
    return () => {
      if (native) element.close()
      document.title = title
    }
  }, [effect, native])

  async function handleCopy() {
    if (!effect) return
    try {
      await navigator.clipboard.writeText(`${effect.name} (${effect.description}): ${effect.vibePrompt}`)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  const panel = (
    <dialog ref={dialog} open={native ? undefined : true} tabIndex={-1} aria-modal="true"
      aria-labelledby="asset-preview-title"
      onCancel={event => { event.preventDefault(); onClose() }}
      onKeyDown={event => { if (!native && event.key === 'Escape') onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[1026px] overflow-visible rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm [.dark_&]:border-white/15 [.dark_&]:bg-[#111114] [.dark_&]:text-zinc-100 [.dark_&]:backdrop:bg-black/80"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-auto rounded-[inherit]">
        <header className="sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-zinc-200 bg-white px-4 py-2 sm:grid-cols-[minmax(0,1fr)_auto_auto] [.dark_&]:border-white/10 [.dark_&]:bg-[#111114]">
          <h3 id="asset-preview-title" className="text-sm font-semibold">{effect?.name ?? '组件预览'}</h3>
          {effect && <div aria-label="Effect view" role="group" className="col-span-2 row-start-2 flex w-fit gap-0.5 rounded-lg bg-zinc-100 p-0.5 sm:col-span-1 sm:col-start-2 sm:row-start-1 [.dark_&]:bg-white/10">
            {views.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={view === item}
                onClick={() => onSelectView(effect.slug, item)}
                className="min-h-10 rounded-md px-3 text-xs font-semibold text-zinc-600 hover:text-zinc-900 aria-pressed:bg-white aria-pressed:text-zinc-950 aria-pressed:shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-500 [.dark_&]:text-zinc-400 [.dark_&]:hover:text-white [.dark_&]:aria-pressed:bg-zinc-700 [.dark_&]:aria-pressed:text-white"
              >
                {item}
              </button>
            ))}
          </div>}
          <button
            type="button"
            aria-label="Close effect"
            onClick={onClose}
            className="col-start-2 row-start-1 inline-flex size-11 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-500 sm:col-start-3 [.dark_&]:hover:bg-white/10 [.dark_&]:hover:text-white"
          >
            <X aria-hidden className="size-4" />
          </button>
        </header>
        {effect ? (
          <>
            <div hidden={view !== 'Preview'}>
              {(view === 'Preview' || visitedPreview) && <PreviewViewport effect={effect} onClose={onClose} />}
              <div className="space-y-3 p-4">
                <p className="text-sm text-zinc-600 [.dark_&]:text-zinc-300">{effect.description}</p>
                <div className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 [.dark_&]:border-white/10 [.dark_&]:bg-black/40">
                  <code className="min-w-0 text-xs leading-relaxed text-zinc-700 [.dark_&]:text-zinc-200">{effect.vibePrompt}</code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer [.dark_&]:bg-zinc-100 [.dark_&]:text-zinc-950 [.dark_&]:hover:bg-white"
                  >
                    {copyStatus === 'copied' ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
                    {copyStatus === 'copied' ? '已复制' : '复制'}
                  </button>
                </div>
                {copyStatus === 'error' && <p role="alert" className="text-xs">复制失败，请选中提示词复制。</p>}
              </div>
            </div>
            {view === 'Code' && <CodePreviewPanel effect={effect} />}
          </>
        ) : <p role="status" className="p-4 text-sm">{unavailable}</p>}
      </div>
    </dialog>
  )
  return createPortal(native ? panel : (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={event => {
      if (event.target === event.currentTarget) onClose()
    }}>{panel}</div>
  ), document.body)
}
