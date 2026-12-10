import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowUp, CalendarDays, Check, ChevronDown,
  ChevronRight, Clock3, FileImage, FileText, HardDrive, ImagePlus,
  Inbox, Keyboard, MapPin, Pencil, Plus, Sheet, SlidersHorizontal, Users, Video, X,
} from 'lucide-react'
import { portoDining, portoFacade, portoRiver } from '../../data/studioImages'

const materialStyles = `
.gws{color-scheme:light;--paper:light-dark(#fff,#1e1f20);--ink:light-dark(#1f1f1f,#e3e3e3);--sub:light-dark(#444746,#c4c7c5);--line:light-dark(#c4c7c5,#55585a);--soft:light-dark(#f0f4f9,#282a2c);--blue:light-dark(#0b57d0,#a8c7fa);--onBlue:light-dark(#fff,#062e6f);--tint:light-dark(#d3e3fd,#334a72);--green:light-dark(#137333,#81c995);container-type:inline-size;box-sizing:border-box;width:100%;min-width:0;overflow-wrap:anywhere;text-align:start;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:20px;font:400 14px/1.45 "Google Sans",Roboto,Arial,sans-serif}
.dark .gws,[data-theme="dark"] .gws{color-scheme:dark}.gws *,.gws *::after,.gws *::before{box-sizing:border-box}
.gws :where(h2,h3,p,ul,figure,fieldset){margin:0}.gws h2{font-size:22px;line-height:1.25;font-weight:450}.gws h3{font-size:16px;font-weight:500}.gws p{line-height:1.55}
.gws :where(button,input,select){font:inherit;color:inherit}.gws :where(button){display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 10px;min-height:36px;border:0;border-radius:999px;background:transparent;cursor:pointer}
.gws button:hover:not(:disabled){box-shadow:inset 0 0 0 100px color-mix(in srgb,currentColor 8%,transparent)}.gws button:disabled{opacity:.5;cursor:default}.gws :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.gws .pad{padding:clamp(14px,4cqi,24px)}.gws .stack{display:grid;gap:12px;min-width:0}.gws .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.gws .between{justify-content:space-between}.gws .end{justify-content:flex-end}.gws .muted,.gws small{color:var(--sub)}.gws small{font-size:12px}
.gws .icon{width:38px;height:38px;padding:0;flex:none}.gws .action{font-weight:550;color:var(--blue)}.gws .primary{padding-inline:20px;background:var(--blue);color:var(--onBlue)}.gws .pill[aria-pressed=true]{color:var(--blue);background:var(--tint)}
.gws .bar{padding:10px 16px;background:var(--soft);border-radius:19px 19px 0 0}.gws .avatar{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:light-dark(#c2e7ff,#004a77);color:light-dark(#004a77,#c2e7ff);font-size:16px;flex:none}
.gws .field{min-width:0;max-width:100%;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:8px 10px}.gws svg{flex:none}
@media(pointer:coarse){.gws :where(button,select,input:not([type=checkbox])){min-height:44px}}
`

function Surface({ name, css, children }: { name: string; css: string; children: ReactNode }) {
  return <section className="gws w-full" aria-label={name} lang="en">
    <style href="gws-base" precedence="study-family">{materialStyles}</style>
    <style href={'gws-' + name.replaceAll(' ', '-')} precedence="study-family">{css}</style>
    {children}
  </section>
}

const inboxLetters = [
  { sender: 'Nora Chen', title: 'Contact sheet for Friday', preview: 'The first set of prints is ready.', time: '9:41 AM' },
  { sender: 'Miles Park', title: 'Re: Location notes', preview: 'Meet by the side entrance.', time: '8:16 AM' },
]
function snoozePresets(now: Date) {
  const evening = new Date(now)
  evening.setHours(18, 0, 0, 0)
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(8, 0, 0, 0)
  const monday = new Date(tomorrow)
  monday.setDate(monday.getDate() + (8 - monday.getDay()) % 7)
  return [
    { name: 'Later today', time: evening }, { name: 'Tomorrow', time: tomorrow },
    { name: 'Next week', time: monday },
  ].filter(option => option.time > now)
}

