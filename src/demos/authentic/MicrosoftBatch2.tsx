import { Fragment, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ClipboardList, Columns2, FileText, Folder, Globe, Lightbulb, ListFilter, ListPlus, Pin, Plus, Sun, Users, X } from 'lucide-react'

const fluentStyles = `
.ms-fluent { color-scheme:light; --paper:light-dark(#fff,#292929); --chrome:light-dark(#f5f5f5,#1f1f1f); --ink:light-dark(#242424,#f5f5f5); --muted:light-dark(#616161,#c2c2c2); --line:light-dark(#d1d1d1,#575757); --brand:#0f6cbd; --active:light-dark(var(--brand),#8fc8ff); --wash:color-mix(in srgb,var(--active) 12%,var(--paper)); box-sizing:border-box; container-type:inline-size; width:100%; min-width:0; border:1px solid var(--line); border-radius:8px; box-shadow:0 2px 6px #0001; background:var(--paper); color:var(--ink); font:14px/1.45 "Segoe UI Variable","Segoe UI",system-ui,sans-serif; text-align:start; }
.dark .ms-fluent,[data-theme=dark] .ms-fluent {color-scheme:dark}
.ms-fluent[data-app=Excel] {--brand:#107c41;--active:light-dark(#107c41,#83d8a4)}
.ms-fluent[data-app=PowerPoint] {--brand:#b7472a;--active:light-dark(#a63d20,#ffae96)}
.ms-fluent[data-app=Teams] {--brand:#5b5fc7;--active:light-dark(#5054b4,#b9baff)}
.ms-fluent[data-app=OneNote] {--brand:#7719aa;--active:light-dark(#7719aa,#d6a8f0)}
.ms-fluent * {box-sizing:border-box}
.ms-fluent :is(h3,h4,p,ul) {margin:0}
.ms-fluent h3 {font-size:clamp(18px,5cqi,23px);font-weight:600;letter-spacing:-.026em;line-height:1.2}
.ms-fluent h4 {font-size:15px;font-weight:600}
.ms-fluent small,.ms-fluent .muted {color:var(--muted);font-size:12px}
.ms-fluent .titlebar,.ms-fluent .row,.ms-fluent .between {display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.ms-fluent .between {justify-content:space-between}
.ms-fluent .titlebar {padding:9px 14px;border-radius:7px 7px 0 0;border-bottom:1px solid var(--line);background:var(--chrome);font-size:12px;font-weight:600}
.ms-fluent .tile {display:grid;place-content:center;width:23px;height:23px;border-radius:4px;background:var(--brand);color:white;font-size:15px;font-weight:650;line-height:1}
.ms-fluent .win {width:16px;height:16px;background:linear-gradient(90deg,transparent 45%,var(--chrome) 45% 55%,transparent 55%),linear-gradient(transparent 45%,var(--chrome) 45% 55%,transparent 55%),#0078d4}
.ms-fluent .filename {border-left:1px solid var(--line);padding-left:9px;color:var(--muted);font-weight:400}
.ms-fluent .body {padding:clamp(12px,3.8cqi,21px);display:grid;gap:14px;min-width:0}
.ms-fluent .stack {display:grid;gap:8px;min-width:0}
.ms-fluent :is(input,textarea,select,button) {font:inherit;color:inherit;min-width:0;max-width:100%;accent-color:var(--active)}
.ms-fluent :is(select,textarea,input:not([type=checkbox]),button) {background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:5px 9px}
.ms-fluent button,.ms-fluent select {cursor:pointer;min-height:32px}
.ms-fluent button {display:inline-flex;align-items:center;justify-content:center;gap:6px;font-weight:550}
.ms-fluent button:hover:enabled {background:var(--wash)}
.ms-fluent button:disabled {opacity:.45;cursor:default}
.ms-fluent button[aria-pressed=true] {background:var(--wash);border-color:var(--active);color:var(--active)}
.ms-fluent button.primary {background:var(--brand);color:white;border-color:var(--brand)}
.ms-fluent button.primary:enabled:hover {filter:brightness(1.1);background:var(--brand)}
.ms-fluent :focus-visible {outline:2px solid var(--active);outline-offset:2px}
.ms-fluent button.icon {padding:5px;min-width:32px}
.ms-fluent .list {border-top:1px solid var(--line)}
.ms-fluent .list>div {padding:8px 0;border-bottom:1px solid var(--line)}
.ms-fluent .foot {border-top:1px solid var(--line);padding-top:9px;font-size:12px;color:var(--muted)}
.ms-fluent table {width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.ms-fluent th,.ms-fluent td {text-align:left;padding:6px;border:1px solid var(--line)}
.ms-fluent th {background:var(--chrome);font-size:12px;font-weight:600}
.ms-fluent .num {text-align:right}
@media(pointer:coarse){.ms-fluent :is(button,select,input:not([type=checkbox])){min-height:44px}.ms-fluent button.icon{min-width:44px}}
`

