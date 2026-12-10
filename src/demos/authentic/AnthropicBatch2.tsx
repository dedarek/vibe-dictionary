import { useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowUp, Braces, Check, ChevronDown, ChevronRight, ChevronsLeftRight,
  FileCode2, Layers, LockKeyhole, MessageSquare, Search, Share2, Terminal,
} from 'lucide-react'
import { ClaudeCase, ClaudeMark } from './ClaudeCase'

const workstationStyles = `
.ac-work {display:grid;gap:16px;min-width:0;padding:clamp(15px,4cqi,26px)}
.ac-work :where(header,footer) {min-width:0}
.ac-work .ac-top {display:flex;align-items:center;gap:8px;color:var(--muted);font-size:13px}
.ac-work .ac-top svg {color:var(--clay)}
.ac-work button:focus-visible {outline-offset:-2px}
.ac-list {border:1px solid var(--line);border-radius:10px;background:var(--card);padding:4px}
.ac-work .cl-choice {border-radius:6px}
.ac-work .cl-choice:hover {background:var(--inset)}
.ac-choice-text {flex:1;min-width:0;display:grid;gap:2px}
.ac-choice-text small {color:var(--muted);font-size:12px}
.ac-search {display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);padding:7px 9px;color:var(--muted)}
.ac-search input {width:100%;min-width:0;padding:5px;border:0;background:transparent}
.ac-sheet {padding:14px;display:grid;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:10px}
.ac-sheet :where(input,select,textarea) {max-width:100%}
.ac-split {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ac-work .ac-thread {display:grid;gap:12px;align-items:start}
.ac-work .ac-disc {display:flex;align-items:center;gap:8px;color:var(--muted);background:transparent;border:0;padding:6px 0;cursor:pointer}
.ac-work .ac-disc svg {transition:transform .15s}
.ac-work .ac-disc[aria-expanded=true] svg:last-child {transform:rotate(90deg)}
.ac-summary {padding:4px 14px;border-left:2px solid var(--line);color:var(--muted)}
.ac-label {display:grid;gap:5px;font-size:13px;font-weight:600}
.ac-label :where(input,select,textarea) {font-weight:400}
.ac-chart {height:120px;display:flex;align-items:stretch;gap:5px;border-bottom:1px solid var(--line);background:repeating-linear-gradient(to top,transparent 0 calc(33.33% - 1px),var(--line) 33.33%)}
.ac-bar {display:flex;flex:1;min-width:0;align-items:center;justify-content:end;flex-direction:column;padding:0;border:0;background:transparent}
.ac-bar span {width:min(70%,42px);min-width:2px}
.ac-bar:enabled:hover {background:var(--inset)}
.ac-input-tokens {background:#bd694c}.ac-output-tokens {background:#929a79}
.ac-dot {display:inline-block;vertical-align:middle;width:9px;height:9px;border-radius:2px;margin-right:5px}
.ac-number {font-variant-numeric:tabular-nums}
.ac-tui {background:light-dark(#f7f6f1,#20201e);border-radius:inherit;font:13px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace}
.ac-tui :where(.cl-button,.cl-select,.cl-field,.cl-choice,.ac-top) {font:inherit}
.ac-tui h2 {font:bold 17px/1.4 ui-monospace,Menlo,monospace;letter-spacing:-.02em}
.ac-tui .ac-top {color:var(--clay);padding-bottom:9px;border-bottom:1px solid var(--line)}
.ac-grid {display:grid;grid-template-columns:repeat(20,minmax(0,1fr));gap:3px;max-width:440px}
.ac-grid i {aspect-ratio:1;border-radius:2px;background:var(--line)}
.ac-tui .ac-codehead {color:var(--muted);font-size:12px}
.ac-diff {margin:0;font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}
.ac-work .ac-meter {accent-color:var(--clay);width:100%;margin:8px 0}
.ac-scale {display:flex;justify-content:space-between;color:var(--muted);font-size:12px}
.ac-scale strong {color:var(--ink)}
@container(max-width:430px){.ac-split {grid-template-columns:1fr}.ac-work {gap:12px}}
@media(prefers-reduced-motion:reduce){.ac-work .ac-disc svg {transition:none}}
`

