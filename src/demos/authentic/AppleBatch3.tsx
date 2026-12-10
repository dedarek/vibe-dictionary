import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  ArrowDown, ArrowDownUp, ArrowUp, AudioLines, Bike, Camera, Check,
  ChevronRight, CircleEllipsis, Coffee, Delete, LampDesk, Lightbulb,
  ListMusic, Menu, Moon, Plane, Scissors, Sun,
} from 'lucide-react'
import { portoFacadeSmall } from '../../data/studioImages'

const systemStyles = `
.a3 { color-scheme: light; --paper: light-dark(#fff,#1c1c1e); --group: light-dark(#f2f2f7,#2c2c2e); --ink: light-dark(#1d1d1f,#f5f5f7); --sub: light-dark(#636366,#aeaeb2); --line: light-dark(#d8d8de,#444448); --blue: light-dark(#0069d1,#69aeff); --red: light-dark(#c72e26,#ff6961); --orange: light-dark(#a95400,#ffab36); width: 100%; min-width: 0; box-sizing: border-box; container-type: inline-size; border-radius: 18px; background: var(--paper); color: var(--ink); box-shadow: 0 0 0 1px light-dark(#00000014,#ffffff21),0 3px 12px #0000000d; font: 400 15px/1.35 -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif; letter-spacing: -.018em; text-align: start }
.dark .a3,[data-theme=dark] .a3 { color-scheme: dark }
.a3 *,.a3 *::after,.a3 *::before { box-sizing: border-box }
.a3 :where(p,h2,h3,figure) { margin: 0 }
.a3 h2 { font-size: clamp(23px,7cqi,32px); letter-spacing: -.048em; line-height: 1.12; font-weight: 720 }
.a3 h3 { font-size: 16px; font-weight: 650 }
.a3 :where(button,input,select) { font: inherit; color: inherit; min-width: 0; max-width: 100%; letter-spacing: inherit }
.a3 button { background: none; border: 0; padding: 0; cursor: pointer }
.a3 button:disabled { opacity: .38; cursor: default }
.a3 :focus-visible { outline: 3px solid var(--blue); outline-offset: 2px }
.a3 .pad { padding: clamp(14px,4.5cqi,25px) }
.a3 .stack { display: grid; grid-template-columns: minmax(0,1fr); gap: 14px }
.a3 .row,.a3 .spread { display: flex; align-items: center; gap: 8px }
.a3 .spread { justify-content: space-between }
.a3 .sub,.a3 small { color: var(--sub) }
.a3 small { font-size: 12px }
.a3 .action { color: var(--blue); font-weight: 600; min-height: 44px }
.a3 .icon { display: inline-grid; place-items: center; width: 44px; height: 44px }
.a3 .number { font-variant-numeric: tabular-nums }
.a3 .range { width: 100%; min-height: 36px; margin: 0; accent-color: var(--blue) }
.a3 .inset { padding: 0 13px; border-radius: 13px; background: var(--group) }
.a3 .item { width: 100%; min-height: 44px; text-align: start }
.a3 .item+.item { border-top: 1px solid var(--line) }
.a3 .switch { width: 49px; height: 30px; border-radius: 20px; background: var(--line); padding: 3px; display: flex; align-items: center; flex: none }
.a3 .switch[aria-checked=true] { background: #34c759; justify-content: flex-end }
.a3 .switch i { width: 24px; height: 24px; border-radius: 100%; background: white; box-shadow: 0 1px 3px #0003 }
.a3 svg { flex-shrink: 0 }
.a3 .quiet-label { font-size: 13px; color: var(--sub); font-weight: 550 }
@media(prefers-reduced-motion:reduce) {.a3 *{ scroll-behavior: auto!important; transition: none!important} }
`

function AppleSurface({ name, styles, children }: { name: string; styles: string; children: ReactNode }) {
  return <section lang="en" aria-label={name} className="a3 w-full">
    <style href="apple-batch-three-system" precedence="study-family">{systemStyles}</style>
    <style href={'apple-three-' + name.replaceAll(' ', '-')} precedence="study-family">{styles}</style>
    {children}
  </section>
}