function Surface({ app, file, mark, styles, children }: { app: string; file: string; mark?: string; styles?: string; children: ReactNode }) {
  return <section className="ms-fluent w-full" data-app={app} aria-label={app + ' · ' + file}>
    <style href="ms-fluent-products" precedence="default">{fluentStyles}</style>
    {styles && <style href={'ms-fluent-' + file.replaceAll(' ', '-')} precedence="default">{styles}</style>}
    <header className="titlebar">{mark ? <span className="tile" aria-hidden="true">{mark}</span> : <span className="win" aria-hidden="true" />}
      {app}<span className="filename">{file}</span></header>
    <div className="body">{children}</div>
  </section>
}

const snapStyles = `
.ms-fluent .desktop {display:grid;gap:5px;padding:7px;background:light-dark(#c6def3,#16354c);border-radius:6px;min-height:130px}
.ms-fluent .window {min-width:0;overflow-wrap:anywhere;background:var(--paper);border-radius:4px;border:1px solid var(--line);box-shadow:0 1px 3px #0002}
.ms-fluent .window b {display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:6px 8px;background:var(--chrome);font-size:12px}
.ms-fluent .window p {padding:9px;font-size:12px}
.ms-fluent .window.empty {display:grid;align-content:center;justify-items:center;border-style:dashed;gap:5px;padding:5px;background:var(--wash)}
.ms-fluent .mini-layout {display:grid;gap:2px;width:34px;height:22px}
.ms-fluent .mini-layout i {background:var(--wash);border:1px solid var(--active);border-radius:2px}
`
const layouts = [
  { name: 'Equal halves', columns: '1fr 1fr' }, { name: 'Wide left', columns: '2fr 1fr' }, { name: 'Wide right', columns: '1fr 2fr' },
]
export function SnapAssist() {
  const [layout, setLayout] = useState(0)
  const [companion, setCompanion] = useState('')
  return <Surface app="Windows 11" file="Snap Assist" styles={snapStyles}>
    <div className="between"><h3>Snap layouts</h3><kbd>Win + Z</kbd></div>
    <div className="row" role="group" aria-label="Snap layout">{layouts.map((l, i) =>
      <button key={l.name} title={l.name} aria-label={l.name} aria-pressed={layout === i} onClick={() => { setLayout(i); setCompanion('') }}>
        <span className="mini-layout" style={{ gridTemplateColumns: l.columns }}><i /><i /></span></button>)}</div>
    <div className="desktop" style={{ gridTemplateColumns: layouts[layout].columns }}>
      <div className="window"><b><Folder size={14} color="#c28a16" />Explorer</b><p>Documents<br />Field notes<br />City atlas</p></div>
      {companion ? <div className="window"><b>{companion === 'Edge' ? <Globe size={14} /> : <FileText size={14} />} {companion}</b>
        <p>{companion === 'Edge' ? 'City atlas · Reading list' : 'Station survey, Friday.'}</p></div> :
        <div className="window empty">{['Edge', 'Notepad'].map(app => <button key={app} onClick={() => setCompanion(app)}>{app}</button>)}</div>}
    </div>
    <output className="foot">{layouts[layout].name} · {companion ? 'Explorer + ' + companion : 'Choose a window for the other side'}</output>
  </Surface>
}