function Workstation({ title, surface, children }: { title: string; surface?: string; children: ReactNode }) {
  const terminal = surface?.startsWith('/')
  return <ClaudeCase label={title}>
    <style href="claude-workstation-tokens" precedence="study-family">{workstationStyles}</style>
    <div className={'ac-work' + (terminal ? ' ac-tui' : '')}>
      {surface && <div className="ac-top">{terminal ? <><Terminal size={16} />Claude Code <span>› {surface}</span></> :
        <><Layers size={15} />Claude Console <ChevronRight size={13} />{surface}</>}</div>}
      {children}
    </div>
  </ClaudeCase>
}

const conversations = [
  { title: 'The pocket atlas', date: 'Today', prompt: 'Give the walking atlas a short title.', reply: 'On Foot. Two words that fit on the spine and tell the reader how to use the book.' },
  { title: 'Binding options', date: 'Yesterday', prompt: 'Can a folded map go inside the cover?', reply: 'Use a tipped-in map. A narrow glued edge keeps the foldout attached without trapping it in the binding.' },
  { title: 'Trail markers', date: 'Monday', prompt: 'Suggest a symbol for a spring.', reply: 'A small open circle with a single wavy line reads cleanly at pocket scale.' },
]

export function SearchChats() {
  const [query, setQuery] = useState('')
  const [opened, setOpened] = useState<typeof conversations[number]>()
  const matches = conversations.filter(chat => [chat.title, chat.prompt, chat.reply].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <Workstation title="Search chats">{opened ? <>
    <div><button className="cl-button" onClick={() => setOpened(undefined)}><ArrowLeft size={14} />Search chats</button></div>
    <h2>{opened.title}</h2><p className="cl-user">{opened.prompt}</p><ClaudeMark /><p className="cl-reading">{opened.reply}</p>
  </> : <><h2>Search chats</h2><div className="ac-list">
    <label className="ac-search"><Search size={18} /><input type="search" aria-label="Search chats" placeholder="Search your chats…" value={query} onChange={e => setQuery(e.target.value)} /></label>
    {matches.map(chat => <button key={chat.title} className="cl-choice" onClick={() => setOpened(chat)}>
      <MessageSquare size={16} /><span className="ac-choice-text">{chat.title}<small>{chat.prompt}</small></span><small className="cl-muted">{chat.date}</small>
    </button>)}
    {!matches.length && <p className="cl-pad cl-muted" role="status">No matching chats</p>}
  </div></>}</Workstation>
}

const openingMessages = ['Where does the ridge trail start?', 'At the north gate, just past the old stone bridge.']
export function ShareSnapshot() {
  const [messages, setMessages] = useState(openingMessages)
  const [snapshot, setSnapshot] = useState<string[] | null>(null)
  const [panel, setPanel] = useState(false)
  const [draft, setDraft] = useState('')
  return <Workstation title="Shared chat snapshot">
    <header className="cl-row cl-between"><h2>Ridge trail</h2><button className="cl-button" aria-expanded={panel} onClick={() => setPanel(!panel)}><Share2 size={15} />Share</button></header>
    {panel ? <div className="ac-sheet">
      <div className="cl-row">{snapshot ? <Share2 size={16} /> : <LockKeyhole size={16} />}<strong>{snapshot ? 'Shared snapshot' : 'Private chat'}</strong></div>
      {snapshot ? <><div className="ac-summary">{snapshot.map((msg, i) => <p key={i}>{msg}</p>)}</div>
        <div className="cl-row"><button className="cl-button" onClick={() => setSnapshot(null)}>Unshare</button>
          <button className="cl-button" onClick={() => setPanel(false)}>Back to chat</button></div></> :
        <><p className="cl-muted">Preview a local snapshot of the conversation so far.</p><button className="cl-button cl-primary" onClick={() => setSnapshot([...messages])}>Share chat</button></>}
    </div> : <><div className="ac-thread">{messages.map((msg, i) => <p className={i === 1 ? 'cl-reading' : 'cl-user'} key={i}>{msg}</p>)}</div>
      <form className="cl-row" onSubmit={e => {e.preventDefault(); if (draft.trim()) { setMessages([...messages, draft.trim()]); setDraft('') }}}>
        <input className="cl-field" style={{ flex: '1 1 120px' }} aria-label="Follow-up message" placeholder="Reply to Claude…" value={draft} onChange={e => setDraft(e.target.value)} />
        <button className="cl-icon" aria-label="Send follow-up" disabled={!draft.trim()}><ArrowUp size={16} /></button>
      </form></>}
  </Workstation>
}

export function ExtendedThinking() {
  const [expanded, setExpanded] = useState(false)
  return <Workstation title="Claude extended thinking summary">
    <p className="cl-user">How many folded sheets make a 48-page booklet?</p><ClaudeMark />
    <div><button className="ac-disc" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>Thought for 8s <ChevronRight size={14} /></button>
      {expanded && <div className="ac-summary">Each sheet has two sides. Folding it in half gives four page faces. The 48 pages include the cover.</div>}</div>
    <p className="cl-reading">You’ll need <strong>12 sheets</strong>. Fold the stack once and stitch through the crease.</p>
    <div className="cl-row cl-rule cl-muted"><Layers size={15} />48 pages ÷ 4 pages per sheet = 12 sheets</div>
  </Workstation>
}

export function WorkbenchVariables() {
  const [template, setTemplate] = useState('Write a label for {{place}} in {{language}}. Keep {{place}} in the first line.')
  const [values, setValues] = useState(new Map([['place', 'North Gate'], ['language', 'English']]))
  const [preview, setPreview] = useState(false)
  const variablePattern = /\{\{\s*([a-zA-Z_]\w*)\s*\}\}/g
  const names = [...new Set(Array.from(template.matchAll(variablePattern), match => match[1]))]
  const ready = template.trim() && names.every(name => values.get(name)?.trim())
  const prompt = template.replace(variablePattern, (_, name: string) => values.get(name) || '')
  return <Workstation title="Workbench prompt variables" surface="Workbench">
    <header className="cl-row cl-between"><h2>Map label</h2><Braces size={18} /></header>
    {preview ? <><strong className="cl-muted">Prompt preview</strong><p className="cl-doc">{prompt}</p>
      <div><button className="cl-button" onClick={() => setPreview(false)}><ArrowLeft size={14} />Edit template</button></div></> :
      <><label className="ac-label">User prompt<textarea rows={3} className="cl-field cl-code" value={template} onChange={e => setTemplate(e.target.value)} /></label>
        <div className="ac-split">{names.map(name => <label key={name} className="ac-label"><code>{name}</code>
          <input className="cl-field" value={values.get(name) ?? ''} onChange={e => setValues(new Map(values).set(name, e.target.value))} /></label>)}</div>
        <div><button className="cl-button cl-primary" disabled={!ready} onClick={() => setPreview(true)}>Preview prompt</button></div></>}
  </Workstation>
}

const evalRows = [
  { input: 'Bridge closed until noon.', outputs: ['The bridge is temporarily closed.', 'Bridge closed. Reopens at noon.'] },
  { input: 'Last ferry leaves at 18:10.', outputs: ['The ferry departs in the evening.', 'Last ferry: 18:10.'] },
  { input: 'Fresh water at mile 6.', outputs: ['Water is available along the trail.', 'Drinking water at mile 6.'] },
]
export function EvaluatePrompts() {
  const [row, setRow] = useState(0)
  const [scores, setScores] = useState<Record<string, string>>({})
  return <Workstation title="Console evaluation comparison" surface="Evaluate">
    <h2>Compare outputs</h2>
    <label className="ac-label">Test case<select className="cl-field" value={row} onChange={e => setRow(Number(e.target.value))}>
      {evalRows.map((item, i) => <option value={i} key={item.input}>{item.input}</option>)}</select></label>
    <div className="ac-split">{evalRows[row].outputs.map((output, i) => {
      const id = row + '-' + i
      return <div className="ac-sheet" key={i}><strong>Version {i + 1}</strong><p className="cl-reading">{output}</p>
        <label className="ac-label">Grade<select aria-label={'Grade version ' + (i + 1)} className="cl-select" value={scores[id] ?? ''} onChange={e => setScores({...scores, [id]: e.target.value})}>
          <option value="">Ungraded</option>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} / 5</option>)}</select></label></div>
    })}</div>
    <p className="cl-muted" role="status">{Object.values(scores).filter(Boolean).length} of {evalRows.length * 2} outputs graded</p>
  </Workstation>
}

