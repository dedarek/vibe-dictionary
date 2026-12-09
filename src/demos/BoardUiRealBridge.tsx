import React from 'react'
import type { PreviewHref } from '@/components/application/docs/component-preview-hrefs'
import { FREE_PREVIEW_OPTIONS } from '@/components/application/docs/previews/options'
import { demoPack } from './demoPack'

export class PreviewBoundary extends React.Component<
  { children: React.ReactNode; label: string },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; label: string }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">
          Preview error ({this.props.label})
        </div>
      )
    }
    return this.props.children
  }
}

export function boardPreviewPack<Href extends PreviewHref>(
  load: () => Promise<{ default: Record<Href, React.ComponentType> }>,
) {
  const select = demoPack(load)
  return (href: Href) => select(({ default: previews }) => {
    const Component: React.ComponentType = previews[href]
    return React.memo(() => (
      <div className="@container relative aspect-3/2 h-full w-full overflow-hidden text-fg-primary has-[>[data-preview-layout=content]]:aspect-auto">
        <PreviewBoundary label={href}>
          <Component />
          {FREE_PREVIEW_OPTIONS[href]?.fade && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg-secondary to-transparent z-10" />
          )}
        </PreviewBoundary>
      </div>
    ))
  })
}
