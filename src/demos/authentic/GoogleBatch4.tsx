import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AudioLines, CalendarDays, ChartNoAxesCombined, Check, ChevronDown,
  FileText, Filter, Globe2, Image as ImageIcon, Layers, Mail, Music2,
  Search, Shapes, SlidersHorizontal, Table2, Tag, X,
} from 'lucide-react'
import { portoDiningCover, portoFacadeCover, portoRiverCover } from '../../data/studioImages'

const material = `
.g137 { color-scheme:light; --paper:light-dark(#fff,#202124); --soft:light-dark(#f1f4f9,#2c3036); --ink:light-dark(#202124,#e8eaed); --sub:light-dark(#52565b,#bdc1c6); --line:light-dark(#dadce0,#515459); --blue:light-dark(#0b57d0,#a8c7fa); --tint:light-dark(#d3e3fd,#314767); --green:light-dark(#137333,#81c995); box-sizing:border-box; container-type:inline-size; width:100%; min-width:0; background:var(--paper); color:var(--ink); border:1px solid var(--line); border-radius:18px; text-align:left; font:400 14px/1.45 "Google Sans",Roboto,Arial,sans-serif }
.dark .g137,[data-theme=dark] .g137 { color-scheme:dark }
.g137 * { box-sizing:border-box }
.g137 :where(h2,h3,p,figure,fieldset){margin:0}
.g137 h2 {font-size:clamp(20px,5cqi,26px);font-weight:450;letter-spacing:-.025em;line-height:1.2}
.g137 h3 {font-size:16px;font-weight:550}
.g137 :where(input,select,button){font:inherit;color:inherit;min-width:0;max-width:100%;accent-color:var(--blue)}
.g137 :where(button,select){cursor:pointer}
.g137 button {border:0;border-radius:22px;background:var(--soft);min-height:40px;padding:7px 14px;display:inline-flex;align-items:center;justify-content:center;gap:7px}
.g137 button[aria-pressed=true]{background:var(--tint);color:var(--blue)}
.g137 button.primary {background:var(--blue);color:light-dark(white,#062e6f)}
.g137 button:hover:enabled {box-shadow:inset 0 0 0 100px color-mix(in srgb,currentColor 7%,transparent)}
.g137 button:disabled {opacity:.45;cursor:default}
.g137 :focus-visible {outline:3px solid var(--blue);outline-offset:2px}
.g137 :where(input[type=number],select){background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:7px 9px;min-height:40px}
.g137 small {color:var(--sub);font-size:12px}
.g137 input[type=checkbox]{width:17px;height:17px}
.g137 .body137 {padding:clamp(14px,4cqi,24px);display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.g137 .head137,.g137 .row137,.g137 .between137 {display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.g137 .head137 {font-size:16px;font-weight:500;letter-spacing:-.02em;border-bottom:1px solid var(--line);padding:11px 16px}
.g137 .between137 {justify-content:space-between}
.g137 .stack137 {display:grid;gap:8px}
.g137 .well137 {background:var(--soft);border-radius:12px;padding:12px}
.g137 .choice137 {display:flex;align-items:center;gap:8px;min-height:40px;cursor:pointer}
.g137 .dot137 {display:inline-block;width:10px;height:10px;border-radius:100%;flex:none}
.g137 .icon137 {width:40px;padding:0}
.g137 output {font-variant-numeric:tabular-nums}
@media(pointer:coarse){.g137 button,.g137 select,.g137 .choice137{min-height:44px}}
`

function Panel({ product, icon, title, css, children }: { product: string; icon: ReactNode; title: string; css?: string; children: ReactNode }) {
  return <section className="g137 w-full" aria-label={product + ' · ' + title} lang="en">
    <style href="google137-material" precedence="study-family">{material}</style>
    {css && <style href={'google137-' + product.replaceAll(' ', '-')} precedence="study-family">{css}</style>}
    <header className="head137">{icon}{product}</header>
    <div className="body137"><h2>{title}</h2>{children}</div>
  </section>
}

