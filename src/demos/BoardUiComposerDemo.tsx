import React from 'react'
import { ComposerLoader } from '@/components/application/composer-loader/composer-loader'
import { PreviewBoundary } from './BoardUiRealBridge'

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
