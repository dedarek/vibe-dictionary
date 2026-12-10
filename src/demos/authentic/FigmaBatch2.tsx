import { useId, useState, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowLeft, Check, CircleDashed, Code2, Columns3, Component, Diamond,
  Eye, EyeOff, Frame, Heart, History, Layers2, MessageCircle, MousePointer2,
  Play, Redo2, Search, Stamp, Star, ThumbsUp, Type, Undo2, Variable, Workflow,
} from 'lucide-react'
import { portoRiver } from '../../data/studioImages'

const editorStyles = `
.fd-editor {
  --paper:light-dark(#fff,#2c2c2c); --well:light-dark(#f5f5f5,#383838); --canvas:light-dark(#ededed,#202020);
  --edge:light-dark(#dedede,#444); --muted:light-dark(#626262,#b6b6b6); --blue:light-dark(#007be5,#71c2ff);
  --picked:light-dark(#e5f4ff,#163e56); --component:light-dark(#8034bf,#d5a4ff); --green:light-dark(#007c55,#76dfbd);
  container-type:inline-size; width:100%; min-width:0; overflow:hidden; border:1px solid var(--edge); border-radius:12px;
  background:var(--paper); color:light-dark(#222,#f4f4f4); color-scheme:light;
  font:12px/1.45 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; text-align:left; box-shadow:0 2px 6px #0000000c;
}
.dark .fd-editor,[data-theme=dark] .fd-editor {color-scheme:dark}
.fd-editor * {box-sizing:border-box}
.fd-editor :where(h3,p,pre,ol) {margin:0}
.fd-editor :where(button,select,input){font:inherit;color:inherit;accent-color:var(--blue)}
.fd-editor :where(button,select){cursor:pointer}
.fd-editor button{border:1px solid transparent;background:var(--well);border-radius:6px;padding:5px 9px;min-height:30px}
.fd-editor button:disabled{opacity:.42;cursor:default}
.fd-editor button:enabled:hover{border-color:var(--muted)}
.fd-editor button[aria-pressed=true]{color:var(--blue);background:var(--picked)}
.fd-editor :focus-visible{outline:2px solid var(--blue);outline-offset:-2px}
.fd-editor input:not([type=range]):not([type=color]),.fd-editor select{min-width:0;max-width:100%;border:1px solid var(--edge);border-radius:6px;background:var(--well);padding:5px 7px}
.fd-editor input[type=range]{width:min(46%,190px);min-width:55px}
.fd-title,.fd-row,.fd-inline{display:flex;align-items:center;gap:8px}
.fd-title,.fd-row{padding:9px 13px;flex-wrap:wrap}
.fd-title{border-bottom:1px solid var(--edge);font-size:12px;font-weight:650;min-height:40px}
.fd-title svg{color:var(--muted)}
.fd-row{justify-content:space-between;border-top:1px solid var(--edge);min-height:40px}
.fd-inline{flex-wrap:wrap;min-width:0}
.fd-editor .fd-icon{display:inline-grid;place-items:center;padding:4px;width:30px}
.fd-editor small,.fd-muted{color:var(--muted)}
.fd-stage{position:relative;display:grid;place-items:center;background:var(--canvas);padding:24px 16px;min-width:0}
.fd-selected{position:relative;outline:1px solid #0d99ff}
.fd-selected:before,.fd-selected:after{content:'';position:absolute;width:6px;height:6px;border:1px solid #0d99ff;background:white;z-index:1}
.fd-selected:before{top:-3px;left:-3px}.fd-selected:after{bottom:-3px;right:-3px}
.fd-art{display:flex;flex-direction:column;justify-content:space-between;width:min(100%,330px);min-height:120px;padding:12px 16px;background:#f5edda;color:#252c25}
.fd-art strong{font:600 clamp(22px,7cqi,40px)/.98 Georgia,serif;letter-spacing:-.055em}
.fd-art small{color:inherit;font:600 9px/1.2 ui-monospace,monospace;letter-spacing:.1em}
.fd-choices{display:flex;gap:3px;flex-wrap:wrap}
.fd-editor .fd-item{width:100%;border:0;border-radius:0;background:transparent;text-align:left;display:flex;align-items:center;gap:9px;padding:8px 13px;min-height:36px}
.fd-editor .fd-item:hover{background:var(--well)}.fd-editor .fd-item[aria-pressed=true]{background:var(--picked)}
.fd-end{margin-inline-start:auto}
.fd-pin{border-radius:50% 50% 50% 3px!important;background:#8638d8!important;color:white!important;width:30px;box-shadow:0 1px 4px #0004}
.fd-editor .fd-note{position:relative;background:#ffec99;color:#392f27;text-align:left;aspect-ratio:1.35;padding:12px 10px 20px;border-radius:1px;box-shadow:1px 3px 4px #0002;font-weight:600;font-size:clamp(12px,4cqi,20px)}
.fd-mono{font-family:ui-monospace,Menlo,monospace;font-variant-numeric:tabular-nums}
@media(pointer:coarse){.fd-editor button,.fd-editor select,.fd-editor input:not([type=color]){min-height:40px}}
`

