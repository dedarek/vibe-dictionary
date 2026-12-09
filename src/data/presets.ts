import presets from './design-presets.json'

export interface DesignPreset {
  id: string
  name: string
  subtitle: string
  badge: string
  accent: string
  favorites: string[]
  deleted: string[]
}

export const DESIGN_PRESETS: DesignPreset[] = presets
