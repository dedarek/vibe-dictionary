import { useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowUpRight, BookOpen, Check, ChevronDown, ChevronRight, ClipboardList,
  FileText, GalleryHorizontalEnd, GripVertical, Image as ImageIcon, Layers, Link2, List,
  MapPin, MousePointerClick, NotebookPen, PieChart, Plus, Search, Settings2, Table2, Tags, X,
} from 'lucide-react'
import { concreteFacade, neonStreet, portoRiver } from '../../data/studioImages'

const notebookStyles = `
.nb-page {
  --paper:light-dark(#fff,#191919); --soft:light-dark(#f7f6f3,#252525); --ink:light-dark(#37352f,#e8e6e3);
  --muted:light-dark(#706e67,#aaa8a3); --line:light-dark(#e7e6e2,#393937); --blue:light-dark(#1769aa,#88bded);
  color-scheme:light; container-type:inline-size; width:100%; min-width:0; box-sizing:border-box;
  background:var(--paper); color:var(--ink); border:1px solid var(--line); border-radius:8px;
  font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; text-align:start; overflow-wrap:anywhere;
}
.dark .nb-page,[data-theme=dark] .nb-page {color-scheme:dark}
.nb-page * {box-sizing:border-box}
.nb-page :where(p,h3,h4,ul,fieldset) {margin:0}
.nb-page h3 {font-size:clamp(22px,6cqi,30px);letter-spacing:-.04em;line-height:1.12;font-weight:730;margin:7px 0 13px}
.nb-page h4 {font-size:15px;font-weight:650}
.nb-page :where(input,button,select,textarea) {font:inherit;color:inherit;max-width:100%;min-width:0;accent-color:#2383e2}
.nb-page :where(button,select,summary) {cursor:pointer}
.nb-page button {display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:28px;padding:3px 7px;border:1px solid transparent;border-radius:4px;background:transparent;text-align:start}
.nb-page button:hover,.nb-page summary:hover {background:var(--soft)}
.nb-page button:disabled {opacity:.5;cursor:default}
.nb-page :focus-visible {outline:2px solid #2383e2;outline-offset:-2px}
.nb-page button[aria-pressed=true] {background:var(--soft);font-weight:600}
.nb-page .nb-primary {background:#2379c7;color:white;font-weight:600}
.nb-page .nb-primary:hover {background:#1868af}
.nb-page .nb-outline,.nb-page select,.nb-page .nb-input {background:var(--paper);border:1px solid var(--line);border-radius:5px;padding:5px 8px}
.nb-page select {font-size:13px}
.nb-page .nb-input {width:100%}
.nb-page .nb-block {display:flex;width:100%;justify-content:flex-start;gap:8px;min-height:33px}
.nb-page svg {flex-shrink:0}
.nb-pad {padding:14px clamp(12px,5cqi,26px) 18px}
.nb-crumb,.nb-row,.nb-view {display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.nb-crumb {color:var(--muted);font-size:12px;padding:8px 12px;border-bottom:1px solid var(--line)}
.nb-view {border-bottom:1px solid var(--line);padding-bottom:7px;margin-bottom:9px}
.nb-end {margin-inline-start:auto}
.nb-dim,.nb-page small {color:var(--muted);font-size:12px}
.nb-property {display:grid;grid-template-columns:minmax(94px,32%) minmax(0,1fr);align-items:center;gap:8px;min-height:36px}
.nb-property>span:first-child {display:flex;gap:6px;align-items:center;color:var(--muted);font-size:13px}
.nb-menu {padding:5px;margin:6px 0;border:1px solid var(--line);background:var(--paper);border-radius:7px;box-shadow:0 3px 12px #0001}
.nb-menu .nb-dim {padding:4px 7px}
.nb-chip {display:inline-flex;align-items:center;background:var(--soft);padding:1px 6px;border-radius:4px;font-size:12px}
.nb-chip[data-color=rose]{background:light-dark(#f3dfe5,#4e303b)}
.nb-chip[data-color=green]{background:light-dark(#dceadf,#2b4134)}
.nb-chip[data-color=blue]{background:light-dark(#dbeaf4,#283f52)}
.nb-chip[data-color=ochre]{background:light-dark(#f3e6c8,#4b4030)}
.nb-page .nb-link {text-decoration:underline;text-decoration-color:var(--muted);text-underline-offset:3px}
.nb-page table {width:100%;border-collapse:collapse;text-align:start;font-size:13px}
.nb-page :where(td,th) {padding:6px;border-bottom:1px solid var(--line);text-align:start}
.nb-page th {color:var(--muted);font-weight:500}
.nb-cover {width:100%;height:clamp(84px,28cqi,150px);object-fit:cover;display:block}
.nb-page .nb-cover-action {position:absolute;bottom:8px;right:10px;background:var(--paper);font-size:12px}
.nb-page .nb-emoji {font-size:32px;line-height:1.3;padding:0 3px;margin-top:-20px;position:relative}
.nb-gallery {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(112px,100%),1fr));gap:8px}
.nb-page .nb-card {display:block;padding:0;overflow:hidden;border:1px solid var(--line);box-shadow:0 1px 3px #0001}
.nb-card img {display:block;width:100%;height:80px;object-fit:cover}
.nb-card strong,.nb-card p {display:block;padding:8px;font-size:13px}
.nb-card p {background:var(--soft);min-height:80px;font-family:Georgia,serif}
.nb-grid-edit {min-width:0;overflow-x:auto}
.nb-grid-edit :where(th,td) {min-width:82px;border:1px solid var(--line);padding:0}
.nb-grid-edit th {background:var(--soft);color:var(--ink);font-weight:650}
.nb-grid-edit input {width:100%;background:transparent;border:0;padding:6px}
.nb-check {display:flex;align-items:center;gap:8px;margin:6px 0}
.nb-page summary {padding:4px;border-radius:4px}
@media(pointer:coarse){.nb-page button,.nb-page select,.nb-page .nb-input {min-height:40px}}
`