function Editor({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="fd-editor w-full" aria-label={title}>
    <style href="figma-editor-batch-two" precedence="default">{editorStyles}</style>
    <h3 className="fd-title">{icon}{title}</h3>{children}
  </section>
}

function Slider({ label, value, change, max, min = 0, unit = '' }: {
  label: string; value: number; change: (value: number) => void; max: number; min?: number; unit?: string
}) {
  return <label className="fd-row"><span>{label}</span>
    <input type="range" min={min} max={max} value={value} aria-label={label}
      onChange={e => change(Number(e.target.value))} />
    <output className="fd-mono">{value}{unit}</output>
  </label>
}

const operations = ['Union', 'Subtract', 'Intersect', 'Exclude'] as const

export function FigmaBooleanGroup() {
  const [operation, setOperation] = useState<typeof operations[number]>('Subtract')
  const [offset, setOffset] = useState(24)
  const mask = useId()
  const circle = (color: string) => <circle cx={82 + offset} cy="50" r="34" fill={color} />
  const tile = (color: string) => <rect x="45" y="25" width="70" height="70" rx="12" fill={color} />
  return <Editor title="Boolean group" icon={<Layers2 size={16} />}>
    <div className="fd-stage">
      <svg viewBox="0 0 196 112" width="196" style={{ maxWidth: '100%' }} role="img" aria-label={operation + ' of rectangle and ellipse'}>
        <defs><mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="196" height="112">
          {tile('white')}{operation === 'Union' ? circle('white') : operation !== 'Intersect' && circle('black')}
        </mask><mask id={mask + '-ellipse'}>{circle('white')}{operation === 'Exclude' && tile('black')}</mask></defs>
        <g fill="#9747ff" mask={'url(#' + mask + ')'}>{operation === 'Intersect' ? circle('#9747ff') : <rect width="196" height="112" />}</g>
        {operation === 'Exclude' && <rect width="196" height="112" fill="#9747ff" mask={'url(#' + mask + '-ellipse)'} />}
        <g fill="none" stroke="var(--component)" strokeWidth=".8" strokeDasharray="2 3">
          <rect x="45" y="25" width="70" height="70" rx="12" /><circle cx={82 + offset} cy="50" r="34" />
        </g>
      </svg>
    </div>
    <div className="fd-row"><div className="fd-choices">{operations.map(op =>
      <button type="button" key={op} aria-pressed={op === operation} onClick={() => setOperation(op)}>{op}</button>)}</div></div>
    <Slider label="Ellipse offset X" value={offset} change={setOffset} min={-20} max={50} unit=" px" />
  </Editor>
}

function canvasPoint(event: PointerEvent<SVGCircleElement>) {
  const svg = event.currentTarget.ownerSVGElement!
  const point = svg.createSVGPoint()
  point.x = event.clientX
  point.y = event.clientY
  return point.matrixTransform(svg.getScreenCTM()!.inverse())
}

export function FigmaArcTool() {
  const [sweep, setSweep] = useState(76)
  const [ratio, setRatio] = useState(52)
  const inner = 46 * ratio / 100
  const radius = (46 + inner) / 2
  const angle = sweep / 100 * 2 * Math.PI
  function dragHandle(event: PointerEvent<SVGCircleElement>, handle: 'sweep' | 'ratio') {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const point = canvasPoint(event)
    const x = point.x - 59
    const y = point.y - 59
    if (handle === 'ratio') {
      setRatio(Math.min(95, Math.round(Math.hypot(x, y) / 46 * 100)))
    } else {
      const turn = Math.atan2(x, -y) / (Math.PI * 2)
      setSweep(Math.round((turn < 0 ? turn + 1 : turn) * 100))
    }
  }
  return <Editor title="Ellipse · Arc" icon={<CircleDashed size={16} />}>
    <div className="fd-stage"><svg role="img" aria-label={`Arc with ${sweep}% sweep and ${ratio}% inner radius`} width="118" height="118" viewBox="0 0 118 118">
      <circle cx="59" cy="59" r="46" stroke="var(--muted)" opacity=".4" strokeDasharray="2 3" fill="none" />
      <circle cx="59" cy="59" r={radius} transform="rotate(-90 59 59)" pathLength="100" fill="none"
        stroke="#ff8261" strokeWidth={46 - inner} strokeDasharray={`${sweep} ${100 - sweep}`} />
      <circle cx={59 + 46 * Math.sin(angle)} cy={59 - 46 * Math.cos(angle)} r="4" fill="white" stroke="#007be5" style={{ cursor: 'grab', touchAction: 'none' }}
        onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e => dragHandle(e, 'sweep')} />
      <circle cx="59" cy={59 - inner} r="4" fill="white" stroke="#007be5" style={{ cursor: 'grab', touchAction: 'none' }}
        onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e => dragHandle(e, 'ratio')} />
    </svg></div>
    <Slider label="Sweep" value={sweep} change={setSweep} max={100} unit="%" />
    <Slider label="Inner radius" value={ratio} change={setRatio} max={95} unit="%" />
  </Editor>
}