export function GoogleGmailSnooze() {
  const [folder, setFolder] = useState('Inbox')
  const [editing, setEditing] = useState<number | null>(null)
  const [snoozed, setSnoozed] = useState<Record<number, number>>({})
  const [presets, setPresets] = useState<ReturnType<typeof snoozePresets>>([])
  const visible = inboxLetters.map((letter, id) => ({ ...letter, id })).filter(({ id }) => Boolean(snoozed[id]) === (folder === 'Snoozed'))
  useEffect(() => {
    const nextWake = Math.min(...Object.values(snoozed))
    if (!Number.isFinite(nextWake)) return
    const timer = window.setTimeout(() => {
      setSnoozed(current => Object.fromEntries(Object.entries(current).filter(([, until]) => until > Date.now())))
    }, Math.max(0, nextWake - Date.now()))
    return () => window.clearTimeout(timer)
  }, [snoozed])
  function move(id: number, until?: Date) {
    setSnoozed(previous => {
      const next = { ...previous }
      if (until) next[id] = until.getTime()
      else delete next[id]
      return next
    })
    setEditing(null)
  }
  return <Surface name="Gmail snooze" css={`
    .gws .mail-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--line)}.gws .mail-row:last-child{border:0}.gws .mail-row small{display:block}.gws .snooze-menu{padding:12px;background:var(--soft);border-radius:16px;box-shadow:0 2px 6px #0002}.gws .snooze-menu button{width:100%;justify-content:space-between}
  `}>
    <nav className="bar row" aria-label="Mail folders">{[Inbox, Clock3].map((Icon, i) => {
      const name = i ? 'Snoozed' : 'Inbox'
      return <button key={name} className="pill" aria-pressed={folder === name} onClick={() => { setFolder(name); setEditing(null) }}><Icon size={16} />{name}</button>
    })}</nav>
    <div className="pad"><h2>{folder}</h2>{visible.length === 0 && <p className="muted">No messages here.</p>}
      {visible.map(({ sender, title, preview, time, id }) => <div key={id}>
        <div className="mail-row"><span className="avatar">{sender[0]}</span><div><small>{sender} · {snoozed[id] ? new Date(snoozed[id]).toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : time}</small><strong>{title}</strong><p className="muted">{preview}</p></div>
          <button className="icon" aria-label={(folder === 'Inbox' ? 'Snooze ' : 'Move to Inbox: ') + title} aria-expanded={folder === 'Inbox' ? editing === id : undefined}
            onClick={() => {
              if (folder === 'Snoozed') move(id)
              else { setPresets(snoozePresets(new Date())); setEditing(editing === id ? null : id) }
            }}>{folder === 'Inbox' ? <Clock3 size={19} /> : <Inbox size={19} />}</button>
        </div>
        {editing === id && <div className="snooze-menu" onKeyDown={e => { if (e.key === 'Escape') setEditing(null) }}><h3>Snooze until</h3>{presets.map(({ name, time }) => <button key={name} onClick={() => move(id, time)}>{name}<small>{time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</small></button>)}</div>}
      </div>)}
    </div>
  </Surface>
}

const edits = [['blue', 'indigo'], ['glossy', 'matte']]
type Decision = 'accepted' | 'rejected' | null

export function GoogleDocsSuggestions() {
  const [decisions, setDecisions] = useState<Decision[]>([null, null])
  const [history, setHistory] = useState<number[]>([])
  const current = decisions.indexOf(null)
  function decide(value: Decision) {
    setDecisions(decisions.map((v, i) => i === current ? value : v))
    setHistory([...history, current])
  }
  function word(i: number) {
    const [before, after] = edits[i]
    return decisions[i] === null ? <span className="revision"><del>{before}</del> <ins>{after}</ins></span> : decisions[i] === 'accepted' ? after : before
  }
  return <Surface name="Docs suggested edits" css={`
    .gws .manuscript{padding:22px 0;font:16px/1.8 Georgia,serif}.gws .manuscript h2{font:24px/1.3 Georgia,serif;margin-bottom:12px}.gws .revision{color:var(--green)}.gws .review{background:var(--soft);border-radius:16px;padding:14px}.gws .review p{margin-top:8px}
  `}>
    <header className="bar row"><FileText size={20} color="var(--blue)" />Print brief</header>
    <div className="pad"><article className="manuscript"><h2>First edition</h2><p>Use {word(0)} ink on the cover. Finish the foldout on {word(1)} stock.</p></article>
      {current >= 0 && <aside className="review">
        <div className="row between"><div className="row"><span className="avatar">N</span><strong>Nora Chen</strong></div><div className="row">
          <button className="icon" aria-label="Accept suggestion" onClick={() => decide('accepted')}><Check size={20} /></button>
          <button className="icon" aria-label="Reject suggestion" onClick={() => decide('rejected')}><X size={19} /></button></div></div>
        <p>Replace “{edits[current][0]}” with “{edits[current][1]}”</p>
      </aside>}
      <div className="row between"><small role="status">{current < 0 ? 'All suggestions reviewed' : decisions.filter(v => !v).length + ' open suggestions'}</small>
        {!!history.length && <button className="action" onClick={() => { setDecisions(decisions.map((v, i) => i === history.at(-1) ? null : v)); setHistory(history.slice(0, -1)) }}>Undo</button>}</div>
    </div>
  </Surface>
}

export function GoogleCalendarInvite() {
  const [rsvp, setRsvp] = useState('')
  const [method, setMethod] = useState('In a meeting room')
  return <Surface name="Calendar invitation" css={`
    .gws .event-head{display:grid;grid-template-columns:16px 1fr;align-items:baseline;gap:16px}.gws .event-color{width:15px;height:15px;border-radius:4px;background:#4285f4}.gws .event-line{display:grid;grid-template-columns:24px 1fr;align-items:center;gap:8px}.gws .event-line svg{color:var(--sub)}.gws .rsvp{border-top:1px solid var(--line);padding-top:12px}.gws .rsvp button{border:1px solid var(--line);min-width:56px}
  `}>
    <div className="pad stack"><div className="event-head"><i className="event-color" /><div><h2>Print review</h2><p>Friday, December 11 · 10:00 – 10:30am</p></div></div>
      <div className="event-line"><MapPin size={19} /><span>Studio B · Floor 2</span></div>
      <div className="event-line"><Users size={19} /><div><h3>3 guests</h3><small>{rsvp === 'Yes' ? '3 yes' : '2 yes'}{rsvp === 'No' ? ', 1 no' : rsvp === 'Maybe' ? ', 1 maybe' : ''}</small></div></div>
      <div className="event-line"><span className="avatar">N</span><div>Nora Chen <small>Organizer</small></div></div>
      <div className="event-line"><CalendarDays size={18} /><span>Studio calendar</span></div>
      <div className="rsvp row between"><strong>Going?</strong><div className="row">{['Yes', 'No', 'Maybe'].map(v => <button key={v} className="pill" aria-pressed={rsvp === v} onClick={() => setRsvp(v)}>{rsvp === v && <Check size={14} />}{v}</button>)}</div></div>
      {rsvp === 'Yes' && <label className="row">Joining <select className="field" value={method} onChange={e => setMethod(e.target.value)}><option>In a meeting room</option><option>Virtually</option></select></label>}
    </div>
  </Surface>
}

const sheetTasks = ['Cover proof', 'Photo credits', 'Press check']
const statuses = ['Not started', 'In progress', 'Done']

export function GoogleSheetsDropdown() {
  const [values, setValues] = useState([1, 2, 0])
  const [active, setActive] = useState(0)
  return <Surface name="Sheets dropdown chips" css={`
    .gws .formula{padding:7px 12px;border-bottom:1px solid var(--line);gap:12px}.gws .formula i{border-left:1px solid var(--line);padding-left:12px;color:var(--sub);font:italic 16px Georgia,serif}
    .gws .grid-sheet{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}.gws .grid-sheet td,.gws .grid-sheet th{border:1px solid var(--line);padding:7px 8px;text-align:left}.gws .grid-sheet thead th,.gws .grid-sheet tbody th{background:var(--soft);font-weight:400;text-align:center}.gws .grid-sheet th:first-child{width:30px}.gws .grid-sheet td[data-active=true]{outline:2px solid var(--blue);outline-offset:-2px}.gws .status-chip{width:100%;border:0;border-radius:20px;padding:4px 7px;font-size:12px;background:light-dark(#e8eaed,#45474a)}.gws .status-chip[data-value="1"]{background:light-dark(#c2e7ff,#004a77)}.gws .status-chip[data-value="2"]{background:light-dark(#b7e1cd,#185c37)}.gws .sheet-tab{color:var(--green);padding:10px 16px;font-weight:550}
  `}>
    <header className="bar row"><Sheet size={20} color="var(--green)" />Production tracker</header>
    <div className="formula row"><span>B{active + 2}</span><i>ƒx</i><span>{statuses[values[active]]}</span></div>
    <table className="grid-sheet" aria-label="Production tracker"><thead><tr><th /><th>A</th><th>B</th></tr></thead><tbody>
      <tr><th>1</th><td><strong>Deliverable</strong></td><td><strong>Status</strong></td></tr>
      {sheetTasks.map((task, i) => <tr key={task}><th>{i + 2}</th><td>{task}</td><td data-active={active === i}><select aria-label={task + ' status'} className="status-chip" data-value={values[i]} value={values[i]} onFocus={() => setActive(i)} onChange={e => {
        const value = Number(e.target.value)
        setActive(i); setValues(values.map((v, row) => row === i ? value : v))
      }}>{statuses.map((s, j) => <option key={s} value={j}>{s}</option>)}</select></td></tr>)}
    </tbody></table><footer className="sheet-tab row"><Sheet size={14} />Deliverables</footer>
  </Surface>
}

const keepItems = [
  { id: 1, text: 'Pack the light meter', done: false },
  { id: 2, text: 'Collect film from lab', done: false },
  { id: 3, text: 'Charge batteries', done: true },
]
export function GoogleKeepChecklist() {
  const [items, setItems] = useState(keepItems)
  const [draft, setDraft] = useState('')
  const [expanded, setExpanded] = useState(false)
  const nextId = useRef(4)
  const checked = items.filter(item => item.done)
  function itemLine(item: typeof keepItems[number]) {
    return <label key={item.id} className="keep-item"><input type="checkbox" checked={item.done} onChange={() => setItems(items.map(v => v.id === item.id ? { ...v, done: !v.done } : v))} /><span>{item.text}</span></label>
  }
  return <Surface name="Keep checklist" css={`
    .gws .keep-note{background:light-dark(#fff8b8,#4f4924);border-radius:19px}.gws .keep-item{display:flex;align-items:center;gap:12px;min-height:38px;cursor:pointer}.gws .keep-item input{width:17px;height:17px;accent-color:var(--sub);flex:none}.gws .keep-item input:checked+span{text-decoration:line-through;color:var(--sub)}.gws .keep-add{display:flex;align-items:center;gap:6px;border-block:1px solid color-mix(in srgb,var(--sub) 30%,transparent)}.gws .keep-add input{width:100%;min-width:0;border:0;background:transparent;padding:10px 2px}.gws .keep-disclose{justify-self:start;padding-left:0}
  `}>
    <div className="keep-note pad stack"><h2>Camera bag</h2><div>{items.filter(item => !item.done).map(itemLine)}</div>
      <form className="keep-add" onSubmit={e => { e.preventDefault(); if (draft.trim()) { setItems([...items, { id: nextId.current++, text: draft.trim(), done: false }]); setDraft('') } }}>
        <button type="submit" className="icon" aria-label="Add list item" disabled={!draft.trim()}><Plus size={18} /></button><input aria-label="List item" placeholder="List item" value={draft} onChange={e => setDraft(e.target.value)} />
      </form>
      {!!checked.length && <button className="keep-disclose" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}{checked.length} checked {checked.length === 1 ? 'item' : 'items'}</button>}
      {expanded && !!checked.length && <div>{checked.map(itemLine)}</div>}
    </div>
  </Surface>
}

