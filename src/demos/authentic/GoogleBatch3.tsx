import { useEffect, useId, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CircleCheck,
  Contrast, EyeOff, FileText, Flag, Grid2X2, ListChecks, Mail,
  PanelTop, Pause, Pencil, Play, Plus, RotateCcw, Ruler, Send,
  SlidersHorizontal, Sun, Table2, Timer, Trash2, Video, X,
} from 'lucide-react'
import { portoRiverCover } from '../../data/studioImages'

const googleStyles = `
.gg3 { color-scheme:light; --paper:light-dark(#fff,#1e1f20); --soft:light-dark(#f0f4f9,#292a2d); --ink:light-dark(#1f1f1f,#e3e3e3); --sub:light-dark(#444746,#c4c7c5); --line:light-dark(#c4c7c5,#55585b); --blue:light-dark(#0b57d0,#a8c7fa); --onblue:light-dark(white,#062e6f); --tint:light-dark(#d3e3fd,#334a72); --green:light-dark(#146c2e,#81c995); width:100%; min-width:0; container-type:inline-size; color:var(--ink); background:var(--paper); border:1px solid var(--line); border-radius:20px; text-align:start; font:400 14px/1.4 "Google Sans",Roboto,Arial,sans-serif }
.dark .gg3,[data-theme=dark] .gg3 { color-scheme:dark }
.gg3 *,.gg3 { box-sizing:border-box }
.gg3 :where(p,h2,h3,figure) { margin:0 }
.gg3 h2 { font-weight:450; font-size:22px; line-height:1.25 }
.gg3 h3 { font-size:16px; font-weight:550 }
.gg3 small,.gg3 .muted { color:var(--sub) }
.gg3 svg { flex-shrink:0 }
.gg3 :where(button,input,textarea,select) { font:inherit; color:inherit; max-width:100%; min-width:0 }
.gg3 button { display:inline-flex; justify-content:center; align-items:center; gap:7px; border:0; border-radius:24px; min-height:40px; padding:6px 12px; background:transparent; cursor:pointer }
.gg3 button:disabled { opacity:.42; cursor:default }
.gg3 button:hover:enabled { box-shadow:inset 0 0 0 100px color-mix(in srgb,currentColor 7%,transparent) }
.gg3 :focus-visible { outline:2px solid var(--blue); outline-offset:2px }
.gg3 .primary { color:var(--onblue); background:var(--blue); padding-inline:20px; font-weight:550 }
.gg3 .action { color:var(--blue); font-weight:550 }
.gg3 .icon { width:42px; height:42px; padding:0 }
.gg3 .chip { border:1px solid var(--line); border-radius:9px }
.gg3 .chip[aria-pressed=true] { background:var(--tint); color:var(--ink); border-color:transparent }
.gg3 .pad { padding:clamp(14px,4cqi,24px) }
.gg3 .row,.gg3 .between { display:flex; flex-wrap:wrap; align-items:center; gap:8px }
.gg3 .between { justify-content:space-between }
.gg3 .stack { display:grid; grid-template-columns:minmax(0,1fr); gap:12px }
.gg3 .bar { padding:9px 16px; border-radius:19px 19px 0 0; background:var(--soft); min-height:46px }
.gg3 .bar strong { font-weight:550 }
.gg3 .end { justify-content:flex-end }
.gg3 .field { padding:7px 9px; border:1px solid var(--line); border-radius:6px; background:var(--paper) }
.gg3 input[type=range],.gg3 input[type=radio] { accent-color:var(--blue) }
@media(pointer:coarse){.gg3 button,.gg3 select { min-height:44px }}
`

function GoogleCard({ name, css, children }: { name: string; css: string; children: ReactNode }) {
  return <section className="gg3 w-full" lang="en" aria-label={name}>
    <style href="google-batch-three" precedence="study-family">{googleStyles}</style>
    <style href={'google-three-' + name.replaceAll(' ', '-')} precedence="study-family">{css}</style>
    {children}
  </section>
}