export function FigmaLayoutGuides() {
  const [columns, setColumns] = useState(4)
  const [gutter, setGutter] = useState(12)
  const [visible, setVisible] = useState(true)
  return <Editor title="Layout guide" icon={<Columns3 size={16} />}>
    <div className="fd-stage"><div className="fd-art fd-selected">
      <small>FIELDWORK PRESS</small><strong>City index.</strong><small>EDITION 04　／　PORTO</small>
      {visible && <div aria-label={columns + ' column guides'} style={{ position: 'absolute', inset: '0 12px', display: 'grid', gap: gutter, gridTemplateColumns: `repeat(${columns},minmax(0,1fr))` }}>
        {Array.from({ length: columns }, (_, i) => <span key={i} style={{ background: 'rgb(255 75 75 / .19)' }} />)}
      </div>}
    </div></div>
    <div className="fd-row"><label className="fd-inline">Columns<select value={columns} onChange={e => setColumns(Number(e.target.value))}>
      {[2, 3, 4, 6].map(n => <option key={n}>{n}</option>)}</select></label>
      <button type="button" className="fd-icon" aria-label={visible ? 'Hide guides' : 'Show guides'} aria-pressed={visible} onClick={() => setVisible(!visible)}>
        {visible ? <Eye size={15} /> : <EyeOff size={15} />}</button></div>
    <Slider label="Gutter" value={gutter} change={setGutter} max={20} unit=" px" />
  </Editor>
}

const palettes = [
  { name: 'Day', paper: '#F6F0DB', ink: '#293624' },
  { name: 'Night', paper: '#253328', ink: '#DAE8A1' },
]

export function FigmaVariableModes() {
  const [mode, setMode] = useState(0)
  const [values, setValues] = useState(palettes)
  return <Editor title="Local variables" icon={<Variable size={16} />}>
    <div className="fd-stage"><div className="fd-art fd-selected" style={{ background: values[mode].paper, color: values[mode].ink }}>
      <small>FIELDWORK　／　04</small><strong>After hours</strong><small>PORTO NIGHT WALKS</small>
    </div></div>
    <div className="fd-row"><span className="fd-inline"><Frame size={14} />Frame mode</span><select aria-label="Frame mode" value={mode} onChange={e => setMode(Number(e.target.value))}>
      {values.map((m, i) => <option key={m.name} value={i}>{m.name}</option>)}</select></div>
    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}><thead><tr>
      {['Collection', ...values.map(m => m.name)].map(n => <th key={n} style={{ padding: '5px 9px', background: 'var(--well)' }}>{n}</th>)}
    </tr></thead><tbody>{(['paper', 'ink'] as const).map(token => <tr key={token}><th scope="row" style={{ padding: '6px 9px', fontWeight: 450 }}>color/{token}</th>
      {values.map((m, i) => <td key={m.name} style={{ padding: '3px 7px' }}><label className="fd-inline" style={{ gap: 4 }}>
        <input type="color" aria-label={m.name + ' ' + token} value={m[token]} style={{ width: 21, height: 21, padding: 0, border: 0 }}
          onChange={e => setValues(values.map((v, j) => i === j ? { ...v, [token]: e.target.value.toUpperCase() } : v))} />
        <small className="fd-mono">{m[token].slice(1)}</small></label></td>)}</tr>)}</tbody></table>
  </Editor>
}

