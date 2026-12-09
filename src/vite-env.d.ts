/// <reference types="vite/client" />

declare module '*catalog.json?preview-index' {
  const assets: import('./data/effects').PreviewAsset[]
  export default assets
}

declare module '*catalog.json?gallery-details' {
  const catalog: {
    categories: import('./data/effects').EffectCategory[]
    details: Omit<import('./data/effects').EffectItem, keyof import('./data/effects').PreviewAsset>[]
  }
  export default catalog
}