export function GmailUndoSend() {
  const [sent, setSent] = useState(false)
  const [canUndo, setCanUndo] = useState(false)
  const [subject, setSubject] = useState('Friday contact sheets')
  const [body, setBody] = useState('Hi Ada,\n\nThe river prints are ready for Friday’s review.\n\nMaya')
  useEffect(() => {
    if (!canUndo) return
    const timeout = window.setTimeout(() => setCanUndo(false), 10000)
    return () => window.clearTimeout(timeout)
  }, [canUndo])
  return <GoogleCard
    name="Gmail Undo Send"
    css={`
    .gg3 .mail-field { display:flex; align-items:center; gap:8px; border-bottom:1px solid var(--line); padding-bottom:8px }
    .gg3 .mail-input,.gg3 .mail-body { border:0; background:transparent; width:100% }
    .gg3 .mail-body { min-height:108px; resize:vertical }
    .gg3 .recipient { background:var(--soft); padding:2px 10px; border-radius:20px }
    .gg3 .toast { background:light-dark(#303134,#e8eaed); color:light-dark(white,#202124); border-radius:6px; padding:4px 6px 4px 14px }
    .gg3 .toast button { color:light-dark(#a8c7fa,#0b57d0) }
    .gg3 .letter { white-space:pre-wrap; overflow-wrap:anywhere }
  `}
  >
    <header className="bar row">
      <Mail size={18} color="#ea4335" />
      <strong>{sent ? 'Sent' : 'New Message'}</strong>
    </header>
    {sent ? <div className="pad stack">
      <h2>{subject || '(no subject)'}</h2>
      <small>To Ada Park</small>
      <p className="letter">{body}</p>
      {canUndo ? <div className="between toast">
        <span role="status">Message sent</span>
        <button onClick={() => {
          setCanUndo(false)
          setSent(false)
        }}>Undo</button>
      </div>
        : <button className="action" onClick={() => {
          setSubject('')
          setBody('')
          setSent(false)
        }}><Pencil size={16} />Compose</button>}
    </div> : <form className="pad stack" onSubmit={e => {
      e.preventDefault()
      setSent(true)
      setCanUndo(true)
    }}>
      <div className="mail-field">
        <span className="muted">To</span>
        <span className="recipient">Ada Park</span>
      </div>
      <label className="mail-field">
        <input
          className="mail-input"
          aria-label="Subject"
          placeholder="Subject"
          value={subject}
          onChange={e => setSubject(e.target.value)}
        />
      </label>
      <textarea className="mail-body" aria-label="Message body" value={body} onChange={e => setBody(e.target.value)} />
      <div><button className="primary" disabled={!body.trim()}><Send size={16} />Send</button></div>
    </form>}
  </GoogleCard>
}

const pageColors = [['White', '#ffffff'], ['Rose', '#fce8e6'], ['Mint', '#e6f4ea'], ['Sky', '#e8f0fe']]
export function DocsPageSetup() {
  const orientationGroup = useId()
  const [saved, setSaved] = useState({ orientation: 'Portrait', color: '#ffffff' })
  const [draft, setDraft] = useState<typeof saved | null>(null)
  const preview = draft ?? saved
  return <GoogleCard
    name="Docs Page Setup"
    css={`
    .gg3 .workspace { background:var(--soft); padding:15px; display:grid; place-items:center }
    .gg3 .letter-page { width:auto; height:148px; max-width:100%; padding:14px; box-shadow:0 1px 4px #0003; color:#29323c; font:600 15px/1.25 Georgia,serif }
    .gg3 .letter-page i { display:block; height:3px; margin-top:6px; background:#b7bec4 }
    .gg3 .letter-page i:last-child { width:58% }
    .gg3 .swatch { min-height:36px; width:36px; border:1px solid #999; color:#202124 }
  `}
  >
    <header className="bar row">
      <FileText size={20} color="#4285f4" />
      <strong>Exhibition notes</strong>
    </header>
    <div className="workspace">
      <div
        className="letter-page"
        aria-label={preview.orientation + ' page'}
        style={{ background: preview.color, aspectRatio: preview.orientation === 'Portrait' ? '8.5 / 11' : '11 / 8.5' }}
      >
        Field notes<p style={{ fontSize: 9, marginBlock: 8 }}>Porto · June</p><i /><i /><i />
      </div>
    </div>
    <div className="pad stack">
      {draft ? <>
        <h2>Page setup</h2>
        <div>
          <h3>Orientation</h3>
          <div className="row">
            {['Portrait', 'Landscape'].map(o => <label key={o} className="row">
              <input
                type="radio"
                name={orientationGroup}
                checked={draft.orientation === o}
                onChange={() => setDraft({ ...draft, orientation: o })}
              />
              {o}
            </label>)}
          </div>
        </div>
        <div>
          <h3>Page color</h3>
          <div className="row">
            {pageColors.map(([name, color]) => <button
              className="swatch"
              key={name}
              aria-label={name}
              aria-pressed={draft.color === color}
              style={{ background: color }}
              onClick={() => setDraft({ ...draft, color })}
            >
              {draft.color === color && <Check size={16} />}
            </button>)}
          </div>
        </div>
        <div className="row end">
          <button className="action" onClick={() => setDraft(null)}>Cancel</button>
          <button className="primary" onClick={() => {
            setSaved(draft)
            setDraft(null)
          }}>OK</button>
        </div>
      </> : <div className="between">
        <span className="muted">Letter · {saved.orientation}</span>
        <button className="action" onClick={() => setDraft({ ...saved })}>Page setup</button>
      </div>}
    </div>
  </GoogleCard>
}

