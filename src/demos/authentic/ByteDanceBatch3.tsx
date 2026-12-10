import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import {
  Braces, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CircleHelp, Clapperboard,
  Crop, Film, ImagePlus, Images, Palette, Play, Search, SlidersHorizontal, Users, X,
} from 'lucide-react'
import { portoDiningCover, portoFacadeCover, portoRiverCover } from '../../data/studioImages'

// Semi Design default theme and DouyinFE component patterns: https://semi.design/en-US/
const semiStyles = `
.semi-studio {
  color-scheme:light; --surface:light-dark(#fff,#16161a); --ink:light-dark(#1c1f23,#f9f9f9);
  --muted:light-dark(#62666b,#b5b5bb); --line:light-dark(rgba(28,31,35,.12),rgba(255,255,255,.14));
  --fill:light-dark(rgba(46,50,56,.05),rgba(255,255,255,.12)); --primary:light-dark(#0064fa,#54a9ff);
  --tint:light-dark(#eaf3ff,#16304c); --solid:light-dark(#0064fa,#166bd0);
  container-type:inline-size; width:100%; min-width:0; background:var(--surface); color:var(--ink);
  border:1px solid var(--line); border-radius:8px; text-align:left;
  font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;
}
.dark .semi-studio,[data-theme=dark] .semi-studio {color-scheme:dark}
.semi-studio,.semi-studio * {box-sizing:border-box}
.semi-studio :where(h2,h3,p,figure,ol) {margin:0}
.semi-studio h2 {font-size:17px;line-height:1.35;font-weight:650}
.semi-studio h3 {font-size:15px;line-height:1.4;font-weight:600}
.semi-studio header {display:flex;align-items:center;gap:9px;padding:14px 16px;border-bottom:1px solid var(--line)}
.semi-studio header>svg {color:var(--primary)}
.semi-studio .ss-body {display:grid;gap:14px;padding:16px;min-width:0}
.semi-studio .ss-row {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.semi-studio .ss-between {justify-content:space-between}
.semi-studio :where(button,input,select) {color:inherit;font:inherit}
.semi-studio button {display:inline-flex;align-items:center;justify-content:center;gap:6px;
  border:0;border-radius:3px;padding:6px 11px;background:var(--fill);cursor:pointer;font-weight:550}
.semi-studio button:hover:enabled {background:var(--tint);color:var(--primary)}
.semi-studio button:disabled {opacity:.4;cursor:default}
.semi-studio button[aria-pressed=true] {background:var(--tint);color:var(--primary)}
.semi-studio button.ss-solid {background:var(--solid);color:white}
.semi-studio .ss-icon {padding:8px;line-height:1}
.semi-studio :focus-visible {outline:2px solid var(--primary);outline-offset:2px}
.semi-studio small,.semi-studio .ss-muted {font-size:12px;color:var(--muted)}
.semi-studio input:not([type=range]):not([type=checkbox]),.semi-studio select {min-width:0;max-width:100%;border:1px solid var(--line);border-radius:3px;background:var(--fill);padding:6px 8px}
.semi-studio input[type=range],.semi-studio input[type=checkbox] {accent-color:var(--primary)}
.semi-studio input[type=range] {width:100%;min-width:0}
.semi-studio .ss-inset {padding:12px;background:var(--fill);border-radius:6px}
.semi-studio .ss-segment {display:inline-flex;border-radius:5px;background:var(--fill);padding:3px;gap:2px}
.semi-studio .ss-segment button {background:transparent;font-size:12px}
.semi-studio .ss-segment button[aria-pressed=true] {color:var(--ink);background:var(--surface);box-shadow:0 1px 4px #0002}
.semi-studio .ss-stage {position:relative;overflow:hidden;border-radius:5px;isolation:isolate}
.semi-studio .ss-stage>img {display:block;width:100%;height:100%;object-fit:cover}
.semi-studio .ss-crop {position:absolute;border:2px solid #fff;box-shadow:0 0 0 100vmax #10131aa6;
  cursor:move;touch-action:none;background:linear-gradient(to right,transparent 33%,#ffffff8c 33% 33.5%,transparent 33.5% 66%,#ffffff8c 66% 66.5%,transparent 66.5%),linear-gradient(to bottom,transparent 33%,#ffffff8c 33% 34%,transparent 34% 66%,#ffffff8c 66% 67%,transparent 67%)}
.semi-studio .ss-thumb {position:relative;width:64px;overflow:hidden;border-radius:3px}
.semi-studio .ss-thumb img {max-width:none;position:absolute}
.semi-studio .ss-plane {position:relative;height:148px;border-radius:5px;touch-action:none;cursor:crosshair;
  background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent)}
.semi-studio .ss-plane i {position:absolute;width:14px;height:14px;border:2px solid white;box-shadow:0 0 0 1px #0008;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}
.semi-studio .ss-grad {display:grid;grid-template-columns:4em 1fr;align-items:center;gap:10px}
.semi-studio input.ss-hue,.semi-studio input.ss-alpha {appearance:none;height:8px;border-radius:5px;cursor:pointer}
.semi-studio .ss-hue {background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}
.semi-studio .ss-alpha {background:linear-gradient(to right,transparent,var(--sample)),repeating-conic-gradient(#aaa 0 25%,white 0 50%) 0 0 / 8px 8px}
.semi-studio :is(.ss-hue,.ss-alpha)::-webkit-slider-thumb {appearance:none;width:15px;height:15px;background:#fff;border:1px solid #5558;border-radius:50%;box-shadow:0 1px 3px #0003}
.semi-studio .ss-checker {display:grid;overflow:hidden;border-radius:3px;width:32px;height:32px;background:repeating-conic-gradient(#c8c8cc 0 25%,white 0 50%) 50% / 12px 12px}
.semi-studio .ss-json {font:13px/1.7 ui-monospace,Menlo,monospace}
.semi-studio .ss-json button {background:transparent;font:inherit;max-width:100%;text-align:left;justify-content:flex-start;overflow-wrap:anywhere;padding:2px 5px}
.semi-studio .ss-json ul {margin:0 0 0 11px;padding:0 0 0 9px;border-left:1px solid var(--line);list-style:none}
.semi-studio .ss-json em {color:light-dark(#287554,#85d6af);font-style:normal}
.semi-studio .ss-pin {display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.semi-studio .ss-pin input {width:100%;text-align:center;font:600 22px/1.8 ui-monospace,monospace;padding:4px}
.semi-studio .ss-ticket {background:#232936;color:white;padding:16px;border-radius:6px;border-top:8px dashed #acb9c6}
.semi-studio .ss-ticket code {font-size:20px;letter-spacing:.16em}
.semi-studio .ss-drop {display:grid;width:100%;gap:6px;justify-items:center;padding:22px 8px;border:1px dashed var(--primary);background:var(--tint);color:var(--primary)}
.semi-studio .ss-strip {display:flex;gap:8px;flex-wrap:wrap}
.semi-studio .ss-tile {position:relative;width:75px}
.semi-studio .ss-tile>button:first-child {width:100%;padding:0;overflow:hidden;display:block}
.semi-studio .ss-tile img {width:100%;height:58px;object-fit:cover;display:block}
.semi-studio .ss-tile .ss-remove {position:absolute;right:2px;top:2px;background:#111b;color:white;border-radius:50%;padding:4px}
.semi-studio .ss-hero {aspect-ratio:1.9;background:#252831}
.semi-studio .ss-hero figcaption {position:absolute;bottom:0;left:0;right:0;padding:28px 14px 12px;color:white;background:linear-gradient(transparent,#101319e0);font-size:17px;font-weight:600}
.semi-studio .ss-pips {display:flex;align-items:center}
.semi-studio .ss-pips button {padding:10px 3px;background:transparent}
.semi-studio .ss-pips i {width:7px;height:7px;border-radius:5px;background:var(--line)}
.semi-studio .ss-pips [aria-pressed=true] i {width:18px;background:var(--primary)}
.semi-studio .ss-lists {display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:6px}
.semi-studio .ss-lists>div {min-width:0;padding:10px}
.semi-studio .ss-lists>div+div {border-left:1px solid var(--line)}
.semi-studio .ss-lists h3 {margin-bottom:8px}
.semi-studio .ss-person {display:flex;align-items:center;gap:6px;min-height:38px}
.semi-studio .ss-person button {margin-left:auto}
.semi-studio .ss-find {display:flex;gap:7px;align-items:center}
.semi-studio .ss-find input {flex:1;width:0}
.semi-studio .ss-caption {display:grid;grid-template-columns:40px 1fr;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}
.semi-studio .ss-caption time {font:12px/1.9 ui-monospace,monospace;color:var(--muted)}
.semi-studio mark {background:#ffe9a5;color:#372900;border-radius:2px}
.semi-studio mark[aria-current=true] {background:#ffba49;outline:1px solid #865300}
.semi-studio .ss-token {display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px}
.semi-studio .ss-preview {display:grid;gap:16px;border:1px solid var(--line);padding:16px;border-radius:var(--demo-radius)}
.semi-studio .ss-switch {width:34px;height:21px;padding:3px;border-radius:12px;justify-content:flex-start;background:var(--muted)}
.semi-studio .ss-switch[aria-checked=true] {background:var(--demo-color);justify-content:flex-end}
.semi-studio .ss-switch i {width:15px;height:15px;border-radius:50%;background:white}
.semi-studio .ss-guide {border:1px solid var(--line);border-radius:6px;overflow:hidden}
.semi-studio .ss-nav {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:8px;background:var(--fill)}
.semi-studio .ss-nav button {padding:7px 2px;flex-wrap:wrap}
.semi-studio .ss-nav [data-target=true] {outline:2px solid var(--primary);background:var(--surface)}
.semi-studio .ss-callout {position:relative;margin:6px 8px 8px;background:var(--ink);color:var(--surface);padding:12px;border-radius:6px}
.semi-studio .ss-callout:before {content:'';position:absolute;top:-5px;left:var(--tip);width:10px;height:10px;background:inherit;transform:translateX(-50%) rotate(45deg)}
.semi-studio .ss-callout button {background:transparent;color:inherit;text-decoration:underline}
.semi-studio .ss-callout button:disabled {opacity:.35}
.semi-studio .ss-work {display:grid;gap:6px;padding:12px}
.semi-studio .ss-work img {width:100%;height:90px;object-fit:cover;border-radius:3px}
@container(max-width:320px){.semi-studio .ss-body{padding:12px}.semi-studio .ss-lists>div{padding:6px}}
`