const textStyles = [
  { name: 'Editorial / Display', family: 'Georgia,serif', size: 36, weight: 600 },
  { name: 'Editorial / Heading', family: 'Inter,system-ui,sans-serif', size: 25, weight: 650 },
  { name: 'Utility / Caption', family: 'ui-monospace,monospace', size: 13, weight: 500 },
]

export function FigmaTextStyles() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const style = textStyles[active]
  const matches = textStyles.filter(s => s.name.toLowerCase().includes(query.trim().toLowerCase()))
  return <Editor title="Typography" icon={<Type size={16} />}>
    <div className="fd-stage"><div className="fd-art"><small>FIELD NOTES　／　VOL. IV</small>
      <div className="fd-selected" style={{ width: 'fit-content', maxWidth: '100%', fontFamily: style.family, fontSize: style.size, fontWeight: style.weight, lineHeight: 1.13 }}>The river city</div>
      <small>41°09′ N　8°37′ W</small></div></div>
    <div className="fd-row"><span>Text style</span><button type="button" aria-expanded={open} onClick={() => { setOpen(!open); setQuery('') }}>{style.name}</button></div>
    {open && <div onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <label className="fd-row"><Search size={15} /><input autoFocus aria-label="Search text styles" placeholder="Search styles" value={query} onChange={e => setQuery(e.target.value)} style={{ flex: 1 }} /></label>
      {matches.map(s => <button type="button" className="fd-item" key={s.name} aria-pressed={style === s} onClick={() => { setActive(textStyles.indexOf(s)); setOpen(false) }}>
        <b style={{ fontFamily: s.family }}>Ag</b>{s.name}<small className="fd-end">{s.size} px</small></button>)}
      {!matches.length && <p className="fd-row">No matching styles</p>}
    </div>}
  </Editor>
}

const destinations = ['Itinerary', 'Map'] as const

