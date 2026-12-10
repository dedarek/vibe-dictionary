import { Fragment, useId, useState } from 'react'
import { ArrowDown, ArrowUp, Binary, ChevronDown, ChevronLeft, ChevronRight, Eye, EyeOff, File, Layers, Mail, Minus, Monitor, Plus, Tags } from 'lucide-react'
import { Surface } from './FluentSurface'

const sheetStyle = `
.ms-fluent .worksheet {border:1px solid var(--line);border-radius:3px;overflow:hidden}
.ms-fluent .worksheet th,.ms-fluent .worksheet td {border:0;border-bottom:1px solid var(--line);padding:6px 9px}
.ms-fluent .worksheet thead th {background:var(--wash);color:var(--active)}
.ms-fluent .worksheet tfoot {background:var(--wash);font-weight:650}
.ms-fluent .worksheet tbody tr:last-child td {border:0}
.ms-fluent .sheet-tab {width:fit-content;padding:4px 12px;border-bottom:3px solid var(--brand);color:var(--active);font-size:12px;font-weight:600}
.ms-fluent .field-wells {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.ms-fluent .field-wells label {display:grid;gap:4px;color:var(--muted);font-size:12px}
.ms-fluent .field-wells select {color:var(--ink);font-size:14px}
.ms-fluent .worksheet button {min-width:30px;padding:3px}
`
const orders = [
  { market: 'Coast', format: 'Poster', units: 24 }, { market: 'Inland', format: 'Book', units: 36 },
  { market: 'Coast', format: 'Book', units: 18 }, { market: 'Inland', format: 'Poster', units: 12 },
  { market: 'Coast', format: 'Poster', units: 30 },
]
export function PivotFields() {
  const [rows, setRows] = useState<'market' | 'format'>('market')
  const [summary, setSummary] = useState('Sum')
  const groups = [...new Set(orders.map(order => order[rows]))]
  function aggregate(records: typeof orders) {
    return summary === 'Count' ? records.length : records.reduce((n, order) => n + order.units, 0)
  }
  return <Surface app="Excel" mark="X" file="Print orders.xlsx" styles={sheetStyle}>
    <h3>PivotTable Fields</h3>
    <div className="field-wells">
      <label>Rows<select value={rows} onChange={e => setRows(e.target.value as typeof rows)}><option value="market">Market</option><option value="format">Format</option></select></label>
      <label>Σ Values<select value={summary} onChange={e => setSummary(e.target.value)}><option value="Sum">Sum of Units</option><option value="Count">Count of Units</option></select></label>
    </div>
    <div className="worksheet"><table aria-label="PivotTable"><thead><tr><th>Row Labels</th><th className="num">{summary} of Units</th></tr></thead>
      <tbody>{groups.map(group => <tr key={group}><td>{group}</td><td className="num">{aggregate(orders.filter(order => order[rows] === group))}</td></tr>)}</tbody>
      <tfoot><tr><td>Grand Total</td><td className="num">{aggregate(orders)}</td></tr></tfoot>
    </table></div><span className="sheet-tab">Order summary</span>
  </Surface>
}

const quarters = [
  { name: 'Q1', months: ['Jan', 'Feb', 'Mar'], units: [42, 56, 38] },
  { name: 'Q2', months: ['Apr', 'May', 'Jun'], units: [62, 58, 74] },
]
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
export function WorksheetOutline() {
  const [expanded, setExpanded] = useState([true, false])
  const [showGroups, setShowGroups] = useState(true)
  function level(depth: number) {
    setShowGroups(depth > 1)
    setExpanded(quarters.map(() => depth === 3))
  }
  const active = !showGroups ? 1 : expanded.every(Boolean) ? 3 : expanded.some(Boolean) ? null : 2
  return <Surface app="Excel" mark="X" file="Editions.xlsx" styles={sheetStyle}>
    <div className="between"><h3>Outline</h3><div className="row" aria-label="Outline level">{[1, 2, 3].map(n =>
      <button key={n} aria-label={'Outline level ' + n} aria-pressed={active === n} onClick={() => level(n)}>{n}</button>)}</div></div>
    <div className="worksheet"><table aria-label="Grouped print run"><thead><tr><th aria-label="Group controls" style={{width:42}}></th><th>Period</th><th className="num">Copies</th></tr></thead>
      <tbody>{showGroups && quarters.map((q, i) => <Fragment key={q.name}>
        {expanded[i] && q.months.map((month, j) => <tr key={month}><td style={{borderRight:'2px solid var(--line)'}}></td><td>{month}</td><td className="num">{q.units[j]}</td></tr>)}
        <tr><td><button aria-label={'Toggle ' + q.name} aria-expanded={expanded[i]} onClick={() => setExpanded(expanded.map((v, j) => i === j ? !v : v))}>{expanded[i] ? <Minus size={14}/> : <Plus size={14}/>}</button></td>
          <th scope="row">{q.name} total</th><th className="num">{sum(q.units)}</th></tr></Fragment>)}</tbody>
      <tfoot><tr><td/><td>Grand Total</td><td className="num">{sum(quarters.flatMap(q => q.units))}</td></tr></tfoot>
    </table></div><span className="sheet-tab">Print run</span>
  </Surface>
}