function SemiPanel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="semi-studio w-full" aria-label={title}>
    <style href="bytedance-semi-studio" precedence="study-family">{semiStyles}</style>
    <header>{icon}<h2>{title}</h2></header><div className="ss-body">{children}</div>
  </section>
}

function bounded(value: number, max: number) {
  return Math.min(Math.max(0, value), max)
}

export function CoverCropper() {
  const [wide, setWide] = useState(false)
  const [center, setCenter] = useState({ x: .54, y: .49 })
  const frame = useRef<HTMLDivElement>(null)
  const grab = useRef({ x: 0, y: 0 })
  const ratio = wide ? 16 / 9 : 1
  const height = .62
  const width = height * ratio * 232 / 384
  const left = bounded(center.x - width / 2, 1 - width)
  const top = bounded(center.y - height / 2, 1 - height)
  function move(x: number, y: number) {
    setCenter({ x: bounded(x, 1 - width) + width / 2, y: bounded(y, 1 - height) + height / 2 })
  }
  return <SemiPanel title="封面裁剪" icon={<Crop size={19} />}>
    <div className="ss-stage" ref={frame} style={{ aspectRatio: '384 / 232' }}>
      <img src={portoRiverCover} alt="波尔图河岸全景" />
      <div className="ss-crop" role="group" tabIndex={0} aria-label="裁剪框，使用方向键移动" style={{ left: left * 100 + '%', top: top * 100 + '%', width: width * 100 + '%', height: height * 100 + '%' }}
        onPointerDown={e => {
          const rect = e.currentTarget.getBoundingClientRect()
          grab.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || !frame.current) return
          const rect = frame.current.getBoundingClientRect()
          move((e.clientX - rect.left - grab.current.x) / rect.width, (e.clientY - rect.top - grab.current.y) / rect.height)
        }}
        onKeyDown={e => {
          const delta = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[e.key]
          if (delta) { e.preventDefault(); move(left + delta[0], top + delta[1]) }
        }} />
    </div>
    <div className="ss-row ss-between"><div className="ss-thumb" style={{ aspectRatio: ratio }} role="img" aria-label="裁剪结果">
      <img src={portoRiverCover} alt="" style={{ width: 100 / width + '%', height: 100 / height + '%', left: -left / width * 100 + '%', top: -top / height * 100 + '%' }} />
    </div><div className="ss-segment" aria-label="封面比例">{['1:1', '16:9'].map((name, i) =>
      <button key={name} aria-pressed={wide === Boolean(i)} onClick={() => setWide(Boolean(i))}>{name}</button>)}</div></div>
  </SemiPanel>
}