const trendSeries = [
  { name: 'espresso', values: [64, 60, 69, 55, 52, 48, 50, 55, 62, 70, 78, 91] },
  { name: 'cold brew', values: [20, 23, 31, 49, 73, 98, 109, 97, 73, 54, 37, 24] },
  { name: 'matcha', values: [35, 31, 43, 48, 52, 47, 54, 55, 67, 65, 73, 80] },
]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function TrendsCompare() {
  const [compared, setCompared] = useState(1)
  const [month, setMonth] = useState(6)
  const series = compared ? [trendSeries[0], trendSeries[compared]] : [trendSeries[0]]
  const peak = Math.max(...series.flatMap(term => term.values))
  const scores = series.map(term => term.values.map(v => Math.round(v * 100 / peak)))
  const colors = ['#4285f4', '#ea4335']
  const x = (i: number) => 30 + i * 25
  const y = (value: number) => 115 - value
  return <Panel product="Google Trends" icon={<ChartNoAxesCombined color="#4285f4" size={22} />} title="Interest over time">
    <div className="between137">
      <span className="row137"><i className="dot137" style={{ background: colors[0] }} />espresso</span>
      <label className="row137">
        <i className="dot137" style={{ background: colors[1] }} />
        <select aria-label="Comparison term" value={compared} onChange={e => setCompared(+e.target.value)}>
          <option value="0">Add comparison</option>
          {trendSeries.slice(1).map((t, i) => <option key={t.name} value={i + 1}>{t.name}</option>)}
        </select>
      </label>
    </div>
    <svg
      viewBox="0 0 325 140"
      role="img"
      aria-label="Monthly search interest, normalized from 0 to 100"
      style={{ width: '100%', touchAction: 'pan-y' }}
      onPointerMove={e => {
        const rect = e.currentTarget.getBoundingClientRect()
        setMonth(Math.max(0, Math.min(11, Math.round(((e.clientX - rect.left) * 325 / rect.width - 30) / 25))))
      }}
    >
      {[0, 25, 50, 75, 100].map(n => <g key={n}>
        <line x1="30" x2="307" y1={y(n)} y2={y(n)} stroke="var(--line)" />
        <text x="23" y={y(n) + 3} textAnchor="end" fill="var(--sub)" fontSize="9">{n}</text>
      </g>)}
      {[0, 3, 6, 9, 11].map(i => <text key={i} x={x(i)} y="133" textAnchor="middle" fill="var(--sub)" fontSize="10">{months[i]}</text>)}
      <line x1={x(month)} x2={x(month)} y1="12" y2="115" stroke="var(--sub)" strokeDasharray="3 3" />
      {scores.map((points, i) => <g key={i}>
        <polyline
          points={points.map((v, j) => x(j) + ',' + y(v)).join(' ')}
          fill="none"
          stroke={colors[i]}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx={x(month)} cy={y(points[month])} r="4" fill={colors[i]} />
      </g>)}
    </svg>
    <div className="well137 stack137">
      <div className="between137">
        <b>{months[month]}</b>
        <output>{series.map((t, i) => t.name + ' ' + scores[i][month]).join(' · ')}</output>
      </div>
      <input
        aria-label="Inspect month"
        aria-valuetext={months[month]}
        type="range"
        min="0"
        max="11"
        value={month}
        onChange={e => setMonth(+e.target.value)}
      />
    </div>
    <small>Sample search interest · January–December</small>
  </Panel>
}

const quantities = ['Volume', 'Radius', 'Height'] as const
type Quantity = typeof quantities[number]

export function CylinderCalculator() {
  const [solve, setSolve] = useState<Quantity>('Volume')
  const [fields, setFields] = useState<Record<Quantity, string>>({ Volume: '', Radius: '3', Height: '8' })
  const r = Number(fields.Radius), h = Number(fields.Height), v = Number(fields.Volume)
  const valid = quantities.every(k => k === solve || Number(fields[k]) > 0)
  const answer = solve === 'Volume' ? Math.PI * r * r * h : solve === 'Radius' ? Math.sqrt(v / (Math.PI * h)) : v / (Math.PI * r * r)
  const result = valid && Number.isFinite(answer) && answer > 0 ? String(Number(answer.toPrecision(8))) : ''
  const unit = (q: Quantity) => q === 'Volume' ? 'cm³' : 'cm'
  return <Panel
    product="Google Search"
    title="Cylinder calculator"
    icon={<Search size={20} color="#4285f4" />}
    css={`
    .g137 .cylinder137 {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:10px}
    .g137 .cylinder137 svg {width:100%;height:auto;display:block}
    .g137 .cylinder137 label {display:grid;gap:4px}
    .g137 .answer137 {font-size:clamp(18px,6cqi,32px);color:var(--blue);overflow-wrap:anywhere}
  `}
  >
    <label className="between137">Solve for<select value={solve} onChange={e => {
      setFields({ ...fields, [solve]: result })
      setSolve(e.target.value as Quantity)
    }}>
      {quantities.map(q => <option key={q}>{q}</option>)}
    </select></label>
    <div className="cylinder137">
      <svg viewBox="0 0 150 152" role="img" aria-label="Cylinder with radius r and height h">
        <path d="M22 35v78a44 14 0 0 0 88 0V35" fill="var(--tint)" stroke="var(--blue)" strokeWidth="2" />
        <ellipse cx="66" cy="35" rx="44" ry="14" fill="var(--soft)" stroke="var(--blue)" strokeWidth="2" />
        <path d="M66 35h44m12 0v78m-4 0h8m-8-78h8" stroke="var(--blue)" fill="none" />
        <g fontStyle="italic" fontFamily="Georgia,serif" fill="var(--blue)">
          <text x="85" y="31">r</text>
          <text x="129" y="80">h</text>
        </g>
      </svg>
      <div className="stack137">
        {quantities.filter(q => q !== solve).map(q => <label key={q}>{q} ({unit(q)})<input aria-label={q} type="number" step="any" value={fields[q]} onChange={e => setFields({ ...fields, [q]: e.target.value })} /></label>)}
      </div>
    </div>
    <div className="well137 stack137">
      <small>{solve} · {solve === 'Volume' ? 'V = πr²h' : solve === 'Radius' ? 'r = √(V / πh)' : 'h = V / πr²'}</small>
      <output className="answer137">{result ? result + ' ' + unit(solve) : 'Enter positive dimensions'}</output>
    </div>
  </Panel>
}

