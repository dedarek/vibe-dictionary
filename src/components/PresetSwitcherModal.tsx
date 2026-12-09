import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react'
import { Check, X } from 'lucide-react'
import { EFFECTS } from '../data/effects'
import { exportCuration, exportFiles } from '../data/curationExport'
import { DESIGN_PRESETS } from '../data/presets'

export interface PresetSwitcherModalProps {
  isOpen: boolean
  onClose: () => void
  activeFavorites: readonly string[]
  activeDeleted: readonly string[]
  onApplyPreset: (favorites: string[], deleted: string[]) => void
  onResetCuration: () => void
}

const slugById = new Map(EFFECTS.map(({ id, slug }) => [id, slug]))
const idBySlug = new Map(EFFECTS.map(({ id, slug }) => [slug, id]))

const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500'
const actionClass = `min-h-11 rounded-lg px-3 text-sm font-medium hover:bg-zinc-100 in-[.dark]:hover:bg-zinc-800 ${focusClass}`

function readSlugs(entries: unknown): string[] {
  if (!Array.isArray(entries)) throw new Error('文件须包含 favorites 和 deleted 两个数组。')

  const slugs = entries.map((entry: unknown) => {
    if (typeof entry === 'number' && slugById.has(entry)) return slugById.get(entry)!
    if (typeof entry === 'string' && idBySlug.has(entry)) return entry
    throw new Error('文件含有当前词典无法识别的资产。请选择适配此版本的文件。')
  })
  return [...new Set(slugs)]
}

function matchesPreset(active: ReadonlySet<string>, presetSlugs: string[]) {
  return active.size === presetSlugs.length && presetSlugs.every((slug) => active.has(slug))
}

function saveFile(file: File) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

