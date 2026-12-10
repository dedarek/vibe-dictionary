import { useEffect, useId, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, Blend, Circle, CornerUpLeft,
  Eye, EyeOff, Frame, Grid2X2, Hexagon, Layers, Minus, Pause, Play, Plus,
  Radius, RotateCcw, Route, Scan, Square, Star, Timer, Type, Vote,
} from 'lucide-react'
import { portoFacadeSmall } from '../../data/studioImages'

const workbenchCss = `
.fg-workbench{--panel:#fff;--line:#dedede;--field:#f5f5f5;--canvas:#ededed;--ink:#242424;--sub:#636363;--blue:#0075ca;--on:#e5f4ff;--accent:#0d99ff;--violet:#8040ba;
  container-type:inline-size;color-scheme:light;width:100%;min-width:0;text-align:left;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--ink);font:12px/1.4 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow:hidden}
.dark .fg-workbench,[data-theme=dark] .fg-workbench{--panel:#2c2c2c;--line:#484848;--field:#393939;--canvas:#202020;--ink:#f5f5f5;--sub:#bdbdbd;--blue:#8acfff;--on:#18415b;--violet:#d5a4ff;color-scheme:dark}
.fg-workbench *{box-sizing:border-box}.fg-workbench :where(button,input,select){font:inherit;color:inherit}
.fg-workbench button,.fg-workbench select,.fg-workbench input:not([type=range]){background:var(--field);border:1px solid transparent;border-radius:6px;min-height:32px;padding:5px 8px;max-width:100%;min-width:0}
.fg-workbench :where(button,select){cursor:pointer}.fg-workbench button{display:inline-flex;align-items:center;justify-content:center;gap:5px}
.fg-workbench button:disabled{opacity:.43;cursor:default}.fg-workbench button:enabled:hover,.fg-workbench input:hover,.fg-workbench select:hover{border-color:var(--sub)}
.fg-workbench :focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.fg-workbench button[aria-pressed=true]{background:var(--on);color:var(--blue)}
.fg-workbench .fg-primary{background:#0879cf;color:white}.fg-workbench .fg-jam-primary{background:#7943b3;color:white}
.fg-head,.fg-row,.fg-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fg-head{margin:0;border-bottom:1px solid var(--line);padding:10px 13px;font-size:13px;font-weight:650;min-height:40px}
.fg-head svg{color:var(--sub)}.fg-head.jam svg{color:var(--violet)}
.fg-row{padding:8px 13px;justify-content:space-between;border-top:1px solid var(--line)}
.fg-tools{gap:4px}.fg-workbench output{font-variant-numeric:tabular-nums}
.fg-stage{min-width:0;display:grid;place-items:center;padding:20px 14px;background:var(--canvas)}
.fg-stage.jam{background-image:radial-gradient(var(--line) 1px,transparent 1px);background-size:12px 12px}
.fg-stage>svg{display:block;width:100%;max-width:340px;height:auto}
.fg-range{display:grid;grid-template-columns:minmax(72px,1fr) minmax(50px,1.4fr) 39px;align-items:center;gap:9px;border-top:1px solid var(--line);padding:9px 13px}
.fg-range input{width:100%;min-width:0;accent-color:var(--blue)}.fg-range output{text-align:right}
.fg-print{position:relative;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;width:min(100%,208px);min-height:112px;padding:12px 16px;background:#dce8b3;color:#273124}
.fg-print strong{font:italic 32px/1 Georgia,serif;letter-spacing:-.055em}
.fg-print small{font:600 9px/1.1 ui-monospace,monospace;letter-spacing:.12em}
.fg-layers{list-style:none;margin:0;padding:6px 12px}.fg-layers li{display:grid;grid-template-columns:16px minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px;padding:6px 0}
.fg-layers li span{overflow-wrap:anywhere}.fg-layers li svg,.fg-sub{color:var(--sub)}
.fg-notes{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.fg-workbench .fg-sticky{min-width:0;position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-height:88px;padding:10px 8px;border:0;border-radius:2px;color:#302838;font:600 clamp(12px,4cqi,17px)/1.15 system-ui,sans-serif;box-shadow:0 2px 3px #0002;overflow-wrap:anywhere}
.fg-workbench .fg-sticky:disabled{opacity:1}.fg-sticky small{font:600 10px/1.3 system-ui,sans-serif}
.fg-row input[type=text]{flex:1}.fg-row input[type=number]{width:56px}.fg-workbench button svg{flex-shrink:0}
@media(pointer:coarse){.fg-workbench button,.fg-workbench select,.fg-workbench input{min-height:42px}}
`