export function CompassBearing() {
  const [heading, setHeading] = useState(42)
  const [bearing, setBearing] = useState<number | null>(null)
  const offset = bearing === null ? 0 : ((bearing - heading + 540) % 360) - 180
  const radians = offset * Math.PI / 180
  const direction = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(heading / 45) % 8]
  return <AppleSurface
    name="Compass"
    styles={`
    .a3 .compass { display: grid; justify-items: center; text-align: center; gap: 6px }
    .a3 .dial { width: min(64%,210px); border-radius: 50% }
    .a3 .dial svg { width: 100%; display: block }
    .a3 .reading { font-size: clamp(30px,10cqi,50px); font-weight: 300; line-height: 1.12 }
    .a3 .heading { width: 100%; margin-top: 5px }
  `}
  >
    <div className="pad compass">
      <button
        className="dial"
        aria-label={bearing === null ? 'Lock bearing' : 'Unlock bearing'}
        aria-pressed={bearing !== null}
        onClick={() => setBearing(bearing === null ? heading : null)}
      >
        <svg viewBox="-12 -12 244 244" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => {
            const degrees = index * 30
            const angle = (degrees - heading) * Math.PI / 180
            return <text
              key={degrees}
              x={110 + 112 * Math.sin(angle)}
              y={113 - 112 * Math.cos(angle)}
              fontSize="8"
              textAnchor="middle"
              fill="var(--sub)"
            >
              {degrees}
            </text>
          })}
          {offset !== 0 && <path
            d={`M110 110 L110 16 A94 94 0 0 ${offset > 0 ? 1 : 0} ${110 + 94 * Math.sin(radians)} ${110 - 94 * Math.cos(radians)} Z`}
            fill="#ff453a"
            opacity=".4"
          />}
          <g transform={`rotate(${-heading} 110 110)`}>
            {Array.from({ length: 120 }, (_, i) =>
              <line
                key={i}
                x1="110"
                y1="17"
                x2="110"
                y2={i % 10 === 0 ? 30 : 24}
                stroke="currentColor"
                opacity={i % 5 === 0 ? 1 : .52}
                transform={`rotate(${i * 3} 110 110)`}
              />)}
            <path d="m110 9 -4 6 h8Z" fill="#ff3b30" />
            {['N', 'E', 'S', 'W'].map((d, i) => <g key={d} transform={`rotate(${90 * i} 110 110)`}>
              <text x="110" y="51" fill="currentColor" fontSize="18" textAnchor="middle">{d}</text>
            </g>)}
          </g>
          <path d="M110 4v30" stroke="currentColor" strokeWidth="3" />
          <path d="M77 110h66m-33-33v66" stroke="currentColor" opacity=".36" />
          <circle cx="110" cy="110" r="11" fill="none" stroke="currentColor" opacity=".35" />
        </svg>
      </button>
      <output className="reading number">{heading}° {direction}</output>
      <small>
        {bearing === null ? 'Cupertino, CA' : `Bearing ${bearing}° · ${Math.abs(offset)}° off course`}
      </small>
      <label className="heading quiet-label">Heading<input className="range" type="range" min="0" max="359" value={heading} onChange={e => setHeading(+e.target.value)} /></label>
    </div>
  </AppleSurface>
}

const lengths = [{ unit: 'mi', meters: 1609.344 }, { unit: 'km', meters: 1000 }, { unit: 'm', meters: 1 }, { unit: 'ft', meters: .3048 }]