export function InkPicker() {
  const [hue, setHue] = useState(215)
  const [mix, setMix] = useState({ s: 84, v: 92 })
  const [alpha, setAlpha] = useState(100)
  const [format, setFormat] = useState('HEX')
  const channels = [5, 3, 1].map(n => {
    const k = (n + hue / 60) % 6
    return Math.round(255 * mix.v / 100 * (1 - mix.s / 100 * Math.max(0, Math.min(k, 4 - k, 1))))
  })
  const rgba = 'rgba(' + [...channels, alpha / 100].join(', ') + ')'
  const hex = '#' + [...channels, Math.round(alpha * 255 / 100)].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase()
  function sample(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    setMix({ s: bounded(Math.round((e.clientX - rect.left) / rect.width * 100), 100), v: bounded(Math.round((rect.bottom - e.clientY) / rect.height * 100), 100) })
  }
  return <SemiPanel title="封面取色" icon={<Palette size={19} />}>
    <div className="ss-plane" role="group" tabIndex={0} aria-label={'饱和度 ' + mix.s + '%，明度 ' + mix.v + '%，使用方向键调节'}
      onKeyDown={e => {
        const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
        if (delta) { e.preventDefault(); setMix({ s: bounded(mix.s + delta[0], 100), v: bounded(mix.v + delta[1], 100) }) }
      }} style={{ backgroundColor: 'hsl(' + hue + ' 100% 50%)' }}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); sample(e) }}
      onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) sample(e) }}>
      <i style={{ left: mix.s + '%', top: (100 - mix.v) + '%' }} /></div>
    <label className="ss-grad">色相<input className="ss-hue" type="range" min={0} max={359} value={hue} onChange={e => setHue(+e.target.value)} /></label>
    <label className="ss-grad">透明度<input className="ss-alpha" style={{ '--sample': 'rgb(' + channels.join(',') + ')' } as CSSProperties} type="range" min={0} max={100} value={alpha} onChange={e => setAlpha(+e.target.value)} /></label>
    <div className="ss-row">{(['s', 'v'] as const).map((key, i) => <label key={key}>{i ? 'V' : 'S'} <input type="number" aria-label={i ? '明度' : '饱和度'} min={0} max={100} style={{ width: 56 }} value={mix[key]} onChange={e => setMix({ ...mix, [key]: bounded(+e.target.value, 100) })} /></label>)}</div>
    <div className="ss-row"><span className="ss-checker"><i style={{ background: rgba }} /></span><output>{format === 'HEX' ? hex : rgba}</output>
      <select aria-label="色值格式" value={format} onChange={e => setFormat(e.target.value)}><option>HEX</option><option>RGBA</option></select></div>
  </SemiPanel>
}