const clips = ['Station survey, Friday.', 'North entrance', 'Platform 04']
export function ClipboardHistory() {
  const [items, setItems] = useState(clips)
  const [pinned, setPinned] = useState<string[]>(['North entrance'])
  const [note, setNote] = useState('')
  return <Surface app="Windows 11" file="Clipboard history">
    <div className="between"><h3 className="row"><ClipboardList size={21} />Clipboard</h3>
      <button disabled={items.every(item => pinned.includes(item))} onClick={() => setItems(items.filter(item => pinned.includes(item)))}>Clear all</button></div>
    <div className="stack">{items.map(item => <div className="row" key={item}>
      <button style={{ flex: 1, justifyContent: 'start' }} aria-label={'Paste ' + item} onClick={() => setNote(note + item)}>{item}</button>
      <button className="icon" aria-label={'Pin ' + item} aria-pressed={pinned.includes(item)} onClick={() =>
        setPinned(pinned.includes(item) ? pinned.filter(p => p !== item) : [...pinned, item])}><Pin size={16} /></button>
    </div>)}{!items.length && <p>Clipboard is empty</p>}</div>
    <label className="stack"><small>Notepad</small><textarea rows={2} value={note} placeholder="Paste a clipboard item" onChange={e => setNote(e.target.value)} /></label>
  </Surface>
}

const surveyRows = [
  { station: 'Union', region: 'Central', trips: 48 }, { station: 'Harbor', region: 'East', trips: 36 },
  { station: 'Market', region: 'Central', trips: 24 }, { station: 'Garden', region: 'West', trips: 32 },
]
const regions = ['Central', 'East', 'West']
export function ExcelSlicer() {
  const [selection, setSelection] = useState<string[]>([])
  const [multi, setMulti] = useState(false)
  const rows = surveyRows.filter(r => !selection.length || selection.includes(r.region))
  function select(region: string, extend: boolean) {
    if (!extend) return setSelection([region])
    const current = selection.length ? selection : regions
    setSelection(current.includes(region) ? current.filter(r => r !== region) : [...current, region])
  }
  return <Surface app="Excel" mark="X" file="Ridership.xlsx">
    <h3>Station ridership</h3>
    <div className="stack" style={{ border: '1px solid var(--active)', padding: 9, borderRadius: 3 }}>
      <div className="between"><strong>Region</strong><div className="row">
        <button className="icon" title="Multi-select" aria-label="Multi-select" aria-pressed={multi} onClick={() => setMulti(!multi)}><ListPlus size={16} /></button>
        <button className="icon" title="Clear filter" aria-label="Clear filter" disabled={!selection.length} onClick={() => setSelection([])}><ListFilter size={16} /><X size={11} /></button>
      </div></div>
      <div className="row">{regions.map(r => <button key={r} aria-pressed={!selection.length || selection.includes(r)} onClick={e => select(r, multi || e.ctrlKey || e.metaKey)}>{r}</button>)}</div>
    </div>
    <table><thead><tr><th>Station</th><th>Region</th><th className="num">Trips</th></tr></thead><tbody>{rows.map(r => <tr key={r.station}><td>{r.station}</td><td>{r.region}</td><td className="num">{r.trips}</td></tr>)}</tbody></table>
    <output className="foot">{rows.length} stations · {rows.reduce((sum, r) => sum + r.trips, 0)} trips</output>
  </Surface>
}