const easingPresets = [
  { name: 'Ease in', coords: [.42, 0, 1, 1] }, { name: 'Ease out', coords: [0, 0, .58, 1] },
  { name: 'Ease in-out', coords: [.42, 0, .58, 1] },
]

export function EasingEditor() {
  const [coords, setCoords] = useState([.4, 0, .2, 1])
  const [replay, setReplay] = useState(0)
  const drag = useRef<number | null>(null)
  const curve = 'cubic-bezier(' + coords.join(', ') + ')'
  function adjust(handle: number, x: number, y: number) {
    const clamp = (n: number) => Math.round(Math.max(0, Math.min(1, n)) * 100) / 100
    setCoords(previous => previous.map((v, i) => i === 2 * handle ? clamp(x) : i === 2 * handle + 1 ? clamp(y) : v))
  }
  return <Panel
    product="Chrome DevTools"
    icon={<SlidersHorizontal size={20} color="#a56de2" />}
    title="Easing editor"
    css={`
    .g137 .bezier137 {width:100%;height:170px;touch-action:none;background:var(--soft);border-radius:10px}
    .g137 .run137 {position:relative;border-bottom:2px solid var(--line);height:23px;margin-right:15px}
    .g137 .run137 i {position:absolute;width:16px;height:16px;background:var(--blue);border-radius:50%;animation-name:g137-run;animation-duration:1.2s;animation-fill-mode:both}
    @keyframes g137-run {from{left:0}to{left:100%}}
    @media(prefers-reduced-motion:reduce){.g137 .run137 i{animation-duration:.01ms}}
  `}
  >
    <svg
      className="bezier137"
      viewBox="-15 -15 130 130"
      aria-label="Bézier control points"
      onPointerMove={e => {
        if (drag.current === null) return
        const matrix = e.currentTarget.getScreenCTM()
        if (!matrix) return
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
        adjust(drag.current, p.x / 100, 1 - p.y / 100)
      }}
      onLostPointerCapture={() => { drag.current = null }}
    >
      <path d="M0 100H100V0H0Z M0 100L100 0" stroke="var(--line)" fill="none" />
      <path
        d={`M0 100 C${coords[0] * 100} ${100 - coords[1] * 100}, ${coords[2] * 100} ${100 - coords[3] * 100}, 100 0`}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="2.5"
      />
      {[0, 1].map(i => {
        const x = coords[2 * i], y = coords[2 * i + 1]
        return <g key={i}>
          <line x1={100 * i} y1={100 - 100 * i} x2={100 * x} y2={100 - 100 * y} stroke="#ad76cf" />
          <g
            tabIndex={0}
            role="button"
            aria-label={`Control point ${i + 1}, ${x}, ${y}. Use arrow keys to move.`}
            style={{ cursor: 'grab' }}
            onPointerDown={e => {
              drag.current = i
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onKeyDown={e => {
              const deltas: Record<string, number[]> = { ArrowRight: [.05, 0], ArrowLeft: [-.05, 0], ArrowUp: [0, .05], ArrowDown: [0, -.05] }
              const delta = deltas[e.key]
              if (delta) {
                e.preventDefault()
                adjust(i, x + delta[0], y + delta[1])
              }
            }}
          >
            <circle cx={x * 100} cy={100 - y * 100} r="10" fill="transparent" />
            <circle cx={x * 100} cy={100 - y * 100} r="4.7" fill="#a65ac6" stroke="var(--paper)" strokeWidth="1.5" />
          </g>
        </g>
      })}
    </svg>
    <div className="row137">
      {easingPresets.map(p => <button key={p.name} aria-pressed={String(coords) === String(p.coords)} onClick={() => setCoords(p.coords)}>
        {p.name}
      </button>)}
    </div>
    <div className="run137" aria-hidden="true">
      <i key={curve + replay} style={{ animationTimingFunction: curve }} />
    </div>
    <div className="between137">
      <code>{curve}</code>
      <button onClick={() => setReplay(replay + 1)}>Replay</button>
    </div>
  </Panel>
}

const pitchNames = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']
const noteLetters = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const naturalPitches = [0, 2, 4, 5, 7, 9, 11]

function spellChordNote(root: number, pitch: number, chordIndex: number) {
  const rootLetter = noteLetters.indexOf(pitchNames[root % 12][0])
  const letter = (rootLetter + chordIndex * 2) % 7
  const accidental = (pitch - naturalPitches[letter] + 24) % 12
  const suffix = accidental === 0 ? '' : accidental <= 2 ? '♯'.repeat(accidental) : '♭'.repeat(12 - accidental)
  return noteLetters[letter] + suffix
}

const whiteKeys = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19]

export function MusicLabChords() {
  const [root, setRoot] = useState(0)
  const [minor, setMinor] = useState(false)
  const [audioError, setAudioError] = useState('')
  const audio = useRef<AudioContext | null>(null)
  useEffect(() => () => { void audio.current?.close() }, [])
  const chord = (base: number, isMinor: boolean) =>
    [base, base + (isMinor ? 3 : 4), base + 7].map(pitch => pitch > whiteKeys[whiteKeys.length - 1] ? pitch - 12 : pitch)
  async function play(base: number, isMinor: boolean) {
    setRoot(base)
    setMinor(isMinor)
    try {
      const ctx = audio.current ??= new AudioContext()
      if (ctx.state !== 'running') await ctx.resume()
      if (ctx.state !== 'running') return
      for (const [i, n] of chord(base, isMinor).entries()) {
        const tone = ctx.createOscillator(), envelope = ctx.createGain(), start = ctx.currentTime + i * .045
        tone.type = 'triangle'
        tone.frequency.value = 261.625565 * 2 ** (n / 12)
        envelope.gain.setValueAtTime(.0001, start)
        envelope.gain.exponentialRampToValueAtTime(.09, start + .018)
        envelope.gain.exponentialRampToValueAtTime(.0001, start + .85)
        tone.connect(envelope)
        envelope.connect(ctx.destination)
        tone.onended = () => {
          tone.disconnect()
          envelope.disconnect()
        }
        tone.start(start)
        tone.stop(start + .9)
      }
      setAudioError('')
    } catch { setAudioError('Audio unavailable in this browser') }
  }
  const notes = chord(root, minor)
  const key = (n: number, black: boolean, left: number) => {
    const active = notes.includes(n)
    const style = { left: left + '%', width: (black ? 5.4 : 100 / 12) + '%', background: active ? ['#ef615c', '#eab840', '#48a9cd'][notes.indexOf(n)] : undefined }
    const name = pitchNames[n % 12]
    return <button
      key={n}
      className={black ? 'pkey137 sharp137' : 'pkey137'}
      aria-label={'Play ' + (n >= 12 ? 'high ' : '') + name}
      aria-pressed={root === n}
      style={style}
      onClick={() => void play(n, minor)}
    >
      {!black && name}
    </button>
  }
  return <Panel
    product="Chrome Music Lab"
    title="Chords"
    icon={<Music2 size={21} color="#df5845" />}
    css={`
    .g137 .keys137 {position:relative;height:145px;isolation:isolate}
    .g137 .pkey137 {position:absolute;display:flex;align-items:flex-end;justify-content:center;background:white;color:#39424d;top:0;height:100%;border:1px solid #adb6bc;border-radius:0 0 5px 5px;padding:0 0 8px}
    .g137 .pkey137.sharp137 {height:62%;z-index:1;background:#343944;border-color:#20242a}
    .g137 .tones137 {font-size:clamp(24px,8cqi,40px);font-weight:500;letter-spacing:.04em}
  `}
  >
    <div className="between137">
      <output className="tones137">{notes.map((n, i) => spellChordNote(root, n, i)).join(' · ')}</output>
      <AudioLines color="var(--sub)" aria-hidden="true" />
    </div>
    <div className="keys137">
      {whiteKeys.map((n, i) => key(n, false, i * 100 / 12))}
      {whiteKeys.flatMap((n, i) => i + 1 < whiteKeys.length && whiteKeys[i + 1] - n === 2 ? [key(n + 1, true, (i + 1) * 100 / 12 - 2.7)] : [])}
    </div>
    <div className="row137">
      {['Major', 'Minor'].map((m, i) => <button key={m} aria-pressed={minor === Boolean(i)} onClick={() => void play(root, Boolean(i))}>{m}</button>)}
    </div>
    {audioError && <small role="status">{audioError}</small>}
  </Panel>
}

const shapes = ['Sun', 'Mountain', 'Lake'] as const
type Shape = typeof shapes[number]

export function SlideOrder() {
  const [order, setOrder] = useState<Shape[]>([...shapes])
  const [selected, setSelected] = useState<Shape>('Sun')
  const index = order.indexOf(selected)
  function move(to: number) {
    const next = order.filter(s => s !== selected)
    next.splice(to, 0, selected)
    setOrder(next)
  }
  return <Panel
    product="Google Slides"
    icon={<Shapes size={22} color="#d39a00" />}
    title="Arrange objects"
    css={`
    .g137 .slide137 {width:100%;background:#faeede;border:1px solid var(--line);border-radius:4px}
    .g137 .slide137 [role=button]{cursor:pointer}
  `}
  >
    <svg className="slide137" viewBox="0 0 320 158" aria-label="Landscape slide">
      <text x="14" y="22" fill="#625747" fontSize="10" letterSpacing="3">FIELD STUDIES</text>
      {order.map(shape => <g
        key={shape}
        role="button"
        aria-pressed={selected === shape}
        aria-label={'Select ' + shape}
        tabIndex={0}
        onClick={() => setSelected(shape)}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setSelected(shape)
          }
        }}
      >
        {shape === 'Sun' ? <circle cx="169" cy="74" r="37" fill="#f6b547" /> : shape === 'Mountain' ? <path d="M37 138L125 43L218 138Z" fill="#388c70" /> : <ellipse cx="196" cy="117" rx="84" ry="22" fill="#629acc" />}
        {selected === shape && <rect
          x={shape === 'Sun' ? 132 : shape === 'Mountain' ? 37 : 112}
          y={shape === 'Sun' ? 37 : shape === 'Mountain' ? 43 : 95}
          width={shape === 'Sun' ? 74 : shape === 'Mountain' ? 181 : 168}
          height={shape === 'Sun' ? 74 : shape === 'Mountain' ? 95 : 44}
          fill="none"
          pointerEvents="none"
          stroke="#1967d2"
          strokeDasharray="3 2"
        />}
      </g>)}
    </svg>
    <label className="between137">
      <span className="row137"><Layers size={17} />Selected object</span>
      <select value={selected} onChange={e => setSelected(e.target.value as Shape)}>
        {shapes.map(s => <option key={s}>{s}</option>)}
      </select>
    </label>
    <div className="row137">
      <button disabled={index === 2} onClick={() => move(index + 1)}>Bring forward</button>
      <button disabled={index === 0} onClick={() => move(index - 1)}>Send backward</button>
    </div>
    <output>{selected} · Layer {index + 1} of 3</output>
  </Panel>
}