function Notebook({ title, space, icon, children, cover }: {
  title: string; space: string; icon: ReactNode; children: ReactNode; cover?: ReactNode
}) {
  return <section className="nb-page w-full" aria-label={title}>
    <style href="notion-notebooks-111" precedence="default">{notebookStyles}</style>
    <div className="nb-crumb"><BookOpen size={14} />{space}<ChevronRight size={12} />{title}</div>
    {cover}<div className="nb-pad">{icon}<h3>{title}</h3>{children}</div>
  </section>
}

const places = [
  { name: 'Ribeira', image: portoRiver, note: 'River light and hand-painted boat names.' },
  { name: 'Street elevations', image: concreteFacade, note: 'Window bays and repeating concrete panels.' },
  { name: 'After dark', image: neonStreet, note: 'Shopfront lights and reflections on wet paving.' },
]

const covers = [
  { name: 'Douro waterfront', paint: '' },
  { name: 'Ochre', paint: '#d6ad75' },
  { name: 'Dusk', paint: 'linear-gradient(120deg,#786b91,#c58789,#f5cd99)' },
]

function CoverArt({ index, thumbnail = false }: { index: number; thumbnail?: boolean }) {
  const cover = covers[index]
  const height = thumbnail ? 58 : undefined
  return cover.paint
    ? <div className="nb-cover" role="img" aria-label={cover.name} style={{ height, background: cover.paint }} />
    : <img className="nb-cover" style={{ height }} src={portoRiver} alt={cover.name} />
}