type ManifestValue = string | number | boolean | ManifestValue[] | { [field: string]: ManifestValue }
const coverManifest = {
  film: 'Ribeira', cover: { file: 'river.webp', sizes: [384, 768], approved: true }, fps: 24,
}

function ManifestNode({ field, path, value, selected, choose }: {
  field: string; path: string; value: ManifestValue; selected: string
  choose: (path: string, value: ManifestValue) => void
}) {
  const [expanded, setExpanded] = useState(path === '$')
  if (typeof value !== 'object') return <button aria-pressed={selected === path} onClick={() => choose(path, value)}>
    <span>{field}:</span><em>{JSON.stringify(value)}</em></button>
  const array = Array.isArray(value)
  const entries = Object.entries(value)
  return <><button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
    {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}{field} <small>{array ? '[' : '{'}{entries.length}{array ? ']' : '}'}</small>
  </button><ul hidden={!expanded}>{entries.map(([key, child]) => <li key={key}><ManifestNode field={key}
    path={array ? path + '[' + key + ']' : path + '.' + key} value={child} selected={selected} choose={choose} /></li>)}</ul></>
}

export function ManifestViewer() {
  const [leaf, setLeaf] = useState<{ path: string; value: ManifestValue }>({ path: '$.film', value: coverManifest.film })
  return <SemiPanel title="素材清单" icon={<Braces size={19} />}>
    <div className="ss-inset ss-json"><ManifestNode field="manifest.json" path="$" value={coverManifest} selected={leaf.path} choose={(path, value) => setLeaf({ path, value })} /></div>
    <div className="ss-row ss-between"><code>{leaf.path}</code><output><small>{typeof leaf.value}</small>　{JSON.stringify(leaf.value)}</output></div>
  </SemiPanel>
}

