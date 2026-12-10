import { useId, useState, type ReactNode } from 'react'
import {
  Archive, ArchiveRestore, BadgeCheck, BookOpen, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, Circle, Code2, FileText, FolderOpen, GanttChart, Hash, Inbox, Mail, MailOpen,
  MessageSquare, MoreHorizontal, PenLine, Plus, Table2, Type, WrapText,
} from 'lucide-react'

const deskStyles = `
.nt-desk{color-scheme:light;--ink:light-dark(#37352f,#e6e5e2);--muted:light-dark(#75736c,#aaa8a2);--line:light-dark(#e6e5e1,#383836);--paper:light-dark(#fff,#191919);--soft:light-dark(#f7f6f3,#252524);--blue:light-dark(#196dad,#89bff1);--tint:light-dark(#e4eff8,#253c50);--sage:light-dark(#dfebe2,#2c4436);--amber:light-dark(#f5e8cd,#4f422c);--rose:light-dark(#f2e0e7,#4a333e);background:var(--paper);color:var(--ink);width:100%;min-width:0;container-type:inline-size;border:1px solid var(--line);border-radius:8px;font:14px/1.48 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;overflow-wrap:anywhere}
.dark .nt-desk,[data-theme=dark] .nt-desk{color-scheme:dark}
.nt-desk *{box-sizing:border-box}.nt-desk :where(h3,h4,p,blockquote,pre){margin:0}
.nt-desk button,.nt-desk input,.nt-desk select{font:inherit;color:inherit;max-width:100%;min-width:0}
.nt-desk button{border:0;background:transparent;cursor:pointer;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;text-align:left;gap:5px;padding:4px 7px;min-height:30px}
.nt-desk button:hover{background:var(--soft)}.nt-desk button[aria-pressed=true]{color:var(--blue);background:var(--tint)}
.nt-desk button:disabled{opacity:.45;cursor:default}.nt-desk :focus-visible{outline:2px solid #2383e2;outline-offset:-2px}
.nt-desk input:not([type=checkbox]),.nt-desk select{background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:4px 7px}
.nt-desk input[type=checkbox]{accent-color:#2383e2}.nt-desk svg{flex-shrink:0}
.nt-body{padding:clamp(12px,4.5cqi,26px)}.nt-path,.nt-row,.nt-title,.nt-tools,.nt-field{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.nt-path{padding:7px 11px;font-size:12px;color:var(--muted);border-bottom:1px solid var(--line)}
.nt-title{margin-bottom:14px}.nt-title h3{font-size:clamp(21px,6.4cqi,30px);letter-spacing:-.04em;line-height:1.13;font-weight:720}
.nt-tools{border-bottom:1px solid var(--line);margin:4px 0 7px;font-size:13px;padding-bottom:4px}
.nt-view{display:inline-flex;align-items:center;gap:6px;font-weight:600;padding:3px 0}
.nt-desk .nt-end{margin-left:auto}.nt-desk small,.nt-muted{color:var(--muted);font-size:12px}
.nt-grid{width:100%;border-collapse:collapse;font-size:13px}.nt-grid :where(th,td){border-bottom:1px solid var(--line);padding:6px;text-align:left}.nt-grid th{font-weight:450;color:var(--muted)}
.nt-titlecell{display:inline-flex;align-items:center;gap:5px}.nt-sub{padding-left:18px;border-left:1px solid var(--line);margin-left:12px}
.nt-form{display:flex;align-items:center;gap:5px;margin-top:8px}.nt-form input{flex:1;width:0}
.nt-card{border:1px solid var(--line);border-radius:6px;padding:10px;margin-top:9px}
.nt-field{justify-content:space-between;margin:7px 0}.nt-field>span:first-child{color:var(--muted)}
.nt-desk .nt-action{background:#2377bc;color:white}.nt-desk .nt-action:hover{background:#1868aa}
.nt-avatar{display:inline-grid;place-items:center;width:23px;height:23px;border-radius:5px;background:var(--rose);font:600 12px Georgia,serif}
.nt-tabs{display:flex;gap:4px;flex-wrap:wrap}.nt-desk .nt-tab[aria-pressed=true]{background:transparent;color:var(--ink);box-shadow:0 2px var(--ink);border-radius:0}
.nt-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));font-size:12px}
.nt-track{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;min-height:35px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px calc(100% / 7));border-bottom:1px solid var(--line)}
.nt-desk button.nt-bar{justify-content:start;margin:2px;min-height:27px;padding:3px 5px;font-size:12px;overflow:hidden;white-space:nowrap;border:1px solid var(--line);background:var(--sage)}.nt-bar span{overflow:hidden;text-overflow:ellipsis}
.nt-desk button.nt-bar[aria-pressed=true]{outline:2px solid var(--blue);outline-offset:-1px;color:var(--ink)}
.nt-summary{margin:10px 0;color:var(--muted)}.nt-desk blockquote{border-left:3px solid currentColor;padding:3px 12px;margin-top:12px}
.nt-desk .nt-highlight{display:inline;padding:0 2px;min-height:0;border-radius:1px;background:var(--amber);border-bottom:2px solid #d3a44b}
.nt-comment{display:grid;grid-template-columns:23px 1fr;gap:7px;margin:9px 0}.nt-comment p{white-space:pre-wrap}
.nt-fonts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.nt-fonts button{flex-direction:column;gap:0}.nt-fonts strong{font-size:23px}
.nt-code{margin:10px 0 5px;background:var(--soft);border-radius:5px;padding:10px}.nt-code pre{overflow:auto;font:13px/1.7 ui-monospace,monospace;padding:10px 2px;color:var(--ink)}.nt-code em{font-style:normal;color:var(--blue)}
.nt-meter{display:inline-block;width:54px;height:6px;border-radius:6px;background:var(--line);overflow:hidden}.nt-meter i{display:block;height:100%;background:#448361}.nt-id{font:12px ui-monospace,monospace;color:var(--muted)}
.nt-note{display:grid;grid-template-columns:24px 1fr auto;align-items:start;gap:8px;padding:9px 0;border-bottom:1px solid var(--line)}
.nt-calendar>div{border:1px solid var(--line);border-right:0;padding:3px;min-height:74px;min-width:0}.nt-calendar>div:last-child{border-right:1px solid var(--line)}
.nt-desk .nt-event{width:100%;display:block;margin-top:5px;padding:3px;background:var(--tint);font-size:12px;line-height:1.25;overflow-wrap:normal;overflow:hidden;text-overflow:ellipsis}
.nt-day{display:block;color:var(--muted);text-align:center;padding:3px}.nt-pagecopy h4{line-height:1.3;font-family:inherit;font-size:1.45em;font-weight:700;margin-bottom:6px}
@container(max-width:320px){.nt-body{padding:10px}.nt-calendar>div{padding:1px}.nt-desk .nt-event{font-size:11px}.nt-note{column-gap:4px}}
@media(pointer:coarse){.nt-desk :where(button,select,input:not([type=checkbox])){min-height:40px}}
`