const columnCopy = 'From the high bridge, the old town looks like a stack of folded maps. Down at the quay the morning arrives more slowly. A boat slips past the shutters before the first café opens. By noon the steps are warm and every table faces the water.'

export function DocsColumns() {
  const [settings, setSettings] = useState({ count: 2, spacing: 0.25, line: false })
  const [draft, setDraft] = useState(settings)
  const [editing, setEditing] = useState(false)
  const style = editing ? draft : settings
  return <Panel
    product="Google Docs"
    icon={<FileText size={21} color="#4285f4" />}
    title="Column options"
    css={`
    .g137 .document137 {padding:clamp(14px,5cqi,28px);border:1px solid var(--line);box-shadow:0 1px 3px #0001}
    .g137 .document137 h3 {font:normal clamp(24px,7cqi,36px)/1.2 Georgia,serif;margin:8px 0 14px}
    .g137 .document137 p {font:14px/1.55 Georgia,serif;hyphens:auto;overflow-wrap:anywhere}
    .g137 .document137 small {letter-spacing:.15em;text-transform:uppercase}
    .g137 .colicon137 {width:38px;height:23px;display:flex;gap:3px}
    .g137 .colicon137 i {flex:1;background:repeating-linear-gradient(to bottom,currentColor 0 2px,transparent 2px 5px)}
  `}
  >
    <article className="document137">
      <small>Travel journal</small>
      <h3>A morning in Porto</h3>
      <p style={{ columnCount: style.count, columnGap: style.spacing + 'in', columnRule: style.line ? '1px solid var(--line)' : undefined }}>
        {columnCopy}
      </p>
    </article>
    {editing ? <div className="well137 stack137">
      <div className="row137">
        {[1, 2, 3].map(n => <button key={n} aria-label={n + (n === 1 ? ' column' : ' columns')} aria-pressed={draft.count === n} onClick={() => setDraft({ ...draft, count: n })}>
          <span className="colicon137">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
        </button>)}
      </div>
      <label className="between137">Spacing (inches)<select disabled={draft.count === 1} value={draft.spacing} onChange={e => setDraft({ ...draft, spacing: +e.target.value })}>
        {[.125, .25, .375, .5].map(n => <option key={n}>{n}</option>)}
      </select></label>
      <label className="choice137"><input
        type="checkbox"
        disabled={draft.count === 1}
        checked={draft.line}
        onChange={e => setDraft({ ...draft, line: e.target.checked })}
      />Line between columns</label>
      <div className="row137">
        <button onClick={() => setEditing(false)}>Cancel</button>
        <button className="primary" onClick={() => {
          setSettings(draft)
          setEditing(false)
        }}>Apply</button>
      </div>
    </div> : <div className="between137">
      <output>{settings.count} {settings.count === 1 ? 'column' : 'columns'}</output>
      <button onClick={() => {
        setDraft(settings)
        setEditing(true)
      }}>Format columns</button>
    </div>}
  </Panel>
}