const screeningPin = '420816'
export function ScreeningCode() {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''))
  const [inside, setInside] = useState(false)
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const leave = useRef<HTMLButtonElement>(null)
  const moveFocus = useRef(false)
  useLayoutEffect(() => {
    if (moveFocus.current) (inside ? leave.current : inputs.current[0])?.focus()
  }, [inside])
  const entered = digits.join('')
  const valid = entered === screeningPin
  function write(start: number, raw: string) {
    const numeric = raw.replace(/\D/g, '').slice(0, 6 - start)
    if (!numeric && raw) return
    const next = [...digits]
    if (numeric) next.splice(start, numeric.length, ...numeric)
    else next[start] = ''
    setDigits(next)
    inputs.current[Math.min(5, start + numeric.length)]?.focus()
  }
  return <SemiPanel title="内部放映室" icon={<Clapperboard size={19} />}>
    {inside ? <><figure className="ss-stage ss-hero"><img src={portoRiverCover} alt="河岸样片的开场画面" /><figcaption>河岸手记 · 样片 04</figcaption></figure>
      <button ref={leave} onClick={() => { setInside(false); setDigits(Array(6).fill('')) }}>退出放映室</button></>
      : <><div className="ss-ticket"><p>河岸手记　/　场次 04</p><small style={{ color: '#c7d1de' }}>本场口令</small><br /><code>{screeningPin}</code></div>
        <div className="ss-pin" role="group" aria-label="六位放映口令">{digits.map((digit, i) =>
          <input key={i} ref={node => { inputs.current[i] = node }} aria-label={'口令第 ' + (i + 1) + ' 位'} value={digit} inputMode="numeric" autoComplete="off"
            onFocus={e => e.target.select()} onChange={e => write(i, e.target.value)} onPaste={e => { e.preventDefault(); write(i, e.clipboardData.getData('text')) }}
            onKeyDown={e => {
              if (/^\d$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); write(i, e.key) }
              if (e.key === 'Backspace') { e.preventDefault(); write(!digit && i ? i - 1 : i, '') }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); inputs.current[bounded(i + (e.key === 'ArrowLeft' ? -1 : 1), 5)]?.focus() }
            }} />)}</div>
        {entered.length === 6 && !valid && <p role="status">口令有误，请核对场记板。</p>}
        <button className="ss-solid" disabled={!valid} onClick={() => { moveFocus.current = true; setInside(true) }}><Play size={15} />进入放映室</button></>}
  </SemiPanel>
}