const wordStyle = `
.ms-fluent .manuscript {padding:clamp(16px,5cqi,32px);background:var(--paper);border:1px solid var(--line);box-shadow:0 2px 5px #0001;font:15px/1.6 Cambria,Georgia,serif;min-width:0}
.ms-fluent .manuscript h4 {font:600 20px/1.25 "Segoe UI",sans-serif;color:var(--active);margin:8px 0}
.ms-fluent .manuscript p+p {margin-top:10px}
.ms-fluent .manuscript small {font-family:"Segoe UI",sans-serif}
.ms-fluent .doc-nav {display:grid;align-items:start;grid-template-columns:minmax(112px,.8fr) minmax(0,1.5fr);gap:10px}
.ms-fluent .doc-nav nav {display:grid;gap:4px}
.ms-fluent .doc-nav nav button {text-align:left;justify-content:flex-start;border:0;font-size:13px}
.ms-fluent .doc-nav nav button[aria-pressed=true] {box-shadow:inset 3px 0 var(--active)}
.ms-fluent .merge-field {background:var(--wash);color:var(--active)}
@container(max-width:370px){.ms-fluent .doc-nav {grid-template-columns:1fr}.ms-fluent .doc-nav nav {grid-template-columns:repeat(2,minmax(0,1fr))}}
`
const chapters = [
  { title: 'Field guide', text: 'The old print district stretches from the canal steps to the market arcade.' },
  { title: 'Canal steps', text: 'Look for the iron gauge beside the lock. Flood marks are cut into the lowest stone.' },
  { title: 'Market arcade', text: 'Beneath the glass roof, brass letters still mark the stalls of the original type foundry.' },
  { title: 'Colophon', text: 'Set in Caslon and printed in two inks on uncoated stock. First edition, 120 copies.' },
]
export function WordNavigation() {
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(true)
  return <Surface app="Word" mark="W" file="Canal walks.docx" styles={wordStyle}>
    <div className="between"><h3>Navigation</h3><small>Headings</small></div>
    <div className="doc-nav"><nav aria-label="Document headings">
      {chapters.map((chapter, i) => (expanded || i === 0 || i === 3) && <div key={chapter.title} style={{display:'flex',paddingLeft:i === 1 || i === 2 ? 18 : 0}}>
        {i === 0 && <button aria-label="Subheadings" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}</button>}
        <button aria-pressed={selected === i} onClick={() => setSelected(i)}>{chapter.title}</button></div>)}
    </nav><article className="manuscript"><small>Canal walks</small><h4>{chapters[selected].title}</h4><p>{chapters[selected].text}</p></article></div>
  </Surface>
}

const recipients = [
  { name: 'Marta', studio: 'Elm Press', copies: 12 }, { name: 'Noah', studio: 'Canal Bindery', copies: 8 }, { name: 'Imani', studio: 'North Editions', copies: 24 },
]
export function MailMerge() {
  const [preview, setPreview] = useState(false)
  const [record, setRecord] = useState(0)
  const person = recipients[record]
  const field = (label: string, value: string | number) => preview ? value : <span className="merge-field">«{label}»</span>
  return <Surface app="Word" mark="W" file="Collection letter.docx" styles={wordStyle}>
    <div className="between"><h3>Mailings</h3><button aria-pressed={preview} onClick={() => setPreview(!preview)}><Mail size={15}/>Preview Results</button></div>
    <article className="manuscript"><small>RIVERSIDE EDITIONS</small><h4>Collection notice</h4><p>Dear {field('First_Name', person.name)},</p>
      <p>The {field('Copies', person.copies)} copies reserved for {field('Studio', person.studio)} are ready for collection at the bindery.</p><p>With thanks,<br/>Anna Bell</p></article>
    <div className="row"><button aria-label="Previous record" disabled={!preview || record === 0} onClick={() => setRecord(record - 1)}><ChevronLeft size={16}/></button>
      <output>Record {record + 1} of {recipients.length}</output><button aria-label="Next record" disabled={!preview || record === recipients.length - 1} onClick={() => setRecord(record + 1)}><ChevronRight size={16}/></button></div>
  </Surface>
}