export function NotionPageCover() {
  const [cover, setCover] = useState(0)
  const [icon, setIcon] = useState('📔')
  const [picker, setPicker] = useState<'cover' | 'icon' | null>(null)
  return <Notebook title="Porto field notes" space="Travel journal"
    cover={<div style={{ position: 'relative' }}><CoverArt index={cover} />
      <button type="button" className="nb-cover-action" aria-expanded={picker === 'cover'} onClick={() => setPicker(picker === 'cover' ? null : 'cover')}><ImageIcon size={13} />Change cover</button></div>}
    icon={<button type="button" className="nb-emoji" aria-label="Change page icon" aria-expanded={picker === 'icon'} onClick={() => setPicker(picker === 'icon' ? null : 'icon')}>{icon}</button>}>
    {picker === 'cover' && <div className="nb-menu"><p className="nb-dim">Gallery</p><div className="nb-gallery">
      {covers.map((p, i) => <button type="button" className="nb-card" key={p.name} aria-label={p.name} aria-pressed={i === cover} onClick={() => { setCover(i); setPicker(null) }}><CoverArt index={i} thumbnail /><strong>{p.name}</strong></button>)}
    </div></div>}
    {picker === 'icon' && <div className="nb-menu"><p className="nb-dim">Emoji</p><div className="nb-row">{[['📔', 'Notebook'], ['🧭', 'Compass'], ['🚋', 'Tram'], ['📷', 'Camera']].map(([symbol, name]) =>
      <button type="button" key={name} aria-label={name} aria-pressed={symbol === icon} onClick={() => { setIcon(symbol); setPicker(null) }} style={{ fontSize: 23 }}>{symbol}</button>)}</div></div>}
    <p>Walks, interviews and sketches from the Douro waterfront.</p>
  </Notebook>
}

const printJobs = [{ name: 'River map', pages: 8 }, { name: 'Street index', pages: 4 }, { name: 'Photo essay', pages: 12 }]
export function NotionRelationRollup() {
  const [linked, setLinked] = useState(['River map', 'Street index'])
  const [open, setOpen] = useState(false)
  const [calculation, setCalculation] = useState('Sum')
  const rows = printJobs.filter(item => linked.includes(item.name))
  const total = rows.reduce((sum, item) => sum + item.pages, 0)
  return <Notebook space="Editions" title="Porto pocket guide" icon={<BookOpen size={28} />}>
    <div className="nb-property"><span><ArrowUpRight size={14} />Chapters</span><div className="nb-row">
      {rows.map(row => <span className="nb-chip" key={row.name}><FileText size={12} />{row.name}</span>)}
      <button type="button" aria-label="Edit chapter relation" aria-expanded={open} className="nb-outline" onClick={() => setOpen(!open)}><Plus size={14} /></button></div></div>
    {open && <div className="nb-menu"><p className="nb-dim">Link pages in Chapters</p>{printJobs.map(job =>
      <button type="button" key={job.name} className="nb-block" aria-pressed={linked.includes(job.name)} onClick={() => setLinked(linked.includes(job.name) ? linked.filter(name => name !== job.name) : [...linked, job.name])}>
        <FileText size={14} />{job.name}<small className="nb-end">{job.pages} pp.</small>{linked.includes(job.name) && <Check size={14} />}</button>)}</div>}
    <div className="nb-property"><span><Search size={14} />Page count</span><div className="nb-row"><output>{calculation === 'Sum' ? total : rows.length ? (total / rows.length).toLocaleString('en', { maximumFractionDigits: 1 }) : '—'}</output>
      <select aria-label="Rollup calculation" value={calculation} onChange={e => setCalculation(e.target.value)}><option>Sum</option><option>Average</option></select></div></div>
  </Notebook>
}

export function NotionGalleryPreview() {
  const [preview, setPreview] = useState('Page cover')
  const [place, setPlace] = useState<number | null>(null)
  const p = place === null ? null : places[place]
  return <Notebook title={p?.name ?? 'Location scout'} space="Travel journal" icon={<MapPin size={27} />}>
    {p ? <><button type="button" className="nb-link" onClick={() => setPlace(null)}><ArrowLeft size={14} />Gallery</button>
      <img src={p.image} alt={p.name} className="nb-cover" style={{ margin: '6px 0' }} /><p>{p.note}</p></> : <>
      <div className="nb-view"><GalleryHorizontalEnd size={15} />Gallery<label className="nb-row nb-end"><small>Card preview</small>
        <select value={preview} onChange={e => setPreview(e.target.value)}>{['Page cover', 'Page content', 'None'].map(s => <option key={s}>{s}</option>)}</select></label></div>
      <div className="nb-gallery">{places.map((item, i) => <button type="button" key={item.name} className="nb-card" aria-label={'Open ' + item.name} onClick={() => setPlace(i)}>
        {preview === 'Page cover' && <img src={item.image} alt="" />}{preview === 'Page content' && <p>{item.note}</p>}
        <strong><FileText size={13} style={{ verticalAlign: 'middle' }} /> {item.name}</strong></button>)}</div>
    </>}
  </Notebook>
}