// Recorded input/output tokens for two models in three reporting intervals per day.
const usageDays = [
  [[48,12,14,4],[96,24,42,12],[54,18,28,8]], [[72,18,21,6],[150,30,48,12],[66,12,27,9]],
  [[84,18,18,6],[180,48,60,15],[60,24,21,6]], [[96,24,36,9],[144,36,54,12],[42,12,24,6]],
  [[48,12,18,3],[108,30,36,9],[60,18,30,9]], [[24,9,12,3],[72,18,24,6],[36,9,18,3]],
  [[36,9,18,3],[84,21,30,9],[48,15,21,6]],
]
export function ConsoleUsage() {
  const [model, setModel] = useState('All models')
  const [day, setDay] = useState<number | null>(null)
  const periods = day === null ? usageDays : usageDays[day].map(slot => [slot])
  const bars = periods.map(period => period.reduce((sum, [si, so, hi, ho]) => ({
    input: sum.input + (model === 'Haiku' ? 0 : si) + (model === 'Sonnet' ? 0 : hi),
    output: sum.output + (model === 'Haiku' ? 0 : so) + (model === 'Sonnet' ? 0 : ho),
  }), { input: 0, output: 0 }))
  const peak = Math.max(...bars.map(bar => bar.input + bar.output))
  const periodName = (index: number) => day === null ? 'Dec ' + (index + 1) : ['08:00', '12:00', '16:00'][index]
  return <Workstation title="Console token usage" surface="Usage">
    <header className="cl-row cl-between"><h2>Token usage</h2><select className="cl-select" aria-label="Filter by model" value={model} onChange={e => setModel(e.target.value)}>
      {['All models','Sonnet','Haiku'].map(name => <option key={name}>{name}</option>)}</select></header>
    <div className="cl-row cl-between"><strong>{day === null ? 'Dec 1–7' : 'Dec ' + (day + 1)}</strong>
      {day !== null && <button className="cl-button" onClick={() => setDay(null)}><ArrowLeft size={13} />Week</button>}</div>
    <div><div className="ac-chart">{bars.map((bar, i) => {
      const label = periodName(i) + ' · ' + bar.input + ' input, ' + bar.output + ' output'
      const segments = <><span className="ac-output-tokens" style={{height: (bar.output / peak * 100) + '%'}} /><span className="ac-input-tokens" style={{height: (bar.input / peak * 100) + '%'}} /></>
      return day === null ? <button key={i} className="ac-bar" aria-label={label} title={label} onClick={() => setDay(i)}>{segments}</button> :
        <div key={i} className="ac-bar" role="img" aria-label={label} title={label}>{segments}</div>
    })}</div><div className="ac-scale">{bars.map((_, i) => <span key={i}>{periodName(i)}</span>)}</div></div>
    <div className="cl-row cl-between ac-number" aria-live="polite">{(['input', 'output'] as const).map(key =>
      <span key={key}><i className={'ac-dot ac-' + key + '-tokens'} />{bars.reduce((sum, bar) => sum + bar[key], 0).toLocaleString('en-US')} {key}</span>)}</div>
  </Workstation>
}