const twoDigits = (n: number) => String(n).padStart(2, '0')

export function GoogleTimeDial() {
  const [saved, setSaved] = useState('09:30')
  const [draft, setDraft] = useState(saved)
  const [open, setOpen] = useState(true)
  const [keyboard, setKeyboard] = useState(false)
  const [unit, setUnit] = useState<'hour' | 'minute'>('hour')
  const [hours, minutes] = draft.split(':').map(Number)
  const hour = hours % 12 || 12
  const pm = hours >= 12
  const angle = unit === 'hour' ? hour * 30 : minutes * 6
  function changeTime(h: number, m: number) { setDraft(twoDigits(h) + ':' + twoDigits(m)) }
  return <Surface name="Material time picker" css={`
    .gws .time-picker{border-radius:19px;background:var(--soft)}.gws .dial-head{display:flex;align-items:center;justify-content:center;gap:4px}.gws .dial-head>button{min-width:min(20cqi,72px);border-radius:8px;background:var(--paper);font-size:clamp(28px,9cqi,46px);line-height:1.3;font-weight:400}.gws .dial-head>button[aria-pressed=true]{background:var(--tint);color:var(--blue)}
    .gws .period{display:grid;margin-left:6px}.gws .period button{border-radius:5px;min-height:27px;padding:2px 8px;border:1px solid var(--line)}
    .gws .clock-face{width:min(100%,244px);aspect-ratio:1;background:var(--paper);border-radius:50%;margin:4px auto;position:relative}.gws .hand{position:absolute;left:calc(50% - 1px);bottom:50%;width:2px;height:39%;transform-origin:center bottom;background:var(--blue)}.gws .clock-face::after{content:'';position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:var(--blue);transform:translate(-50%,-50%);pointer-events:none}.gws .tick{position:absolute;width:17%;height:17%;min-height:0;padding:0;transform:translate(-50%,-50%)}.gws .tick[aria-pressed=true]{background:var(--blue);color:var(--onBlue)}.gws .time-entry{justify-self:center;font-size:25px}
  `}>
    {open ? <div className="pad stack time-picker"><small>{keyboard ? 'Enter time' : 'Select time'}</small>
      {keyboard ? <input className="field time-entry" aria-label="Time" type="time" value={draft} onChange={e => setDraft(e.target.value)} /> : <>
        <div className="dial-head"><button aria-label="Select hours" aria-pressed={unit === 'hour'} onClick={() => setUnit('hour')}>{twoDigits(hour)}</button><b>:</b><button aria-label="Select minutes" aria-pressed={unit === 'minute'} onClick={() => setUnit('minute')}>{twoDigits(minutes)}</button>
          <div className="period">{['AM', 'PM'].map((v, i) => <button className="pill" key={v} aria-pressed={Number(pm) === i} onClick={() => changeTime(hour % 12 + i * 12, minutes)}>{v}</button>)}</div></div>
        <div className="clock-face" role="group" aria-label={unit === 'hour' ? 'Hours' : 'Minutes'}>
          <i className="hand" style={{ transform: 'rotate(' + angle + 'deg)' }} />
          {Array.from({ length: 12 }, (_, i) => {
            const rad = i * Math.PI / 6
            const value = unit === 'hour' ? i || 12 : i * 5
            return <button key={i} className="tick" aria-label={unit === 'hour' ? value + (value === 1 ? ' hour' : ' hours') : value + ' minutes'} aria-pressed={value === (unit === 'hour' ? hour : minutes)} style={{ left: (50 + Math.sin(rad) * 39) + '%', top: (50 - Math.cos(rad) * 39) + '%' }} onClick={() => {
              if (unit === 'hour') { changeTime(i + (pm ? 12 : 0), minutes); setUnit('minute') }
              else changeTime(hours, value)
            }}>{unit === 'hour' ? value : twoDigits(value)}</button>
          })}
        </div></>}
      <div className="row between"><button className="icon" aria-label={keyboard ? 'Switch to clock' : 'Switch to keyboard'} onClick={() => { if (!draft) setDraft(saved); setKeyboard(!keyboard) }}>{keyboard ? <Clock3 size={20} /> : <Keyboard size={20} />}</button>
        <div className="row"><button className="action" onClick={() => setOpen(false)}>Cancel</button><button className="action" disabled={!draft} onClick={() => { setSaved(draft); setOpen(false) }}>OK</button></div></div>
    </div> : <div className="row between pad"><h3>Start time</h3><button className="action" onClick={() => { setDraft(saved); setUnit('hour'); setKeyboard(false); setOpen(true) }}><Clock3 size={16} />{saved}</button></div>}
  </Surface>
}