export function CalculatorConvert() {
  const [source, setSource] = useState(0)
  const [target, setTarget] = useState(1)
  const [value, setValue] = useState('5')
  const result = Number(value) * lengths[source].meters / lengths[target].meters
  const formatted = result.toLocaleString('en-US', { useGrouping: false, maximumSignificantDigits: 9 })
  function keypress(key: string) {
    setValue(old => {
      if (key === 'AC') return '0'
      if (key === '⌫') return old.slice(0, -1) || '0'
      if (key === '.') return old.includes('.') ? old : old + '.'
      return old === '0' ? key : old.length < 10 ? old + key : old
    })
  }
  function units(label: string, current: number, select: (i: number) => void) {
    return <select aria-label={label} value={current} onChange={e => select(+e.target.value)}>
      {lengths.map((l, i) => <option key={l.unit} value={i}>{l.unit}</option>)}
    </select>
  }
  return <AppleSurface
    name="Calculator Convert"
    styles={`
    .a3 .calc { background: light-dark(#f4f4f4,#101010); border-radius: inherit }
    .a3 .calc-output { display: grid; gap: 3px; font-size: clamp(22px,6.5cqi,37px); font-weight: 350; min-width: 0 }
    .a3 .calc-display { display: flex; align-items: center; gap: 7px; justify-content: flex-end }
    .a3 .calc-display output { overflow-wrap: anywhere; min-width: 0 }
    .a3 .calc select { font-size: 16px; background: var(--paper); border: none; border-radius: 18px; padding: 6px; color: var(--orange) }
    .a3 .calc-keys { display: grid; grid-template-columns: repeat(4,1fr); gap: 6px }
    .a3 .calc-keys button { border-radius: 30px; min-height: 44px; background: light-dark(#e1e1e3,#343436); font-size: 21px }
    .a3 .calc-keys .calc-tool { background: light-dark(#d2d2d4,#545456); font-size: 17px }
    .a3 .calc-keys .calc-swap { grid-row: span 2; background: #ff9f0a; color: #15100a }
    .a3 .calc-keys .wide { grid-column: span 2 }
  `}
  >
    <div className="pad stack calc">
      <div className="calc-output number">
        <div className="calc-display"><output>{value}</output>{units('From unit', source, setSource)}</div>
        <div className="calc-display sub">
          <output aria-label="Converted length">{formatted}</output>
          {units('To unit', target, setTarget)}
        </div>
      </div>
      <div className="calc-keys">
        {['7', '8', '9', 'AC', '4', '5', '6', '⌫', '1', '2', '3', 'swap', '0', '.'].map(k =>
          k === 'swap' ? <button
            key={k}
            className="calc-swap"
            aria-label="Swap units"
            onClick={() => {
              setSource(target)
              setTarget(source)
              setValue(formatted)
            }}
          >
            <ArrowDownUp size={21} />
          </button> :
            <button
              key={k}
              className={k === '0' ? 'wide' : k === 'AC' || k === '⌫' ? 'calc-tool' : ''}
              aria-label={k === '⌫' ? 'Delete digit' : k}
              onClick={() => keypress(k)}
            >
              {k === '⌫' ? <Delete size={20} /> : k}
            </button>
        )}
      </div>
    </div>
  </AppleSurface>
}

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
function repeatLabel(days: number[]) {
  if (!days.length) return 'Never'
  if (days.length === 7) return 'Every day'
  if (days.length === 5 && !days.includes(0) && !days.includes(6)) return 'Weekdays'
  if (days.length === 2 && days.includes(0) && days.includes(6)) return 'Weekends'
  return weekdays.filter((_, i) => days.includes(i)).map(d => d.slice(0, 3)).join(', ')
}
export function AlarmRepeat() {
  const [alarm, setAlarm] = useState({ time: '07:30', days: [1, 2, 3, 4, 5] })
  const [draft, setDraft] = useState(alarm)
  const [screen, setScreen] = useState<'list' | 'edit' | 'repeat'>('list')
  const [enabled, setEnabled] = useState(true)
  const [hour, minute] = alarm.time.split(':').map(Number)
  return <AppleSurface
    name="Clock Alarms"
    styles={`
    .a3 .alarm-row { border-block: 1px solid var(--line); padding-block: 12px }
    .a3 .alarm-time { font-size: clamp(36px,14cqi,64px); font-weight: 250; line-height: 1.1 }
    .a3 .alarm-time span { font-size: .45em }
    .a3 .alarm-row button:first-child { text-align: left }
    .a3 .alarm-editor .action,.a3 .day-check { color: var(--orange) }
    .a3 .alarm-editor input { color: var(--ink); background: var(--group); border: 0; border-radius: 10px; padding: 8px; font-size: 28px; text-align: center; justify-self: center }
  `}
  >
    {screen === 'list' ? <div className="pad stack">
      <h2>Alarms</h2>
      <div className="spread alarm-row">
        <button aria-label="Edit alarm" onClick={() => {
          setDraft(alarm)
          setScreen('edit')
        }}>
          <div className="alarm-time number" style={{ opacity: enabled ? 1 : .5 }}>{hour % 12 || 12}:{String(minute).padStart(2, '0')}<span>{hour < 12 ? 'AM' : 'PM'}</span></div>
          <small>Alarm · {repeatLabel(alarm.days)}</small>
        </button>
        <button
          role="switch"
          aria-label="Alarm enabled"
          aria-checked={enabled}
          className="switch"
          onClick={() => setEnabled(!enabled)}
        >
          <i />
        </button>
      </div>
    </div> : <div className="pad stack alarm-editor">
      {screen === 'edit' ? <>
        <header className="spread">
          <button className="action" onClick={() => setScreen('list')}>Cancel</button>
          <h3>Edit Alarm</h3>
          <button className="action" disabled={!draft.time} onClick={() => {
            setAlarm(draft)
            setEnabled(true)
            setScreen('list')
          }}>Save</button>
        </header>
        <input type="time" aria-label="Alarm time" value={draft.time} onChange={e => setDraft({ ...draft, time: e.target.value })} />
        <div className="inset">
          <button className="spread item" onClick={() => setScreen('repeat')}>Repeat<span className="row sub">{repeatLabel(draft.days)}<ChevronRight size={15} /></span></button>
        </div>
      </> : <>
        <header className="spread">
          <h3>Repeat</h3>
          <button className="action" onClick={() => setScreen('edit')}>Done</button>
        </header>
        <div className="inset">
          {weekdays.map((day, i) =>
            <button
              key={day}
              className="item spread"
              aria-pressed={draft.days.includes(i)}
              onClick={() => setDraft({ ...draft, days: draft.days.includes(i) ? draft.days.filter(n => n !== i) : [...draft.days, i] })}
            >Every {day}{draft.days.includes(i) && <Check className="day-check" size={18} />}</button>)}
        </div>
      </>}
    </div>}
  </AppleSurface>
}