const salesRows = [['Ribeira', 18, 42], ['Bolhão', 32, 21], ['Foz', 12, 36], ['Sé', 24, 15]] as const
const scaleColors = { Green: '#57bb8a', Blue: '#5e97f6', Gold: '#f6b26b' }
export function SheetsColorScale() {
  const [scale, setScale] = useState<keyof typeof scaleColors>('Green')
  const [range, setRange] = useState('B2:C5')
  const [editing, setEditing] = useState(false)
  const values = salesRows.flatMap(([, sat, sun]) => range === 'B2:C5' ? [sat, sun] : [sun])
  const min = Math.min(...values)
  const max = Math.max(...values)
  return <GoogleCard
    name="Sheets Color Scale"
    css={`
    .gg3 .sheet-grid { border-collapse:collapse; width:100%; text-align:center; font-size:13px; font-variant-numeric:tabular-nums }
    .gg3 .sheet-grid :is(th,td) { border:1px solid var(--line); padding:6px 3px }
    .gg3 .sheet-grid th { font-weight:500; background:var(--soft) }
    .gg3 .sheet-grid tr:first-child th,.gg3 .sheet-grid th:first-child { font-size:11px; color:var(--sub) }
    .gg3 .scale-bar { height:10px; border-radius:5px; margin-top:4px }
  `}
  >
    <header className="bar row">
      <Table2 color="#188038" size={20} />
      <strong>Weekend print sales</strong>
    </header>
    <div className="pad stack">
      <table className="sheet-grid" aria-label="Weekend print sales">
        <thead>
          <tr>{['', 'A', 'B', 'C'].map(h => <th key={h}>{h}</th>)}</tr>
          <tr>{['1', 'Market', 'Sat', 'Sun'].map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {salesRows.map(([place, sat, sun], i) => <tr key={place}>
            <th>{i + 2}</th>
            <td>{place}</td>
            {[sat, sun].map((n, col) => <td
              key={col}
              style={col === 0 && range === 'C2:C5' ? undefined : { color: '#202124', background: `color-mix(in srgb, ${scaleColors[scale]} ${100 * (n - min) / (max - min)}%, white)` }}
            >
              {n}
            </td>)}
          </tr>)}
        </tbody>
      </table>
      {editing ? <>
        <h3>Color scale</h3>
        <label className="between">Apply to range<select className="field" value={range} onChange={e => setRange(e.target.value)}>
          <option>B2:C5</option>
          <option>C2:C5</option>
        </select></label>
        <label className="between">Preview<select className="field" value={scale} onChange={e => setScale(e.target.value as keyof typeof scaleColors)}>
          {Object.keys(scaleColors).map(c => <option key={c}>{c}</option>)}
        </select></label>
        <div>
          <div className="scale-bar" style={{ background: `linear-gradient(to right, white, ${scaleColors[scale]})` }} />
          <div className="between"><small>Min · {min}</small><small>Max · {max}</small></div>
        </div>
        <div className="row end">
          <button className="primary" onClick={() => setEditing(false)}>Done</button>
        </div>
      </> :
        <div className="between">
          <small>{range} · {scale} scale</small>
          <button className="action" onClick={() => setEditing(true)}>Conditional formatting</button>
        </div>}
    </div>
  </GoogleCard>
}

const slideDeck = [
  { title: 'River atlas', kicker: 'Field study', color: '#f9d989', ink: '#49391e' },
  { title: 'Tidal marks', kicker: 'Observations', color: '#c6ded2', ink: '#224435' },
  { title: 'After the rain', kicker: 'Contact sheet', color: '#c9d9ee', ink: '#293f5c' },
]
function AtlasSlide({ index, thumb = false }: { index: number; thumb?: boolean }) {
  const slide = slideDeck[index]
  return <div
    className={'atlas-slide' + (thumb ? ' thumb' : '')}
    style={{ background: slide.color, color: slide.ink }}
    aria-hidden={thumb || undefined}
  >
    <small>{slide.kicker}</small>
    <strong>{slide.title}</strong>
    <svg viewBox="0 0 160 70" preserveAspectRatio="none" aria-hidden="true">
      {[0, 1, 2, 3].map(i => <path
        key={i}
        d={`M-10 ${28 + i * 8} Q30 ${-22 + i * 8} 80 ${26 + i * 8} T170 ${26 + i * 8}`}
        fill="none"
        stroke="currentColor"
        opacity=".45"
      />)}
    </svg>
  </div>
}
export function SlidesSkipSlide() {
  const [selected, setSelected] = useState(1)
  const [skipped, setSkipped] = useState<number[]>([])
  const [present, setPresent] = useState(false)
  const visible = slideDeck.map((_, i) => i).filter(i => !skipped.includes(i))
  const position = visible.indexOf(selected)
  return <GoogleCard
    name="Slides Skip Slide"
    css={`
    .gg3 .slide-desk { display:grid; grid-template-columns:54px minmax(0,1fr); gap:10px; align-items:center }
    .gg3 .filmstrip { display:grid; gap:6px }
    .gg3 .filmstrip button { position:relative; display:block; width:100%; min-height:0; padding:3px; border:2px solid transparent; border-radius:6px }
    .gg3 .filmstrip button[aria-pressed=true] { border-color:var(--blue) }
    .gg3 .filmstrip button>svg { position:absolute; inset:0; margin:auto; background:#202124; border-radius:4px; color:white }
    .gg3 .atlas-slide { overflow:hidden; position:relative; aspect-ratio:16/9; display:flex; justify-content:center; flex-direction:column; padding:8%; container-type:inline-size }
    .gg3 .atlas-slide strong { font:500 clamp(16px,10cqi,52px)/1 Georgia,serif; z-index:1 }
    .gg3 .atlas-slide small { text-transform:uppercase; font-size:clamp(8px,3cqi,13px); letter-spacing:.12em; color:inherit; z-index:1; margin-bottom:4px }
    .gg3 .atlas-slide svg { position:absolute; width:65%; height:40%; bottom:-9%; right:0 }
    .gg3 .thumb strong { font-size:6px }.gg3 .thumb small { display:none }
  `}
  >
    <header className="bar between">
      <span className="row"><PanelTop size={20} color="#b06000" /><strong>River atlas</strong></span>
      {!present && <button className="action" disabled={!visible.length} onClick={() => {
        setSelected(visible[0])
        setPresent(true)
      }}><Play size={16} />Slideshow</button>}
    </header>
    <div className="pad stack">
      {present ? <>
        <AtlasSlide index={selected} />
        <div className="between">
          <button onClick={() => setPresent(false)}><X size={16} />Exit</button>
          <div className="row">
            <button
              className="icon"
              aria-label="Previous slide"
              disabled={position === 0}
              onClick={() => setSelected(visible[position - 1])}
            >
              <ArrowLeft size={18} />
            </button>
            <span>{position + 1} / {visible.length}</span>
            <button
              className="icon"
              aria-label="Next slide"
              disabled={position === visible.length - 1}
              onClick={() => setSelected(visible[position + 1])}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </> :
        <>
          <div className="slide-desk">
            <nav className="filmstrip" aria-label="Slide filmstrip">
              {slideDeck.map((s, i) => <button
                key={s.title}
                aria-label={`Slide ${i + 1}: ${s.title}${skipped.includes(i) ? ' (skipped)' : ''}`}
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
              >
                <AtlasSlide index={i} thumb />
                {skipped.includes(i) && <EyeOff size={15} />}
              </button>)}
            </nav>
            <AtlasSlide index={selected} />
          </div>
          <div className="between">
            <small>Slide {selected + 1} of {slideDeck.length}</small>
            <button
              className="action"
              aria-pressed={skipped.includes(selected)}
              onClick={() => setSkipped(skipped.includes(selected) ? skipped.filter(i => i !== selected) : [...skipped, selected])}
            >
              <EyeOff size={16} />
              {skipped.includes(selected) ? 'Unskip slide' : 'Skip slide'}
            </button>
          </div>
        </>}
    </div>
  </GoogleCard>
}

const quizAnswers = ['Aperture', 'Shutter speed', 'White balance']
export function FormsAnswerKey() {
  const answerGroup = useId()
  const [key, setKey] = useState(0)
  const [points, setPoints] = useState(2)
  const [mode, setMode] = useState<'key' | 'preview' | 'score'>('key')
  const [answer, setAnswer] = useState<number | null>(null)
  return <GoogleCard
    name="Forms Answer Key"
    css={`
    .gg3 .quiz-head { border-top:9px solid #673ab7; border-radius:19px 19px 0 0; background:light-dark(#f0ebf8,#352c44); padding:18px }
    .gg3 .quiz-choice { display:flex; align-items:center; justify-content:space-between; padding:9px 12px; gap:8px; border:1px solid transparent; border-radius:6px; text-align:start }
    .gg3 .quiz-choice[aria-pressed=true] { background:light-dark(#e6f4ea,#183c29); color:var(--green) }
    .gg3 .quiz-choice input { accent-color:#7749c5 }
    .gg3 .quiz-points { width:56px }
    .gg3 .quiz-submit { background:light-dark(#673ab7,#d0bcff); color:light-dark(white,#381e72) }
  `}
  >
    <div className="quiz-head stack">
      <div className="row"><ListChecks size={20} /><span>Google Forms</span></div>
      <h2>Photography basics</h2>
    </div>
    <div className="pad stack">
      <div className="between">
        <h3>{mode === 'key' ? 'Answer key' : mode === 'score' ? 'Your score' : 'Quiz preview'}</h3>
        {mode === 'key' ? <label className="row"><input
          aria-label="Question points"
          type="number"
          className="field quiz-points"
          min="0"
          max="100"
          step="1"
          value={points}
          onChange={e => setPoints(Math.min(100, Math.max(0, Math.floor(Number(e.target.value)))))}
        />points</label> :
          <strong>{mode === 'score' ? (answer === key ? points : 0) + ' / ' : ''}{points} points</strong>}
      </div>
      <p>Which setting controls depth of field?</p>
      <div>
        {quizAnswers.map((option, i) => mode === 'key' ? <button key={option} style={{ width: '100%' }} className="quiz-choice" aria-pressed={i === key} onClick={() => setKey(i)}>
          {option}
          {i === key && <CircleCheck size={18} />}
        </button> :
          <label className="quiz-choice" key={option}>
            <span className="row">
              <input type="radio" name={answerGroup} checked={answer === i} disabled={mode === 'score'} onChange={() => setAnswer(i)} />
              {option}
            </span>
            {mode === 'score' && i === key && <Check color="var(--green)" size={18} aria-label="Correct answer" />}
          </label>)}
      </div>
      <div className="between">
        {mode !== 'key' && <button className="action" onClick={() => setMode('key')}>Edit answer key</button>}
        {mode === 'key' ? <button className="primary quiz-submit" onClick={() => {
          setAnswer(null)
          setMode('preview')
        }}>Preview quiz</button> :
          mode === 'preview' ? <button className="primary quiz-submit" disabled={answer === null} onClick={() => setMode('score')}>Submit</button> :
            <button className="action" onClick={() => {
              setAnswer(null)
              setMode('preview')
            }}>Try again</button>}
      </div>
    </div>
  </GoogleCard>
}

type MapPoint = { x: number; y: number }
const riverStops = [
  { name: 'Merchandise Mart', x: 65, y: 52 }, { name: 'Riverwalk', x: 175, y: 88 },
  { name: 'DuSable Bridge', x: 298, y: 74 },
]
export function MapsMeasureDistance() {
  const [points, setPoints] = useState<MapPoint[]>([riverStops[0], riverStops[1]])
  const [stop, setStop] = useState(2)
  // This local diagram uses a uniform three metres per viewBox unit in both axes.
  const metres = points.reduce((total, p, i) => i ? total + 3 * Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) : total, 0)
  function add(point: MapPoint) {
    setPoints(current => [...current, point])
  }
  return <GoogleCard
    name="Maps Measure Distance"
    css={`
    .gg3 .river-map { display:block; width:100%; background:light-dark(#eeeee9,#34373b); border-radius:19px 19px 0 0; cursor:crosshair }
    .gg3 .river-map .road { fill:none; stroke:light-dark(white,#54585d); stroke-width:6 }
    .gg3 .map-label { font:500 8px Roboto,Arial,sans-serif; fill:light-dark(#44525a,#d1d6d9); paint-order:stroke; stroke:light-dark(#eeeee9,#34373b); stroke-width:2px }
    .gg3 .geo-readout { font-variant-numeric:tabular-nums; font-size:22px }
  `}
  >
    <svg
      className="river-map"
      viewBox="0 0 360 160"
      role="img"
      aria-label="Chicago River measurement map"
      onClick={e => {
        const svg = e.currentTarget
        const matrix = svg.getScreenCTM()
        if (!matrix) return
        const local = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
        add({ x: local.x, y: local.y })
      }}
    >
      <path d="M0 12h37v33H0zm272 102h45v30h-45z" fill="light-dark(#c4e4bc,#455b48)" />
      <path
        className="road"
        d="M0 28L360 14M0 53L360 39M0 117L360 98M0 144L360 126M40 0l8 160M91 0l8 160M145 0l8 160M211 0l8 160M258 0l8 160M298 0l8 160M341 0l8 160"
      />
      <path d="M-10 68C65 51 98 88 163 86S260 71 375 68" stroke="light-dark(#a3ccf4,#406986)" strokeWidth="18" fill="none" />
      {[95, 150, 215, 301].map((x, i) => <path key={x} d={`M${x} ${[61, 72, 68, 57][i]}l2 26`} stroke="light-dark(white,#788087)" strokeWidth="6" />)}
      <text className="map-label" x="15" y="43">Merchandise Mart</text>
      <text className="map-label" x="124" y="108">Chicago Riverwalk</text>
      <text className="map-label" x="265" y="50">DuSable Bridge</text>
      <polyline fill="none" stroke="white" strokeWidth="4" points={points.map(p => p.x + ',' + p.y).join(' ')} />
      <polyline fill="none" stroke="#202124" strokeWidth="2" points={points.map(p => p.x + ',' + p.y).join(' ')} />
      {points.map((p, i) => <circle
        key={i}
        cx={p.x}
        cy={p.y}
        r="4"
        fill="white"
        stroke="#202124"
        strokeWidth="2"
        onClick={e => {
          e.stopPropagation()
          setPoints(points.filter((_, j) => i !== j))
        }}
      />)}
      <path d="M306 141v3h33.33v-3" fill="none" stroke="var(--sub)" />
      <text className="map-label" x="310" y="138">100 m</text>
    </svg>
    <div className="pad stack">
      <div className="between">
        <span className="row"><Ruler size={20} /><h3>Measure distance</h3></span>
        <button
          className="icon"
          aria-label="Undo last point"
          disabled={!points.length}
          onClick={() => setPoints(points.slice(0, -1))}
        >
          <RotateCcw size={17} />
        </button>
      </div>
      <div>
        <small>Total distance</small>
        <div role="status" className="geo-readout">{(metres / 1000).toFixed(2)} km <small>({(metres / 1609.344).toFixed(2)} mi)</small></div>
      </div>
      <div className="row">
        <select className="field" aria-label="Landmark" value={stop} onChange={e => setStop(Number(e.target.value))}>
          {riverStops.map((s, i) => <option key={s.name} value={i}>{s.name}</option>)}
        </select>
        <button className="action" onClick={() => add(riverStops[stop])}><Plus size={16} />Add point</button>
      </div>
    </div>
  </GoogleCard>
}