const selectionStyle = `
.ms-fluent .slide-canvas {position:relative;isolation:isolate;overflow:hidden;aspect-ratio:16/9;background:#f5eddb;border:1px solid #a59a88}
.ms-fluent .slide-object {position:absolute;display:grid;align-items:center}
.ms-fluent .slide-object[data-selected=true] {outline:1px dashed #323e48;outline-offset:3px}
.ms-fluent .layer-row {display:flex;align-items:center;gap:6px}
.ms-fluent .layer-row .layer-name {justify-content:flex-start;flex:1}
`
const shapes = [
  { name: 'Title', style: {color:'#242d37',left:'10%',top:'43%',font:'bold clamp(24px,8cqi,44px)/1 Georgia,serif'} },
  { name: 'Sun', style: {background:'#e59c52',left:'45%',top:'12%',width:'29%',aspectRatio:'1',borderRadius:'50%'} },
  { name: 'River', style: {background:'#77a9aa',left:'0',bottom:'0',width:'100%',height:'48%',transform:'skewY(-8deg)',transformOrigin:'100% 0'} },
]
export function SlideSelection() {
  const [order, setOrder] = useState([0, 1, 2])
  const [hidden, setHidden] = useState<number[]>([])
  const [selected, setSelected] = useState(0)
  const index = order.indexOf(selected)
  function move(step: number) {
    const next = [...order]
    next[index] = order[index + step]
    next[index + step] = selected
    setOrder(next)
  }
  return <Surface app="PowerPoint" mark="P" file="River studies.pptx" styles={selectionStyle}>
    <div className="between"><h3>Selection</h3><div className="row">
      <button aria-label="Bring forward" disabled={index === 0} onClick={() => move(-1)}><ArrowUp size={15}/></button>
      <button aria-label="Send backward" disabled={index === order.length - 1} onClick={() => move(1)}><ArrowDown size={15}/></button></div></div>
    <div className="slide-canvas" aria-label="Slide canvas">{order.map((id, i) => !hidden.includes(id) &&
      <div key={id} className="slide-object" data-selected={selected === id} aria-label={shapes[id].name} style={{...shapes[id].style,zIndex:order.length - i}}>{id === 0 && 'River studies'}</div>)}</div>
    <div className="stack">{order.map(id => <div key={id} className="layer-row">
      <button className="layer-name" aria-pressed={selected === id} onClick={() => setSelected(id)}><Layers size={14}/>{shapes[id].name}</button>
      <button aria-label={(hidden.includes(id) ? 'Show ' : 'Hide ') + shapes[id].name} onClick={() => setHidden(hidden.includes(id) ? hidden.filter(item => item !== id) : [...hidden, id])}>
        {hidden.includes(id) ? <EyeOff size={15}/> : <Eye size={15}/>}</button></div>)}</div>
  </Surface>
}