function Workbench({ title, icon, jam, children }: { title: string; icon: ReactNode; jam?: boolean; children: ReactNode }) {
  return <section className="fg-workbench w-full" aria-label={title}>
    <style href="figma-workbench-three" precedence="default">{workbenchCss}</style>
    <h3 className={'fg-head' + (jam ? ' jam' : '')}>{icon}{title}</h3>
    {children}
  </section>
}

function RangeField({ label, value, change, min = 0, max, unit = '', disabled = false }: {
  label: string; value: number; change: (value: number) => void; min?: number; max: number; unit?: string; disabled?: boolean
}) {
  return <label className="fg-range"><span>{label}</span>
    <input type="range" aria-label={label} min={min} max={max} value={value} disabled={disabled} onChange={e => change(Number(e.target.value))} />
    <output>{value}{unit}</output>
  </label>
}

function Bounds({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  return <g aria-hidden="true" stroke="#0d99ff" strokeWidth="1" fill="none">
    <rect x={x} y={y} width={width} height={height} />
    {[x, x + width].flatMap(left => [y, y + height].map(top =>
      <rect key={left + '-' + top} x={left - 2} y={top - 2} width="4" height="4" fill="white" />))}
  </g>
}

export function StarGeometry() {
  const [count, setCount] = useState(8)
  const [ratio, setRatio] = useState(57)
  const points = Array.from({ length: count * 2 }, (_, i) => {
    const angle = Math.PI * (i / count - .5)
    const r = i % 2 ? 49 * ratio / 100 : 49
    return { x: 176 + Math.cos(angle) * r, y: 68 + Math.sin(angle) * r }
  })
  const xs = points.map(p => p.x), ys = points.map(p => p.y)
  return <Workbench title="Star tool" icon={<Star size={16} />}>
    <div className="fg-stage"><svg viewBox="0 0 252 136" role="img" aria-label={count + '-point star at ' + ratio + '% ratio'}>
      <rect width="252" height="136" fill="#323347" /><g fill="#eeecd6" fontFamily="Georgia, serif"><text x="17" y="52" fontSize="23">Night</text><text x="17" y="77" fontSize="28" fontStyle="italic">signal.</text></g>
      <text x="18" y="119" fill="#ccc7dd" fontFamily="monospace" fontSize="8">PRINT Nº 01</text>
      <polygon points={points.map(p => p.x + ',' + p.y).join(' ')} fill="#f6bdb1" />
      <Bounds x={Math.min(...xs)} y={Math.min(...ys)} width={Math.max(...xs) - Math.min(...xs)} height={Math.max(...ys) - Math.min(...ys)} />
    </svg></div>
    <RangeField label="Count" min={3} max={24} value={count} change={setCount} />
    <RangeField label="Ratio" min={5} max={95} value={ratio} change={setRatio} unit="%" />
  </Workbench>
}

const corners = ['Top left', 'Top right', 'Bottom right', 'Bottom left']
export function IndependentCorners() {
  const [radii, setRadii] = useState([4, 36, 4, 36])
  const [independent, setIndependent] = useState(true)
  return <Workbench title="Corner radius" icon={<Radius size={16} />}>
    <div className="fg-stage"><div className="fg-print" style={{ borderRadius: radii.map(r => r + 'px').join(' '), background: '#f3c6ad' }}>
      <small>ADMIT ONE</small><strong>Matinée</strong><small>HALL B　／　14:30</small>
    </div></div>
    <div className="fg-row"><b>Radius</b><button aria-pressed={independent} onClick={() => {
      if (independent) setRadii(radii.map(() => radii[0]))
      setIndependent(!independent)
    }}><Scan size={14} />Independent corners</button></div>
    {(independent ? corners : ['All corners']).map((label, i) => <RangeField key={label} label={label} value={radii[i]} max={56} unit="px"
      change={v => setRadii(radii.map((r, j) => !independent || i === j ? v : r))} />)}
  </Workbench>
}

export function StrokePosition() {
  const [position, setPosition] = useState('Inside')
  const [weight, setWeight] = useState(8)
  const radius = 42 + ({ Inside: -1, Center: 0, Outside: 1 }[position] ?? 0) * weight / 2
  return <Workbench title="Stroke" icon={<Circle size={16} />}>
    <div className="fg-stage"><svg viewBox="0 0 256 136" role="img" aria-label={position + ' stroke, ' + weight + ' pixels'}>
      <rect width="256" height="136" fill="#e9e0c8" /><circle cx="128" cy="68" r="42" fill="#f6edd6" />
      <circle cx="128" cy="68" r={radius} stroke="#996047" strokeWidth={weight} fill="none" />
      <text x="128" y="77" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="26" fill="#633c2b">S.</text>
      <Bounds x={86} y={26} width={84} height={84} />
    </svg></div>
    <div className="fg-row"><b>Position</b><div className="fg-tools">{['Inside', 'Center', 'Outside'].map(p =>
      <button key={p} aria-pressed={position === p} onClick={() => setPosition(p)}>{p}</button>)}</div></div>
    <RangeField label="Weight" min={1} max={20} value={weight} change={setWeight} unit="px" />
  </Workbench>
}

export function ShadowEffect() {
  const [kind, setKind] = useState('Drop shadow')
  const [visible, setVisible] = useState(true)
  const [offset, setOffset] = useState(8)
  const [blur, setBlur] = useState(12)
  return <Workbench title="Effects" icon={<Layers size={16} />}>
    <div className="fg-stage" style={{ paddingBlock: 29 }}><div className="fg-print" style={{
      borderRadius: 3, boxShadow: visible ? (kind === 'Inner shadow' ? 'inset ' : '') + '0 ' + offset + 'px ' + blur + 'px #18230d55' : 'none',
    }}><small>BOTANICAL INDEX</small><strong>Herbarium</strong><small>SPECIMEN　006</small></div></div>
    <div className="fg-row"><select aria-label="Effect type" value={kind} onChange={e => setKind(e.target.value)}><option>Drop shadow</option><option>Inner shadow</option></select>
      <button aria-label="Show effect" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? <Eye size={16} /> : <EyeOff size={16} />}</button></div>
    <RangeField label="Y offset" min={-16} max={16} value={offset} change={setOffset} unit="px" />
    <RangeField label="Blur" max={30} value={blur} change={setBlur} unit="px" />
  </Workbench>
}