export function PresetSwitcherModal({
  isOpen, onClose, activeFavorites, activeDeleted, onApplyPreset, onResetCuration,
}: PresetSwitcherModalProps) {
  const headingId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const kitRequest = useRef<AbortController | null>(null)
  const [packing, setPacking] = useState(false)
  const [kitError, setKitError] = useState<string | null>(null)
  const importRequest = useRef(0)
  const [importError, setImportError] = useState<string | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen || !dialog) return

    setImportError(null)
    setKitError(null)
    setPacking(false)
    dialog.showModal()
    return () => {
      importRequest.current += 1
      kitRequest.current?.abort()
      kitRequest.current = null
      dialog.close()
    }
  }, [isOpen])

  const favorites = new Set(activeFavorites)
  const deleted = new Set(activeDeleted)

  function close() {
    importRequest.current += 1
    kitRequest.current?.abort()
    onClose()
  }

  function apply(nextFavorites: string[], nextDeleted: string[]) {
    onApplyPreset(nextFavorites, nextDeleted)
    close()
  }

  async function downloadKit() {
    if (kitRequest.current) return
    const request = new AbortController()
    kitRequest.current = request
    setPacking(true)
    setKitError(null)
    try {
      const { exportDesignKit } = await import('../data/designKit')
      request.signal.throwIfAborted()
      const file = await exportDesignKit(favorites, deleted, request.signal)
      if (!request.signal.aborted) saveFile(file)
    } catch {
      if (!request.signal.aborted) setKitError('设计包下载失败，请重试。')
    } finally {
      request.abort()
      if (kitRequest.current === request) {
        kitRequest.current = null
        setPacking(false)
      }
    }
  }

  async function importLibrary(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = ''
    if (!file) return

    const request = ++importRequest.current
    setImportError(null)
    let nextFavorites: string[]
    let nextDeleted: string[]
    try {
      const library = JSON.parse(await file.text())
      nextFavorites = readSlugs(library?.favorites)
      nextDeleted = readSlugs(library?.deleted)
    } catch (error) {
      if (request === importRequest.current) {
        setImportError(error instanceof SyntaxError ? 'JSON 格式有误，请检查文件后重新导入。'
          : error instanceof Error ? error.message : '无法读取文件，请重新选择。')
      }
      return
    }

    if (request !== importRequest.current) return
    const banned = new Set(nextDeleted)
    apply(nextFavorites.filter((slug) => !banned.has(slug)), nextDeleted)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-2xl border border-zinc-200 bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-black/50 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900 in-[.dark]:text-zinc-100"
    >
      <div className="px-4 pt-3 sm:px-5">
        <header className="mb-2 flex items-center justify-between gap-4">
          <h2 id={headingId} className="text-lg font-semibold">风格预设</h2>
          <button type="button" aria-label="关闭风格预设" autoFocus onClick={close} className={`${actionClass} min-w-11`}>
            <X aria-hidden="true" size={19} />
          </button>
        </header>
        <ul className="divide-y divide-zinc-200 in-[.dark]:divide-zinc-700">
          {DESIGN_PRESETS.map((preset) => {
            const selected = matchesPreset(favorites, preset.favorites) && matchesPreset(deleted, preset.deleted)
            return (
              <li key={preset.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => apply([...preset.favorites], [...preset.deleted])}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-3 text-left hover:bg-zinc-100 aria-pressed:bg-zinc-100 in-[.dark]:hover:bg-zinc-800 in-[.dark]:aria-pressed:bg-zinc-800 ${focusClass}`}
                >
                  <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: preset.accent }} />
                  <span className="min-w-0 grow">
                    <span className="block text-sm font-semibold">{preset.name}</span>
                    <span className="mt-0.5 block text-xs text-zinc-600 in-[.dark]:text-zinc-400">{preset.subtitle}</span>
                  </span>
                  {selected && <Check aria-hidden="true" className="shrink-0" size={17} />}
                </button>
              </li>
            )
          })}
        </ul>
        <footer className="mt-3 border-t border-zinc-200 py-2 in-[.dark]:border-zinc-700">
          <fieldset className="my-2">
            <legend className="mb-2 text-sm font-medium">导出当前策展</legend>
            <div className="grid grid-cols-2 gap-1.5 sm:flex">
              {exportFiles.map(filename => (
                <button key={filename} type="button" onClick={() => saveFile(exportCuration(filename, favorites, deleted))}
                  className={`min-h-11 min-w-0 grow rounded-lg border border-zinc-200 px-1 font-mono text-xs hover:bg-zinc-100 active:bg-zinc-200 in-[.dark]:border-zinc-700 in-[.dark]:hover:bg-zinc-800 in-[.dark]:active:bg-zinc-700 ${focusClass}`}>
                  {filename}{filename === '.cursorrules' && ' (ZIP)'}
                </button>
              ))}
            </div>
            <button type="button" onClick={downloadKit} disabled={packing} aria-busy={packing}
              className={`${actionClass} mt-1.5 w-full border border-zinc-200 disabled:opacity-60 in-[.dark]:border-zinc-700`}>
              {packing ? '正在打包…' : '下载设计包 (.zip)'}
            </button>
            {kitError && <p role="alert" className="mt-2 px-3 text-sm text-red-700 in-[.dark]:text-red-400">{kitError}</p>}
          </fieldset>
          {importError && <p role="alert" className="mb-2 px-3 text-sm text-red-700 in-[.dark]:text-red-400">{importError}</p>}
          <div className="flex flex-wrap items-center gap-x-1">
            <input ref={fileInputRef} type="file" accept=".json" hidden onChange={importLibrary} />
            <button type="button" onClick={() => fileInputRef.current?.click()} className={actionClass}>导入 JSON</button>
            <button
              type="button"
              disabled={favorites.size === 0 && deleted.size === 0}
              onClick={() => {
                onResetCuration()
                close()
              }}
              className={`${actionClass} ml-auto text-red-700 disabled:opacity-50 in-[.dark]:text-red-400`}
            >
              清空策展
            </button>
          </div>
        </footer>
      </div>
    </dialog>
  )
}

export default PresetSwitcherModal