const driveFiles = [
  { name: 'Press walkthrough.mp4', mb: 840, kind: 'Video', icon: Video, date: 'Dec 8' },
  { name: 'Contact sheet.tif', mb: 112, kind: 'Image', icon: FileImage, date: 'Dec 7' },
  { name: 'Printer proof.pdf', mb: 24, kind: 'PDF', icon: FileText, date: 'Dec 4' },
]
const driveUsage = [
  { name: 'Drive', gb: 5.2, color: '#4285f4' }, { name: 'Gmail', gb: 1.3, color: '#ea4335' }, { name: 'Photos', gb: 2.1, color: '#fbbc04' },
]
export function GoogleDriveStorage() {
  const [desc, setDesc] = useState(true)
  const [details, setDetails] = useState('')
  const ordered = [...driveFiles].sort((a, b) => desc ? b.mb - a.mb : a.mb - b.mb)
  const used = driveUsage.reduce((n, p) => n + p.gb, 0)
  return <Surface name="Drive storage" css={`
    .gws .capacity{height:9px;background:var(--soft);border-radius:9px;display:flex;overflow:hidden}.gws .legend{column-gap:14px;font-size:12px;color:var(--sub)}.gws .legend i{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:4px}.gws .drive-file{width:100%;text-align:left;justify-content:space-between;flex-wrap:nowrap;border-radius:4px;padding:10px 0;border-top:1px solid var(--line)}.gws .drive-file span:first-child{display:flex;align-items:center;gap:8px;min-width:0}.gws .drive-file span:last-child{white-space:nowrap}.gws .drive-detail{background:var(--soft);border-radius:8px;padding:10px}.gws .capacity-num{font-size:28px;letter-spacing:-1px}
  `}><div className="pad stack"><h2 className="row"><HardDrive size={22} />Storage</h2>
      <p><strong className="capacity-num">{used.toFixed(1)} GB</strong> of 15 GB used</p>
      <div className="capacity" aria-hidden="true">{driveUsage.map(p => <i key={p.name} style={{ background: p.color, width: p.gb / 15 * 100 + '%' }} />)}</div>
      <div className="row legend">{driveUsage.map(p => <span key={p.name}><i style={{ background: p.color }} />{p.name} · {p.gb} GB</span>)}</div>
      <div><div className="row between"><small>File name</small><button className="action" aria-label={'Storage used, ' + (desc ? 'largest' : 'smallest') + ' first'} onClick={() => setDesc(!desc)}>Storage used{desc ? <ArrowDown size={14} /> : <ArrowUp size={14} />}</button></div>
        {ordered.map(({ name, mb, kind, icon: Icon, date }) => <div key={name}><button className="drive-file" aria-expanded={details === name} onClick={() => setDetails(details === name ? '' : name)}><span><Icon size={16} color="var(--blue)" />{name}</span><span>{mb} MB</span></button>
          {details === name && <p className="drive-detail">{kind} · My Drive · Modified {date}</p>}</div>)}</div>
    </div>
  </Surface>
}

