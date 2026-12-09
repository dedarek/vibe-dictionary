import { useEffect, useRef, useState } from 'react'
import { Monitor, Smartphone } from 'lucide-react'
import type { EffectItem } from '../data/effects'

const widths = [
  { label: '桌面', icon: Monitor, width: 1024 },
  { label: '手机', icon: Smartphone, width: 390 },
]

export function PreviewViewport({ effect, onClose }: { effect: EffectItem; onClose: () => void }) {
  const [width, setWidth] = useState(() => window.matchMedia('(max-width: 639px)').matches ? 390 : 1024)
  const iframe = useRef<HTMLIFrameElement>(null)
  const [doc, setDoc] = useState<Document | null>(null)
  const [src] = useState(() => {
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    return import.meta.env.BASE_URL + 'preview.html?' + new URLSearchParams({ asset: effect.slug, theme })
  })

  useEffect(() => {
    const frame = iframe.current
    const root = doc?.getElementById('root')
    if (!frame || !doc || !root) return

    // Measure content, not the iframe viewport, so shorter layouts can shrink again.
    const size = new ResizeObserver(() => {
      const height = Math.ceil(root.getBoundingClientRect().height)
      if (height > 0) frame.style.height = height + 'px'
    })
    size.observe(root)

    const syncTheme = () => doc.documentElement.classList.toggle('dark', document.documentElement.classList.contains('dark'))
    syncTheme()
    const theme = new MutationObserver(syncTheme)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => { size.disconnect(); theme.disconnect() }
  }, [doc])

  useEffect(() => {
    function keyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return
      if (doc?.querySelector('dialog[open]')) return
      if (CSS.supports('selector(:popover-open)') && doc?.querySelector(':popover-open')) return
      event.preventDefault()
      onClose()
    }
    doc?.defaultView?.addEventListener('keydown', keyDown)
    return () => doc?.defaultView?.removeEventListener('keydown', keyDown)
  }, [doc, onClose])

  return (
    <section aria-label="预览视口" className="border-b border-zinc-200 dark:border-white/10">
      <div role="group" aria-label="预览宽度" className="flex justify-center gap-1 border-b border-zinc-200 px-3 py-1 dark:border-white/10">
        {widths.map(({ label, width: value, icon: Icon }) => (
          <button key={value} type="button" aria-pressed={width === value} onClick={() => setWidth(value)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3 text-xs font-medium text-zinc-500 aria-pressed:bg-zinc-100 aria-pressed:text-zinc-950 dark:text-zinc-400 dark:aria-pressed:bg-zinc-800 dark:aria-pressed:text-white">
            <Icon aria-hidden className="size-4" />{label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto bg-zinc-100 dark:bg-zinc-950">
        <iframe ref={iframe} title={effect.name} src={src} onLoad={event => setDoc(event.currentTarget.contentDocument)}
          style={{ width }} className={`mx-auto block h-80 border-0 ${width === 390 ? 'max-w-full' : 'max-w-none'}`} />
      </div>
    </section>
  )
}
