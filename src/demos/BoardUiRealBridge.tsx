import React from 'react'
import { FREE_COMPONENT_PREVIEWS, FREE_PREVIEW_OPTIONS } from '@/components/application/docs/component-previews-free'
import { ComposerLoader } from '@/components/application/composer-loader/composer-loader'
import type { PreviewHref } from '@/components/application/docs/component-preview-hrefs'

class PreviewBoundary extends React.Component<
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

export function createBoardUiDemo(href: PreviewHref): React.ComponentType {
  const Demo = React.memo(() => {
    const Comp = FREE_COMPONENT_PREVIEWS[href]
    if (!Comp) {
      return (
        <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">
          Missing preview: {href}
        </div>
      )
    }
    const opts = FREE_PREVIEW_OPTIONS[href]
    return (
      <div className="relative h-full w-full overflow-hidden bg-bg-secondary text-fg-primary">
        <PreviewBoundary label={href}>
          <Comp />
          {opts?.fade && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg-secondary to-transparent z-10" />
          )}
        </PreviewBoundary>
      </div>
    )
  })
  return Demo
}

export const RealComposerLoaderDemo = React.memo(() => (
  <div className="relative h-full w-full overflow-hidden bg-bg-secondary text-fg-primary flex items-center justify-center p-4">
    <PreviewBoundary label="composer-loader">
      <div className="w-full max-w-[260px]">
        <ComposerLoader active>
          <div className="rounded-xl bg-bg-primary border border-border-secondary px-3 py-2.5 text-xs text-fg-secondary">
            Generating with ComposerLoader...
          </div>
        </ComposerLoader>
      </div>
    </PreviewBoundary>
  </div>
))