export function ExcelDataBars() {
  const [counts, setCounts] = useState([48, 36, 24, 32])
  const [fill, setFill] = useState('Gradient fill')
  const max = Math.max(1, ...counts)
  return <Surface app="Excel" mark="X" file="Station counts.xlsx">
    <div className="between"><h3>Data bars</h3><select aria-label="Data bar fill" value={fill} onChange={e => setFill(e.target.value)}>
      <option>Gradient fill</option><option>Solid fill</option><option>No bars</option></select></div>
    <table><thead><tr><th aria-label="Row number"></th><th>A</th><th>B</th></tr></thead>
      <tbody><tr><th>1</th><td><b>Station</b></td><td><b>Boardings</b></td></tr>
        {surveyRows.map((r, i) => <tr key={r.station}><th>{i + 2}</th><td>{r.station}</td><td style={{ position: 'relative', width: '42%', padding: 0 }}>
          {fill !== 'No bars' && <span aria-hidden="true" style={{ position: 'absolute', inset: '2px auto 2px 0', width: counts[i] / max * 100 + '%', background: fill === 'Solid fill' ? 'var(--active)' : 'linear-gradient(90deg,var(--active),transparent)', opacity: .42 }} />}
          <input type="number" min="0" max="9999" aria-label={r.station + ' boardings'} value={counts[i]}
            style={{ textAlign: 'right', width: '100%', position: 'relative', background: 'transparent', border: 0 }} onChange={e => {
              const next = Math.min(9999, Math.max(0, Math.round(Number(e.target.value) || 0)))
              setCounts(counts.map((v, j) => j === i ? next : v))
            }} /></td></tr>)}</tbody></table>
    <output className="foot">B2:B5 · Maximum {Math.max(...counts)} · Sum {counts.reduce((a, b) => a + b, 0)}</output>
  </Surface>
}

const revisions = [
  { old: 'east gate', next: 'north gate', before: 'Start at the ', after: ' before the first tram.' },
  { old: 'four', next: 'six', before: 'Photograph ', after: ' platform signs.' },
]
export function WordTrackChanges() {
  const [decisions, setDecisions] = useState<string[]>([])
  const [markup, setMarkup] = useState(true)
  return <Surface app="Word" mark="W" file="Survey brief.docx">
    <div className="between"><h3>Review</h3><select aria-label="Display for review" value={markup ? 'All Markup' : 'No Markup'} onChange={e => setMarkup(e.target.value === 'All Markup')}><option>All Markup</option><option>No Markup</option></select></div>
    <article className="stack" style={{ border: '1px solid var(--line)', boxShadow: '0 2px 4px #0001', padding: '20px 16px', fontFamily: 'Cambria,Georgia,serif' }}>
      <h4>Field survey brief</h4>{revisions.map((r, i) => <p key={r.old} style={{ borderLeft: '2px solid ' + (i === decisions.length && markup ? 'var(--active)' : 'transparent'), paddingLeft: 8 }}>
        {r.before}{decisions[i] ? (decisions[i] === 'accepted' ? r.next : r.old) : markup ?
          <span style={{ color: 'var(--active)' }}><del>{r.old}</del> <ins>{r.next}</ins></span> : r.next}{r.after}</p>)}
    </article>
    <div className="between"><output className="muted">{revisions.length - decisions.length} changes remaining</output><div className="row">
      {decisions.length < revisions.length ? <><button onClick={() => setDecisions([...decisions, 'rejected'])}><X size={14} />Reject</button>
        <button className="primary" onClick={() => setDecisions([...decisions, 'accepted'])}><Check size={14} />Accept</button></> :
        <button onClick={() => setDecisions([])}>Review again</button>}</div></div>
  </Surface>
}