const juneEvents = [
  { day: 3, time: '9:00 AM', name: 'Studio visit', color: '#ff9500' },
  { day: 10, time: '8:30 AM', name: 'Ferry to Sausalito', color: '#34aadc' },
  { day: 10, time: '12:15 PM', name: 'Lunch with Sam', color: '#af52de' },
  { day: 12, time: '6:00 PM', name: 'Gallery opening', color: '#ff9500' },
  { day: 17, time: '9:00 AM', name: 'Studio visit', color: '#ff9500' },
  { day: 21, time: '11:00 AM', name: 'Family brunch', color: '#af52de' },
  { day: 26, time: '4:30 PM', name: 'Coastal walk', color: '#34aadc' },
]
export function CalendarMonthList() {
  const [day, setDay] = useState(10)
  const events = juneEvents.filter(event => event.day === day)
  return <AppleSurface
    name="Calendar Month List"
    styles={`
    .a3 .month { display: grid; grid-template-columns: repeat(7,minmax(0,1fr)); text-align: center }
    .a3 .month small { font-weight: 600 }
    .a3 .date { position: relative; min-height: 44px; display: grid; place-items: center; font-variant-numeric: tabular-nums }
    .a3 .date span { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 100% }
    .a3 .date[aria-pressed=true] span { background: var(--red); color: white }
    .a3 .date i { width: 4px; height: 4px; border-radius: 50%; position: absolute; bottom: 1px; background: var(--sub) }
    .a3 .agenda { border-top: 1px solid var(--line); padding-top: 12px }
    .a3 .agenda p { padding: 6px 0 6px 10px; border-left: 3px solid; border-radius: 2px; margin-top: 6px }
    .a3 .agenda time { display: block; font-size: 12px; color: var(--sub) }
  `}
  >
    <div className="pad stack">
      <header className="spread"><h2>June</h2><span className="sub">2026</span></header>
      <div className="month" role="group" aria-label="June 2026">
        {weekdays.map(d => <small key={d} aria-label={d}>{d[0]}</small>)}
        <span />
        {Array.from({ length: 30 }, (_, i) => i + 1).map(n => <button className="date" key={n} aria-label={'June ' + n} aria-pressed={day === n} onClick={() => setDay(n)}>
          <span>{n}</span>
          {juneEvents.some(e => e.day === n) && <i />}
        </button>)}
      </div>
      <div className="agenda" aria-live="polite">
        <h3>{weekdays[day % 7]}, June {day}</h3>
        {events.length ? events.map(e => <p key={e.name} style={{ borderColor: e.color }}>{e.name}<time>{e.time}</time></p>) : <small>No Events</small>}
      </div>
    </div>
  </AppleSurface>
}

export function PreviewAdjustSize() {
  const [size, setSize] = useState({ width: 128, height: 110 })
  const [draft, setDraft] = useState({ width: '128', height: '110' })
  const [locked, setLocked] = useState(true)
  const [editing, setEditing] = useState(false)
  const [ratio, setRatio] = useState(128 / 110)
  function update(axis: 'width' | 'height', value: string) {
    const next = { ...draft, [axis]: value }
    if (locked && Number(value) > 0) {
      if (axis === 'width') next.height = String(Math.max(1, Math.round(+value / ratio)))
      else next.width = String(Math.max(1, Math.round(+value * ratio)))
    }
    setDraft(next)
  }
  const valid = [draft.width, draft.height].every(v => Number.isInteger(+v) && +v >= 1 && +v <= 4096)
  return <AppleSurface
    name="Preview Adjust Size"
    styles={`
    .a3 .mac-title { padding: 8px 13px; border-bottom: 1px solid var(--line); background: var(--group); border-radius: 18px 18px 0 0; font-size: 13px }
    .a3 .lights { display: flex; gap: 4px }
    .a3 .lights i { border-radius: 50%; width: 10px; height: 10px; background: #ff5f57 }
    .a3 .lights i:nth-child(2) { background: #febc2e }
    .a3 .lights i:last-child { background: #28c840 }
    .a3 .image-desk { display: grid; place-items: center; height: 146px; background: repeating-conic-gradient(var(--group) 0 25%,var(--paper) 0 50%) 0 0/14px 14px; border-radius: 6px }
    .a3 .image-desk img { display: block; max-width: 100%; max-height: 132px; object-fit: fill; box-shadow: 0 2px 7px #0003 }
    .a3 .dim-row { display: grid; grid-template-columns: 4.2em minmax(0,1fr) 3em; align-items: center; gap: 8px }
    .a3 .dim-row input { width: 100%; padding: 6px 8px; border: 1px solid var(--line); background: var(--paper); border-radius: 6px }
    .a3 .mac-apply { background: var(--blue); color: var(--paper); padding: 6px 22px; border-radius: 7px; font-weight: 600 }
  `}
  >
    <header className="mac-title spread">
      <span className="lights" aria-hidden="true"><i /><i /><i /></span>
      <b>Facade.webp</b>
      <span>Preview</span>
    </header>
    <div className="pad stack">
      {editing ? <>
        <h3>Image Dimensions</h3>
        {(['width', 'height'] as const).map(axis => <label key={axis} className="dim-row">
          <span>{axis === 'width' ? 'Width' : 'Height'}</span>
          <input type="number" min="1" max="4096" value={draft[axis]} onChange={e => update(axis, e.target.value)} />
          <small>pixels</small>
        </label>)}
        <label className="row"><input
          type="checkbox"
          checked={locked}
          onChange={e => {
            if (e.target.checked && valid) setRatio(+draft.width / +draft.height)
            setLocked(e.target.checked)
          }}
        />Scale proportionally</label>
        {!valid && <small role="alert">Enter dimensions from 1 to 4,096 pixels.</small>}
        <div className="spread">
          <button className="action" onClick={() => setEditing(false)}>Cancel</button>
          <button
            className="mac-apply"
            disabled={!valid}
            onClick={() => {
              setSize({ width: +draft.width, height: +draft.height })
              setEditing(false)
            }}
          >OK</button>
        </div>
      </> : <>
        <figure className="image-desk">
          <img
            src={portoFacadeSmall}
            alt="Tiled facade in Porto"
            style={{ width: Math.min(size.width, 132 * size.width / size.height) + 'px', aspectRatio: size.width + '/' + size.height, height: 'auto', objectFit: 'fill' }}
            width={size.width}
            height={size.height}
          />
        </figure>
        <div className="spread">
          <small className="number">{size.width} × {size.height} pixels</small>
          <button
            className="action"
            onClick={() => {
              setDraft({ width: String(size.width), height: String(size.height) })
              setRatio(size.width / size.height)
              setEditing(true)
            }}
          >Adjust Size…</button>
        </div>
      </>}
    </div>
  </AppleSurface>
}