const adjustments = ['Brightness', 'Contrast', 'Saturation'] as const
type Adjustment = typeof adjustments[number]
const neutralEdits = { Brightness: 0, Contrast: 0, Saturation: 0 }
export function PhotosAdjust() {
  const [saved, setSaved] = useState(neutralEdits)
  const [draft, setDraft] = useState<typeof saved | null>({ ...neutralEdits })
  const [tool, setTool] = useState<Adjustment>('Brightness')
  const values = draft ?? saved
  const filter = `brightness(${1 + values.Brightness / 100}) contrast(${1 + values.Contrast / 100}) saturate(${1 + values.Saturation / 100})`
  return <GoogleCard
    name="Photos Adjust"
    css={`
    .gg3 .photo-stage { background:#121315; border-radius:19px 19px 0 0; padding:12px; text-align:center }
    .gg3 .photo-stage img { display:block; width:100%; max-height:240px; object-fit:contain }
    .gg3 .photo-tools { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:4px }
    .gg3 .photo-tools button { flex-direction:column; gap:4px; font-size:12px; border-radius:14px }
    .gg3 .photo-tools [aria-pressed=true] { background:var(--tint); color:var(--blue) }
  `}
  >
    <div className="photo-stage">
      <img src={portoRiverCover} alt="Buildings along the Douro river in Porto" style={{ filter }} />
    </div>
    {draft ? <div className="pad stack">
      <div className="between">
        <h2>Adjust</h2>
        <output>{tool} · {values[tool] > 0 ? '+' : ''}{values[tool]}</output>
      </div>
      <input
        aria-label={tool + ' value'}
        type="range"
        min="-100"
        max="100"
        value={values[tool]}
        onChange={e => setDraft({ ...draft, [tool]: Number(e.target.value) })}
      />
      <div className="photo-tools">
        {adjustments.map((name, i) => {
          const Icon = [Sun, Contrast, SlidersHorizontal][i]
          return <button key={name} aria-pressed={tool === name} onClick={() => setTool(name)}>
            <Icon size={20} />
            {name}
          </button>
        })}
      </div>
      <div className="row end">
        <button className="action" onClick={() => setDraft(null)}>Cancel</button>
        <button className="primary" onClick={() => {
          setSaved(draft)
          setDraft(null)
        }}>Save</button>
      </div>
    </div> : <div className="pad between">
      <strong>Douro, Porto</strong>
      <button className="action" onClick={() => setDraft({ ...saved })}><SlidersHorizontal size={16} />Edit photo</button>
    </div>}
  </GoogleCard>
}

