import { useEffect, useState } from 'react'

export type AssetView = 'Preview' | 'Code'

export function assetHref(slug: string, view: AssetView = 'Preview') {
  return '#/asset/' + slug + (view === 'Code' ? '/code' : '')
}

export function parseAssetRoute(hash: string): { slug: string; view: AssetView } | null {
  if (!hash.startsWith('#/asset/')) return null
  const match = /^#\/asset\/([a-z0-9-]+)(\/code)?$/.exec(hash)
  return { slug: match?.[1] ?? '', view: match?.[2] ? 'Code' : 'Preview' }
}

export function useAssetRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const sync = () => setHash(window.location.hash)
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    sync()
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  function open(slug: string) {
    const href = assetHref(slug)
    history.pushState({ ...history.state, vibePreview: slug }, '', href)
    setHash(href)
  }

  function selectView(slug: string, view: AssetView) {
    const href = assetHref(slug, view)
    history.replaceState(history.state, '', href)
    setHash(href)
  }

  function close() {
    const route = parseAssetRoute(window.location.hash)
    if (!route) return
    if (history.state?.vibePreview === route.slug) {
      history.back()
    } else {
      // A shared link can be the tab's first page. Keep its path and query.
      history.replaceState(history.state, '', location.pathname + location.search)
      setHash('')
    }
  }

  return { route: parseAssetRoute(hash), open, selectView, close }
}