const shortcutColors = [
  { name: 'Coral', color: '#b83c49' }, { name: 'Orange', color: '#a94e15' }, { name: 'Green', color: '#297350' },
  { name: 'Teal', color: '#147b86' }, { name: 'Blue', color: '#3968b2' }, { name: 'Violet', color: '#7953aa' },
]
const shortcutGlyphs = [{ name: 'Sun', Icon: Sun }, { name: 'Coffee', Icon: Coffee }, { name: 'Bicycle', Icon: Bike }, { name: 'Camera', Icon: Camera }, { name: 'Plane', Icon: Plane }, { name: 'Moon', Icon: Moon }]

export function ShortcutIcon() {
  const [saved, setSaved] = useState({ color: 3, glyph: 0 })
  const [draft, setDraft] = useState(saved)
  const [editing, setEditing] = useState(false)
  const shown = editing ? draft : saved
  const { Icon } = shortcutGlyphs[shown.glyph]
  return <AppleSurface
    name="Shortcuts Icon"
    styles={`
    .a3 .shortcut-tile { display: grid; align-content: space-between; gap: 28px; padding: 16px; border-radius: 17px; color: #fff; font-size: 19px; box-shadow: inset 0 1px 2px #ffffff38 }
    .a3 .shortcut-tile button { color: white }
    .a3 .shortcut-options { display: grid; grid-template-columns: repeat(6,minmax(0,1fr)); gap: 3px }
    .a3 .shortcut-options button { height: 44px; display: grid; place-items: center; border-radius: 10px }
    .a3 .shortcut-options i { display: grid; place-items: center; width: 27px; height: 27px; border-radius: 100%; color: white }
    .a3 .glyphs button[aria-pressed=true] { background: var(--group); color: var(--blue) }
  `}
  >
    <div className="pad stack">
      <header className="spread">
        <h2>{editing ? 'Choose Icon' : 'Shortcuts'}</h2>
        {editing && <button className="action" onClick={() => {
          setSaved(draft)
          setEditing(false)
        }}>Done</button>}
      </header>
      <div className="shortcut-tile" style={{ background: shortcutColors[shown.color].color }}>
        <div className="spread">
          <Icon size={29} />
          {!editing && <button className="icon" aria-label="Edit shortcut icon" onClick={() => {
            setDraft(saved)
            setEditing(true)
          }}>
            <CircleEllipsis size={24} />
          </button>}
        </div>
        <b>Morning Walk</b>
      </div>
      {editing && <>
        <div role="group" aria-label="Icon color" className="shortcut-options">
          {shortcutColors.map((c, i) => <button key={c.name} aria-label={c.name} aria-pressed={draft.color === i} onClick={() => setDraft({ ...draft, color: i })}>
            <i style={{ background: c.color }}>{draft.color === i && <Check size={16} />}</i>
          </button>)}
        </div>
        <div role="group" aria-label="Glyph" className="shortcut-options glyphs">
          {shortcutGlyphs.map(({ name, Icon: Glyph }, i) => <button key={name} aria-label={name} aria-pressed={draft.glyph === i} onClick={() => setDraft({ ...draft, glyph: i })}>
            <Glyph size={23} />
          </button>)}
        </div>
      </>}
    </div>
  </AppleSurface>
}