export function MaskGroup() {
  const [mode, setMode] = useState('Alpha')
  const [opacity, setOpacity] = useState(65)
  const [offset, setOffset] = useState(0)
  const mask = useId()
  return <Workbench title="Mask group" icon={<Blend size={16} />}>
    <div className="fg-stage"><svg viewBox="0 0 270 140" aria-label={mode + ' mask over façade photograph'} role="img">
      <rect width="270" height="140" fill="#efd9ba" /><defs><mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="270" height="140">
        <circle cx={139 + offset} cy="70" r="56" fill="white" opacity={mode === 'Alpha' ? opacity / 100 : 1} />
      </mask></defs>
      <image href={portoFacadeSmall} width="270" height="140" preserveAspectRatio="xMidYMid slice" mask={'url(#' + mask + ')'} />
      <Bounds x={83 + offset} y={14} width={112} height={112} />
    </svg></div>
    <label className="fg-row"><b>Mask type</b><select value={mode} onChange={e => setMode(e.target.value)}><option>Alpha</option><option>Vector</option></select></label>
    <RangeField label="Mask opacity" value={opacity} max={100} change={setOpacity} unit="%" disabled={mode === 'Vector'} />
    <RangeField label="Mask offset" value={offset} min={-60} max={60} change={setOffset} unit="px" />
  </Workbench>
}

