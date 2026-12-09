import { useSyncExternalStore, type ReactNode, type RefObject } from 'react'
import { X } from 'lucide-react'

const desktop = '(min-width: 64rem)'
const isDesktop = () => window.matchMedia(desktop).matches
function subscribe(onChange: () => void) {
  const query = window.matchMedia(desktop)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function GalleryNavigation({ dialog, children }: {
  dialog: RefObject<HTMLDialogElement | null>
  children: ReactNode
}) {
  const wide = useSyncExternalStore(subscribe, isDesktop, () => true)
  if (wide) {
    return (
      <aside className="w-64 shrink-0 border-r border-zinc-200 dark:border-white/[0.07] bg-white dark:bg-[#0b0b0e] sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto mini-scroll">
        {children}
      </aside>
    )
  }

  return (
    <dialog ref={dialog} aria-labelledby="gallery-nav-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
      className="gallery-nav fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-hidden bg-transparent p-0"
    >
      <div className="gallery-nav-panel h-full w-72 max-w-full bg-white dark:bg-[#0b0b0e] border-r border-zinc-200 dark:border-white/15 overflow-y-auto mini-scroll">
        <div className="px-4 py-3 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between">
          <h2 id="gallery-nav-title" className="text-xs font-bold text-zinc-900 dark:text-white">分类导航</h2>
          <button aria-label="关闭分类导航" onClick={() => dialog.current?.close()}
            className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