const tapbacks = [{ name: 'Love', mark: '❤️' }, { name: 'Like', mark: '👍' }, { name: 'Dislike', mark: '👎' }, { name: 'Laugh', mark: '😂' }, { name: 'Emphasize', mark: '‼️' }, { name: 'Question', mark: '❓' }]
const messages = ['Are you near the ferry?', 'Just grabbed the window seats.', 'See you on deck!']
export function MessagesTapback() {
  const [active, setActive] = useState<number | null>(null)
  const [reactions, setReactions] = useState<Record<number, string>>({ 2: 'Like' })
  const bubbleRefs = useRef<(HTMLButtonElement | null)[]>([])
  function close(index: number) {
    setActive(null)
    bubbleRefs.current[index]?.focus()
  }
  return <AppleSurface
    name="Messages Tapbacks"
    styles={`
    .a3 .contact { display: grid; justify-items: center; gap: 4px; font-size: 13px }
    .a3 .contact i { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #687a92; color: white; font-weight: 600; font-style: normal }
    .a3 .chat { display: flex; flex-direction: column; align-items: flex-start; gap: 14px }
    .a3 .message { position: relative; max-width: 90%; align-self: flex-start }
    .a3 .message.mine { align-self: flex-end }
    .a3 .bubble { border-radius: 18px 18px 18px 5px; background: var(--group); padding: 10px 14px; text-align: left }
    .a3 .mine .bubble { color: white; background: #0072d9; border-radius: 18px 18px 5px 18px }
    .a3 .reaction { position: absolute; right: -7px; top: -13px; background: var(--group); border: 2px solid var(--paper); border-radius: 15px; padding: 1px 4px; font-size: 13px }
    .a3 .tap-palette { display: flex; width: min(248px,75cqi); max-width: 100%; margin-top: 6px; border-radius: 30px; background: var(--group); box-shadow: 0 2px 8px #0002; padding: 3px }
    .a3 .tap-palette button { flex: 1; min-width: 0; min-height: 43px; font-size: 20px; border-radius: 100% }
    .a3 .tap-palette button[aria-pressed=true] { background: var(--blue) }
  `}
  >
    <div className="pad stack" onKeyDown={e => { if (e.key === 'Escape' && active !== null) close(active) }}>
      <header className="contact"><i>ML</i><b>Maya</b></header>
      <div className="chat">
        {messages.map((msg, i) => <div key={msg} className={'message' + (i === 1 ? ' mine' : '')}>
          <button
            ref={el => { bubbleRefs.current[i] = el }}
            className="bubble"
            aria-label={'React to: ' + msg}
            aria-expanded={active === i}
            onContextMenu={event => {
              event.preventDefault()
              setActive(i)
            }}
            onClick={() => setActive(i)}
          >
            {msg}
          </button>
          {reactions[i] && <button className="reaction" aria-label={'Change ' + reactions[i] + ' Tapback'} onClick={() => setActive(i)}>
            {tapbacks.find(r => r.name === reactions[i])?.mark}
          </button>}
          {active === i && <div className="tap-palette" role="group" aria-label={'React to ' + msg}>
            {tapbacks.map(reaction => <button
              key={reaction.name}
              aria-label={reaction.name}
              aria-pressed={reactions[i] === reaction.name}
              onClick={() => {
                setReactions({ ...reactions, [i]: reactions[i] === reaction.name ? '' : reaction.name })
                close(i)
              }}
            >
              {reaction.mark}
            </button>)}
          </div>}
        </div>)}
      </div>
    </div>
  </AppleSurface>
}

function timecode(value: number) { return '0:' + String(value).padStart(2, '0') }
const memoPeaks = Array.from({ length: 144 }, (_, i) => .08 + .92 * Math.abs(Math.sin(i * 2.3) * Math.cos(i * .73)) * (.2 + .8 * Math.abs(Math.sin(i * .12))))

export function VoiceMemoTrim() {
  const [clip, setClip] = useState([0, 24])
  const [selection, setSelection] = useState(clip)
  const [editing, setEditing] = useState(true)
  const [before, setBefore] = useState<number[] | null>(null)
  const duration = clip[1] - clip[0]
  const peaks = memoPeaks.slice(clip[0] * 6, clip[1] * 6)
  const left = (selection[0] - clip[0]) / duration * 100
  const right = (selection[1] - clip[0]) / duration * 100
  function changeEdge(edge: number, value: number) {
    setSelection(edge === 0 ? [Math.min(value, selection[1] - 1), selection[1]] : [selection[0], Math.max(value, selection[0] + 1)])
  }
  return <AppleSurface
    name="Voice Memos Trim"
    styles={`
    .a3 .timeline { position: relative; margin: 12px 10px 0; height: 90px; background: linear-gradient(transparent calc(50% - .5px),var(--line) 50%,transparent calc(50% + .5px)) }
    .a3 .timeline svg { width: 100%; height: 100%; display: block; overflow: visible }
    .a3 .trim-window { position: absolute; top: 0; bottom: 0; border: 2px solid #e5ac00; pointer-events: none; border-radius: 3px }
    .a3 .trim-edge { appearance: none; -webkit-appearance: none; background: transparent; position: absolute; top: 0; left: -8px; width: calc(100% + 16px); max-width: none; height: 100%; margin: 0; pointer-events: none }
    .a3 .trim-edge::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; pointer-events: auto; width: 16px; height: 58px; border: 3px solid #ffcc00; border-radius: 5px; background: linear-gradient(to right,#ffcc00 38%,#5c4300 38% 62%,#ffcc00 62%); cursor: ew-resize }
    .a3 .trim-edge::-moz-range-thumb { pointer-events: auto; width: 12px; height: 52px; background: #ffcc00; border: 2px solid #8e7000; border-radius: 5px; cursor: ew-resize }
    .a3 .trim-edge:focus-visible { outline-offset: 6px }
    .a3 .memo-dur { font-size: 27px; font-weight: 380; letter-spacing: -.04em }
    .a3 .trim-btn { color: #1c1600; background: #ffcc00; padding: 7px 20px; border-radius: 18px; font-weight: 650; min-height: 40px }
  `}
  >
    <div className="pad stack">
      <header className="spread">
        <div><h2>Ocean Beach</h2><small>June 10 · Field recording</small></div>
        <AudioLines color="#ff453a" size={24} />
      </header>
      <div className="timeline">
        <svg viewBox={`0 0 ${peaks.length} 100`} preserveAspectRatio="none" aria-hidden="true">
          {peaks.map((p, i) => <line
            key={i}
            x1={i + .5}
            x2={i + .5}
            y1={50 - 47 * p}
            y2={50 + 47 * p}
            stroke={editing && (i / peaks.length * 100 < left || i / peaks.length * 100 >= right) ? 'var(--line)' : '#ee4648'}
            strokeWidth=".77"
          />)}
        </svg>
        {editing && <>
          <div className="trim-window" style={{ left: left + '%', right: (100 - right) + '%' }} />
          {['Trim start', 'Trim end'].map((name, i) => <input
            className="trim-edge"
            key={name}
            aria-label={name}
            aria-valuetext={timecode(selection[i] - clip[0])}
            type="range"
            min={clip[0]}
            max={clip[1]}
            value={selection[i]}
            onChange={e => changeEdge(i, +e.target.value)}
          />)}
        </>}
      </div>
      <div className="spread"><small>{timecode(0)}</small><small>{timecode(duration)}</small></div>
      <div className="spread">
        <output className="memo-dur number">
          {editing ? timecode(selection[0] - clip[0]) + ' – ' + timecode(selection[1] - clip[0]) : timecode(duration)}
        </output>
        {editing ? <button
          className="trim-btn"
          disabled={selection[0] === clip[0] && selection[1] === clip[1]}
          onClick={() => {
            setBefore(clip)
            setClip(selection)
            setEditing(false)
          }}
        >Trim</button> :
          <span className="row">
            {before && <button className="action" onClick={() => {
              setClip(before)
              setSelection(before)
              setBefore(null)
            }}>Undo</button>}
            <button className="icon" aria-label="Trim recording" onClick={() => {
              setEditing(true)
              setSelection(clip)
            }}>
              <Scissors size={20} />
            </button>
          </span>}
      </div>
    </div>
  </AppleSurface>
}