const templates = [
  { name: 'Interview', icon: '🎙️', headings: ['Conversation notes', 'Follow-up'] },
  { name: 'Site visit', icon: '📍', headings: ['Observations', 'Details to verify'] },
]
export function NotionDatabaseTemplates() {
  const [pages, setPages] = useState([{ name: 'Ribeira walk', template: 1, notes: ['Fishing boats at the lower quay.', 'Return at low tide.'] }])
  const [selected, setSelected] = useState<number | null>(null)
  const [menu, setMenu] = useState(false)
  const page = selected === null ? null : pages[selected]
  function update(fields: Partial<typeof pages[number]>) {
    setPages(pages.map((p, i) => i === selected ? { ...p, ...fields } : p))
  }
  return <Notebook title="Fieldwork" space="Research desk" icon={<NotebookPen size={28} />}>
    {page ? <><button type="button" className="nb-link" onClick={() => setSelected(null)}><ArrowLeft size={14} />All notes</button>
      <div className="nb-row" style={{ margin: '8px 0' }}>{templates[page.template].icon}<input aria-label="Page title" className="nb-input" style={{ flex: 1, fontWeight: 650 }} value={page.name} onChange={e => update({ name: e.target.value })} /></div>
      {templates[page.template].headings.map((heading, i) => <label key={heading}><h4>{heading}</h4><textarea rows={2} className="nb-input" value={page.notes[i]}
        onChange={e => update({ notes: page.notes.map((note, k) => k === i ? e.target.value : note) })} /></label>)}</> : <>
      <div className="nb-view"><List size={15} />All notes<button type="button" className="nb-primary nb-end" aria-expanded={menu} onClick={() => setMenu(!menu)}>New <ChevronDown size={13} /></button></div>
      {menu && <div className="nb-menu"><p className="nb-dim">Templates for Fieldwork</p>{templates.map((t, i) =>
        <button type="button" className="nb-block" key={t.name} onClick={() => { setPages([...pages, { name: t.name, template: i, notes: ['', ''] }]); setSelected(pages.length); setMenu(false) }}>{t.icon} {t.name}</button>)}</div>}
      {pages.map((p, i) => <button type="button" key={i} className="nb-block" onClick={() => setSelected(i)}>{templates[p.template].icon} {p.name || 'Untitled'}</button>)}
    </>}
  </Notebook>
}

export function NotionSimpleTable() {
  const [cells, setCells] = useState([['Stop', 'Landmark'], ['01', 'Ribeira quay'], ['02', 'Clérigos tower']])
  const [header, setHeader] = useState(true)
  return <Notebook title="Walking route" space="Field guide" icon={<MapPin size={27} />}>
    <div className="nb-view"><GripVertical size={15} /><Table2 size={15} />Table<label className="nb-row nb-end"><input type="checkbox" checked={header} onChange={e => setHeader(e.target.checked)} />Header row</label></div>
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 4 }}>
      <div className="nb-grid-edit"><table><tbody>{cells.map((row, r) => <tr key={r}>{row.map((value, c) => {
        const Cell = header && r === 0 ? 'th' : 'td'
        return <Cell key={c}><input aria-label={`Row ${r + 1}, column ${c + 1}`} value={value} onChange={e =>
          setCells(cells.map((line, i) => i === r ? line.map((text, j) => j === c ? e.target.value : text) : line))} /></Cell>
      })}</tr>)}</tbody></table></div>
      <button type="button" className="nb-outline" aria-label="Add column" onClick={() => setCells(cells.map(row => [...row, '']))}><Plus size={13} /></button>
      <button type="button" className="nb-outline" aria-label="Add row" onClick={() => setCells([...cells, cells[0].map(() => '')])}><Plus size={13} /></button>
    </div>
  </Notebook>
}

