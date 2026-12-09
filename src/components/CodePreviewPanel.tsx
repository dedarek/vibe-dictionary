import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { EffectItem } from '../data/effects'
import { getSnippet, type Snippet } from '../snippets'

export function CodePreviewPanel({ effect }: { effect: EffectItem }) {
  const [snippet, setSnippet] = useState<Snippet | 'error' | null>(null)
  const [attempt, setAttempt] = useState(0)
  const command = `vibe-dict add ${effect.slug}`
  const [copied, setCopied] = useState<string | null>(null)
  const [copyError, setCopyError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    getSnippet(effect.slug, controller.signal).then(
      (source) => { if (!controller.signal.aborted) setSnippet(source) },
      () => { if (!controller.signal.aborted) setSnippet('error') },
    )
    return () => controller.abort()
  }, [effect.slug, attempt])

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      setCopyError(false)
    } catch {
      setCopied(null)
      setCopyError(true)
    }
  }

  if (snippet === 'error') {
    return (
      <div className="flex items-center gap-3 px-4 text-sm text-zinc-700 dark:text-zinc-200">
        <span role="alert">Couldn’t load source.</span>
        <button
          type="button"
          className="min-h-11 cursor-pointer font-semibold underline underline-offset-4"
          onClick={() => {
            setSnippet(null)
            setAttempt(attempt + 1)
          }}
        >
          Retry
        </button>
      </div>
    )
  }
  if (!snippet) return <p role="status" className="p-4 text-sm text-zinc-600 dark:text-zinc-300">Loading source…</p>

  const actions = [
    { label: 'Copy TSX', value: snippet.code },
    { label: 'Copy CLI Command', value: command },
    { label: 'Copy Vibe Prompt', value: effect.vibePrompt },
  ]

  return (
    <section aria-label="Component source" className="space-y-3 p-4">
      <div className="flex flex-wrap items-center gap-2">
        {actions.map(({ label, value }, index) => (
          <button
            key={label}
            type="button"
            aria-label={index === 1 ? `Copy ${command}` : label}
            title={index === 1 ? command : undefined}
            onClick={() => void copy(label, value)}
            className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 ${
              index === 0
                ? 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 [.dark_&]:border-zinc-100 [.dark_&]:bg-zinc-100 [.dark_&]:text-zinc-950 [.dark_&]:hover:bg-white'
                : 'border-zinc-200 text-zinc-700 hover:bg-zinc-100 [.dark_&]:border-white/15 [.dark_&]:text-zinc-200 [.dark_&]:hover:bg-white/10'
            }`}
          >
            {copied === label ? <Check aria-hidden className="h-3.5 w-3.5" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800 [.dark_&]:bg-white/10 [.dark_&]:text-zinc-100">
          {snippet.sourceType === 'boardui' ? 'BoardUI Authentic' : 'Studio Demo'}
        </span>
        <ul aria-label="Dependencies" className="flex flex-wrap gap-1.5">
          {snippet.dependencies.map((dependency) => (
            <li key={dependency} className="rounded-md border border-zinc-200 px-2 py-1 font-mono text-xs text-zinc-600 [.dark_&]:border-white/15 [.dark_&]:text-zinc-300">
              {dependency}
            </li>
          ))}
        </ul>
      </div>

      <pre
        tabIndex={0}
        aria-label={`${snippet.componentName} TSX source`}
        className="max-h-[52dvh] overflow-auto rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 [.dark_&]:border-white/10 [.dark_&]:bg-[#0b0b0e] [.dark_&]:text-zinc-200"
      >
        <code>{snippet.code}</code>
      </pre>
      <p role="status" className={copyError ? 'text-xs text-red-700 [.dark_&]:text-red-300' : 'sr-only'}>
        {copyError ? 'Clipboard access failed. Allow clipboard access and try again.' : copied ? 'Copied to clipboard.' : ''}
      </p>
    </section>
  )
}

export default CodePreviewPanel