const albumTracks = [
  { name: 'West Pier', artist: 'Alba Rowe', color: '#925d42', shape: '50%' },
  { name: 'Still Water', artist: 'North Channel', color: '#375d71', shape: '4%' },
  { name: 'Paper Moons', artist: 'June Field', color: '#7d4e70', shape: '50% 0' },
  { name: 'Night Ferry', artist: 'Low Light', color: '#355d50', shape: '15% 65%' },
]
function RecordSleeve({ track }: { track: typeof albumTracks[number] }) {
  return <span className="sleeve" aria-hidden="true" style={{ background: track.color }}>
    <i style={{ borderRadius: track.shape }} />
  </span>
}
export function MusicPlayingNext() {
  const [now, setNow] = useState(0)
  const [queue, setQueue] = useState([1, 2, 3])
  const dragTrack = useRef<number | null>(null)
  const track = albumTracks[now]
  function move(from: number, to: number) {
    if (from < 0 || to < 0 || to >= queue.length || from === to) return
    const next = [...queue]
    next.splice(to, 0, next.splice(from, 1)[0])
    setQueue(next)
  }
  return <AppleSurface
    name="Music Playing Next"
    styles={`
    .a3 .sleeve { position: relative; display: grid; place-items: center; overflow: hidden; border-radius: 5px; width: 42px; aspect-ratio: 1; flex: none; box-shadow: inset 0 0 0 1px #0002 }
    .a3 .sleeve i { width: 66%; height: 66%; border: 3px double #fff9; transform: rotate(-18deg); background: repeating-linear-gradient(30deg,transparent 0 3px,#ffffff35 3px 4px) }
    .a3 .playing .sleeve { width: 64px; border-radius: 9px }
    .a3 .playing b { font-size: 20px }
    .a3 .track-list { list-style: none; margin: 0; padding: 0 }
    .a3 .track-list li { display: flex; align-items: center; gap: 3px; border-top: 1px solid var(--line); padding-block: 6px }
    .a3 .track-pick { flex: 1; min-width: 0; text-align: left }
    .a3 .track-pick b,.a3 .playing b { display: block }
    .a3 .order-btn { width: 32px; height: 44px; display: grid; place-items: center; color: var(--sub) }
    .a3 .song-name { min-width: 0; overflow-wrap: anywhere }
  `}
  >
    <div className="pad stack">
      <div className="row playing">
        <RecordSleeve track={track} />
        <div className="song-name">
          <small>Now Playing</small>
          <b>{track.name}</b>
          <span className="sub">{track.artist}</span>
        </div>
      </div>
      <header className="spread"><h2>Playing Next</h2><ListMusic size={21} color="#fa405d" /></header>
      <ol className="track-list">
        {queue.map((id, i) => <li
          key={id}
          onDragOver={e => e.preventDefault()}
          onDrop={e => {
            e.preventDefault()
            if (dragTrack.current !== null) move(queue.indexOf(dragTrack.current), i)
            dragTrack.current = null
          }}
        >
          <button
            className="row track-pick"
            aria-label={'Play ' + albumTracks[id].name}
            onClick={() => {
              setNow(id)
              setQueue(queue.slice(i + 1))
            }}
          >
            <RecordSleeve track={albumTracks[id]} />
            <span className="song-name"><b>{albumTracks[id].name}</b><small>{albumTracks[id].artist}</small></span>
          </button>
          <button className="order-btn" aria-label={'Move ' + albumTracks[id].name + ' up'} disabled={i === 0} onClick={() => move(i, i - 1)}>
            <ArrowUp size={15} />
          </button>
          <button
            className="order-btn"
            aria-label={'Move ' + albumTracks[id].name + ' down'}
            disabled={i === queue.length - 1}
            onClick={() => move(i, i + 1)}
          >
            <ArrowDown size={15} />
          </button>
          <span
            aria-hidden="true"
            draggable
            onDragStart={e => {
              dragTrack.current = id
              e.dataTransfer.setData('text/plain', String(id))
            }}
            onDragEnd={() => { dragTrack.current = null }}
            style={{ cursor: 'grab', color: 'var(--sub)' }}
          >
            <Menu size={17} />
          </span>
        </li>)}
      </ol>
      {!queue.length && <div className="spread">
        <small>No upcoming songs</small>
        <button className="action" onClick={() => {
          setNow(0)
          setQueue([1, 2, 3])
        }}>Replay album</button>
      </div>}
    </div>
  </AppleSurface>
}