const meetingPeople = [
  { name: 'Maya Lee', initials: 'ML', avatar: '#d7e3ff', ink: '#174ea6', tile: '#343e50' },
  { name: 'Ada Park', initials: 'AP', avatar: '#f8c9bc', ink: '#822b17', tile: '#50403e' },
  { name: 'Luis Silva', initials: 'LS', avatar: '#b8dfce', ink: '#165448', tile: '#344942' },
  { name: 'Eli Shaw', initials: 'ES', avatar: '#e5d4f4', ink: '#593980', tile: '#484153' },
]
export function MeetLayout() {
  const [layout, setLayout] = useState('Tiled')
  const [editing, setEditing] = useState(false)
  return <GoogleCard
    name="Meet Change Layout"
    css={`
    .gg3 .call-grid { padding:8px; background:#202124; display:grid; gap:5px; border-radius:19px 19px 0 0; grid-template-columns:repeat(2,minmax(0,1fr)) }
    .gg3 .call-grid.spotlight { grid-template-columns:1fr }
    .gg3 .call-grid.sidebar { grid-template-columns:minmax(0,2.5fr) minmax(0,1fr) }
    .gg3 .call-tile { height:clamp(80px,24cqi,130px); border-radius:9px; position:relative; display:grid; place-items:center; color:white }
    .gg3 .call-tile:first-child { outline:2px solid #a8c7fa; outline-offset:-2px }
    .gg3 .call-tile b { display:grid; place-items:center; width:40px; height:40px; border-radius:50%; font-weight:500 }
    .gg3 .call-tile span { position:absolute; left:8px; bottom:4px; font-size:11px }
    .gg3 .sidebar .call-tile { height:58px }.gg3 .sidebar .call-tile:first-child { grid-row:span 3; height:auto }
    .gg3 .sidebar .call-tile:not(:first-child) b { width:25px; height:25px; font-size:11px }
    .gg3 .spotlight .call-tile { height:206px }.gg3 .spotlight b,.gg3 .sidebar .call-tile:first-child b { width:64px; height:64px; font-size:24px }
  `}
  >
    <div className={'call-grid ' + layout.toLowerCase()}>
      {meetingPeople.slice(0, layout === 'Spotlight' ? 1 : 4).map(person => <div key={person.name} className="call-tile" style={{ background: person.tile }}>
        <b style={{ background: person.avatar, color: person.ink }}>{person.initials}</b>
        <span>{person.name}</span>
      </div>)}
    </div>
    <div className="pad stack">
      <div className="between">
        <h3 className="row"><Video size={18} />Print review</h3>
        <button className="action" aria-expanded={editing} onClick={() => setEditing(!editing)}><Grid2X2 size={16} />Change layout</button>
      </div>
      {editing && <div className="row">
        {['Tiled', 'Spotlight', 'Sidebar'].map(name => <button className="chip" key={name} aria-pressed={layout === name} onClick={() => setLayout(name)}>
          {name}
        </button>)}
      </div>}
    </div>
  </GoogleCard>
}