type QueuedPhoto = { name: string; src: string }
const samplePhoto = { name: '河畔勘景.webp', src: portoRiverCover }
export function PhotoIntake() {
  const [photos, setPhotos] = useState<QueuedPhoto[]>([samplePhoto])
  const [preview, setPreview] = useState('')
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const picker = useRef<HTMLInputElement>(null)
  const localUrls = useRef(new Set<string>())
  useEffect(() => {
    const owned = localUrls.current
    return () => { owned.forEach(url => URL.revokeObjectURL(url)); owned.clear() }
  }, [])
  function enqueue(files: FileList) {
    const added: QueuedPhoto[] = []
    for (const file of Array.from(files)) {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) continue
      const src = URL.createObjectURL(file)
      localUrls.current.add(src)
      added.push({ name: file.name, src })
    }
    setError(added.length < files.length ? '请选择 JPG、PNG 或 WebP 图片。' : '')
    setPhotos(list => [...list, ...added])
  }
  function remove(src: string) {
    setPhotos(list => list.filter(photo => photo.src !== src))
    if (src === preview) setPreview('')
    if (localUrls.current.delete(src)) URL.revokeObjectURL(src)
  }
  const active = photos.find(photo => photo.src === preview)
  return <SemiPanel title="勘景素材箱" icon={<ImagePlus size={19} />}>
    <input ref={picker} hidden type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e => {
      if (e.target.files) enqueue(e.target.files)
      e.target.value = ''
    }} />
    <button className="ss-drop" onClick={() => picker.current?.click()} onDragOver={e => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); enqueue(e.dataTransfer.files) }}>
      <ImagePlus size={24} />{dragging ? '松开加入素材箱' : '选择或拖入图片'}<small>JPG · PNG · WebP</small></button>
    {error && <p role="status">{error}</p>}
    <div className="ss-strip">{photos.map(photo => <div className="ss-tile" key={photo.src}>
      <button aria-label={'预览 ' + photo.name} aria-pressed={preview === photo.src} onClick={() => setPreview(preview === photo.src ? '' : photo.src)}><img src={photo.src} alt={photo.name} /></button>
      <button className="ss-remove" aria-label={'移除 ' + photo.name} onClick={() => remove(photo.src)}><X size={13} /></button></div>)}</div>
    {active && <figure className="ss-stage ss-hero"><img src={active.src} alt={active.name} /><figcaption>{active.name}</figcaption></figure>}
  </SemiPanel>
}

const locations = [
  { name: '杜罗河岸', image: portoRiverCover, note: '外景 · 清晨', detail: '沿北岸取远景，保留两侧桥拱。' },
  { name: '旧城立面', image: portoFacadeCover, note: '外景 · 午后', detail: '镜头平视窗框，等待行人进入画面。' },
  { name: '街角餐厅', image: portoDiningCover, note: '内景 · 黄昏', detail: '从门边取景，保留餐桌上的自然光。' },
]
export function LocationCarousel() {
  const [index, setIndex] = useState(0)
  const scene = locations[index]
  function advance(delta: number) { setIndex(i => (i + delta + locations.length) % locations.length) }
  return <SemiPanel title="取景手册" icon={<Images size={19} />}>
    <figure className="ss-stage ss-hero"><img src={scene.image} alt={scene.name} /><figcaption>{scene.name}</figcaption></figure>
    <div aria-live="polite"><small>{scene.note}</small><p>{scene.detail}</p></div>
    <div className="ss-row ss-between"><button className="ss-icon" aria-label="上一张" onClick={() => advance(-1)}><ChevronLeft size={17} /></button>
      <div className="ss-pips">{locations.map((item, i) => <button key={item.name} aria-label={item.name} aria-pressed={index === i} onClick={() => setIndex(i)}><i /></button>)}</div>
      <button className="ss-icon" aria-label="下一张" onClick={() => advance(1)}><ChevronRight size={17} /></button></div>
  </SemiPanel>
}

