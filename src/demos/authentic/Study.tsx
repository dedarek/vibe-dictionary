import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Check, Copy, File as FileIcon, Plus, X } from 'lucide-react'

const studyStyles = `
.bt-study {
  color-scheme: light;
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  min-width: 0;
  color: var(--ink);
  font: 400 14px/1.45 var(--font, system-ui, sans-serif);
  text-align: start;
  --radius: 10px;
  --control: 7px;
  --surface: light-dark(#fff, #202022);
  --soft: light-dark(#f2f2f3, #2c2c30);
  --ink: light-dark(#1a1a1a, #f4f4f5);
  --muted: light-dark(#56565f, #aaaab5);
  --line: light-dark(#d8d8db, #44444b);
  --accent: light-dark(#252525, #f4f4f5);
  --on-accent: light-dark(#fff, #171717);
  --selected: light-dark(#ededee, #36363a);
  --selected-ink: var(--ink);
  --good: light-dark(#067647, #62d999);
  --warning: light-dark(#875500, #ffca62);
  --bad: light-dark(#be2727, #ff8888);
  --shadow: 0 1px 2px #0000000a, 0 4px 12px light-dark(#15151a0d, #0005);
}
.dark .bt-study, [data-theme="dark"] .bt-study { color-scheme: dark; }
.light .bt-study, [data-theme="light"] .bt-study { color-scheme: light; }
.bt-study *, .bt-study *::before, .bt-study *::after { box-sizing: border-box; }
.bt-study :where(h2, h3, p, ul, ol, dl, dd, pre, form) { margin: 0; }
.bt-study :where(ul, ol) { padding: 0; list-style: none; }
.bt-study :where(h2) { font-size: 20px; font-weight: 650; line-height: 1.2; letter-spacing: -.025em; }
.bt-study :where(h3) { font-size: 14px; font-weight: 650; }
.bt-study :where(button, select, input, textarea) { color: inherit; font: inherit; }
.bt-study :where(button, select) { cursor: pointer; }
.bt-study :where(button:disabled) { opacity: .5; cursor: default; }
.bt-study :where(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
.bt-study :where(svg) { flex: none; vertical-align: middle; }
.bt-study :where(code, pre, kbd) { font-family: "Geist Mono", ui-monospace, Menlo, monospace; font-size: .9em; }
.bt-panel { min-width: 0; padding: clamp(12px, 3.8cqi, 24px); color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.bt-study > .bt-panel { width: 100%; box-shadow: var(--shadow); }
.h-full > .bt-study { max-height: 100%; overflow: auto; padding: 2px; }
.bt-stack { display: grid; gap: 12px; min-width: 0; }
.bt-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.bt-between { justify-content: space-between; }
.bt-end { justify-content: flex-end; }
.bt-muted { color: var(--muted); }
.bt-good { color: var(--good); }
.bt-bad { color: var(--bad); }
.bt-warning { color: var(--warning); }
.bt-wrap { overflow-wrap: anywhere; }
.bt-number { font-variant-numeric: tabular-nums; }
.bt-button, .bt-field, .bt-select {
  min-height: 34px; border: 1px solid var(--line); border-radius: var(--control); background: var(--surface);
}
.bt-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 5px 10px; font-weight: 550; text-align: center; line-height: 1.2;
  transition: background-color 140ms, border-color 140ms, color 140ms;
}
.bt-button:hover:not(:disabled), .bt-select:hover { background-color: var(--soft); }
.bt-button[aria-pressed="true"], .bt-button[aria-current="page"] { background: var(--selected); color: var(--selected-ink); border-color: var(--accent); }
.bt-primary, .bt-primary:hover:not(:disabled) { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.bt-primary:hover:not(:disabled) { filter: brightness(.92); }
.bt-quiet { border-color: transparent; background: transparent; }
.bt-icon { width: 34px; padding: 0; flex: none; }
.bt-pill { border-radius: 999px; }
.bt-field, .bt-select { min-width: 0; max-width: 100%; padding: 6px 9px; }
.bt-field { width: 100%; }
.bt-toolbar .bt-field { flex: 1 1 135px; }
.bt-select { padding-inline-end: 7px; }
.bt-field::placeholder { color: var(--muted); opacity: 1; }
textarea.bt-field { resize: vertical; }
.bt-label { display: grid; gap: 5px; min-width: 0; }
.bt-tag {
  display: inline-flex; gap: 5px; align-items: center; width: fit-content; max-width: 100%;
  padding: 2px 7px; border: 1px solid var(--line); border-radius: var(--control);
  background: var(--soft); font-size: 12px; line-height: 1.45; overflow-wrap: anywhere;
}
.bt-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: currentColor; flex: none; }
.bt-split { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 18px; }
.bt-divider { padding-block-start: 10px; border-block-start: 1px solid var(--line); }
.bt-pre { max-width: 100%; overflow: auto; padding: 10px; border-radius: var(--control); background: var(--soft); white-space: pre-wrap; overflow-wrap: anywhere; }
.bt-table-wrap { width: 100%; overflow-x: auto; }
.bt-table { width: 100%; border-collapse: collapse; text-align: start; font-size: 13px; }
.bt-table th, .bt-table td { border-bottom: 1px solid var(--line); padding: 8px; text-align: start; }
.bt-table th { font-size: 12px; color: var(--muted); }
.bt-table tr:last-child td { border-bottom: 0; }
.bt-range { width: 100%; min-width: 0; accent-color: var(--accent); }
.bt-assets { padding: 4px 0; }
.bt-assets .bt-tag { white-space: normal; }
.bt-composer { border-radius: 28px; padding: 10px; box-shadow: 0 2px 8px #0000000d; }
.bt-composer textarea { width: 100%; min-height: 56px; padding: 6px 8px; border: 0; border-radius: 8px; resize: vertical; background: transparent; }
.bt-composer .bt-primary.bt-icon { margin-inline-start: auto; }
.bt-message { margin-inline-start: auto; max-width: 90%; padding: 8px 12px; background: var(--soft); border-radius: 18px; overflow-wrap: anywhere; }
.bt-disclosure summary { cursor: pointer; font-weight: 550; padding: 5px 0; }
.bt-disclosure[open] > summary { margin-bottom: 6px; }
.bt-list { display: grid; }
.bt-list > * + * { border-block-start: 1px solid var(--line); }
.bt-cell { width: 100%; min-height: 44px; padding: 8px 10px; background: transparent; border: 0; text-align: start; }
.bt-cell:hover { background: var(--soft); }
.bt-avatar { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; flex: none; background: var(--selected); color: var(--selected-ink); }
.bt-avatar img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
.bt-copy-fallback { flex: 1 1 160px; }
.bt-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@container (max-width: 350px) {
  .bt-split { grid-template-columns: minmax(0,1fr); gap: 10px; }
}
`