export function NotionFormResponses() {
  const [view, setView] = useState('Form')
  const [name, setName] = useState('')
  const [kind, setKind] = useState('Place')
  const [sent, setSent] = useState(false)
  const [responses, setResponses] = useState([{ name: 'Bolhão market', kind: 'Place' }])
  return <Notebook space="Field guide" title="Reader tips" icon={<ClipboardList size={28} />}>
    <div className="nb-view">{['Form', 'Responses'].map((v, i) => <button type="button" key={v} aria-pressed={view === v} onClick={() => setView(v)}>{i ? <Table2 size={14} /> : <ClipboardList size={14} />}{v}</button>)}</div>
    {view === 'Responses' ? <table><thead><tr><th>Suggestion</th><th>Type</th></tr></thead><tbody>{responses.map((r, i) => <tr key={i}><td>{r.name}</td><td><span className="nb-chip" data-color={r.kind === 'Place' ? 'green' : 'ochre'}>{r.kind}</span></td></tr>)}</tbody></table> :
      sent ? <div><h4 className="nb-row"><Check size={18} />Response submitted</h4><button type="button" className="nb-link" onClick={() => setSent(false)}>Submit another response</button></div> :
        <form style={{ display: 'grid', gap: 10 }} onSubmit={e => {
          e.preventDefault()
          if (!name.trim()) return
          setResponses([...responses, { name: name.trim(), kind }]); setName(''); setKind('Place'); setSent(true)
        }}>
          <label><h4>What should we cover? *</h4><input required className="nb-input" value={name} onChange={e => setName(e.target.value)} placeholder="Your suggestion" /></label>
          <label className="nb-row">Type<select value={kind} onChange={e => setKind(e.target.value)}><option>Place</option><option>Interview</option><option>Walk</option></select></label>
          <button type="submit" className="nb-primary" style={{ justifySelf: 'start' }} disabled={!name.trim()}>Submit</button>
        </form>}
  </Notebook>
}

export function NotionButtonBlocks() {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState('Check photo credits')
  const [position, setPosition] = useState('Below button')
  const [blocks, setBlocks] = useState<{ id: number; text: string; position: string; done: boolean }[]>([])
  function checklist(where: string) {
    return blocks.filter(b => b.position === where).map(b =>
      <label key={b.id} className="nb-check"><input type="checkbox" checked={b.done} onChange={() =>
        setBlocks(blocks.map(item => item.id === b.id ? { ...item, done: !item.done } : item))} />
        <span style={{ textDecoration: b.done ? 'line-through' : undefined }}>{b.text}</span></label>)
  }
  return <Notebook title="Proof checklist" space="Editorial handbook" icon={<ClipboardList size={27} />}>
    {checklist('Above button')}
    <div className="nb-row">
      <button type="button" className="nb-outline" disabled={editing || !text.trim()} onClick={() => {
        const block = { id: blocks.length, text: text.trim(), position, done: false }
        setBlocks(position === 'Below button' ? [block, ...blocks] : [...blocks, block])
      }}><MousePointerClick size={15} />Add proof task</button>
      <button type="button" aria-label="Edit button action" aria-expanded={editing} onClick={() => setEditing(!editing)}><Settings2 size={15} /></button>
    </div>
    {editing && <div className="nb-menu" style={{ padding: 12 }}>
      <h4>When button is clicked</h4><div className="nb-property"><span><Plus size={14} />Insert blocks</span>
        <select aria-label="Insert position" value={position} onChange={e => setPosition(e.target.value)}><option>Above button</option><option>Below button</option></select></div>
      <label><small>To-do block</small><input value={text} className="nb-input" onChange={e => setText(e.target.value)} /></label>
      <button type="button" style={{ marginTop: 8 }} className="nb-primary" onClick={() => setEditing(false)} disabled={!text.trim()}>Done</button>
    </div>}
    {checklist('Below button')}
  </Notebook>
}