function stopwatchTime(ms: number) {
  const seconds = Math.floor(ms / 1000)
  return Math.floor(seconds / 60).toString().padStart(2, '0') + ':' + (seconds % 60).toString().padStart(2, '0') + '.' + Math.floor(ms % 1000 / 10).toString().padStart(2, '0')
}
export function ClockStopwatch() {
  const [elapsed, setElapsed] = useState(0)
  const [start, setStart] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const [laps, setLaps] = useState<number[]>([])
  useEffect(() => {
    if (start === null) return
    const timer = window.setInterval(() => setNow(performance.now()), 40)
    return () => window.clearInterval(timer)
  }, [start])
  function toggle() {
    const time = performance.now()
    if (start === null) {
      setNow(time)
      setStart(time)
    }
    else {
      setElapsed(elapsed + time - start)
      setStart(null)
    }
  }
  const value = elapsed + (start === null ? 0 : now - start)
  return <GoogleCard
    name="Clock Stopwatch"
    css={`
    .gg3 .watch-dial { width:min(76%,215px); aspect-ratio:1; display:grid; place-items:center; margin:auto; position:relative; background:var(--soft); border-radius:50% }
    .gg3 .watch-dial svg { position:absolute; width:100%; height:100% }
    .gg3 .watch-dial output { font:450 clamp(24px,9cqi,36px)/1 Roboto,Arial,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.05em }
    .gg3 .watch-actions { justify-content:center }
    .gg3 .watch-actions .primary { min-width:105px; height:46px }
    .gg3 .lap-list { list-style:none; margin:0; padding:0; font-variant-numeric:tabular-nums; max-height:145px; overflow:auto }
    .gg3 .lap-list li { padding:7px 0; border-top:1px solid var(--line); display:flex; justify-content:space-between; gap:4px }
  `}
  >
    <header className="bar row"><Timer size={19} color="var(--blue)" /><strong>Stopwatch</strong></header>
    <div className="pad stack">
      <div className="watch-dial">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 60 }, (_, i) => <path
            key={i}
            d={i % 5 === 0 ? 'M50 4v4' : 'M50 4v1.8'}
            transform={'rotate(' + i * 6 + ' 50 50)'}
            stroke="var(--line)"
            strokeWidth={i % 5 === 0 ? 1.1 : .6}
          />)}
          <circle cx="50" cy="6" r="2.5" fill="var(--blue)" transform={'rotate(' + (value % 60000) * .006 + ' 50 50)'} />
        </svg>
        <output aria-live="off" aria-label="Elapsed time">{stopwatchTime(value)}</output>
      </div>
      <div className="row watch-actions">
        {start !== null ? <button onClick={() => setLaps([...laps, elapsed + performance.now() - start])}><Flag size={17} />Lap</button> :
          (elapsed > 0 && <button onClick={() => {
            setElapsed(0)
            setLaps([])
          }}><RotateCcw size={17} />Reset</button>)}
        <button className="primary" onClick={toggle}>
          {start !== null ? <><Pause size={17} />Pause</> : <><Play size={17} />{elapsed > 0 ? 'Resume' : 'Start'}</>}
        </button>
      </div>
      {laps.length > 0 && <ol className="lap-list" aria-label="Lap times">
        {laps.map((lap, i) => <li key={i}>
          <span>Lap {i + 1}</span>
          <span>+{stopwatchTime(lap - (laps[i - 1] ?? 0))}</span>
          <strong>{stopwatchTime(lap)}</strong>
        </li>).reverse()}
      </ol>}
    </div>
  </GoogleCard>
}