const mailLabels = ['Fieldwork', 'Print', 'Travel']
const messages = [
  { sender: 'Noor Patel', subject: 'Proofs from the darkroom' },
  { sender: 'Alice Lin', subject: 'Friday walking route' },
  { sender: 'Studio North', subject: 'The contact sheets are ready' },
]

export function GmailLabels() {
  const [labels, setLabels] = useState<string[][]>([['Print'], ['Travel'], []])
  const [selected, setSelected] = useState<number[]>([0])
  const [editing, setEditing] = useState(false)
  const [changes, setChanges] = useState<Record<string, boolean>>({})
  const [filter, setFilter] = useState('')
  function apply() {
    setLabels(labels.map((list, i) => selected.includes(i) ? mailLabels.filter(l => changes[l] ?? list.includes(l)) : list))
    setEditing(false)
    setSelected([])
  }
  return <Panel
    product="Gmail"
    icon={<Mail size={21} color="#ea4335" />}
    title={filter || 'Inbox'}
    css={`
    .g137 .mailrow137 {display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);padding:9px 6px}
    .g137 .mailrow137:has(:checked){background:var(--tint)}
    .g137 .mailtext137{min-width:0;flex:1;cursor:pointer}
    .g137 .mailtag137 {font-size:11px;padding:1px 6px;border-radius:4px;background:var(--soft);color:var(--sub);margin-right:4px}
  `}
  >
    <div className="between137">
      <select
        aria-label="Mailbox label"
        disabled={editing}
        value={filter}
        onChange={e => {
          setFilter(e.target.value)
          setSelected([])
        }}
      >
        <option value="">All mail</option>
        {mailLabels.map(l => <option key={l}>{l}</option>)}
      </select>
      <button disabled={!selected.length || editing} onClick={() => {
        setChanges({})
        setEditing(true)
      }}><Tag size={16} />Label as</button>
    </div>
    {editing && <div className="well137 stack137">
      <h3>Label as</h3>
      {mailLabels.map(l => {
        const count = selected.filter(i => labels[i].includes(l)).length
        return <label key={l} className="choice137">
          <input
            type="checkbox"
            checked={changes[l] ?? count === selected.length}
            ref={el => { if (el) el.indeterminate = !(l in changes) && count > 0 && count < selected.length }}
            onChange={e => setChanges({ ...changes, [l]: e.target.checked })}
          />
          {l}
        </label>
      })}
      <div className="row137">
        <button onClick={() => setEditing(false)}>Cancel</button>
        <button className="primary" onClick={apply}>Apply</button>
      </div>
    </div>}
    <div>
      {messages.map((m, i) => (!filter || labels[i].includes(filter)) && <label key={m.sender} className="mailrow137">
        <input
          type="checkbox"
          aria-label={'Select ' + m.subject}
          checked={selected.includes(i)}
          disabled={editing}
          onChange={e => setSelected(e.target.checked ? [...selected, i] : selected.filter(s => s !== i))}
        />
        <span className="mailtext137">
          <strong>{m.sender}</strong>
          <br />
          {m.subject}
          <span>{labels[i].map(l => <span key={l} className="mailtag137">{l}</span>)}</span>
        </span>
      </label>)}
      {filter && !labels.some(list => list.includes(filter)) && <p>No conversations with this label.</p>}
    </div>
  </Panel>
}