const prints = [
  { name: 'Orbit', ink: '#d4deaf', paper: '#364536', icon: Circle },
  { name: 'Facet', ink: '#795d88', paper: '#e8dcec', icon: Hexagon },
  { name: 'Block', ink: '#704332', paper: '#e2b296', icon: Square },
]

export function SmartSelection() {
  const [order, setOrder] = useState([0, 1, 2])
  const [selected, setSelected] = useState(1)
  const [tidy, setTidy] = useState(false)
  const [gap, setGap] = useState(12)
  const index = order.indexOf(selected)
  function move(layer: number, to: number) {
    const next = order.filter(n => n !== layer)
    next.splice(to, 0, layer)
    setOrder(next)
    setSelected(layer)
  }
  return <Workbench title="Smart selection" icon={<Grid2X2 size={16} />}>
    <div className="fg-stage" style={{ paddingBlock: 29 }}><div style={{ display: 'flex', gap: tidy ? gap : 5, alignItems: 'center', maxWidth: '100%' }}>
      {order.map((id, i) => {
        const p = prints[id]
        return <button key={id} aria-label={'Select ' + p.name} aria-pressed={selected === id} draggable={tidy}
          onClick={() => setSelected(id)} onDragStart={e => { e.dataTransfer.setData('text/plain', String(id)); setSelected(id) }}
          onDragOver={e => { if (tidy) e.preventDefault() }} onDrop={e => {
            e.preventDefault()
            const source = e.dataTransfer.getData('text/plain')
            if (tidy && order.some(n => String(n) === source)) move(Number(source), i)
          }} style={{ position: 'relative', flexDirection: 'column', minWidth: 0, width: 'clamp(40px,19cqi,78px)', height: 85,
            transform: !tidy && i === 1 ? 'translateY(-8px)' : undefined, marginLeft: !tidy && i === 2 ? 18 : 0,
            borderRadius: 1, background: p.paper, color: p.ink, outline: selected === id ? '1px solid var(--accent)' : undefined }}>
          <p.icon size={30} strokeWidth={2.6} /><span>{p.name}</span>
          {tidy && <span aria-hidden="true" style={{ position: 'absolute', top: '45%', left: '50%', width: 8, height: 8, transform: 'translate(-50%,-50%)',
            borderRadius: '50%', border: '2px solid #ff24bd', background: selected === id ? '#ff24bd' : '#fff' }} />}
        </button>
      })}
    </div></div>
    <div className="fg-row"><button disabled={tidy} onClick={() => setTidy(true)}><Grid2X2 size={14} />Tidy up</button>
      <div className="fg-tools"><button aria-label="Move layer left" disabled={!tidy || index === 0} onClick={() => move(selected, index - 1)}><ArrowLeft size={15} /></button>
        <button aria-label="Move layer right" disabled={!tidy || index === order.length - 1} onClick={() => move(selected, index + 1)}><ArrowRight size={15} /></button></div></div>
    <RangeField label="Horizontal gap" disabled={!tidy} max={28} value={gap} change={setGap} unit="px" />
  </Workbench>
}

