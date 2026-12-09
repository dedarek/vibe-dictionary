import { createRoot } from 'react-dom/client'
import assets from './data/catalog.json?preview-index'
import { EffectDemoStage } from './demos/DemoRegistry'
import './index.css'

const params = new URLSearchParams(location.search)
const slug = params.get('asset')
const effect = assets.find(item => item.slug === slug)
document.documentElement.classList.toggle('dark', params.get('theme') === 'dark')
if (effect) document.title = effect.name
const authentic = effect?.category === 'big-tech-authentic'

createRoot(document.getElementById('root')!).render(
  effect
    ? <main aria-label={effect.name} className={authentic ? 'w-full p-4' : 'h-112 w-full'}>
        <EffectDemoStage effect={effect} dynamicHeight={authentic} />
      </main>
    : <p role="alert" className="p-4 text-sm">未找到该组件</p>
)