const cities = [
  { city: 'San Francisco', zone: 'America/Los_Angeles' }, { city: 'London', zone: 'Europe/London' },
  { city: 'Tokyo', zone: 'Asia/Tokyo' }, { city: 'New Delhi', zone: 'Asia/Kolkata' }, { city: 'Sydney', zone: 'Australia/Sydney' },
]
const calendarSlots = [{ name: 'Morning stand-up', time: '2025-07-15T16:00:00Z' }, { name: 'Design review', time: '2025-07-15T22:30:00Z' }]

export function CalendarWorldClock() {
  const [slot, setSlot] = useState(0)
  const [zones, setZones] = useState([0, 1, 2])
  const instant = new Date(calendarSlots[slot].time)
  return <Panel
    product="Google Calendar"
    icon={<CalendarDays size={21} color="#4285f4" />}
    title="World clock"
    css={`
    .g137 .clockrow137 {display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:9px;border-bottom:1px solid var(--line)}
    .g137 .clockrow137 output {font-size:18px;text-align:right}
    .g137 .zone137 {display:block;font-size:11px;color:var(--sub)}
  `}
  >
    <div className="well137 stack137">
      <small>Tuesday, July 15 · San Francisco</small>
      <select aria-label="Calendar event" value={slot} onChange={e => setSlot(+e.target.value)}>
        {calendarSlots.map((s, i) => <option key={s.name} value={i}>{i === 0 ? '9:00 AM' : '3:30 PM'} · {s.name}</option>)}
      </select>
    </div>
    <div>
      {zones.map(i => {
        const { city, zone } = cities[i]
        const time = instant.toLocaleTimeString('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' })
        const day = instant.toLocaleDateString('en-US', { timeZone: zone, weekday: 'short', month: 'short', day: 'numeric' })
        return <div className="clockrow137" key={city}>
          <Globe2 size={18} color="var(--sub)" />
          <span>{city}<small className="zone137">{day}</small></span>
          <output>{time}</output>
          <button className="icon137" aria-label={'Remove ' + city} onClick={() => setZones(zones.filter(n => n !== i))}>
            <X size={15} />
          </button>
        </div>
      })}
    </div>
    {zones.length < cities.length && <select aria-label="Add time zone" value="" onChange={e => setZones([...zones, +e.target.value])}>
      <option value="" disabled>Add time zone</option>
      {cities.map((c, i) => !zones.includes(i) && <option value={i} key={c.zone}>{c.city}</option>)}
    </select>}
  </Panel>
}