export function RenameLayers() {
  const [names, setNames] = useState(['Cover', 'Spine', 'Endpaper'])
  const [pattern, setPattern] = useState('Print/$nn')
  const [editing, setEditing] = useState(true)
  const preview = names.map((name, i) => pattern.trim().replace(/\$(&|n+|N+)/g, (_, token: string) => {
    if (token === '&') return name
    return String(token[0] === 'n' ? i + 1 : names.length - i).padStart(token.length, '0')
  }))
  return <Workbench title={editing ? 'Rename 3 layers' : 'Layers'} icon={<Layers size={16} />}>
    <ul className="fg-layers">{names.map((name, i) => <li key={i}><Frame size={14} /><span>{name}</span>
      {editing && <><ArrowRight size={13} /><span>{preview[i]}</span></>}</li>)}</ul>
    {editing ? <form onSubmit={e => { e.preventDefault(); if (pattern.trim()) { setNames(preview); setEditing(false) } }}>
      <label className="fg-row"><b>Rename to</b><input type="text" maxLength={96} value={pattern} onChange={e => setPattern(e.target.value)} /></label>
      <div className="fg-row"><div className="fg-tools">{[['Current name', '$&'], ['Number ↑', '$nn'], ['Number ↓', '$NN']].map(([label, token]) =>
        <button key={label} type="button" onClick={() => setPattern(p => (p + token).slice(0, 96))}>{label}</button>)}</div></div>
      <div className="fg-row"><button type="button" onClick={() => setEditing(false)}>Cancel</button><button className="fg-primary" disabled={!pattern.trim()}>Rename</button></div>
    </form> : <div className="fg-row"><button onClick={() => { setPattern('$&'); setEditing(true) }}><Type size={14} />Rename layers</button></div>}
  </Workbench>
}

export function FigJamConnectors() {
  const [path, setPath] = useState('Elbowed')
  const [y, setY] = useState(88)
  const [reverse, setReverse] = useState(false)
  const marker = useId()
  const route = path === 'Elbowed' ? 'H137 V' + y + ' H184' : path === 'Curved' ? 'C148 38 126 ' + y + ' 184 ' + y : 'L184 ' + y
  return <Workbench jam title="FigJam · Connector" icon={<Route size={16} />}>
    <div className="fg-stage jam"><svg viewBox="0 0 272 128" role="img" aria-label={path + ' connector from ' + (reverse ? 'Refine to Sketch' : 'Sketch to Refine')}>
      <defs><marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--ink)" strokeWidth="2" /></marker></defs>
      <path d={'M88 38 ' + route} fill="none" stroke="var(--ink)" strokeWidth="2" markerStart={reverse ? 'url(#' + marker + ')' : undefined} markerEnd={reverse ? undefined : 'url(#' + marker + ')'} />
      <rect x="4" y="18" width="80" height="40" rx="20" fill="#dbc6f5" stroke="#8560a4" /><rect x="188" y={y - 20} width="80" height="40" rx="6" fill="#bce2d5" stroke="#518475" />
      <g fontFamily="system-ui,sans-serif" fontSize="13" fill="#352c3b" textAnchor="middle"><text x="44" y="43">Sketch</text><text x="228" y={y + 5}>Refine</text></g>
    </svg></div>
    <div className="fg-row"><select aria-label="Connector line" value={path} onChange={e => setPath(e.target.value)}>
      <option>Elbowed</option><option>Straight</option><option>Curved</option></select>
      <button aria-pressed={reverse} onClick={() => setReverse(!reverse)}><CornerUpLeft size={14} />Reverse direction</button></div>
    <RangeField label="Refine · Y" value={y} min={24} max={104} change={setY} unit="px" />
  </Workbench>
}