const slideStyles = `
.ms-fluent .slides {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;background:var(--chrome);border-radius:5px;padding:10px}
.ms-fluent .slides button {display:grid;grid-template-columns:minmax(0,1fr);justify-content:stretch;gap:4px;padding:4px;min-width:0;text-align:start;border:2px solid transparent;background:transparent;color:var(--ink)}
.ms-fluent .slides button[aria-pressed=true] {border-color:var(--active)}
.ms-fluent .thumb {display:flex;align-items:flex-end;overflow:hidden;position:relative;isolation:isolate;aspect-ratio:16/9;border-radius:2px;padding:8%;font-size:clamp(10px,2.8cqi,17px);line-height:1.03;font-weight:650;background:#f2e8cf;color:#263c35}
.ms-fluent .thumb:before {position:absolute;content:'';z-index:-1;top:-30%;right:-8%;width:80%;height:115%;border:9px double #618371;border-radius:50%;transform:rotate(-35deg)}
.ms-fluent .thumb[data-slide="1"] {color:#fff;background:#315549}
.ms-fluent .thumb[data-slide="1"]:before {border:0;border-radius:0;transform:skewX(-25deg);background:repeating-linear-gradient(90deg,#89af98 0 3px,transparent 3px 12px)}
.ms-fluent .thumb[data-slide="2"] {background:#e6a974}
.ms-fluent .thumb[data-slide="2"]:before {border-radius:0;transform:rotate(35deg);border:12px double #8b572f}
`
const slideNames = ['City atlas', 'Rail corridors', 'Next stops']
export function SlideSorter() {
  const [order, setOrder] = useState([0, 1, 2])
  const [selected, setSelected] = useState(0)
  const at = order.indexOf(selected)
  function move(id: number, to: number) {
    if (to < 0 || to >= order.length || !order.includes(id)) return
    const next = order.filter(slide => slide !== id)
    next.splice(to, 0, id)
    setOrder(next)
    setSelected(id)
  }
  return <Surface app="PowerPoint" mark="P" file="City atlas.pptx" styles={slideStyles}>
    <h3>Slide Sorter</h3>
    <div className="slides">{order.map((slide, index) => <button key={slide} draggable aria-label={'Slide ' + (index + 1) + ': ' + slideNames[slide]}
      aria-pressed={selected === slide} onClick={() => setSelected(slide)}
      onDragStart={e => { e.dataTransfer.setData('application/x-atlas-slide', String(slide)); e.dataTransfer.effectAllowed = 'move' }}
      onDragOver={e => e.preventDefault()} onDrop={e => {
        e.preventDefault()
        const source = e.dataTransfer.getData('application/x-atlas-slide')
        if (source) move(Number(source), index)
      }}>
      <span className="thumb" data-slide={slide}>{slideNames[slide]}</span><small>{index + 1}</small></button>)}</div>
    <div className="between"><output className="muted">Slide {at + 1} of {order.length}</output><div className="row">
      <button aria-label="Move earlier" disabled={at === 0} onClick={() => move(selected, at - 1)}><ArrowLeft size={15} />Earlier</button>
      <button aria-label="Move later" disabled={at === order.length - 1} onClick={() => move(selected, at + 1)}>Later<ArrowRight size={15} /></button>
    </div></div>
  </Surface>
}

