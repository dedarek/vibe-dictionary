import React from 'react'
import { FREE_COMPONENT_PREVIEWS } from '@/components/application/docs/component-previews-free'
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
        <div className="h-full w-full flex items-center justify-center text-xs text-zinc-400">
          Preview error ({this.props.label})
        </div>
      )
    }
    return this.props.children
  }
}

const SCALE_PROFILES: Partial<Record<PreviewHref, { w: number; h: number; scale: number }>> = {
  '/components/auth-card': { w: 460, h: 480, scale: 0.48 },
  '/components/data-grid': { w: 580, h: 360, scale: 0.56 },
  '/components/data-table': { w: 680, h: 380, scale: 0.48 },
  '/components/notification-center': { w: 460, h: 380, scale: 0.58 },
  '/components/settings-modal': { w: 680, h: 440, scale: 0.46 },
  '/components/sidebar': { w: 540, h: 380, scale: 0.54 },
  '/components/stat-cards': { w: 660, h: 320, scale: 0.5 },
  '/components/revenue-chart-card': { w: 540, h: 340, scale: 0.58 },
  '/components/chat-starter': { w: 680, h: 440, scale: 0.46 },
  '/components/table': { w: 560, h: 320, scale: 0.56 },
  '/components/date-picker': { w: 520, h: 360, scale: 0.56 },
  '/components/file-upload': { w: 460, h: 340, scale: 0.62 },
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

    const profile = SCALE_PROFILES[href]

    return (
      <div className="relative h-full w-full overflow-hidden bg-[#101013] text-fg-primary flex items-center justify-center">
        <PreviewBoundary label={href}>
          {profile ? (
            <div
              className="shrink-0 relative flex items-center justify-center"
              style={{
                width: profile.w,
                height: profile.h,
                transform: `scale(${profile.scale})`,
                transformOrigin: 'center center',
              }}
            >
              <Comp />
            </div>
          ) : (
            <div className="relative h-full w-full">
              <Comp />
            </div>
          )}
        </PreviewBoundary>
      </div>
    )
  })
  return Demo
}

export const RealComposerLoaderDemo = React.memo(() => (
  <div className="relative h-full w-full overflow-hidden bg-[#101013] text-fg-primary flex items-center justify-center p-4">
    <PreviewBoundary label="composer-loader">
      <div className="w-full max-w-[260px]">
        <ComposerLoader active>
          <div className="rounded-xl bg-bg-primary border border-border-secondary px-3 py-2.5 text-xs text-fg-secondary">
            Generating with BoardUI ComposerLoader...
          </div>
        </ComposerLoader>
      </div>
    </PreviewBoundary>
  </div>
))