const initialTopics = [{ name: 'Architecture', color: 'blue' }, { name: 'Food', color: 'ochre' }, { name: 'People', color: 'rose' }]
export function NotionMultiSelect() {
  const [options, setOptions] = useState(initialTopics)
  const [entries, setEntries] = useState([{ name: 'Tile archive', tags: ['Architecture'] }, { name: 'Market notes', tags: ['Food', 'People'] }])
  const [active, setActive] = useState<number | null>(null)
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const matches = options.filter(tag => tag.name.toLowerCase().includes(term))
  function toggle(name: string) {
    setEntries(entries.map((p, i) => i === active ? { ...p, tags: p.tags.includes(name) ? p.tags.filter(t => t !== name) : [...p.tags, name] } : p))
  }
  return <Notebook title="Source index" space="Research desk" icon={<Layers size={27} />}>
    <div className="nb-view"><Table2 size={15} />All sources</div>
    <table><thead><tr><th>Aa　Name</th><th><span className="nb-row"><Tags size={13} />Topics</span></th></tr></thead><tbody>{entries.map((p, i) =>
      <tr key={p.name}><td>{p.name}</td><td><button type="button" className="nb-block" aria-label={'Edit topics for ' + p.name} aria-expanded={active === i}
        style={{ flexWrap: 'wrap' }} onClick={() => { setActive(active === i ? null : i); setQuery('') }}>
        {p.tags.map(tag => <span className="nb-chip" key={tag} data-color={options.find(o => o.name === tag)?.color}>{tag}</span>)}{!p.tags.length && <span className="nb-dim">Empty</span>}
      </button></td></tr>)}</tbody></table>
    {active !== null && <div className="nb-menu"><div className="nb-row" style={{ flexWrap: 'nowrap' }}>
      <input className="nb-input" aria-label="Find or create a topic" placeholder="Find or create an option…" value={query} onChange={e => setQuery(e.target.value)} />
      <button type="button" aria-label="Close topics" onClick={() => setActive(null)}><X size={14} /></button></div>
      {matches.map(o => <button type="button" className="nb-block" key={o.name} aria-pressed={entries[active].tags.includes(o.name)} onClick={() => toggle(o.name)}>
        <span className="nb-chip" data-color={o.color}>{o.name}</span>{entries[active].tags.includes(o.name) && <Check className="nb-end" size={13} />}</button>)}
      {term && !options.some(o => o.name.toLowerCase() === term) && <button type="button" className="nb-block" onClick={() => {
        const name = query.trim()
        setOptions([...options, { name, color: 'green' }]); toggle(name); setQuery('')
      }}><Plus size={14} />Create “{query.trim()}”</button>}
    </div>}
  </Notebook>
}