const crew = [
  { name: '林禾', role: '导演' }, { name: '许岩', role: '摄影' }, { name: '周青', role: '摄影' },
  { name: '沈安', role: '录音' }, { name: '陈溪', role: '剪辑' },
]
export function CreditTransfer() {
  const [query, setQuery] = useState('')
  const [credits, setCredits] = useState(['林禾'])
  const matches = crew.filter(p => (p.name + p.role).includes(query.trim()))
  function toggle(name: string) { setCredits(list => list.includes(name) ? list.filter(n => n !== name) : [...list, name]) }
  return <SemiPanel title="片尾署名" icon={<Users size={19} />}>
    <label className="ss-find"><Search size={16} /><input type="search" aria-label="搜索成员或工种" placeholder="搜索成员或工种" value={query} onChange={e => setQuery(e.target.value)} /></label>
    <div className="ss-lists"><div><h3>剧组成员</h3>{matches.map(p => <label className="ss-person" key={p.name}>
      <input type="checkbox" checked={credits.includes(p.name)} onChange={() => toggle(p.name)} />{p.name}<small>{p.role}</small></label>)}{!matches.length && <small>无匹配成员</small>}</div>
    <div><h3>已选 · {credits.length}</h3>{credits.map(name => <div key={name} className="ss-person">{name}
      <button className="ss-icon" aria-label={'移除 ' + name} onClick={() => toggle(name)}><X size={13} /></button></div>)}{!credits.length && <small>从左栏选择成员</small>}</div></div>
  </SemiPanel>
}

const transcript = [
  ['00:04', '清晨的渡船靠上码头，河面还没有风。'],
  ['00:18', '镜头沿石阶向下，停在第一道水纹。'],
  ['00:32', '渡船上的人收起缆绳。远处，另一艘渡船正要出发。'],
  ['00:47', '桥的影子掠过船尾，岸边重新安静下来。'],
]
export function TranscriptHighlight() {
  const [query, setQuery] = useState('渡船')
  const [current, setCurrent] = useState(0)
  const term = query.trim()
  const rows = transcript.map(([time, line]) => ({ time, parts: term ? line.split(term) : [line] }))
  const count = rows.reduce((sum, row) => sum + row.parts.length - 1, 0)
  let offset = 0
  return <SemiPanel title="逐字稿查找" icon={<Search size={19} />}>
    <div className="ss-find"><input type="search" aria-label="查找逐字稿" value={query} onChange={e => { setQuery(e.target.value); setCurrent(0) }} placeholder="查找原文" />
      <output>{count ? (current + 1) + '/' + count : '0/0'}</output>
      <button className="ss-icon" aria-label="上一个匹配" disabled={count < 2} onClick={() => setCurrent((current + count - 1) % count)}><ChevronUp size={15} /></button>
      <button className="ss-icon" aria-label="下一个匹配" disabled={count < 2} onClick={() => setCurrent((current + 1) % count)}><ChevronDown size={15} /></button></div>
    <div>{rows.map(row => {
      const start = offset
      offset += row.parts.length - 1
      return <p className="ss-caption" key={row.time}><time>{row.time}</time><span>{row.parts.map((part, i) =>
        <span key={i}>{i > 0 && <mark aria-current={current === start + i - 1}>{term}</mark>}{part}</span>)}</span></p>
    })}</div>
  </SemiPanel>
}