const readingPages = [
  { title: 'Material Design 3', domain: 'm3.material.io', color: '#645486', letter: 'M' },
  { title: 'Variable fonts', domain: 'fonts.google.com', color: '#185abc', letter: 'F' },
  { title: 'Chrome for Developers', domain: 'developer.chrome.com', color: '#137333', letter: 'C' },
]
export function ChromeReadingList() {
  const [entries, setEntries] = useState([{ id: 0, read: false }, { id: 1, read: true }])
  const [tab, setTab] = useState(2)
  const saved = entries.some(e => e.id === tab)
  return <GoogleCard
    name="Chrome Reading List"
    css={`
    .gg3 .omni { border-radius:999px; padding:4px 10px; background:var(--paper); width:100% }
    .gg3 .omni select { flex:1; border:0; background:transparent; min-height:36px }
    .gg3 .read-list { margin:0; padding:0; list-style:none }
    .gg3 .read-list li { display:grid; grid-template-columns:minmax(0,1fr) auto auto; align-items:center; border-bottom:1px solid var(--line) }
    .gg3 .read-page { text-align:start; justify-content:flex-start; padding:8px 0; min-width:0 }
    .gg3 .read-page span { min-width:0; overflow-wrap:anywhere }
    .gg3 .read-page small { display:block }
    .gg3 .favicon { display:grid; place-items:center; border-radius:6px; width:25px; height:25px; color:white; font-weight:600; flex:none }
  `}
  >
    <div className="bar">
      <label className="row omni">
        <SlidersHorizontal size={16} />
        <select aria-label="Current tab" value={tab} onChange={e => setTab(Number(e.target.value))}>
          {readingPages.map((p, i) => <option key={p.domain} value={i}>{p.domain}</option>)}
        </select>
      </label>
    </div>
    <div className="pad stack">
      <h2 className="row"><BookOpen size={21} />Reading list</h2>
      <div>
        <button className="chip" disabled={saved} onClick={() => setEntries([{ id: tab, read: false }, ...entries])}>
          {saved ? <Check size={16} /> : <Plus size={16} />}
          {saved ? 'Current tab saved' : 'Add current tab'}
        </button>
      </div>
      {[false, true].map(read => <div key={String(read)}>
        <h3>{read ? 'Pages you’ve read' : 'Unread'}</h3>
        <ul className="read-list">
          {entries.filter(e => e.read === read).map(({ id }) => {
            const p = readingPages[id]
            return <li key={id}>
              <button
                className="read-page"
                aria-label={'Open ' + p.title}
                onClick={() => {
                  setTab(id)
                  setEntries(entries.map(e => e.id === id ? { ...e, read: true } : e))
                }}
              >
                <b className="favicon" style={{ background: p.color }}>{p.letter}</b>
                <span>{p.title}<small>{p.domain}</small></span>
              </button>
              <button
                className="icon"
                aria-label={`Mark ${p.title} as ${read ? 'unread' : 'read'}`}
                onClick={() => setEntries(entries.map(e => e.id === id ? { ...e, read: !read } : e))}
              >
                {read ? <RotateCcw size={16} /> : <Check size={16} />}
              </button>
              <button className="icon" aria-label={'Remove ' + p.title} onClick={() => setEntries(entries.filter(e => e.id !== id))}>
                <Trash2 size={15} />
              </button>
            </li>
          })}
        </ul>
        {!entries.some(e => e.read === read) && <small>{read ? 'No read pages' : 'No unread pages'}</small>}
      </div>)}
    </div>
  </GoogleCard>
}