const albumPhotos = [
  { label: 'River at dusk', src: portoRiver }, { label: 'Tiled facade', src: portoFacade }, { label: 'Lunch in Porto', src: portoDining },
]
export function GooglePhotosAlbum() {
  const [album, setAlbum] = useState([0])
  const [adding, setAdding] = useState(false)
  const [selection, setSelection] = useState<number[]>([])
  return <Surface name="Photos album" css={`
    .gws .album-cover{position:relative;border-radius:19px 19px 0 0;overflow:hidden;background:#243442}.gws .album-cover img{width:100%;height:clamp(150px,43cqi,240px);object-fit:cover;display:block}.gws .album-title{position:absolute;inset:auto 0 0;padding:26px 16px 12px;background:linear-gradient(transparent,#000b);color:white}.gws .photo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px}.gws .photo-grid img{display:block;width:100%;aspect-ratio:1;object-fit:cover}.gws .photo-tile{display:block;position:relative;padding:0;border-radius:0;overflow:hidden;background:var(--tint)}.gws .photo-tile[aria-pressed=true] img{transform:scale(.88);border-radius:8px}.gws .photo-check{position:absolute;left:5px;top:5px;background:var(--blue);border:2px solid white;border-radius:50%;color:var(--onBlue)}.gws .photo-tile:disabled{opacity:.65}
  `}>
    {adding ? <div className="pad stack"><div className="row between"><button className="icon" aria-label="Cancel adding photos" onClick={() => setAdding(false)}><ArrowLeft size={20} /></button><h3>{selection.length ? selection.length + ' selected' : 'Select photos'}</h3><button className="primary" disabled={!selection.length} onClick={() => { setAlbum([...album, ...selection]); setAdding(false) }}>Add</button></div>
      <h3>Saturday, Oct 10</h3><div className="photo-grid">{albumPhotos.map((photo, i) => {
        const chosen = selection.includes(i)
        const included = album.includes(i)
        return <button className="photo-tile" key={photo.label} aria-label={photo.label + (included ? ', already in album' : '')} disabled={included} aria-pressed={chosen || included}
          onClick={() => setSelection(chosen ? selection.filter(v => v !== i) : [...selection, i])}><img src={photo.src} alt="" />{(chosen || included) && <Check className="photo-check" size={20} />}</button>
      })}</div></div> : <>
      <div className="album-cover"><img src={albumPhotos[0].src} alt="Porto waterfront" /><div className="album-title"><h2>Weekend in Porto</h2><span>{album.length} {album.length === 1 ? 'photo' : 'photos'}</span></div></div>
      <div className="pad stack"><div className="row between"><h3>Oct 10</h3><button className="action" disabled={album.length === albumPhotos.length} onClick={() => { setSelection([]); setAdding(true) }}><ImagePlus size={17} />Add photos</button></div>
        <div className="photo-grid">{[...album].sort().map(i => <img key={i} src={albumPhotos[i].src} alt={albumPhotos[i].label} />)}</div></div></>}
  </Surface>
}