const lampColors = [{ name: 'Candle', color: '#ffb36b' }, { name: 'Warm white', color: '#ffdc9c' }, { name: 'Daylight', color: '#deefff' }, { name: 'Sky', color: '#84b8fd' }, { name: 'Lavender', color: '#cbb0ff' }]
export function HomeLamp() {
  const [level, setLevel] = useState(72)
  const [lastOn, setLastOn] = useState(72)
  const [tint, setTint] = useState(1)
  function dim(value: number) {
    setLevel(value)
    if (value > 0) setLastOn(value)
  }
  return <AppleSurface
    name="Home Light Control"
    styles={`
    .a3 .lamp-sheet { border-radius: inherit; text-align: center; justify-items: center; background: radial-gradient(ellipse at 50% 45%,var(--glow),transparent 63%),var(--paper) }
    .a3 .lamp-sheet header { width: 100%; text-align: left }
    .a3 .lamp-dimmer { position: relative; width: 83px; height: 148px; border-radius: 28px; overflow: hidden; background: light-dark(#dcd9d3,#444341); box-shadow: inset 0 1px 4px #0002 }
    .a3 .lamp-fill { position: absolute; bottom: 0; width: 100%; border-top: 1px solid #fff6 }
    .a3 .lamp-dimmer svg { position: absolute; bottom: 15px; left: 28px; color: #3c321e }
    .a3 .lamp-dimmer input { margin: 0; position: absolute; inset: 0; width: 100%; height: 100%; writing-mode: vertical-lr; direction: rtl; opacity: 0; cursor: ns-resize }
    .a3 .lamp-dimmer:focus-within { outline: 3px solid var(--blue); outline-offset: 3px }
    .a3 .power { border-radius: 50%; background: var(--group) }
    .a3 .power[aria-pressed=true] { background: var(--lamp); color: #463412 }
    .a3 .lamp-colors button { width: 40px; min-height: 44px; display: grid; place-items: center }
    .a3 .lamp-colors i { width: 27px; height: 27px; border: 1px solid #0002; border-radius: 50% }
    .a3 .lamp-colors button[aria-pressed=true] i { outline: 2px solid var(--sub); outline-offset: 3px }
  `}
  >
    <div
      className="pad stack lamp-sheet"
      style={{ '--lamp': lampColors[tint].color, '--glow': lampColors[tint].color + Math.round(level * .7).toString(16).padStart(2, '0') } as CSSProperties}
    >
      <header className="spread">
        <div>
          <small>Living Room</small>
          <h2>Desk Lamp</h2>
          <output className="sub number">{level ? level + '%' : 'Off'}</output>
        </div>
        <button className="icon power" aria-label="Lamp power" aria-pressed={level > 0} onClick={() => dim(level ? 0 : lastOn)}>
          <LampDesk size={24} />
        </button>
      </header>
      <div className="lamp-dimmer">
        <div className="lamp-fill" style={{ height: level + '%', background: lampColors[tint].color }} />
        <Lightbulb size={27} style={{ color: level > 22 ? '#483d26' : 'var(--ink)' }} />
        <input
          type="range"
          aria-label="Brightness"
          aria-valuetext={level + ' percent'}
          min="0"
          max="100"
          value={level}
          onChange={e => dim(+e.target.value)}
        />
      </div>
      <div role="group" aria-label="Light color" className="row lamp-colors">
        {lampColors.map((c, i) => <button key={c.name} aria-label={c.name} aria-pressed={tint === i} onClick={() => {
          setTint(i)
          if (!level) dim(lastOn)
        }}>
          <i style={{ background: c.color }} />
        </button>)}
      </div>
    </div>
  </AppleSurface>
}