const assignments = [
  { name: 'River crossings', desk: 'Maps', status: 'Ready' }, { name: 'The tile makers', desk: 'Features', status: 'In review' },
  { name: 'Tram lines', desk: 'Maps', status: 'In review' }, { name: 'A table for two', desk: 'Features', status: 'Draft' },
  { name: 'Market voices', desk: 'Interviews', status: 'Ready' }, { name: 'By the metre', desk: 'Features', status: 'Draft' },
]
const sliceColors = ['light-dark(#548aa9,#72a2be)', 'light-dark(#c69a50,#d7b16e)', 'light-dark(#a07fa5,#b797bc)']
export function NotionDonutChart() {
  const [group, setGroup] = useState<'desk' | 'status'>('desk')
  const [detail, setDetail] = useState<string | null>(null)
  const labels = [...new Set(assignments.map(row => row[group]))]
  const groups = labels.map(name => ({ name, items: assignments.filter(row => row[group] === name) }))
  let offset = 0
  return <Notebook title="Issue breakdown" space="Editions" icon={<PieChart size={27} />}>
    <div className="nb-view"><PieChart size={15} />Chart<label className="nb-row nb-end"><small>Each slice</small>
      <select value={group} onChange={e => { setGroup(e.target.value as typeof group); setDetail(null) }}><option value="desk">Desk</option><option value="status">Status</option></select></label></div>
    <div className="nb-row" style={{ justifyContent: 'center', columnGap: 20 }}>
      <svg viewBox="0 0 120 120" width="134" role="img" aria-label={'Assignments grouped by ' + group}>
        {groups.map(({ name, items }, i) => {
          const length = items.length / assignments.length * 100
          const start = offset
          offset += length
          return <circle key={name} cx="60" cy="60" r="46" fill="none" stroke={sliceColors[i]} strokeWidth="16" pathLength="100"
            strokeDasharray={`${length - 1} ${101 - length}`} strokeDashoffset={-start} transform="rotate(-90 60 60)"
            style={{ cursor: 'pointer', opacity: detail && detail !== name ? .4 : 1 }} onClick={() => setDetail(detail === name ? null : name)}><title>{`${name}: ${items.length}`}</title></circle>
        })}
        <text x="60" y="59" textAnchor="middle" fill="currentColor" fontSize="26" fontWeight="650">{assignments.length}</text>
        <text x="60" y="76" textAnchor="middle" fill="var(--muted)" fontSize="11">Pages</text>
      </svg>
      <div>{groups.map(({ name, items }, i) => <button type="button" className="nb-block" key={name} aria-pressed={detail === name} onClick={() => setDetail(detail === name ? null : name)}>
        <span style={{ width: 9, height: 9, borderRadius: 2, background: sliceColors[i] }} />{name}<small className="nb-end">{items.length}</small></button>)}</div>
    </div>
    {detail && <div className="nb-menu"><p className="nb-dim">{detail}</p>{assignments.filter(row => row[group] === detail).map(row => <p key={row.name} className="nb-row" style={{ padding: '4px 7px' }}><FileText size={14} />{row.name}</p>)}</div>}
  </Notebook>
}

const wikiPages = [
  { name: 'River crossings', icon: '🌉', text: 'Six bridges connect the banks of the Douro. Start the walk at the lower deck.', links: [1] },
  { name: 'Walking atlas', icon: '🗺️', text: 'Field routes for exploring the city on foot.', links: [0, 2] },
  { name: 'Photo briefing', icon: '📷', text: 'Photograph the stone steps before the morning crowds reach the quay.', links: [0] },
]
export function NotionBacklinks() {
  const [trail, setTrail] = useState([0])
  const [expanded, setExpanded] = useState(false)
  const current = trail[trail.length - 1]
  const page = wikiPages[current]
  const backlinks = wikiPages.filter(p => p.links.includes(current))
  function visit(index: number) { setTrail([...trail, index]); setExpanded(false) }
  return <Notebook space="City wiki" title={page.name} icon={<span style={{ fontSize: 29 }}>{page.icon}</span>}>
    <div className="nb-row" style={{ marginBottom: 9 }}>
      {trail.length > 1 && <button type="button" aria-label="Go back" onClick={() => { setTrail(trail.slice(0, -1)); setExpanded(false) }}><ArrowLeft size={14} /></button>}
      <button type="button" className="nb-dim" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}><Link2 size={14} />
        {backlinks.length} backlink{backlinks.length === 1 ? '' : 's'}<ChevronDown size={13} /></button></div>
    {expanded && <div className="nb-menu"><p className="nb-dim">Pages linking here</p>{backlinks.map(p => <button type="button" className="nb-block" key={p.name}
      onClick={() => visit(wikiPages.indexOf(p))}>{p.icon} {p.name}</button>)}</div>}
    <p>{page.text}</p><div className="nb-row" style={{ marginTop: 10 }}>{page.links.map(i => <button type="button" className="nb-link" key={i} onClick={() => visit(i)}>{wikiPages[i].icon} {wikiPages[i].name}</button>)}</div>
  </Notebook>
}