const slots = ['09:00', '09:30', '10:00', '10:30']
const schedules = [{ name: 'Alex', busy: [0, 1] }, { name: 'Rina', busy: [1, 3] }, { name: 'Sam', busy: [3] }]
const scheduleStyles = `
.ms-fluent .schedule {display:grid;grid-template-columns:minmax(46px,.9fr) repeat(4,minmax(0,1fr));align-items:stretch}
.ms-fluent .schedule>* {display:grid;place-items:center;min-height:34px;border:1px solid var(--line);margin:-.5px;padding:2px;font-size:12px}
.ms-fluent .schedule b {justify-items:start;padding-left:5px}
.ms-fluent .schedule .booked {background:repeating-linear-gradient(135deg,var(--wash) 0 5px,color-mix(in srgb,var(--active) 26%,var(--paper)) 5px 8px)}
.ms-fluent .schedule .chosen {box-shadow:inset 2px 0 var(--active),inset -2px 0 var(--active)}
`
export function OutlookSchedule() {
  const [slot, setSlot] = useState(0)
  const [applied, setApplied] = useState<number | null>(null)
  const busy = schedules.filter(s => s.busy.includes(slot))
  return <Surface app="Outlook" mark="O" file="Station walk" styles={scheduleStyles}>
    <h3>Scheduling Assistant</h3>
    <div className="between"><strong>Thu, Apr 16</strong><small>30 minutes</small></div>
    <div className="schedule" role="group" aria-label="Attendee availability"><small>Start</small>
      {slots.map((s, i) => <button key={s} aria-label={'Start at ' + s} aria-pressed={slot === i} onClick={() => setSlot(i)}>{s}</button>)}
      {schedules.map(person => <Fragment key={person.name}><b>{person.name}</b>{slots.map((s, i) => {
        const booked = person.busy.includes(i)
        return <span key={s} className={(booked ? 'booked ' : '') + (slot === i ? 'chosen' : '')} aria-label={person.name + ' at ' + s + ': ' + (booked ? 'Busy' : 'Free')}>{booked ? 'Busy' : '—'}</span>
      })}</Fragment>)}</div>
    <div className="between"><output>{busy.length ? busy.map(p => p.name).join(', ') + ' busy' : 'Everyone is available'}</output>
      <button className="primary" onClick={() => setApplied(slot)}>Use this time</button></div>
    {applied !== null && <p className="foot">Station walk · {slots[applied]}–{slots[applied + 1] || '11:00'}</p>}
  </Surface>
}

const notebookSeed = [
  [{ title: 'North entrance', body: 'Meet beneath the station clock.' }, { title: 'Platform signs', body: 'Record the lettering on platforms 1–4.' }],
  [{ title: 'Color study', body: 'Bottle green tiles with cream grout.' }, { title: 'Type specimens', body: 'Compare the enamel signs from 1932.' }],
]
export function OneNoteNotebook() {
  const [book, setBook] = useState(notebookSeed)
  const [section, setSection] = useState(0)
  const [page, setPage] = useState(0)
  const selected = book[section][page]
  function edit(key: 'title' | 'body', value: string) {
    setBook(book.map((pages, s) => s !== section ? pages : pages.map((p, i) => i === page ? { ...p, [key]: value } : p)))
  }
  function addPage() {
    setBook(book.map((pages, s) => s === section ? [...pages, { title: 'Untitled page', body: '' }] : pages))
    setPage(book[section].length)
  }
  return <Surface app="OneNote" mark="N" file="City atlas">
    <h3 className="row"><BookOpen size={21} />City atlas</h3>
    <div className="row" role="group" aria-label="Notebook sections">{['Field notes', 'Design archive'].map((name, i) =>
      <button key={name} style={{ borderBottom: '3px solid ' + (i ? '#a875be' : '#5bb699') }} aria-pressed={section === i} onClick={() => { setSection(i); setPage(0) }}>{name}</button>)}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(86px, .7fr) minmax(0,1.5fr)', gap: 12 }}>
      <nav className="stack" style={{ alignContent: 'start' }} aria-label="Pages">{book[section].map((p, i) => <button key={i} aria-pressed={page === i} style={{ justifyContent: 'start', overflowWrap: 'anywhere' }} onClick={() => setPage(i)}>{p.title || 'Untitled page'}</button>)}
        <button onClick={addPage}><Plus size={13} />Page</button></nav>
      <div className="stack" style={{ alignContent: 'start', borderLeft: '1px solid var(--line)', paddingLeft: 10 }}>
        <input aria-label="Page title" value={selected.title} style={{ fontSize: 18, border: 'none', borderBottom: '1px solid var(--line)', borderRadius: 0, width: '100%', padding: '3px 0' }} onChange={e => edit('title', e.target.value)} />
        <textarea aria-label="Page content" rows={4} style={{ width: '100%', resize: 'vertical', border: 0, padding: '3px 0' }} value={selected.body} onChange={e => edit('body', e.target.value)} />
      </div></div>
  </Surface>
}