const chromeColors = [
  ['Blue', '#8ab4f8'], ['Red', '#f28b82'], ['Yellow', '#fdd663'], ['Green', '#81c995'], ['Purple', '#c58af9'],
]
const groupedTabs = ['Print brief', 'Shot list']
export function GoogleChromeTabGroup() {
  const [name, setName] = useState('Studio')
  const [color, setColor] = useState(0)
  const [open, setOpen] = useState(true)
  const [editing, setEditing] = useState(true)
  const [active, setActive] = useState(0)
  const groupName = name.trim() || 'Tab group'
  function toggle() {
    setOpen(!open)
    if (open) setActive(-1)
  }
  return <Surface name="Chrome tab group" css={`
    .gws .strip{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;background:var(--soft);padding:8px 8px 0;border-radius:19px 19px 0 0}.gws .strip button{border-radius:9px 9px 0 0;font-size:12px;padding:5px 7px}.gws .strip .group-label{align-self:center;max-width:100%;border-radius:7px;min-height:26px;color:#202124;font-weight:600}.gws .strip .tab[aria-pressed=true]{background:var(--paper)}.gws .omnibox{flex:1;min-width:0;display:flex;align-items:center;gap:8px;border-radius:24px;background:var(--soft);padding:7px 12px;font-size:13px}.gws .group-editor{border-radius:14px;background:var(--soft);padding:12px}.gws .group-editor input{width:100%}.gws .swatches button{width:37px;height:37px;padding:0}.gws .swatches span{width:23px;height:23px;border-radius:50%;display:grid;place-items:center;color:#202124}
  `}>
    <div className="strip"><button className="group-label" style={{ background: chromeColors[color][1] }} aria-expanded={open} onClick={toggle} onContextMenu={e => { e.preventDefault(); setEditing(true) }}>{groupName}</button>
      {open && groupedTabs.map((tab, i) => <button className="tab" key={tab} style={{ borderBottom: '3px solid ' + chromeColors[color][1] }} aria-pressed={active === i} onClick={() => setActive(i)}>{tab}</button>)}
      <button className="tab" aria-pressed={active === -1} onClick={() => setActive(-1)}>New Tab</button></div>
    <div className="pad stack"><div className="row"><div className="omnibox"><SlidersHorizontal size={14} />{['docs.google.com', 'sheets.google.com'][active] || 'Search Google'}</div><button aria-label="Edit tab group" className="icon" aria-expanded={editing} onClick={() => setEditing(!editing)}><Pencil size={17} /></button></div>
      {editing && <div className="group-editor stack"><label className="stack">Group name<input className="field" value={name} maxLength={36} onChange={e => setName(e.target.value)} /></label>
        <div className="row swatches" role="group" aria-label="Group color">{chromeColors.map(([label, fill], i) => <button key={label} aria-label={label} aria-pressed={i === color} onClick={() => setColor(i)}><span style={{ background: fill }}>{i === color && <Check size={15} />}</span></button>)}</div>
        <div className="row end"><button className="action" onClick={() => setEditing(false)}>Done</button></div></div>}
    </div>
  </Surface>
}