export function ContextWindow() {
  const [compacted, setCompacted] = useState(false)
  const [details, setDetails] = useState(false)
  const groups = [
    { label: 'System prompt', cells: 2, color: '#9586b6' },
    { label: 'System tools', cells: 6, color: '#638baa' },
    { label: 'Memory files', cells: 1, color: '#929a79' },
    { label: 'Messages', cells: compacted ? 5 : 38, color: '#c97959' },
  ]
  const used = groups.reduce((n, group) => n + group.cells, 0)
  const grid = [...groups, {label: 'Free space', cells: 100 - used, color: 'var(--line)'}]
  return <Workstation title="Context usage grid" surface="/context">
    <div><h2>Context Usage</h2><p className="ac-codehead">Sonnet 4.5 · {used * 2}k / 200k tokens ({used}%)</p></div>
    <div className="ac-grid" aria-hidden="true">{grid.flatMap(group => Array.from({length: group.cells}, (_, i) =>
      <i key={group.label + i} style={{background: group.color}} />))}</div>
    <div><button className="cl-button" aria-expanded={details} onClick={() => setDetails(!details)}><ChevronDown size={13} />Token breakdown</button>
      {details && <dl>{grid.map(group => <div className="cl-row cl-between" key={group.label}><dt><i className="ac-dot" style={{background: group.color}} />{group.label}</dt><dd>{group.cells * 2}k</dd></div>)}</dl>}</div>
    <div className="cl-row cl-rule">{compacted ? <><Check size={14} /><span role="status">Conversation compacted</span><button className="cl-button" onClick={() => setCompacted(false)}>Reset demo</button></> :
      <button className="cl-button" onClick={() => setCompacted(true)}>Run /compact</button>}</div>
  </Workstation>
}