const markets = ['Porto', 'Lisbon', 'Faro']
const editions = [
  { name: 'River walk', runs: [38, 22, 14] }, { name: 'Night market', runs: [18, 32, 12] }, { name: 'Tile atlas', runs: [26, 16, 8] },
]

export function SheetsSlicer() {
  const [selected, setSelected] = useState([...markets])
  const [draft, setDraft] = useState([...markets])
  const [editing, setEditing] = useState(false)
  const totals = editions.map(e => e.runs.reduce((sum, n, i) => sum + (selected.includes(markets[i]) ? n : 0), 0))
  const max = Math.max(...editions.map(e => e.runs.reduce((a, b) => a + b)))
  return <Panel
    product="Google Sheets"
    title="Print sales by edition"
    icon={<Table2 size={21} color="#188038" />}
    css={`
    .g137 .slicer137 {justify-self:start;background:light-dark(#e6f4ea,#233d31);color:var(--green);border:1px solid var(--green);border-radius:7px}
    .g137 .chart137 {border:1px solid var(--line);border-radius:5px;padding:16px;display:grid;gap:12px}
    .g137 .bartrack137 {height:13px;border-left:1px solid var(--line);background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),var(--line) calc(25% - 1px) 25%)}
    .g137 .bartrack137 i {display:block;height:100%;background:#4285f4;transition:width .18s}
    .g137 .sales137 {border-collapse:collapse;width:100%;font-size:13px}.g137 .sales137 :is(th,td){text-align:left;border:1px solid var(--line);padding:5px 8px}.g137 .sales137 th{background:var(--soft)}
  `}
  >
    <button className="slicer137" aria-expanded={editing} onClick={() => {
      setDraft([...selected])
      setEditing(!editing)
    }}><Filter size={16} />Market · {selected.length === 3 ? 'All' : selected.length === 1 ? selected[0] : selected.length + ' selected'}<ChevronDown size={16} /></button>
    {editing && <div className="well137 stack137">
      <h3>Filter by values</h3>
      {markets.map(m => <label className="choice137" key={m}>
        <input
          type="checkbox"
          checked={draft.includes(m)}
          onChange={e => setDraft(e.target.checked ? [...draft, m] : draft.filter(v => v !== m))}
        />
        {m}
      </label>)}
      <div className="row137">
        <button onClick={() => setEditing(false)}>Cancel</button>
        <button className="primary" onClick={() => {
          setSelected(draft)
          setEditing(false)
        }}>OK</button>
      </div>
    </div>}
    <div className="chart137">
      {editions.map((e, i) => <div key={e.name}>
        <div className="between137">{e.name}<output>{totals[i]}</output></div>
        <div className="bartrack137"><i style={{ width: totals[i] / max * 100 + '%' }} /></div>
      </div>)}
    </div>
    <table className="sales137">
      <thead><tr><th>Market</th><th>Copies sold</th></tr></thead>
      <tbody>
        {markets.map((m, i) => selected.includes(m) && <tr key={m}><td>{m}</td><td>{editions.reduce((sum, e) => sum + e.runs[i], 0)}</td></tr>)}
      </tbody>
      <tfoot><tr><th>Grand total</th><td><output>{totals.reduce((a, b) => a + b)}</output></td></tr></tfoot>
    </table>
  </Panel>
}