// Local hourly and minute samples for three videos in the report.
const realtimeVideos = [
  { title: 'A walk along the Douro', hourly: [8,6,3,3,2,1,4,5,8,12,18,22,29,27,21,18,19,23,28,34,25,19,16,12,9,7,5,4,2,3,5,7,11,16,21,27,35,30,24,21,25,32,38,40,31,25,21,18], minutes: [0,1,0,0,1,0,0,0,1,0,0,0,0,1,0,1,0,0,1,1,0,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1] },
  { title: 'Inside the print studio', hourly: [4,2,2,1,1,2,2,4,6,8,12,16,18,14,12,9,12,14,16,15,12,9,8,5,4,3,1,1,1,2,2,5,7,12,13,19,22,18,16,13,12,15,19,17,14,12,10,9], minutes: [0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0] },
  { title: 'Azulejos in afternoon light', hourly: [1,2,1,0,1,1,1,2,3,4,3,7,9,8,6,5,7,8,9,11,9,5,4,2,3,1,1,1,0,1,2,2,4,6,8,9,12,11,8,10,7,9,11,13,12,9,6,5], minutes: [0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0] },
]
export function GoogleStudioRealtime() {
  const [period, setPeriod] = useState<'hourly' | 'minutes'>('hourly')
  const [video, setVideo] = useState('')
  const series = realtimeVideos[0][period].map((_, i) => realtimeVideos.reduce((sum, v) => sum + (!video || v.title === video ? v[period][i] : 0), 0))
  const peak = Math.max(...series, 1)
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
  return <Surface name="YouTube Studio realtime" css={`
    .gws .yt-total{font:600 34px/1.15 Roboto,Arial,sans-serif;letter-spacing:-1px}.gws .yt-bars{width:100%;height:86px;display:block;color:light-dark(#008fa6,#36c4d7);border-bottom:1px solid var(--line)}.gws .yt-video{border-radius:4px;width:100%;justify-content:space-between;text-align:left;padding-inline:4px;border-top:1px solid var(--line)}.gws .yt-video[aria-pressed=true]{background:var(--soft);font-weight:600}.gws .yt-video span:last-child{font-variant-numeric:tabular-nums}.gws .yt-period{border-radius:20px;padding:6px 9px;font-size:13px;background:var(--soft);border:0;color:var(--ink)}
  `}><div className="pad stack"><div className="row between"><h2>Realtime</h2><select aria-label="Reporting period" className="yt-period" value={period} onChange={e => setPeriod(e.target.value as typeof period)}><option value="hourly">Last 48 hours</option><option value="minutes">Last 60 minutes</option></select></div>
      <div><div className="yt-total" aria-live="polite">{sum(series).toLocaleString('en-US')}</div><small>Views · {video || 'Channel'}</small></div>
      <figure><svg className="yt-bars" viewBox={'0 0 ' + series.length * 5 + ' 100'} preserveAspectRatio="none" role="img" aria-label={period === 'hourly' ? 'Views by hour' : 'Views by minute'}>{series.map((v, i) => <rect key={i} x={i * 5} y={100 - v / peak * 96} width="4" height={v / peak * 96} fill="currentColor"><title>{(series.length - i) + (period === 'hourly' ? 'h' : 'm') + ' ago · ' + v + ' views'}</title></rect>)}</svg>
        <figcaption className="row between"><small>{period === 'hourly' ? '−48h' : '−60m'}</small><small>Now</small></figcaption></figure>
      <div><div className="row between"><h3>Top videos</h3>{video && <button className="action" onClick={() => setVideo('')}>All videos</button>}</div>{realtimeVideos.map(v => <button key={v.title} className="yt-video" aria-pressed={video === v.title} onClick={() => setVideo(video === v.title ? '' : v.title)}><span>{v.title}</span><span>{sum(v[period])}</span></button>)}</div></div>
  </Surface>
}
