import { useCallback, useEffect, useRef, useState } from 'react'
import { EFFECTS } from './effects'
import { applyChange, CurationConflict, readSelection, type CurationChange, type Preferences } from './curationChanges'

const storageKey = 'vibe-dict-preferences-v1'
const knownIds = new Set(EFFECTS.map(asset => asset.id))
const empty: Preferences = { favorites: [], deleted: [] }

function readBrowserLibrary() {
  const raw = localStorage.getItem(storageKey)
  return raw === null ? empty : readSelection(JSON.parse(raw))
}

async function projectRequest(change?: CurationChange) {
  const response = await fetch('/api/preferences', change && {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(change),
  })
  const body = await response.json()
  if (response.status === 409 && body.current) throw new CurationConflict(readSelection(body.current))
  if (!response.ok) throw new Error(body.error || response.statusText)
  return readSelection(body)
}

function saveBrowserLibrary(change: CurationChange) {
  function write() {
    const saved = applyChange(readBrowserLibrary(), change, knownIds)
    localStorage.setItem(storageKey, JSON.stringify(saved))
    return saved
  }
  return navigator.locks ? navigator.locks.request(storageKey, write) : write()
}

export function useCuration() {
  const [library, setLibrary] = useState<Preferences | null>(null)
  const [saving, setSaving] = useState(false)
  const writing = useRef(false)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const result = import.meta.env.PROD ? readBrowserLibrary() : await projectRequest()
        if (active) {
          setLibrary(result)
          setError('')
        }
      } catch (cause) {
        if (active) {
          setLibrary(null)
          setError('无法读取策展。' + (cause instanceof Error ? cause.message : ''))
        }
      }
    }
    void load()
    function sync(event: StorageEvent) {
      if (event.storageArea === localStorage && (event.key === storageKey || event.key === null)) void load()
    }
    if (import.meta.env.PROD) window.addEventListener('storage', sync)
    return () => {
      active = false
      window.removeEventListener('storage', sync)
    }
  }, [attempt])

  const save = useCallback(async (change: CurationChange) => {
    if (!library || writing.current) return false
    writing.current = true
    setSaving(true)
    try {
      const saved = import.meta.env.PROD ? await saveBrowserLibrary(change) : await projectRequest(change)
      setLibrary(saved)
      setError('')
      return true
    } catch (cause) {
      if (cause instanceof CurationConflict) {
        setLibrary(cause.current)
        setError(cause.message)
      } else {
        setError('策展保存失败，请重试。' + (cause instanceof Error ? cause.message : ''))
      }
      return false
    } finally {
      writing.current = false
      setSaving(false)
    }
  }, [library])

  return {
    library: library ?? empty, loaded: library !== null, ready: library !== null && !saving, save, error,
    dismissError: () => setError(''),
    retryLoad: library === null ? () => setAttempt(value => value + 1) : undefined,
  }
}
