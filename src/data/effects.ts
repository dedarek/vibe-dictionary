import { createCatalogSearch } from '../../bin/catalog-search.mjs'
import previewAssets from './catalog.json?preview-index'
import catalog from './catalog.json?gallery-details'

export type EffectCategoryId =
  | 'visual-style'
  | 'lighting-texture'
  | 'animation'
  | 'mouse-interaction'
  | 'scroll-effect'
  | 'text-effect'
  | 'page-layout'
  | 'interaction-pattern'
  | 'tactile-precision'
  | 'responsiveness-motion'
  | 'state-continuity'
  | 'architecture-reliability'
  | 'hci-cognition'
  | 'info-arch'
  | 'visual-perception'
  | 'ergonomics'
  | 'craft-typography'
  | 'a11y-inclusive'
  | 'ai-interaction'
  | 'boardui-base'
  | 'boardui-ai-blocks'
  | 'boardui-app-blocks'
  | 'boardui-charts'
  | 'boardui-templates'
  | 'origin-ui-pack'
  | 'magic-ui-pack'
  | 'react-bits-pack'
  | 'big-tech-patterns'
  | 'big-tech-authentic'

export interface EffectCategory {
  id: EffectCategoryId
  number: string
  title: string
  subtitle: string
}

export interface EffectItem {
  id: number
  slug: string
  name: string
  description: string
  category: EffectCategoryId
  interactionHint: string
  aliases?: string[]
  brands?: string[]
  tags?: string[]
  vibePrompt: string
}

export type PreviewAsset = Pick<EffectItem, 'id' | 'slug' | 'name' | 'category'>
export const CATEGORIES: EffectCategory[] = catalog.categories
export const EFFECTS: EffectItem[] = previewAssets.map((asset, index) => ({ ...asset, ...catalog.details[index] }))

export const searchAssets: (assets: EffectItem[], query: string) => EffectItem[] = createCatalogSearch(CATEGORIES)