export function FigmaPrototypeFlow() {
  const [target, setTarget] = useState<typeof destinations[number]>('Itinerary')
  const [screen, setScreen] = useState<'editor' | 'Cover' | typeof target>('editor')
  const [wire, setWire] = useState<{ x: number; y: number } | null>(null)
  const endY = target === 'Map' ? 94 : 32
  return <Editor title="Prototype · Flow 1" icon={<Workflow size={16} />}>
    {screen === 'editor' ? <>
      <div className="fd-stage"><svg width="290" style={{ maxWidth: '100%' }} viewBox="0 0 290 126" role="img" aria-label={'Cover connects to ' + target}>
        <rect x="5" y="24" width="91" height="82" rx="3" fill="#283628" stroke="#0d99ff" />
        <text x="14" y="44" fill="#dfeab6" fontSize="9">FIELD GUIDE</text>
        <text x="14" y="70" fill="#dfeab6" fontFamily="Georgia,serif" fontSize="22">Porto.</text>
        <rect x="14" y="82" width="64" height="13" rx="3" fill="#dfeab6" /><text x="22" y="92" fill="#283628" fontSize="9">Explore →</text>
        {destinations.map((name, i) => <g key={name}>
          <rect x="188" y={9 + i * 62} width="91" height="46" rx="3" fill={i ? '#e9bc9a' : '#f8ebc4'} stroke={name === target ? '#0d99ff' : 'var(--edge)'} />
          <text x="199" y={37 + i * 62} fontFamily="Georgia,serif" fontSize="16" fill="#263628">{name}</text>
        </g>)}
        <path d={`M78 88 C135 88 138 ${wire?.y ?? endY} ${wire?.x ?? 185} ${wire?.y ?? endY} m-7 -4 7 4 -7 4`} fill="none" stroke="#0d99ff" strokeWidth="2" />
        <circle cx="78" cy="88" r="4" fill="white" stroke="#0d99ff" strokeWidth="2" />
        <circle cx="78" cy="88" r="11" fill="transparent" style={{ cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setWire(canvasPoint(e)) }}
          onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) setWire(canvasPoint(e)) }}
          onPointerCancel={() => setWire(null)}
          onPointerUp={e => {
            const { x, y } = canvasPoint(e)
            if (x >= 188 && x <= 279) {
              if (y >= 9 && y <= 55) setTarget('Itinerary')
              if (y >= 71 && y <= 117) setTarget('Map')
            }
            setWire(null)
          }} />
      </svg></div>
      <div className="fd-row"><span className="fd-inline"><MousePointer2 size={14} />On click</span><span>Navigate to</span>
        <select aria-label="Destination frame" value={target} onChange={e => setTarget(e.target.value as typeof target)}>
          {destinations.map(d => <option key={d}>{d}</option>)}</select></div>
      <div className="fd-row"><span className="fd-muted">Starting frame · Cover</span><button type="button" className="fd-inline" onClick={() => setScreen('Cover')}><Play size={13} />Present</button></div>
    </> : <>
      <div className="fd-stage"><div className="fd-art" style={{ background: screen === 'Cover' ? '#283628' : screen === 'Map' ? '#e9bc9a' : '#f8ebc4', color: screen === 'Cover' ? '#e5eec5' : '#283628' }}>
        <small>PORTO FIELD GUIDE</small><strong>{screen === 'Cover' ? 'Porto.' : screen}</strong>
        {screen === 'Cover' ? <button type="button" style={{ alignSelf: 'start', background: '#e5eec5', color: '#283628' }} onClick={() => setScreen(target)}>Explore →</button>
          : <small>{screen === 'Map' ? '41°09′ N　8°37′ W' : '01　RIBEIRA → FOZ'}</small>}
      </div></div>
      <div className="fd-row"><button type="button" className="fd-inline" disabled={screen === 'Cover'} onClick={() => setScreen('Cover')}><ArrowLeft size={13} />Back</button>
        <button type="button" onClick={() => setScreen('editor')}>Close preview</button></div>
    </>}
  </Editor>
}

const reviewPins = [
  { author: 'Mira', message: 'Can we crop closer to the waterfront?', x: 29, y: 58 },
  { author: 'Jon', message: 'Keep the skyline above the fold.', x: 72, y: 23 },
]

export function FigmaCommentPins() {
  const [selected, setSelected] = useState(0)
  const [resolved, setResolved] = useState([false, false])
  const [showResolved, setShowResolved] = useState(false)
  const [replies, setReplies] = useState<string[][]>([[], []])
  const [drafts, setDrafts] = useState(['', ''])
  const visible = (i: number) => showResolved || !resolved[i]
  const current = visible(selected) ? selected : reviewPins.findIndex((_, i) => visible(i))
  return <Editor title="Comments" icon={<MessageCircle size={16} />}>
    <div style={{ position: 'relative' }}>
      <img src={portoRiver} alt="Porto waterfront and skyline under review" style={{ display: 'block', width: '100%', height: 145, objectFit: 'cover' }} />
      {reviewPins.map((pin, i) => visible(i) && <button type="button" key={pin.author} className="fd-pin" aria-label={'Open comment ' + (i + 1)}
        aria-pressed={i === current} onClick={() => setSelected(i)} style={{ position: 'absolute', left: pin.x + '%', top: pin.y + '%', outline: i === current ? '2px solid white' : 'none' }}>
        {resolved[i] ? <Check size={14} /> : i + 1}</button>)}
    </div>
    <label className="fd-row"><span>Show resolved comments</span><input type="checkbox" checked={showResolved} onChange={e => setShowResolved(e.target.checked)} /></label>
    {current < 0 ? <p className="fd-row">All threads resolved</p> : <>
      <div className="fd-row"><b>{reviewPins[current].author}</b><button type="button" className="fd-inline"
        onClick={() => setResolved(resolved.map((v, i) => i === current ? !v : v))}><Check size={14} />{resolved[current] ? 'Reopen' : 'Resolve'}</button></div>
      <p style={{ padding: '0 13px 10px' }}>{reviewPins[current].message}</p>
      {replies[current].map((r, i) => <p className="fd-row" style={{ justifyContent: 'start', overflowWrap: 'anywhere' }} key={i}><b>You</b>{r}</p>)}
      {!resolved[current] && <form className="fd-row" onSubmit={e => {
        e.preventDefault(); const text = drafts[current].trim(); if (!text) return
        setReplies(replies.map((rs, i) => i === current ? [...rs, text] : rs)); setDrafts(drafts.map((s, i) => i === current ? '' : s))
      }}>
        <input aria-label="Reply to comment" placeholder="Reply…" style={{ flex: 1 }} value={drafts[current]}
          onChange={e => setDrafts(drafts.map((s, i) => i === current ? e.target.value : s))} />
        <button type="submit" disabled={!drafts[current].trim()}>Reply</button>
      </form>}
    </>}
  </Editor>
}

