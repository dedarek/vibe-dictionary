import { createCatalogSearch } from '../../bin/catalog-search.mjs'
import catalog from './catalog.json'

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

export const CATEGORIES: EffectCategory[] = catalog.categories as EffectCategory[]
export const EFFECTS: EffectItem[] = catalog.effects as EffectItem[]

export const searchAssets: (assets: EffectItem[], query: string) => EffectItem[] = createCatalogSearch(CATEGORIES)