const themeInks = [
  { name: '钴蓝', hex: '#0064FA' }, { name: '松绿', hex: '#087A61' }, { name: '紫罗兰', hex: '#7540BF' },
]
export function ThemeWorkbench() {
  const [ink, setInk] = useState(0)
  const [radius, setRadius] = useState(3)
  const [caption, setCaption] = useState(true)
  const [preview, setPreview] = useState(false)
  return <SemiPanel title="DSM 主题编辑器" icon={<SlidersHorizontal size={19} />}>
    <div className="ss-row ss-between"><strong>主色</strong><div className="ss-row">{themeInks.map((color, i) =>
      <button key={color.name} title={color.name} aria-label={color.name} aria-pressed={ink === i} onClick={() => setInk(i)}
        style={{ width: 28, height: 28, padding: 0, borderRadius: '50%', background: color.hex, color: 'white' }}>{ink === i && <Check size={16} />}</button>)}</div></div>
    <label className="ss-token">圆角<input type="range" min={0} max={16} value={radius} onChange={e => setRadius(+e.target.value)} /><output>{radius}px</output></label>
    <div className="ss-preview" style={{ '--demo-color': themeInks[ink].hex, '--demo-radius': radius + 'px' } as CSSProperties}>
      <div className="ss-row ss-between"><h3>样片封面</h3><code>{themeInks[ink].hex}</code></div>
      <div className="ss-row ss-between"><span>显示片名</span><button className="ss-switch" role="switch" aria-label="显示片名" aria-checked={caption} onClick={() => setCaption(!caption)}><i /></button></div>
      {preview && <figure className="ss-stage ss-hero" style={{ borderRadius: radius }}><img src={portoFacadeCover} alt="旧城立面" />{caption && <figcaption>河岸手记</figcaption>}</figure>}
      <button aria-expanded={preview} onClick={() => setPreview(!preview)} style={{ color: 'white', background: themeInks[ink].hex, borderRadius: radius }}>{preview ? '收起封面' : '预览封面'}</button>
    </div>
    <div><button disabled={ink === 0 && radius === 3} onClick={() => { setInk(0); setRadius(3) }}>还原主题</button></div>
  </SemiPanel>
}

const stations = [
  { name: '素材', icon: Images, title: '河岸勘景', detail: '三张现场参考照片', help: '在素材库集中查看拍摄参考。' },
  { name: '剪辑', icon: Film, title: '粗剪 v2', detail: '河岸空镜　00:00 — 00:18', help: '在剪辑台核对镜头顺序和时长。' },
  { name: '封面', icon: Crop, title: '宽幅封面', detail: '16:9 · 旧城立面', help: '在封面页检查样片的取景比例。' },
]
export function StudioGuide() {
  const [active, setActive] = useState(0)
  const [step, setStep] = useState<number | null>(null)
  const start = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    if (step !== null) next.current?.focus()
  }, [step])
  const current = stations[step ?? active]
  function finish() {
    setStep(null)
    start.current?.focus()
  }
  return <SemiPanel title="样片工作台" icon={<Clapperboard size={19} />}>
    <div className="ss-row ss-between"><h3>河岸手记</h3><button ref={start} aria-expanded={step !== null} onClick={() => {
      if (step !== null) { finish(); return }
      setStep(0)
    }}><CircleHelp size={15} />工作台导览</button></div>
    <div className="ss-guide" onKeyDown={e => { if (e.key === 'Escape' && step !== null) { e.preventDefault(); finish() } }}>
      <div className="ss-nav">{stations.map((station, i) => <button key={station.name} data-target={step === i} aria-pressed={i === (step ?? active)} onClick={() => {
        setActive(i)
        setStep(null)
      }}><station.icon size={15} />{station.name}</button>)}</div>
      {step !== null && <div className="ss-callout" style={{ '--tip': ((step + .5) / 3 * 100) + '%' } as CSSProperties}>
        <div aria-live="polite"><strong>{step + 1}/3　{current.name}</strong><p>{current.help}</p></div>
        <div className="ss-row ss-between"><button onClick={finish}>跳过</button><div className="ss-row">
          <button disabled={step === 0} onClick={() => setStep(step - 1)}>上一步</button>
          <button ref={next} onClick={() => { if (step === 2) { setActive(step); finish() } else setStep(step + 1) }}>{step === 2 ? '完成' : '下一步'}</button></div></div></div>}
      <div className="ss-work">
        {(step ?? active) === 0 ? <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4 }}>{locations.map(s => <img key={s.name} src={s.image} alt={s.name} />)}</div>
          : (step ?? active) === 1 ? <div className="ss-inset"><Film size={19} /><div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 3fr', gap: 3 }}>{locations.map(s => <img src={s.image} key={s.name} alt={s.name} style={{ height: 32 }} />)}</div></div>
          : <img src={portoFacadeCover} alt="旧城立面封面" style={{ height: 'auto', aspectRatio: '16 / 9' }} />}
        <strong>{current.title}</strong><small>{current.detail}</small>
      </div></div>
  </SemiPanel>
}