const inputAndMotionStyles = `
@media (pointer: coarse) {
  .bt-study :where(.bt-button, .bt-field, .bt-select) { min-height: 44px; }
  .bt-study .bt-icon { width: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .bt-study *, .bt-study *::before, .bt-study *::after { transition-duration: 0s !important; animation: none !important; }
}
`

type Family = 'apple' | 'google' | 'openai' | 'aws' | 'tencent' | 'wechat' | 'linear' | 'vercel'

export function createStudy(family: Family, styles: string) {
  return function Study({ children }: { children: ReactNode }) {
    return (
      <div className="bt-study w-full" data-family={family}>
        <style href="bt-study-base" precedence="study-base">{studyStyles}</style>
        <style href={`bt-study-${family}`} precedence="study-family">{styles}</style>
        <style href="bt-study-input-motion" precedence="study-overrides">{inputAndMotionStyles}</style>
        {children}
      </div>
    )
  }
}

export function IconButton({ label, children, onClick, pressed }: {
  label: string
  children: ReactNode
  onClick: () => void
  pressed?: boolean
}) {
  return (
    <button type="button" className="bt-button bt-quiet bt-icon" aria-label={label} title={label}
      aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  )
}

export function CopyButton({ value, label, toast = false }: { value: string; label: string; toast?: boolean }) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  const [feedbackId, setFeedbackId] = useState(0)

  useEffect(() => {
    if (result !== 'copied') return
    const timeout = window.setTimeout(() => setResult(null), 2700)
    return () => window.clearTimeout(timeout)
  }, [result, feedbackId, value])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setResult('copied')
    } catch {
      setResult('failed')
    }
    setFeedbackId(id => id + 1)
  }

  return (
    <div className="bt-row">
      <button type="button" className={toast ? 'bt-button bt-quiet bt-icon' : 'bt-button'} aria-label={label}
        title={label} onClick={copy}>
        {result === 'copied' ? <Check size={14} /> : <Copy size={14} />}
        {!toast && (result === 'copied' ? 'Copied' : label)}
      </button>
      <span role="status" className={toast && result === 'copied' ? 'bt-toast' : 'bt-sr-only'}>
        {result === 'failed' && 'Clipboard unavailable. Copy from the text field.'}
        {result === 'copied' && 'Copied to clipboard'}
      </span>
      {result === 'failed' && <input className="bt-field bt-copy-fallback" aria-label="Copy text manually" readOnly
        value={value} onFocus={event => event.currentTarget.select()} />}
    </div>
  )
}