const photos = [
  { name: 'Tiled facade', src: portoFacadeCover }, { name: 'Riverside', src: portoRiverCover }, { name: 'Dining room', src: portoDiningCover },
]
const collageLayouts = ['Left feature', 'Top feature', 'Triptych']

export function PhotosCollage() {
  const [order, setOrder] = useState([1, 0, 2])
  const [layout, setLayout] = useState(0)
  const [active, setActive] = useState(0)
  const [saved, setSaved] = useState(false)
  function swap(target: number) {
    const next = [...order]
      ;
    [next[active], next[target]] = [next[target], next[active]]
    setOrder(next)
    setActive(target)
  }
  return <Panel
    product="Google Photos"
    title={saved ? 'Saved collage' : 'Collage editor'}
    icon={<ImageIcon size={21} color="#4285f4" />}
    css={`
    .g137 .collage137,.g137 .template137 {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:3px}
    .g137 .collage137 {background:var(--paper);aspect-ratio:1.65}
    .g137 [data-layout="0"]>:first-child{grid-row:span 2}
    .g137 [data-layout="1"]>:first-child{grid-column:span 2}
    .g137 [data-layout="2"]{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:minmax(0,1fr)}
    .g137 .collage137 button,.g137 .collage137 img {width:100%;height:100%;min-height:0;min-width:0;display:block;border-radius:0;padding:0;object-fit:cover}
    .g137 .collage137 button {position:relative}
    .g137 .collage137 button[aria-pressed=true]::after {content:'';position:absolute;inset:2px;border:3px solid #8ab4f8;pointer-events:none}
    .g137 .template137 {width:35px;height:25px;gap:2px}
    .g137 .template137 i {background:currentColor;border-radius:2px}
  `}
  >
    <div className="collage137" data-layout={layout}>
      {order.map((photo, i) => saved ? <img key={photo} src={photos[photo].src} alt={photos[photo].name} /> : <button
        key={photo}
        aria-label={'Select ' + photos[photo].name}
        aria-pressed={active === i}
        onClick={() => setActive(i)}
        draggable
        onDragStart={e => {
          setActive(i)
          e.dataTransfer.setData('text/plain', String(i))
        }}
        onDragOver={e => e.preventDefault()}
        onDrop={e => {
          e.preventDefault()
          if (e.dataTransfer.getData('text/plain') === String(active)) swap(i)
        }}
      >
        <img draggable={false} src={photos[photo].src} alt="" />
      </button>)}
    </div>
    {saved ? <div className="between137">
      <span className="row137"><Check size={17} />Collage saved</span>
      <button onClick={() => setSaved(false)}>Edit collage</button>
    </div> : <>
      <div className="between137">
        <div className="row137">
          {collageLayouts.map((l, i) => <button key={l} aria-label={l} aria-pressed={i === layout} onClick={() => setLayout(i)}>
            <span className="template137" data-layout={i}><i /><i /><i /></span>
          </button>)}
        </div>
        <button className="primary" onClick={() => setSaved(true)}>Save</button>
      </div>
      <label className="between137">Swap {photos[order[active]].name.toLowerCase()} with<select aria-label="Swap photo with" value="" onChange={e => swap(+e.target.value)}>
        <option value="" disabled>Choose photo</option>
        {order.map((p, i) => i !== active && <option key={p} value={i}>{photos[p].name}</option>)}
      </select></label>
    </>}
  </Panel>
}