const dayTasks = ['Pack the field kit', 'Print the route map', 'Charge the recorder']
export function MyDay() {
  const [today, setToday] = useState([0])
  const [done, setDone] = useState<number[]>([])
  const [suggestions, setSuggestions] = useState(false)
  return <Surface app="To Do" mark="✓" file="My Day">
    <div className="between" style={{ background: 'var(--wash)', padding: 15, borderRadius: 5 }}>
      <div><h3 className="row"><Sun size={22} />My Day</h3><small>Thursday, April 16</small></div>
      <button className="icon" aria-label="Suggestions" title="Suggestions" aria-expanded={suggestions} onClick={() => setSuggestions(!suggestions)}><Lightbulb size={17} /></button>
    </div>
    {suggestions && <div className="stack"><h4>Suggestions</h4>{dayTasks.map((task, i) => !today.includes(i) && <div className="between" key={task}>
      <span>{task}</span><button className="icon" aria-label={'Add ' + task + ' to My Day'} onClick={() => setToday([...today, i])}><Plus size={16} /></button></div>)}
      {today.length === dayTasks.length && <small>All suggestions added</small>}</div>}
    <div className="list">{[...today.filter(i => !done.includes(i)), ...today.filter(i => done.includes(i))].map(i => <div key={i}>
      <label className="row"><input type="checkbox" checked={done.includes(i)} onChange={e => setDone(e.target.checked ? [...done, i] : done.filter(d => d !== i))} />
        {done.includes(i) ? <del>{dayTasks[i]}</del> : dayTasks[i]}</label></div>)}</div>
    <output className="foot">{done.length} of {today.length} completed</output>
  </Surface>
}

const participants = ['Alex Chen', 'Rina Patel', 'Sam Lee']
export function TeamsBreakouts() {
  const [rooms, setRooms] = useState([1, 2, 0])
  const [draft, setDraft] = useState<number[] | null>(null)
  const [open, setOpen] = useState(false)
  return <Surface app="Teams" mark="T" file="Atlas workshop">
    <div className="between"><h3>Breakout rooms</h3><Users size={20} style={{ color: 'var(--active)' }} /></div>
    {draft ? <>
      <h4>Assign participants</h4><div className="list">{participants.map((name, i) => <div key={name} className="between">
        <span>{name}</span><select aria-label={'Room for ' + name} value={draft[i]} onChange={e => setDraft(draft.map((r, j) => i === j ? Number(e.target.value) : r))}>
          <option value={0}>Unassigned</option><option value={1}>Room 1</option><option value={2}>Room 2</option></select></div>)}</div>
      <div className="row"><button onClick={() => setDraft(null)}>Cancel</button><button className="primary" onClick={() => { setRooms(draft); setDraft(null) }}>Save</button></div>
    </> : <>
      <div className="stack">{[1, 2].map(room => <div className="stack" key={room} style={{ border: '1px solid var(--line)', borderRadius: 6, padding: '9px 12px' }}>
        <div className="between"><strong className="row"><Columns2 size={16} />Room {room}</strong><small>{open ? 'Open' : 'Closed'}</small></div>
        <p className="muted">{participants.filter((_, i) => rooms[i] === room).join(' · ') || 'No participants'}</p></div>)}</div>
      {rooms.includes(0) && <small>Unassigned · {participants.filter((_, i) => rooms[i] === 0).join(', ')}</small>}
      <div className="row"><button onClick={() => setDraft([...rooms])}>Assign participants</button>
        <button className="primary" disabled={!open && rooms.every(room => !room)} onClick={() => setOpen(!open)}>{open ? 'Close rooms' : 'Open rooms'}</button></div>
    </>}
  </Surface>
}