const sessions = [
  { name: 'atlas-index', branch: 'main', date: '12m ago', user: 'Build a place-name index.', reply: 'The index now groups all 24 trail names alphabetically.' },
  { name: 'legend-layout', branch: 'feat/legend', date: '3h ago', user: 'Fit the legend in the margin.', reply: 'The legend uses two columns with a shared baseline.' },
  { name: 'export-trim', branch: 'fix/trim', date: 'Yesterday', user: 'Include the trim box in the PDF.', reply: 'The PDF now carries the A6 trim dimensions.' },
]
export function ResumeSession() {
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState(false)
  const [resumed, setResumed] = useState(false)
  const session = sessions[selected]
  return <Workstation title="Resume a Claude Code session" surface="/resume">
    <h2>{resumed ? session.name : 'Resume session'}</h2>
    {resumed ? <><p className="ac-codehead">Resumed · {session.branch}</p><div className="ac-sheet">
      <p>❯ {session.user}</p><p>{session.reply}</p></div>
      <div><button className="cl-button" onClick={() => {setResumed(false); setPreview(false)}}>Open session picker</button></div></> :
      <><div className="ac-list" onKeyDown={e => {
        const items = [...e.currentTarget.querySelectorAll('button')]
        const delta = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
        if (delta) {
          e.preventDefault()
          const next = (items.indexOf(e.target as HTMLButtonElement) + delta + items.length) % items.length
          setSelected(next)
          items[next].focus()
        }
        if (e.key.toLowerCase() === 'p') {e.preventDefault(); setPreview(!preview)}
        if (e.key === 'Enter') {e.preventDefault(); setResumed(true)}
      }}>{sessions.map((item, i) => <button className="cl-choice" key={item.name} aria-pressed={selected === i}
        onFocus={() => setSelected(i)} onClick={() => setSelected(i)}>
        <span>{i === selected ? '❯' : '·'}</span><span className="ac-choice-text">{item.name}<small>{item.branch}</small></span><small>{item.date}</small>
      </button>)}</div>
      {preview && <div className="ac-summary"><p>❯ {session.user}</p><p>{session.reply}</p></div>}
      <div className="cl-row"><button className="cl-button cl-primary" onClick={() => setResumed(true)}>Resume session</button>
        <button className="cl-button" aria-expanded={preview} onClick={() => setPreview(!preview)}>Preview</button></div></>}
  </Workstation>
}