function Desk({ space, title, icon, children }: { space: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="nt-desk w-full" aria-label={title}>
    <style href="notion-desks-127" precedence="default">{deskStyles}</style>
    <div className="nt-path"><BookOpen size={14} />Studio wiki<ChevronRight size={12} />{space}</div>
    <div className="nt-body"><div className="nt-title">{icon}<h3>{title}</h3></div>{children}</div>
  </section>
}

function AddRow({ label, onAdd }: { label: string; onAdd: (value: string) => void }) {
  const [name, setName] = useState('')
  return <form className="nt-form" onSubmit={event => {
    event.preventDefault()
    if (name.trim()) { onAdd(name.trim()); setName('') }
  }}>
    <Plus size={14} /><input aria-label={label} placeholder={label} value={name} onChange={event => setName(event.target.value)} />
    <button className="nt-action" disabled={!name.trim()}>Add</button>
  </form>
}

export function SubItemTable() {
  const [open, setOpen] = useState(true)
  const [tasks, setTasks] = useState([{ name: 'Select paper stock', done: true }, { name: 'Approve the jacket', done: false }])
  return <Desk space="Production" title="Print checklist" icon={<FolderOpen size={27} />}>
    <div className="nt-tools"><span className="nt-view"><Table2 size={15} />Tasks</span></div>
    <table className="nt-grid"><thead><tr><th>Aa　Task name</th><th>Done</th></tr></thead><tbody>
      <tr><td><button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}<FileText size={14} /><b>First edition</b></button></td><td><small>{tasks.filter(t => t.done).length}/{tasks.length}</small></td></tr>
      {open && tasks.map((task, i) => <tr key={i}><td><span className="nt-titlecell nt-sub"><FileText size={13} />{task.name}</span></td>
        <td><input type="checkbox" aria-label={task.name} checked={task.done} onChange={event => setTasks(tasks.map((t, index) => index === i ? { ...t, done: event.target.checked } : t))} /></td></tr>)}
    </tbody></table>
    {open && <AddRow label="New sub-item" onAdd={name => setTasks([...tasks, { name, done: false }])} />}
  </Desk>
}