const covers = [
  { name: 'Print proof', time: '11:42 AM', title: 'Porto walks', color: '#dbe5a9', ink: '#243322', edition: '04' },
  { name: 'Color study', time: '10:18 AM', title: 'Ribeira', color: '#ffb78a', ink: '#4e261c', edition: '03' },
  { name: 'First sketch', time: '9:05 AM', title: 'River notes', color: '#d6d2ee', ink: '#39304e', edition: '02' },
]

export function FigmaVersionHistory() {
  const [history, setHistory] = useState(covers)
  const [selected, setSelected] = useState(0)
  const revision = history[selected]
  return <Editor title="Version history" icon={<History size={16} />}>
    <div className="fd-stage"><div className="fd-art" style={{ background: revision.color, color: revision.ink, position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', right: '-3%', top: '-10%', width: '37%', height: '125%', background: 'repeating-linear-gradient(113deg, transparent 0 6px, currentColor 6px 9px)', opacity: .32 }} />
      <small>FIELDWORK　／　{revision.edition}</small><strong style={{ position: 'relative' }}>{revision.title}</strong><small>POCKET EDITIONS</small>
    </div></div>
    {history.map((v, i) => <button type="button" className="fd-item" key={history.length - i} aria-pressed={i === selected} onClick={() => setSelected(i)}>
      {i === selected ? <Diamond size={13} /> : <History size={13} />}<span>{v.name}</span><small className="fd-end">{i === 0 ? 'Current version' : v.time}</small></button>)}
    <div className="fd-row"><button type="button" disabled={selected === 0} onClick={() => { setHistory([{ ...revision, name: 'Restored · ' + revision.title, time: 'Just now' }, ...history]); setSelected(0) }}>
      Restore this version</button></div>
  </Editor>
}

const specs = [
  { name: 'Badge', width: 102, height: 32, radius: 16, color: '#DCEAAA', ink: '#273825', label: 'FIELD NOTES' },
  { name: 'Button', width: 128, height: 40, radius: 8, color: '#283628', ink: '#F2F7DB', label: 'View edition →' },
]

export function FigmaDevInspect() {
  const [selected, setSelected] = useState(1)
  const [unit, setUnit] = useState('px')
  const s = specs[selected]
  const length = (n: number) => unit === 'px' ? n + 'px' : n / 16 + 'rem'
  return <Editor title="Dev Mode · Inspect" icon={<Code2 size={16} color="var(--green)" />}>
    <div className="fd-stage"><div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      {specs.map((item, i) => <button type="button" className={selected === i ? 'fd-selected' : ''} key={item.name} aria-label={'Inspect ' + item.name} aria-pressed={selected === i}
        style={{ width: item.width, height: item.height, background: item.color, color: item.ink, borderRadius: item.radius, fontWeight: 650, outlineColor: '#14ae5c' }}
        onClick={() => setSelected(i)}>{item.label}</button>)}
    </div></div>
    <div className="fd-row"><b className="fd-inline"><Component size={15} color="var(--component)" />{s.name}</b><label className="fd-inline">CSS
      <select aria-label="CSS units" value={unit} onChange={e => setUnit(e.target.value)}><option>px</option><option>rem</option></select></label></div>
    <pre className="fd-mono" style={{ background: 'var(--well)', padding: '12px 16px', lineHeight: 1.7 }}>{`width: ${length(s.width)};\nheight: ${length(s.height)};\nborder-radius: ${length(s.radius)};\nbackground: ${s.color};`}</pre>
  </Editor>
}

const stamps = [
  { name: 'Heart', icon: Heart, color: '#b73558', paper: '#ffdae3' },
  { name: 'Thumbs up', icon: ThumbsUp, color: '#725214', paper: '#ffdf84' },
  { name: 'Star', icon: Star, color: '#6c3da3', paper: '#e4d3ff' },
  { name: 'Check', icon: Check, color: '#226d58', paper: '#c7f1d5' },
]
type Mark = { stamp: number; note: number; x: number; y: number }

export function FigJamStampWheel() {
  const [chosen, setChosen] = useState(0)
  const [open, setOpen] = useState(false)
  const [marks, setMarks] = useState<Mark[]>([])
  const [undone, setUndone] = useState<Mark[]>([])
  const Active = stamps[chosen].icon
  return <Editor title="FigJam · Stamps" icon={<Stamp size={16} />}>
    <div className="fd-stage" style={{ backgroundImage: 'radial-gradient(var(--edge) 1px,transparent 1px)', backgroundSize: '10px 10px' }}>
      <div style={{ display: 'grid', width: 'min(100%,320px)', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 12 }}>
        {['More field trips', 'Less slide prep'].map((text, i) => <button type="button" className="fd-note" key={text} aria-label={'Stamp ' + text}
          style={{ background: i ? '#d2c3ff' : '#ffec99', transform: `rotate(${i ? 2 : -2}deg)` }}
          onClick={e => {
            const rect = e.currentTarget.getBoundingClientRect()
            const clamp = (v: number) => Math.min(88, Math.max(12, v))
            const x = e.detail ? clamp((e.clientX - rect.left) / rect.width * 100) : 50
            const y = e.detail ? clamp((e.clientY - rect.top) / rect.height * 100) : 72
            setMarks([...marks, { stamp: chosen, note: i, x, y }]); setUndone([]); setOpen(false)
          }}>{text}
          {marks.map((mark, j) => {
            if (mark.note !== i) return null
            const s = stamps[mark.stamp], Glyph = s.icon
            return <span key={j} role="img" aria-label={s.name + ' stamp'} style={{ position: 'absolute', left: mark.x + '%', top: mark.y + '%', transform: 'translate(-50%,-50%) rotate(-10deg)', display: 'grid', placeItems: 'center', width: 25, height: 25, borderRadius: '50%', background: s.paper, color: s.color, border: '1px solid currentColor' }}><Glyph size={15} /></span>
          })}</button>)}
      </div>
      {open && <div role="group" aria-label="Stamp wheel" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}
        style={{ position: 'absolute', display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 4, padding: 11, borderRadius: '50%', background: 'var(--paper)', boxShadow: '0 2px 12px #0004', transform: 'rotate(45deg)' }}>
        {stamps.map((s, i) => <button type="button" key={s.name} className="fd-icon" aria-label={'Choose ' + s.name} aria-pressed={i === chosen}
          style={{ borderRadius: '50%', color: s.color, background: s.paper, transform: 'rotate(-45deg)' }} onClick={() => { setChosen(i); setOpen(false) }}><s.icon size={16} /></button>)}
      </div>}
    </div>
    <div className="fd-row"><button type="button" className="fd-inline" aria-expanded={open} aria-label="Open stamp wheel" onClick={() => setOpen(!open)}>
      <Active size={16} color="var(--component)" />{stamps[chosen].name}</button>
      <div className="fd-choices"><button type="button" className="fd-icon" aria-label="Undo stamp" disabled={!marks.length} onClick={() => { setUndone([...undone, marks[marks.length - 1]]); setMarks(marks.slice(0, -1)) }}><Undo2 size={15} /></button>
        <button type="button" className="fd-icon" aria-label="Redo stamp" disabled={!undone.length} onClick={() => { setMarks([...marks, undone[undone.length - 1]]); setUndone(undone.slice(0, -1)) }}><Redo2 size={15} /></button></div></div>
  </Editor>
}