const presentation = [
  { name: 'Tidal atlas', sub: 'A survey of the lower estuary', note: 'Open with the high-water mark on the east pier.', bg:'#243f52', ink:'#fff7e6' },
  { name: 'Spring tides', sub: 'The highest reach of the river', note: 'Trace the two spring peaks on the tide gauge.', bg:'#e3c19b', ink:'#402c28' },
  { name: 'Low water', sub: 'Reading the exposed riverbed', note: 'Point out the channels that remain at low tide.', bg:'#a4c8be', ink:'#183e34' },
]
const presenterStyle = `
.ms-fluent .presenter-grid {display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:12px}
.ms-fluent .slide-print {position:relative;isolation:isolate;overflow:hidden;display:grid;align-content:center;gap:3px;aspect-ratio:16/10;padding:9%;container-type:inline-size}
.ms-fluent .slide-print strong {font:normal clamp(16px,11cqi,60px)/1.06 Georgia,serif;letter-spacing:-.04em}
.ms-fluent .slide-print span {font-size:clamp(9px,4.8cqi,16px)}
.ms-fluent .slide-print::after {content:'';position:absolute;z-index:-1;width:82%;aspect-ratio:1;right:-28%;bottom:-70%;border-radius:50%;border:7px double currentColor;box-shadow:0 0 0 8px transparent,0 0 0 9px currentColor;opacity:.45}
.ms-fluent .end-slide {background:#252525;color:white;display:grid;place-items:center;aspect-ratio:16/10;font-size:12px}
`
function SlidePrint({ index }: { index: number }) {
  const slide = presentation[index]
  return <div className="slide-print" style={{background:slide.bg,color:slide.ink}}><strong>{slide.name}</strong><span>{slide.sub}</span></div>
}
export function PresenterView() {
  const [slide, setSlide] = useState(0)
  const [black, setBlack] = useState(false)
  function advance(step: number) {
    setSlide(slide + step)
    setBlack(false)
  }
  return <Surface app="PowerPoint" mark="P" file="Tidal atlas.pptx" styles={presenterStyle}>
    <h3>Presenter View</h3><div className="presenter-grid"><div className="stack" style={{alignContent:'start'}}><small>Current slide</small>
      {black ? <div className="end-slide">Black screen</div> : <SlidePrint index={slide}/>}</div>
      <div className="stack" style={{alignContent:'start'}}><small>Next slide</small>{slide < presentation.length - 1 ? <SlidePrint index={slide + 1}/> : <div className="end-slide">End of slide show</div>}</div></div>
    <div className="stack"><strong>Notes</strong><p>{presentation[slide].note}</p></div>
    <div className="between"><div className="row"><button aria-label="Previous slide" disabled={slide === 0} onClick={() => advance(-1)}><ChevronLeft size={16}/></button>
      <output>{slide + 1} of {presentation.length}</output><button aria-label="Next slide" disabled={slide === presentation.length - 1} onClick={() => advance(1)}><ChevronRight size={16}/></button></div>
      <button aria-pressed={black} onClick={() => setBlack(!black)}><Monitor size={15}/>{black ? 'Unblack slide' : 'Black slide'}</button></div>
  </Surface>
}

const bases = [{ name:'HEX', radix:16 }, { name:'DEC', radix:10 }, { name:'OCT', radix:8 }, { name:'BIN', radix:2 }]
const programmerStyle = `
.ms-fluent .calc-display {display:block;text-align:right;font:600 clamp(26px,8cqi,42px)/1.2 "Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
.ms-fluent .base-list {display:grid;gap:2px}
.ms-fluent .base-list button {border:0;justify-content:flex-start;font-variant-numeric:tabular-nums}
.ms-fluent .base-list button[aria-pressed=true] {box-shadow:inset 3px 0 var(--active)}
.ms-fluent .base-list b {min-width:40px;text-align:left;font-size:11px;letter-spacing:.05em}
.ms-fluent .bits {display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px}
.ms-fluent .bits button {display:grid;justify-items:center;padding:4px 0;gap:1px}
.ms-fluent .bits small {font-size:10px}
@container(max-width:390px){.ms-fluent .bits {grid-template-columns:repeat(4,minmax(0,1fr))}}
`
export function ProgrammerBits() {
  const [byte, setByte] = useState(42)
  const [base, setBase] = useState(10)
  function format(radix: number) {
    if (radix === 10 && byte >= 128) return String(byte - 256)
    const digits = byte.toString(radix).toUpperCase()
    return radix === 2 ? digits.padStart(8, '0').replace(/^(.{4})/, '$1 ') : digits
  }
  return <Surface app="Calculator" file="Programmer" styles={programmerStyle}>
    <h3>Programmer</h3><output className="calc-display" aria-label="Calculator display">{format(base)}</output>
    <div className="base-list">{bases.map(b => <button key={b.name} aria-label={b.name} aria-pressed={base === b.radix} onClick={() => setBase(b.radix)}><b>{b.name}</b>{format(b.radix)}</button>)}</div>
    <div className="between"><strong className="row"><Binary size={17}/>Bit toggling keypad</strong><small>BYTE</small></div>
    <div className="bits">{Array.from({length:8}, (_, i) => 7 - i).map(bit => {
      const on = Boolean(byte & (1 << bit))
      return <button key={bit} aria-label={'Bit ' + bit} aria-pressed={on} onClick={() => setByte(v => v ^ (1 << bit))}>{on ? 1 : 0}<small>{bit}</small></button>
    })}</div>
  </Surface>
}