const printStages = [
  { name: 'Typeset', start: 0, end: 2, tone: 'sage' },
  { name: 'Proof', start: 2, end: 4, tone: 'amber' },
  { name: 'Bind', start: 4, end: 6, tone: 'rose' },
]
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function ProductionTimeline() {
  const [stages, setStages] = useState(printStages)
  const [active, setActive] = useState(0)
  const selected = stages[active]
  function resize(field: 'start' | 'end', day: number) {
    setStages(stages.map((stage, i) => i === active ? { ...stage, [field]: day } : stage))
  }
  return <Desk space="Production" title="Press schedule" icon={<GanttChart size={27} />}>
    <div className="nt-tools"><span className="nt-view"><GanttChart size={15} />Timeline</span><small className="nt-end">Jun 8–14, 2026</small></div>
    <div className="nt-days">{week.map((day, i) => <span className="nt-day" key={day}>{day}<br />{8+i}</span>)}</div>
    {stages.map((stage, i) => <div className="nt-track" key={stage.name}>
      <button className="nt-bar" aria-pressed={active === i} onClick={() => setActive(i)} style={{ gridColumn: `${stage.start + 1} / ${stage.end + 2}`, background: `var(--${stage.tone})` }}><span>{stage.name}</span></button>
    </div>)}
    <div className="nt-card"><b className="nt-titlecell"><FileText size={15} />{selected.name}</b>
      <div className="nt-row">{(['start', 'end'] as const).map(field => <label key={field}>{field === 'start' ? 'Start ' : 'End '}
        <select value={selected[field]} onChange={e => resize(field, Number(e.target.value))}>
          {week.map((day, i) => <option key={day} value={i} disabled={field === 'start' ? i > selected.end : i < selected.start}>{day} {8+i}</option>)}
        </select></label>)}</div>
    </div>
  </Desk>
}

export function WikiVerification() {
  const [expiry, setExpiry] = useState('')
  const [editing, setEditing] = useState(false)
  const [term, setTerm] = useState('90 days')
  function verify() {
    const until = new Date()
    until.setDate(until.getDate() + parseInt(term))
    setExpiry(term === 'Indefinitely' ? 'Indefinitely' : until.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))
    setEditing(false)
  }
  return <Desk space="Handbook" title="Press handoff" icon={<BookOpen size={27} />}>
    <div className="nt-field"><span>Owner</span><span className="nt-titlecell"><span className="nt-avatar">M</span>Mara Chen</span></div>
    <div className="nt-field"><span>Verification</span><button aria-expanded={editing} onClick={() => setEditing(!editing)} style={{ color: expiry ? 'var(--blue)' : undefined }}>
      {expiry ? <BadgeCheck size={17} /> : <Circle size={14} />}{expiry ? 'Verified' : 'Verify page'}<ChevronDown size={12} /></button></div>
    {expiry && <p className="nt-muted" aria-live="polite">{expiry === 'Indefinitely' ? 'Verified indefinitely' : `Verified until ${expiry}`}</p>}
    {editing && <div className="nt-card"><label className="nt-field">Verify for <select value={term} onChange={e => setTerm(e.target.value)}>{['30 days', '90 days', 'Indefinitely'].map(t => <option key={t}>{t}</option>)}</select></label>
      <div className="nt-row"><button className="nt-action" onClick={verify}><BadgeCheck size={14} />Verify</button>{expiry && <button onClick={() => { setExpiry(''); setEditing(false) }}>Remove verification</button>}</div></div>}
    <blockquote>Send one imposed proof and one reader’s spread with every print handoff.</blockquote>
  </Desk>
}