const voteNotes = [
  { name: 'Night walks', paper: '#ffdf91' }, { name: 'Open studios', paper: '#d8c5f5' }, { name: 'Print swap', paper: '#c0e6d7' },
]
export function FigJamVoting() {
  const [phase, setPhase] = useState<'setup' | 'voting' | 'confirm' | 'results'>('setup')
  const [limit, setLimit] = useState(3)
  const [votes, setVotes] = useState<number[]>([])
  const remaining = limit - votes.length
  const results = phase === 'results'
  return <Workbench jam title="FigJam · Voting" icon={<Vote size={16} />}>
    <div className="fg-stage jam"><div className="fg-notes">
      {voteNotes.map((note, i) => {
        const count = votes.filter(v => v === i).length
        return <button key={note.name} className="fg-sticky" aria-label={'Vote for ' + note.name} disabled={phase !== 'voting' || remaining === 0}
          style={{ background: note.paper }} onClick={() => setVotes([...votes, i])}>{note.name}
          {phase !== 'setup' && <small>{count} {results ? 'total' : 'from you'}</small>}</button>
      })}
    </div></div>
    <div className="fg-row"><b>Pick our next meetup</b>{results && <span className="fg-sub">Results</span>}</div>
    {phase === 'setup' && <><div className="fg-row">Votes per person<div className="fg-tools">
      <button aria-label="Fewer votes" disabled={limit === 1} onClick={() => setLimit(limit - 1)}><Minus size={14} /></button>
      <output>{limit}</output><button aria-label="More votes" disabled={limit === 10} onClick={() => setLimit(limit + 1)}><Plus size={14} /></button></div></div>
      <div className="fg-row"><button className="fg-jam-primary" onClick={() => setPhase('voting')}>Start voting</button></div></>}
    {phase === 'voting' && <div className="fg-row"><output aria-live="polite">{remaining} votes left</output><div className="fg-tools">
      <button aria-label="Undo last vote" disabled={!votes.length} onClick={() => setVotes(votes.slice(0, -1))}><RotateCcw size={14} /></button>
      <button onClick={() => setPhase('confirm')}>End for everyone</button></div></div>}
    {phase === 'confirm' && <div className="fg-row"><b>End voting?</b><div className="fg-tools"><button onClick={() => setPhase('voting')}>Cancel</button>
      <button className="fg-jam-primary" onClick={() => setPhase('results')}>End and show results</button></div></div>}
    {results && <div className="fg-row"><output>{votes.length} votes cast</output><button onClick={() => { setVotes([]); setPhase('setup') }}>New session</button></div>}
  </Workbench>
}

function clockText(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
}

export function FigJamTimer() {
  const [duration, setDuration] = useState(180)
  const [remaining, setRemaining] = useState(180)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [compact, setCompact] = useState(false)
  const running = deadline !== null
  useEffect(() => {
    if (deadline === null) return
    const update = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(seconds)
      if (seconds === 0) { setDeadline(null); setCompact(false) }
    }
    update()
    const timer = window.setInterval(update, 160)
    return () => window.clearInterval(timer)
  }, [deadline])
  function configure(seconds: number) {
    setDuration(seconds)
    setRemaining(seconds)
  }
  return <Workbench jam title="FigJam · Timer" icon={<Timer size={16} />}>
    {compact ? <div className="fg-row"><button aria-label="Open timer" onClick={() => setCompact(false)}><Timer size={15} />{clockText(remaining)}</button></div> :
      <><div className="fg-stage jam"><div style={{ background: '#e5d4fa', color: '#51316b', borderRadius: 12, padding: '12px 24px', textAlign: 'center' }}>
        <output role="timer" style={{ display: 'block', fontSize: 'clamp(36px,15cqi,60px)', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-.06em' }}>{clockText(remaining)}</output>
      </div></div>
      {running ? <div className="fg-row"><span>Counting down</span><button onClick={() => setCompact(true)}>Minimize timer</button></div> :
        <div className="fg-row"><label>Minutes <input aria-label="Minutes" type="number" min={0} max={99} value={Math.floor(duration / 60)}
          onChange={e => configure(Math.min(99, Math.max(0, Math.trunc(Number(e.target.value)))) * 60 + duration % 60)} /></label>
          <label>Seconds <input aria-label="Seconds" type="number" min={0} max={59} value={duration % 60}
            onChange={e => configure(Math.floor(duration / 60) * 60 + Math.min(59, Math.max(0, Math.trunc(Number(e.target.value)))))} /></label></div>}
      <div className="fg-row">{running ? <button onClick={() => { setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000))); setDeadline(null) }}><Pause size={14} />Pause</button> :
        <button className="fg-jam-primary" disabled={remaining === 0} onClick={() => setDeadline(Date.now() + remaining * 1000)}><Play size={14} />{remaining < duration ? 'Resume' : 'Start timer'}</button>}
        <button disabled={!running && remaining === duration} onClick={() => { setDeadline(null); setRemaining(duration) }}><RotateCcw size={14} />Reset</button></div></>}
  </Workbench>
}