const effortLevels = [
  { name: 'Low', description: 'Quick responses for routine changes.' },
  { name: 'Medium', description: 'Balances reasoning depth with response time.' },
  { name: 'High', description: 'Spends more time working through complex tasks.' },
]
export function EffortPicker() {
  const [applied, setApplied] = useState(1)
  const [draft, setDraft] = useState(applied)
  const [editing, setEditing] = useState(true)
  function choose() { setApplied(draft); setEditing(false) }
  return <Workstation title="Claude Code effort picker" surface="/effort">
    <h2>Reasoning effort</h2>
    {editing ? <><div className="ac-sheet">
      <label className="cl-row cl-between"><strong>Sonnet 4.6</strong><span>{effortLevels[draft].name}</span>
        <input className="ac-meter" aria-label="Reasoning effort" aria-valuetext={effortLevels[draft].name} type="range" min="0" max="2" step="1" value={draft}
          onChange={e => setDraft(Number(e.target.value))} onKeyDown={e => { if (e.key === 'Enter') choose() }} /></label>
      <div className="ac-scale">{effortLevels.map((level, i) => i === draft ? <strong key={i}>{level.name}</strong> : <span key={i}>{level.name}</span>)}</div>
      <p aria-live="polite">{effortLevels[draft].description}</p></div>
      <div className="cl-row"><button className="cl-button cl-primary" onClick={choose}>Apply effort</button><button className="cl-button" onClick={() => setEditing(false)}>Cancel</button></div></> :
      <><p role="status" className="cl-row"><Check size={15} />Sonnet 4.6 · {effortLevels[applied].name} effort</p>
        <div><button className="cl-button" onClick={() => {setDraft(applied); setEditing(true)}}>Change effort</button></div></>}
  </Workstation>
}

const pageFile = {name: 'src/page.ts', before: 'export const trim = "A5";', after: 'export const trim = "A6";'}
const pdfFile = {name: 'src/pdf.ts', before: 'drawPage(page);', after: 'drawPage(page, { bleed: 3 });'}
const diffTurns = [
  { title: 'Working tree', files: [pageFile, pdfFile] },
  { title: 'Turn 1', files: [pageFile] },
  { title: 'Turn 2', files: [pdfFile] },
]
export function TurnDiff() {
  const [turn, setTurn] = useState(0)
  const [file, setFile] = useState(0)
  const files = diffTurns[turn].files
  const current = files[file]
  function switchTurn(index: number) {setTurn(index); setFile(0)}
  return <Workstation title="Claude Code turn diff viewer" surface="/diff">
    <header className="cl-row cl-between"><h2>Changes</h2>
      <label className="cl-row"><ChevronsLeftRight size={15} /><select className="cl-select" aria-label="Diff scope" value={turn} onChange={e => switchTurn(Number(e.target.value))}>
        {diffTurns.map((item, i) => <option key={item.title} value={i}>{item.title}</option>)}</select></label></header>
    <div className="ac-list">{files.map((item, i) => <button key={item.name} className="cl-choice" aria-pressed={file === i} onClick={() => setFile(i)}>
      <FileCode2 size={15} /><span className="ac-choice-text">{item.name}</span><span>+1 −1</span></button>)}</div>
    <div className="ac-sheet" tabIndex={0} role="group" aria-label="Diff navigation: left or right for turns, up or down for files" onKeyDown={e => {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return
      e.preventDefault()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') switchTurn((turn + (e.key === 'ArrowLeft' ? -1 : 1) + diffTurns.length) % diffTurns.length)
      else setFile((file + (e.key === 'ArrowUp' ? -1 : 1) + files.length) % files.length)
    }}><strong>{current.name}</strong>
      <pre className="ac-diff"><span className="cl-minus">− {current.before}</span><span className="cl-plus">+ {current.after}</span></pre></div>
  </Workstation>
}