export function InlineDiscussion() {
  const [open, setOpen] = useState(true)
  const [resolved, setResolved] = useState(false)
  const [replies, setReplies] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  return <Desk space="Editorial" title="Jacket brief" icon={<PenLine size={26} />}>
    <p>Print the title on {resolved ? 'uncoated linen' : <button className="nt-highlight" aria-expanded={open} onClick={() => setOpen(!open)}>uncoated linen</button>} and leave the spine unprinted.</p>
    {resolved && <button onClick={() => setOpen(!open)} aria-expanded={open}><MessageSquare size={14} />Resolved discussions (1)</button>}
    {open && <div className="nt-card"><div className="nt-row"><MessageSquare size={14} /><strong>Discussion</strong>
      <button className="nt-end" onClick={() => { setResolved(!resolved); setOpen(resolved) }}><Check size={14} />{resolved ? 'Reopen' : 'Resolve'}</button></div>
      <div className="nt-comment"><span className="nt-avatar">M</span><div><b>Mara</b><p>Does the ink hold on the linen sample?</p></div></div>
      {replies.map((reply, i) => <div className="nt-comment" key={i}><span className="nt-avatar" style={{background:'var(--sage)'}}>J</span><div><b>Jules</b><p>{reply}</p></div></div>)}
      {!resolved && <form className="nt-form" onSubmit={e => { e.preventDefault(); if (draft.trim()) { setReplies([...replies, draft.trim()]); setDraft('') } }}>
        <input aria-label="Reply to discussion" placeholder="Reply…" value={draft} onChange={e => setDraft(e.target.value)} /><button className="nt-action" disabled={!draft.trim()}>Reply</button></form>}
    </div>}
  </Desk>
}

const pageFonts = { Default: 'inherit', Serif: 'Georgia,serif', Mono: 'ui-monospace,monospace' }

export function PageTypography() {
  const [font, setFont] = useState<keyof typeof pageFonts>('Serif')
  const [small, setSmall] = useState(false)
  const [open, setOpen] = useState(true)
  return <Desk space="Writing" title="Specimen notes" icon={<Type size={27} />}>
    <div className="nt-row"><small>Field journal · No. 04</small><button className="nt-end" aria-label="Page options" aria-expanded={open} onClick={() => setOpen(!open)}><MoreHorizontal size={18} /></button></div>
    <article className="nt-pagecopy" style={{fontFamily:pageFonts[font], fontSize:small ? 13 : 16}}>
      <h4>The italic cut</h4><p>At text size the narrow f leans into the next letter. In the margin, its curved tail looks almost handwritten.</p>
    </article>
    {open && <div className="nt-card"><small>Style</small><div className="nt-fonts">{(Object.keys(pageFonts) as (keyof typeof pageFonts)[]).map(name =>
      <button key={name} aria-pressed={name === font} onClick={() => setFont(name)}><strong style={{fontFamily:pageFonts[name]}}>Ag</strong>{name}</button>)}</div>
      <label className="nt-field"><span>Small text</span><input type="checkbox" role="switch" checked={small} onChange={e => setSmall(e.target.checked)} /></label>
    </div>}
  </Desk>
}