export function Tag({ tone, children }: { tone?: 'good' | 'warning' | 'bad'; children: ReactNode }) {
  return <span className={tone ? `bt-tag bt-${tone}` : 'bt-tag'}>{children}</span>
}

export function Toggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" className="bt-button" aria-pressed={active} onClick={onClick}>{children}</button>
}

export function Range({ label, value, onChange, min = 0, max = 100, step = 1, unit = '', mac = false, icon }: {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
  mac?: boolean
  icon?: ReactNode
}) {
  return (
    <label className="bt-label">
      <span className="bt-row bt-between">
        <span className="bt-row">{icon}{label}</span><span className="bt-number" aria-hidden="true">{value}{unit}</span>
      </span>
      <input className={mac ? 'bt-mac-range' : 'bt-range'} type="range" aria-label={label} aria-valuetext={`${value}${unit}`}
        min={min} max={max} step={step} value={value} onChange={event => onChange(Number(event.target.value))}
        style={{ '--fill': `${(value - min) * 100 / (max - min)}%` } as CSSProperties} />
    </label>
  )
}

export function Attachments({ files, setFiles }: { files: File[]; setFiles: (files: File[]) => void }) {
  if (!files.length) return null
  return (
    <div className="bt-row bt-assets">
      {files.map((file, index) => (
        <Tag key={`${index}-${file.name}`}>
          <FileIcon size={13} /><span className="bt-wrap">{file.name}</span>
          <IconButton label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((_, position) => position !== index))}><X size={13} /></IconButton>
        </Tag>
      ))}
    </div>
  )
}

export function AttachButton({ onAttach }: { onAttach: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <IconButton label="Attach files" onClick={() => input.current?.click()}><Plus size={19} /></IconButton>
      <input type="file" multiple hidden ref={input} onChange={event => {
        onAttach(Array.from(event.currentTarget.files ?? []))
        event.currentTarget.value = ''
      }} />
    </>
  )
}

export function LocalSheet({ title, open, close, children, content }: {
  title: string
  open: boolean
  close: () => void
  children: ReactNode
  content: ReactNode
}) {
  const sheet = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const headingId = useId()

  useEffect(() => {
    if (!open) return
    sheet.current?.focus()
    return () => {
      trigger.current?.focus()
    }
  }, [open])

  return (
    <div className="bt-panel bt-sheet-stage">
      <div className="bt-sheet-content" inert={open} onFocusCapture={event => {
        if (event.target instanceof HTMLElement) trigger.current = event.target
      }}>{content}</div>
      {open && (
        <>
          <button type="button" className="bt-scrim" tabIndex={-1} aria-label="Dismiss sheet" onClick={close} />
          <section role="dialog" aria-labelledby={headingId} className="bt-sheet" tabIndex={-1} ref={sheet}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                event.stopPropagation()
                close()
              }
            }}>
            <h3 id={headingId}>{title}</h3>
            {children}
          </section>
        </>
      )}
    </div>
  )
}