const renameFiles = ['Proof-east.tif', 'proof-west.tif', 'Index.pdf']
export function PowerRename() {
  const [files, setFiles] = useState(renameFiles)
  const [search, setSearch] = useState('proof')
  const [replacement, setReplacement] = useState('Plate')
  const [sensitive, setSensitive] = useState(false)
  const [receipt, setReceipt] = useState('')
  const proposed = files.map(file => {
    if (!search) return file
    const offset = sensitive ? file.indexOf(search) : file.toLowerCase().indexOf(search.toLowerCase())
    return offset < 0 ? file : file.slice(0, offset) + replacement + file.slice(offset + search.length)
  })
  const changed = proposed.filter((name, i) => name !== files[i]).length
  const invalid = proposed.some(name => !name || name.length > 255 || /[<>:"/\\|?*\u0000-\u001f]/.test(name) || /[. ]$/.test(name) || /^(con|prn|aux|nul|(?:com|lpt)[1-9])(?:\.|$)/i.test(name))
  const collision = new Set(proposed.map(n => n.toLowerCase())).size !== files.length
  return <Surface app="PowerToys" file="PowerRename">
    <h3>PowerRename</h3>
    <label className="stack">Search for<input value={search} onChange={e => {setSearch(e.target.value);setReceipt('')}}/></label>
    <label className="stack">Replace with<input value={replacement} onChange={e => {setReplacement(e.target.value);setReceipt('')}}/></label>
    <label className="row"><input type="checkbox" checked={sensitive} onChange={e => {setSensitive(e.target.checked);setReceipt('')}}/>Case sensitive</label>
    <table aria-label="Rename preview" style={{tableLayout:'fixed',overflowWrap:'anywhere'}}><thead><tr><th>Original</th><th>Renamed</th></tr></thead>
      <tbody>{files.map((file, i) => <tr key={file}><td><File size={13}/> {file}</td><td style={{color:'var(--active)'}}>{proposed[i] !== file ? proposed[i] || '∅' : '—'}</td></tr>)}</tbody></table>
    <div className="between"><output>{invalid ? 'Invalid file name' : collision ? 'Duplicate file name' : receipt || changed + ' to rename'}</output>
      <button className="primary" disabled={!changed || invalid || collision} onClick={() => {setFiles(proposed);setSearch('');setReceipt(changed + ' renamed')}}>Apply</button></div>
  </Surface>
}

const inbox = [
  { sender: 'Ada Kim', subject: 'Cover proof approved', time: '10:42', initials: 'AK', color: '#0f6cbd' },
  { sender: 'Theo Bell', subject: 'Pickup at the bindery', time: '09:18', initials: 'TB', color: '#8764b8' },
  { sender: 'Iris Chen', subject: 'Autumn edition list', time: '08:55', initials: 'IC', color: '#038387' },
]
const categories = [
  { label:'Production', color:'light-dark(#5c2d91,#d6b6f2)' },
  { label:'Review', color:'light-dark(#8e562e,#f5c69b)' },
  { label:'Orders', color:'light-dark(#167150,#85d8ae)' },
]
const mailStyle = `
.ms-fluent .mail-row {width:100%;justify-content:start;gap:10px;text-align:start;padding:10px;border:0;border-bottom:1px solid var(--line);border-radius:0}
.ms-fluent .mail-row[aria-pressed=true] {box-shadow:inset 3px 0 var(--active)}
.ms-fluent .initials {display:grid;place-items:center;border-radius:50%;width:32px;height:32px;flex:none;color:white;font-size:12px}
.ms-fluent .subject {display:grid;flex:1;gap:3px;min-width:0}
.ms-fluent .chips {display:flex;flex-wrap:wrap;gap:4px}
.ms-fluent .category {font-weight:500;font-size:11px;padding:1px 5px;border-radius:3px;background:color-mix(in srgb,currentColor 12%,var(--paper))}
.ms-fluent .cat-menu {border:1px solid var(--line);border-radius:5px;padding:6px;box-shadow:0 4px 10px #0001}
.ms-fluent .cat-menu label {display:flex;align-items:center;gap:7px;padding:6px}
`
export function OutlookCategories() {
  const [selected, setSelected] = useState(0)
  const [assigned, setAssigned] = useState<number[][]>([[1], [], [2]])
  const [open, setOpen] = useState(false)
  return <Surface app="Outlook" mark="O" file="Mail" styles={mailStyle}>
    <div className="between"><h3>Inbox</h3><button aria-expanded={open} onClick={() => setOpen(!open)}><Tags size={15}/>Categorize<ChevronDown size={13}/></button></div>
    {open && <div className="cat-menu" role="group" aria-label={'Categories for ' + inbox[selected].subject}>{categories.map((c, id) =>
      <label key={c.label}><input type="checkbox" checked={assigned[selected].includes(id)} onChange={e => setAssigned(assigned.map((ids, i) =>
        selected !== i ? ids : e.target.checked ? [...ids, id] : ids.filter(n => n !== id)))}/><span className="category" style={{color:c.color}}>{c.label}</span></label>)}</div>}
    <div>{inbox.map((mail, i) => <button key={mail.subject} className="mail-row" aria-label={mail.subject} aria-pressed={selected === i} onClick={() => {setSelected(i);setOpen(false)}}>
      <span className="initials" style={{background:mail.color}}>{mail.initials}</span><span className="subject"><span className="between"><b>{mail.sender}</b><small>{mail.time}</small></span>
        <span>{mail.subject}</span><span className="chips">{assigned[i].map(id => <span key={id} className="category" style={{color:categories[id].color}}>{categories[id].label}</span>)}</span></span></button>)}</div>
  </Surface>
}

const attendance = ['In person', 'Online']
const branches = ['2 · Print session', '3 · Streaming link', 'End of the form']
const followUps = [
  { title:'Print session', choices:['Woodcut', 'Letterpress'] },
  { title:'Streaming link', choices:['Live broadcast', 'Send the recording'] },
]
const formsStyle = `
.ms-fluent[data-app=Forms] {--brand:#03787c;--active:light-dark(#03787c,#70d9d6)}
.ms-fluent .form-question {padding:16px;border-top:4px solid var(--brand);background:var(--chrome);border-radius:5px;display:grid;gap:12px}
.ms-fluent .form-question label {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ms-fluent .form-question input[type=radio] {width:16px;height:16px;min-height:0}
`
export function FormsBranching() {
  const formId = useId()
  const [routes, setRoutes] = useState([0, 1])
  const [preview, setPreview] = useState(false)
  const [answer, setAnswer] = useState<number | null>(null)
  const [detail, setDetail] = useState('')
  const [done, setDone] = useState(false)
  const route = answer === null ? null : routes[answer]
  function reset() {
    setAnswer(null)
    setDetail('')
    setDone(false)
  }
  return <Surface app="Forms" mark="F" file="Print workshop" styles={formsStyle}>
    <div className="between"><h3>{preview ? 'Print workshop' : 'Branching options'}</h3>
      <button onClick={() => {reset();setPreview(!preview)}}>{preview ? <ChevronLeft size={15}/> : <Eye size={15}/>} {preview ? 'Back to editing' : 'Preview'}</button></div>
    {done ? <div className="form-question"><strong>Response submitted</strong><p>{attendance[answer!]}{detail && ' · ' + detail}</p><button onClick={reset}>Submit another response</button></div> :
      <><div className="form-question"><strong>1. How will you attend?</strong>{attendance.map((choice, i) => preview
        ? <label key={choice}><input aria-label={choice} name={formId + "-attendance"} type="radio" checked={answer === i} onChange={() => {setAnswer(i);setDetail('')}}/>{choice}</label>
        : <div className="between" key={choice}><span>{choice}</span><label>Go to<select aria-label={'Go to for ' + choice} value={routes[i]} onChange={e => setRoutes(routes.map((r, j) => i === j ? Number(e.target.value) : r))}>
          {branches.map((branch, value) => <option value={value} key={branch}>{branch}</option>)}</select></label></div>)}</div>
      {preview && route !== null && route < followUps.length && <div className="form-question"><strong>{route + 2}. {followUps[route].title}</strong>
        {followUps[route].choices.map(choice => <label key={choice}><input aria-label={choice} name={formId + "-follow-up"} type="radio" checked={detail === choice} onChange={() => setDetail(choice)}/>{choice}</label>)}</div>}
      {preview && <div><button className="primary" disabled={route === null || (route < followUps.length && !detail)} onClick={() => setDone(true)}>Submit</button></div>}</>}
  </Surface>
}