export function CodeBlock() {
  const [wrap, setWrap] = useState(false)
  const [caption, setCaption] = useState('')
  const [showCaption, setShowCaption] = useState(false)
  const [language, setLanguage] = useState('CSS')
  return <Desk space="Design notes" title="Typesetting recipe" icon={<Code2 size={27} />}>
    <p>Use the text face for long passages and keep the fallback stack on the same baseline.</p>
    <div className="nt-code"><div className="nt-row"><select aria-label="Code language" value={language} onChange={e => setLanguage(e.target.value)}><option>CSS</option><option>Plain text</option></select>
      <button className="nt-end" aria-label="Wrap code" aria-pressed={wrap} onClick={() => setWrap(!wrap)}><WrapText size={16} /></button>
      <button aria-expanded={showCaption} onClick={() => setShowCaption(!showCaption)}>Caption</button></div>
      <pre style={{whiteSpace:wrap ? 'pre-wrap' : 'pre', overflowWrap:wrap ? 'anywhere' : 'normal'}}><code>{language === 'CSS' ? <em>.reading-room</em> : '.reading-room'}{' {\n  '}{language === 'CSS' ? <em>font-family</em> : 'font-family'}{': "Source Serif 4", Georgia, "Times New Roman", serif;\n  '}{language === 'CSS' ? <em>line-height</em> : 'line-height'}{': 1.6;\n}'}</code></pre>
    </div>
    {showCaption ? <input aria-label="Code caption" placeholder="Add a caption…" value={caption} onChange={e => setCaption(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') setShowCaption(false) }} /> : caption && <small>{caption}</small>}
  </Desk>
}

export function IssueIdentifiers() {
  const [prefix, setPrefix] = useState('PRESS')
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(prefix)
  const [names, setNames] = useState(['Spine text alignment', 'Missing folio'])
  return <Desk space="Production" title="Proof corrections" icon={<Hash size={27} />}>
    <div className="nt-tools"><span className="nt-view"><Table2 size={15} />Issue log</span></div>
    <table className="nt-grid"><thead><tr><th><button aria-label="Edit ID property" aria-expanded={editing} onClick={() => { setDraft(prefix); setEditing(!editing) }}><Hash size={13} />ID<ChevronDown size={12} /></button></th><th>Aa　Name</th></tr></thead>
      <tbody>{names.map((name, i) => <tr key={i}><td className="nt-id">{prefix && prefix + '-'}{41+i}</td><td><span className="nt-titlecell"><FileText size={14} />{name}</span></td></tr>)}</tbody></table>
    {editing && <form className="nt-card nt-row" onSubmit={e => { e.preventDefault(); setPrefix(draft.trim()); setEditing(false) }}>
      <label>Prefix <input size={9} value={draft} onChange={e => setDraft(e.target.value)} /></label><button className="nt-action">Save</button>
    </form>}
    <AddRow label="New issue" onAdd={name => setNames([...names, name])} />
  </Desk>
}

export function NumberProgress() {
  const [mode, setMode] = useState('Bar')
  const [counts, setCounts] = useState([16, 9, 4])
  const [total, setTotal] = useState(20)
  const [settings, setSettings] = useState(true)
  return <Desk space="Editorial" title="Proofed pages" icon={<BookOpen size={26} />}>
    <div className="nt-tools"><span className="nt-view"><Table2 size={15} />Signatures</span></div>
    <table className="nt-grid"><thead><tr><th>Aa　Section</th><th><button aria-expanded={settings} onClick={() => setSettings(!settings)}><Hash size={13} />Proofed<ChevronDown size={12} /></button></th></tr></thead>
      <tbody>{['Foreword', 'Specimens', 'Colophon'].map((name, i) => {
        const fraction = Math.min(counts[i] / total, 1)
        return <tr key={name}><td><span className="nt-titlecell"><FileText size={14} />{name}</span></td><td><div className="nt-row">
          {mode === 'Bar' && <span className="nt-meter" aria-hidden="true"><i style={{width: fraction * 100 + '%'}} /></span>}
          {mode === 'Ring' && <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="var(--line)" strokeWidth="3" /><circle cx="10" cy="10" r="7" fill="none" stroke="#448361" strokeWidth="3" pathLength="100" strokeDasharray={`${fraction * 100} 100`} transform="rotate(-90 10 10)" /></svg>}
          <input aria-label={name + ' proofed pages'} type="number" min="0" value={counts[i]} style={{width:'4.5em'}} onChange={e => setCounts(counts.map((n, j) => j === i ? Math.max(0, Math.floor(Number(e.target.value))) : n))} />
        </div></td></tr>
      })}</tbody></table>
    {settings && <div className="nt-card"><div className="nt-field"><span>Show as</span><div className="nt-tabs">{['Number','Bar','Ring'].map(m => <button key={m} aria-pressed={m === mode} onClick={() => setMode(m)}>{m}</button>)}</div></div>
      {mode !== 'Number' && <label className="nt-field"><span>Divide by</span><input style={{width:'5em'}} type="number" min="1" value={total} onChange={e => setTotal(Math.max(1, Math.floor(Number(e.target.value))))} /></label>}
    </div>}
  </Desk>
}

const notices = [
  { author: 'Mara', page: 'Jacket brief', message: 'mentioned you in a comment', time: '8m', read: false, archived: false },
  { author: 'Kit', page: 'Press schedule', message: 'replied to your comment', time: '1h', read: true, archived: false },
  { author: 'Inez', page: 'Proof corrections', message: 'assigned you a task', time: '2h', read: false, archived: false },
]

export function StudioInbox() {
  const [items, setItems] = useState(notices)
  const [archive, setArchive] = useState(false)
  const visible = items.filter(n => n.archived === archive)
  function toggle(page: string, key: 'read' | 'archived') {
    setItems(items.map(n => n.page === page ? { ...n, [key]: !n[key] } : n))
  }
  return <Desk space="Workspace" title="Inbox" icon={<Inbox size={27} />}>
    <div className="nt-tools"><button className="nt-tab" aria-pressed={!archive} onClick={() => setArchive(false)}>Inbox</button>
      <button className="nt-tab" aria-pressed={archive} onClick={() => setArchive(true)}>Archived</button>
      {!archive && <button className="nt-end" disabled={!visible.some(n => n.read)} onClick={() => setItems(items.map(n => n.read ? { ...n, archived:true } : n))}>Archive read</button>}</div>
    {visible.map(item => <div className="nt-note" key={item.page}>
      <span className="nt-avatar" style={{background:item.author === 'Kit' ? 'var(--sage)' : item.author === 'Inez' ? 'var(--amber)' : 'var(--rose)'}}>{item.author[0]}</span>
      <div><div className="nt-row"><strong>{item.page}</strong><small>{item.time}</small>{!item.read && <span aria-label="Unread" style={{color:'var(--blue)'}}>●</span>}</div>
        <div><b>{item.author}</b> {item.message}.</div></div>
      <div>{!archive && <button aria-label={`Mark ${item.page} ${item.read ? 'unread' : 'read'}`} onClick={() => toggle(item.page, 'read')}>{item.read ? <Mail size={15} /> : <MailOpen size={15} />}</button>}
        <button aria-label={`${archive ? 'Restore' : 'Archive'} ${item.page}`} onClick={() => toggle(item.page, 'archived')}>{archive ? <ArchiveRestore size={15} /> : <Archive size={15} />}</button></div>
    </div>)}
    {!visible.length && <p className="nt-summary">{archive ? 'No archived notifications.' : 'You’re all caught up.'}</p>}
  </Desk>
}

const firstMonday = Date.UTC(2026, 5, 8)
const dayMs = 86400000
function dateKey(timestamp: number) { return new Date(timestamp).toISOString().slice(0,10) }

export function EditorialCalendar() {
  const [offset, setOffset] = useState(0)
  const [entries, setEntries] = useState([{name:'Proof', date:'2026-06-09'}, {name:'Handoff', date:'2026-06-12'}])
  const [active, setActive] = useState<number | null>(null)
  const dragType = 'application/x-notion-calendar-' + useId().replace(/[^a-z0-9]/gi,'').toLowerCase()
  const monday = firstMonday + offset * 7 * dayMs
  function reschedule(index: number, date: string) {
    const timestamp = Date.parse(date)
    if (!Number.isFinite(timestamp) || !entries[index]) return
    setEntries(entries.map((entry, i) => i === index ? { ...entry, date } : entry))
    setOffset(Math.floor((timestamp - firstMonday) / (7 * dayMs)))
  }
  return <Desk space="Production" title="Editorial calendar" icon={<CalendarDays size={27} />}>
    <div className="nt-tools"><span className="nt-view"><CalendarDays size={15} />Week</span>
      <span className="nt-end">{new Date(monday).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})}</span>
      <button aria-label="Previous week" onClick={() => { setOffset(offset - 1); setActive(null) }}><ChevronLeft size={15} /></button>
      <button aria-label="Next week" onClick={() => { setOffset(offset + 1); setActive(null) }}><ChevronRight size={15} /></button>
    </div>
    <div className="nt-days nt-calendar">{week.map((day, i) => {
      const date = dateKey(monday + i * dayMs)
      return <div key={date} data-date={date} onDragOver={e => { if (e.dataTransfer.types.includes(dragType)) e.preventDefault() }}
        onDrop={e => {
          const payload = e.dataTransfer.getData(dragType)
          if (!payload) return
          e.preventDefault()
          reschedule(Number(payload), date)
        }}>
        <span className="nt-day">{day}<br /><b>{Number(date.slice(-2))}</b></span>
        {entries.map((entry, index) => entry.date === date && <button key={entry.name} className="nt-event" draggable
          onDragStart={e => { e.dataTransfer.setData(dragType, String(index)); e.dataTransfer.effectAllowed = 'move' }}
          aria-pressed={active === index} onClick={() => setActive(active === index ? null : index)}>{entry.name}</button>)}
      </div>
    })}</div>
    {active !== null && <div className="nt-card"><b className="nt-titlecell"><FileText size={15} />{entries[active].name}</b>
      <label className="nt-field"><span>Date</span><input type="date" value={entries[active].date} onChange={e => reschedule(active, e.target.value)} /></label></div>}
  </Desk>
}
