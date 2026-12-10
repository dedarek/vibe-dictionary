import { useEffect, useState, type ReactNode } from 'react'
import {
  Archive, ArchiveRestore, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, ChevronLeft,
  ChevronRight, CircleDot, Clock3, FileText, Flag, FolderGit2, GitBranch,
  History, Image as ImageIcon, KeyRound, Laptop, MessageSquare, Paperclip,
  Pause, Play, Plus, RotateCcw, SlidersHorizontal, Table2, X,
} from 'lucide-react'
import { portoRiverSmall } from '../../data/studioImages'
import { Workspace } from './OpenAIWorkspace'

function Title({ icon, children, after }: { icon: ReactNode; children: ReactNode; after?: ReactNode }) {
  return <header className="header row between">
    <div className="row">{icon}<h3>{children}</h3></div>
    {after}
  </header>
}

function Slider({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (n: number) => void }) {
  return <label className="field">
    <span className="row between">{label}<b>{value}</b></span>
    <input
      type="range"
      min="1"
      max={max}
      value={value}
      aria-label={label}
      style={{ accentColor: 'var(--ink)', width: '100%' }}
      onChange={e => onChange(Number(e.target.value))}
    />
  </label>
}

// ChatGPT interactive learning, March 2026. The diagram uses one scale for both legs.
export function TriangleLesson() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(4)
  const c = Number(Math.hypot(a, b).toFixed(2))
  const scale = Math.min(210 / a, 126 / b)
  const x = (320 - a * scale) / 2
  const right = x + a * scale
  const top = 158 - b * scale
  return <Workspace
    name="Pythagorean theorem"
    css={`
    .oa-work .theorem-plot{width:100%;height:190px;background:radial-gradient(var(--line) .8px,transparent 1px) 0 0/14px 14px,var(--soft);border-radius:12px}
    .oa-work .theorem-plot text{font:600 14px system-ui;fill:var(--ink);paint-order:stroke;stroke:var(--soft);stroke-width:4px;stroke-linejoin:round}
    .oa-work .theorem-controls{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  `}
  >
    <Title icon={<MessageSquare size={16} />}>ChatGPT</Title>
    <article className="pad stack">
      <h2>Pythagorean theorem</h2>
      <svg
        className="theorem-plot"
        viewBox="0 0 320 190"
        role="img"
        aria-label={`Right triangle with legs ${a} and ${b}, hypotenuse ${c}`}
      >
        <path d={`M${x} 158 V${top} L${right} 158 Z`} fill="var(--green)" fillOpacity=".12" stroke="var(--green)" strokeWidth="2.5" />
        <path d={`M${x} 148 h10 v10`} fill="none" stroke="var(--green)" />
        <text x="160" y="181" textAnchor="middle">a = {a}</text>
        <text x={x - 7} y={(158 + top) / 2} textAnchor="end">b = {b}</text>
        <text x="168" y={(158 + top) / 2 - 8}>c = {c}</text>
      </svg>
      <div className="theorem-controls">
        <Slider label="Leg a" value={a} max={8} onChange={setA} />
        <Slider label="Leg b" value={b} max={8} onChange={setB} />
      </div>
      <output className="wash"><b>{a}² + {b}² = {a * a + b * b}</b><br />Hypotenuse c = √{a * a + b * b} {Number.isInteger(c) ? '=' : '≈'} {c}</output>
    </article>
  </Workspace>
}

const accents = [
  ['Default', 'var(--ink)'], ['Blue', '#3172d3'], ['Green', '#22805b'], ['Yellow', '#ac8012'],
  ['Pink', '#cb508a'], ['Orange', '#c26422'], ['Purple', '#8358bf'],
]

export function ChatAppearance() {
  const [accent, setAccent] = useState(1)
  const [mode, setMode] = useState('System')
  const color = accents[accent][1]
  return <Workspace
    name="ChatGPT appearance"
    css={`
    .oa-work .accent-preview{border:1px solid var(--line);border-radius:14px;padding:16px;background:var(--paper);color:var(--ink);display:grid;gap:12px}
    .oa-work .accent-dot{width:27px;height:27px;border-radius:50%;display:grid;place-items:center}
    .oa-work .accent-choice{padding:4px;border-radius:50%;width:38px;height:38px}.oa-work .accent-choice[aria-pressed=true]{outline:2px solid var(--ink);outline-offset:-2px}
  `}
  >
    <Title icon={<SlidersHorizontal size={17} />}>Appearance</Title>
    <div className="pad stack">
      <label className="row between">
        <b>Color mode</b>
        <select value={mode} onChange={e => setMode(e.target.value)}>
          {['System', 'Light', 'Dark'].map(m => <option key={m}>{m}</option>)}
        </select>
      </label>
      <div className="row between"><b>Accent color</b><output>{accents[accent][0]}</output></div>
      <div className="row" role="group" aria-label="Accent color">
        {accents.map(([name, ink], i) =>
          <button key={name} className="accent-choice" aria-label={name} aria-pressed={accent === i} onClick={() => setAccent(i)}>
            <span className="accent-dot" style={{ background: ink, color: i === 0 ? 'var(--paper)' : '#fff' }}>
              {accent === i && <Check size={16} />}
            </span>
          </button>)}
      </div>
      <div className="accent-preview" style={{ colorScheme: mode === 'System' ? 'inherit' : mode.toLowerCase() }}>
        <small>Preview</small>
        <p className="bubble" style={{ background: `color-mix(in srgb,${color} 16%,var(--paper))` }}>What makes a blue hour photograph?</p>
        <p>Look for the few minutes when street lamps and the sky have the same brightness.</p>
      </div>
    </div>
  </Workspace>
}

const archiveSeed = [
  { title: 'Blue hour contact sheet', date: 'Jun 12', archived: false },
  { title: 'Field recorder checklist', date: 'Jun 10', archived: false },
  { title: 'Paper stock shortlist', date: 'Mar 04', archived: true },
  { title: 'Winter print edition', date: 'Feb 18', archived: true },
]

export function ArchivedChats() {
  const [chats, setChats] = useState(archiveSeed)
  const [archived, setArchived] = useState(true)
  const rows = chats.filter(c => c.archived === archived)
  return <Workspace name="Archived chats">
    <Title icon={<Archive size={17} />}>{archived ? 'Archived chats' : 'Your chats'}</Title>
    <div className="pad stack">
      <div className="row" role="group" aria-label="Chat list">
        {['Your chats', 'Archived chats'].map((name, i) => <button
          key={name}
          className={archived === Boolean(i) ? 'solid' : 'outline'}
          aria-pressed={archived === Boolean(i)}
          onClick={() => setArchived(Boolean(i))}
        >
          {name}
        </button>)}
      </div>
      {rows.map(chat => <div key={chat.title} className="row between rule" style={{ paddingTop: 10 }}>
        <div><h3>{chat.title}</h3><small>{chat.date}</small></div>
        <button
          className="icon"
          aria-label={(archived ? 'Unarchive ' : 'Archive ') + chat.title}
          title={archived ? 'Unarchive' : 'Archive'}
          onClick={() => setChats(chats.map(c => c === chat ? { ...c, archived: !archived } : c))}
        >
          {archived ? <ArchiveRestore size={18} /> : <Archive size={18} />}
        </button>
      </div>)}
      {!rows.length && <p className="wash" role="status">{archived ? 'No archived chats' : 'No chats in history'}</p>}
    </div>
  </Workspace>
}

const savedFiles = [
  { name: 'Ribeira waterfront.webp', type: 'Images', size: 'Image', icon: ImageIcon },
  { name: 'Porto field notes.md', type: 'Documents', size: 'Markdown', icon: FileText },
  { name: 'Print inventory.csv', type: 'Spreadsheets', size: 'Spreadsheet', icon: Table2 },
]

export function LibraryAttachments() {
  const [open, setOpen] = useState(true)
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('All files')
  const [message, setMessage] = useState('')
  const [attached, setAttached] = useState<string[]>([])
  const [selection, setSelection] = useState<string[]>([])
  const matches = savedFiles.filter(f => (kind === 'All files' || f.type === kind) && f.name.toLowerCase().includes(query.trim().toLowerCase()))
  return <Workspace
    name="Add from library"
    css={`
    .oa-work .file-tile{width:42px;height:42px;display:grid;place-items:center;background:var(--soft);border-radius:9px;overflow:hidden;color:var(--green)}
    .oa-work .file-tile img{width:100%;height:100%;object-fit:cover}.oa-work .library-row{width:100%;text-align:left;justify-content:flex-start;gap:12px}
    .oa-work .attachment{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);border-radius:10px;padding-left:9px}
  `}
  >
    <Title icon={<Paperclip size={17} />}>{open ? 'Add from library' : 'New chat'}</Title>
    <div className="pad stack">
      {open ? <>
        <div className="row">
          <input
            type="search"
            aria-label="Search files"
            placeholder="Search files"
            value={query}
            style={{ flex: '1 1 140px' }}
            onChange={e => setQuery(e.target.value)}
          />
          <select aria-label="File type" value={kind} onChange={e => setKind(e.target.value)}>
            {['All files', 'Images', 'Documents', 'Spreadsheets'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          {matches.map(f => {
            const selected = selection.includes(f.name)
            return <button
              key={f.name}
              className="library-row"
              aria-pressed={selected}
              disabled={attached.includes(f.name)}
              onClick={() => setSelection(selected ? selection.filter(n => n !== f.name) : [...selection, f.name])}
            >
              <span className="file-tile">
                {f.type === 'Images' ? <img src={portoRiverSmall} alt="" /> : <f.icon size={21} />}
              </span>
              <span style={{ flex: 1 }}><b>{f.name}</b><br /><small>{f.size}</small></span>
              {(selected || attached.includes(f.name)) && <Check size={16} />}
            </button>
          })}
          {!matches.length && <p role="status">No matching files</p>}
        </div>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button onClick={() => setOpen(false)}>Cancel</button>
          <button
            className="solid"
            disabled={!selection.length}
            onClick={() => {
              setAttached([...attached, ...selection])
              setOpen(false)
            }}
          >Add{selection.length ? ' (' + selection.length + ')' : ''}</button>
        </div>
      </> : <>
        <h2>What can I help with?</h2>
        <div className="wash stack">
          <div className="row">
            {attached.map(name => <span key={name} className="attachment">
              <Paperclip size={14} />
              {name}
              <button aria-label={'Remove ' + name} onClick={() => setAttached(attached.filter(f => f !== name))}>
                <X size={14} />
              </button>
            </span>)}
          </div>
          <textarea
            aria-label="Message"
            placeholder="Ask anything"
            rows={2}
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
          <div>
            <button className="outline" onClick={() => {
              setSelection([])
              setQuery('')
              setKind('All files')
              setOpen(true)
            }}><Plus size={15} />Add from library</button>
          </div>
        </div>
      </>}
    </div>
  </Workspace>
}

const revisions = [
  { question: 'Give me a walking route along the river.', answer: 'Start at Praça da Ribeira. Follow the waterfront east to the lower deck of the bridge.', next: 'Where should I stop?', reply: 'Pause by the old quay steps for a view across to Gaia.' },
  { question: 'Give me a blue hour photo route along the river.', answer: 'Start on the Gaia side before dusk. Frame the painted houses across the water as the first lamps come on.', next: 'Which lens should I bring?', reply: 'A 35 mm lens leaves space for the reflections below the skyline.' },
]

export function MessageVersions() {
  const latest = revisions.length - 1
  const [preview, setPreview] = useState<number | null>(null)
  const index = preview ?? latest
  const turn = revisions[index]
  return <Workspace name="ChatGPT message versions">
    <Title
      icon={preview === null ? <MessageSquare size={17} /> : <History size={17} />}
      after={preview !== null && <button aria-label="Close version preview" className="icon" onClick={() => setPreview(null)}>
        <X size={16} />
      </button>}
    >
      {preview === null ? 'Riverside walk' : 'Version history'}
    </Title>
    <div className="pad stack">
      {preview !== null && <div className="row wash between">
        <button aria-label="Previous version" disabled={index === 0} onClick={() => setPreview(index - 1)}>
          <ChevronLeft size={16} />
        </button>
        <output>Version {index + 1} of {revisions.length}</output>
        <button aria-label="Next version" disabled={index === latest} onClick={() => setPreview(index + 1)}>
          <ChevronRight size={16} />
        </button>
      </div>}
      <p className="bubble">{turn.question}</p>
      {preview === null && <button style={{ justifySelf: 'end' }} onClick={() => setPreview(latest)}><Clock3 size={14} />See versions</button>}
      <p>{turn.answer}</p>
      <p className="bubble">{turn.next}</p>
      <p>{turn.reply}</p>
    </div>
  </Workspace>
}

const diffLines = [
  { n: 18, sign: ' ', code: 'export function caption(print: Print) {' },
  { n: 19, sign: '−', code: '  return print.title' },
  { n: 19, sign: '+', code: '  const year = print.date.slice(0, 4)' },
  { n: 20, sign: '+', code: '  return [print.title, year].join(" · ")' },
  { n: 21, sign: ' ', code: '}' },
]

export function InlineReview() {
  const [line, setLine] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const [notes, setNotes] = useState<Record<number, string>>({})
  const [sent, setSent] = useState(false)
  function selectLine(i: number) {
    setLine(i)
    setDraft(notes[i] ?? '')
  }
  if (sent) return <Workspace name="Codex review thread">
    <Title icon={<MessageSquare size={17} />}>Add print captions</Title>
    <div className="pad stack">
      <h2>Review feedback</h2>
      {Object.entries(notes).map(([index, note]) => {
        const entry = diffLines[Number(index)]
        return <div key={index} className="wash">
          <small>src/caption.ts · {entry.sign === '−' ? 'Old' : 'New'} line {entry.n}</small>
          <pre>{entry.code.trim()}</pre>
          <p>{note}</p>
        </div>
      })}
      <div className="row between">
        <span className="row" role="status"><Check size={15} /> Added to thread</span>
        <button className="outline" onClick={() => { setNotes({}); setSent(false) }}>New review</button>
      </div>
    </div>
  </Workspace>
  return <Workspace
    name="Codex inline review"
    css={`
    .oa-work .patch-line{display:grid;grid-template-columns:20px 10px 1fr 14px;align-items:baseline;gap:5px;width:100%;padding:5px 8px;text-align:left;border-radius:0;font:12px/1.5 ui-monospace,monospace}
    .oa-work .patch-line code{white-space:pre-wrap;overflow-wrap:anywhere}.oa-work .patch-line.add{background:light-dark(#e8f6ed,#183426)}.oa-work .patch-line.del{background:light-dark(#fff0ed,#462923)}
    .oa-work .patch-line[aria-pressed=true]{box-shadow:inset 3px 0 var(--green)}.oa-work .patch-file{padding:9px 12px;font:12px ui-monospace,monospace}
  `}
  >
    <Title icon={<GitBranch size={17} />} after={<small>+2 −1</small>}>Review changes</Title>
    <div className="patch-file">src/caption.ts</div>
    {diffLines.map((entry, i) => <div key={i}>
      <button
        className={'patch-line ' + (entry.sign === '+' ? 'add' : entry.sign === '−' ? 'del' : '')}
        aria-label={`Comment on ${entry.sign === '−' ? 'old' : 'new'} line ${entry.n}`}
        aria-pressed={line === i}
        onClick={() => selectLine(i)}
      >
        <span className="muted">{entry.n}</span>
        <span>{entry.sign}</span>
        <code>{entry.code}</code>
        <Plus size={12} />
      </button>
      {notes[i] && <div className="header row"><MessageSquare size={14} />{notes[i]}</div>}
      {line === i && <form
        className="pad stack"
        onSubmit={e => {
          e.preventDefault()
          if (draft.trim()) {
            setNotes({ ...notes, [i]: draft.trim() })
            setLine(null)
          }
        }}
      >
        <label className="field">Comment on line {entry.n}<textarea autoFocus value={draft} onChange={e => setDraft(e.target.value)} /></label>
        <div className="row">
          <button type="submit" className="solid" disabled={!draft.trim()}>Save comment</button>
          <button type="button" onClick={() => setLine(null)}>Cancel</button>
        </div>
      </form>}
    </div>)}
    <div className="header row between">
      <small>{Object.keys(notes).length} pending</small>
      <button className="solid" disabled={!Object.keys(notes).length || line !== null} onClick={() => setSent(true)}>Send to Codex <ArrowUp size={14} /></button>
    </div>
  </Workspace>
}

export function WorktreeHandoff() {
  const [local, setLocal] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const destination = local ? 'Worktree' : 'Local'
  const branch = 'codex/print-caption'
  return <Workspace
    name="Codex worktree handoff"
    css={`
    .oa-work .checkout{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:12px}.oa-work .checkout.current{border-color:var(--green)}.oa-work .checkout div{flex:1}.oa-work .checkout code{font:12px ui-monospace,monospace}
  `}
  >
    <Title icon={<FolderGit2 size={18} />} after={<small>print-studio</small>}>Codex</Title>
    <article className="pad stack">
      <h2>{confirm ? 'Hand off to ' + destination + '?' : 'Add print captions'}</h2>
      {[false, true].map(device => <div key={String(device)} className={'checkout' + (device === local ? ' current' : '')}>
        {device ? <Laptop size={22} /> : <GitBranch size={22} />}
        <div>
          <h3>{device ? 'Local' : 'Worktree'}</h3>
          <code>{device === local ? branch : device ? 'main' : 'Detached HEAD'}</code>
        </div>
        {device === local && <small>Current</small>}
      </div>)}
      {confirm && <p>Move this thread and its two changed files to {destination === 'Local' ? 'your local checkout' : 'its original worktree'}.</p>}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        {confirm && <button onClick={() => setConfirm(false)}>Cancel</button>}
        <button className="solid" onClick={() => {
          if (confirm) setLocal(!local)
          setConfirm(!confirm)
        }}>
          {confirm ? 'Hand off' : 'Hand off to ' + destination}
          <ArrowRight size={14} />
        </button>
      </div>
    </article>
  </Workspace>
}

const resources = [
  { name: 'Files', path: '/v1/files', levels: ['None', 'Read', 'Write'] },
  { name: 'Vector stores', path: '/v1/vector_stores', levels: ['None', 'Read', 'Write'] },
  { name: 'Models', path: '/v1/models', levels: ['None', 'Read'] },
]
const initialKey = { mode: 'Restricted', scopes: ['Read', 'None', 'Read'] }

export function KeyPermissions() {
  const [saved, setSaved] = useState(initialKey)
  const [draft, setDraft] = useState<typeof initialKey | null>(initialKey)
  const settings = draft ?? saved
  return <Workspace name="Project API key permissions">
    <Title icon={<KeyRound size={16} />} after={<small>Field guide</small>}>API keys</Title>
    <div className="pad stack">
      <div>
        <h2>{draft ? 'Edit key permissions' : 'Catalog reader'}</h2>
        <small>{draft ? 'Catalog reader · ' : ''}sk-…8n4Q</small>
      </div>
      {draft ? <label className="field">Permissions<select value={draft.mode} onChange={e => setDraft({ ...draft, mode: e.target.value })}>
        {['All', 'Restricted', 'Read only'].map(m => <option key={m}>{m}</option>)}
      </select></label> : <b>{saved.mode}</b>}
      {resources.map((r, i) => <div key={r.name} className="rule row between" style={{ paddingTop: 10 }}>
        <div><h3>{r.name}</h3><small><code>{r.path}</code></small></div>
        {draft && draft.mode === 'Restricted' ? <select
          aria-label={r.name + ' permission'}
          value={draft.scopes[i]}
          onChange={e => setDraft({ ...draft, scopes: draft.scopes.map((s, j) => j === i ? e.target.value : s) })}
        >
          {r.levels.map(s => <option key={s}>{s}</option>)}
        </select> : <output>
          {settings.mode === 'All' ? r.levels[r.levels.length - 1] : settings.mode === 'Read only' ? 'Read' : settings.scopes[i]}
        </output>}
      </div>)}
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        {draft ? <>
          <button onClick={() => setDraft(null)}>Cancel</button>
          <button className="solid" onClick={() => {
            setSaved(draft)
            setDraft(null)
          }}>Save permissions</button>
        </> : <button className="outline" onClick={() => setDraft(saved)}>Edit permissions</button>}
      </div>
    </div>
  </Workspace>
}

// Original OpenAI Gym 4×4 map, using its deterministic is_slippery=false setting.
const lakeMap = ['SFFF', 'FHFH', 'FFFH', 'HFFG']
const moves = [
  { name: 'Left', dx: -1, dy: 0, icon: ArrowLeft }, { name: 'Down', dx: 0, dy: 1, icon: ArrowDown },
  { name: 'Right', dx: 1, dy: 0, icon: ArrowRight }, { name: 'Up', dx: 0, dy: -1, icon: ArrowUp },
]

export function FrozenLake() {
  const [episode, setEpisode] = useState({ x: 0, y: 0, steps: 0 })
  const { x, y, steps } = episode
  const tile = lakeMap[y][x]
  const done = tile === 'H' || tile === 'G' || steps >= 100
  function step(direction: typeof moves[number]) {
    if (done) return
    setEpisode({ x: Math.max(0, Math.min(3, x + direction.dx)), y: Math.max(0, Math.min(3, y + direction.dy)), steps: steps + 1 })
  }
  return <Workspace
    name="OpenAI Gym FrozenLake"
    css={`
    .oa-work .lake-grid{margin:auto;display:grid;grid-template-columns:repeat(4,1fr);width:min(100%,244px);border:3px solid #a4d7e2;background:#a4d7e2;gap:2px;border-radius:5px;overflow:hidden}
    .oa-work .ice-tile{position:relative;display:grid;place-items:center;aspect-ratio:1;background:#e1f5fc;color:#27576c;font:700 12px ui-monospace,monospace}.oa-work .ice-tile.hole{background:#377590;box-shadow:inset 0 4px #26536f;color:#f4fbff}
    .oa-work .lake-pawn{position:absolute;inset:0;margin:auto;width:58%;height:58%;filter:drop-shadow(0 2px 0 #10395245)}
  `}
  >
    <Title icon={<Flag size={16} />} after={<small>OpenAI Gym</small>}>FrozenLake-v1</Title>
    <div
      className="pad stack"
      onKeyDown={e => {
        const move = moves.find(m => e.key === 'Arrow' + m.name)
        if (move) {
          e.preventDefault()
          step(move)
        }
      }}
    >
      <div
        className="lake-grid"
        tabIndex={0}
        role="group"
        aria-label={`Frozen lake, row ${y + 1}, column ${x + 1}. Use arrow keys to move.`}
      >
        {lakeMap.flatMap((row, ry) => [...row].map((cell, rx) => <div key={ry * 4 + rx} className={'ice-tile' + (cell === 'H' ? ' hole' : '')}>
          {cell === 'G' ? <Flag size={22} fill="#f6bd31" /> : cell === 'S' ? 'S' : cell === 'F' ? '·' : 'H'}
          {x === rx && y === ry && <svg viewBox="0 0 16 16" className="lake-pawn" aria-hidden="true" shapeRendering="crispEdges">
            <path fill="#294457" d="M5 1h6v2h2v6h-2v2h2v3h-2v2H8v-2H7v2H4v-2H3v-3h2V9H3V3h2z" />
            <path fill="#ef8354" d="M5 2h6v1h1v4H4V4h1zM5 10h6v3H5z" />
            <path fill="#f4d1a6" d="M5 5h6v3h-1v1H6V8H5z" />
            <path fill="#243946" d="M6 6h1v1H6zm3 0h1v1H9z" />
          </svg>}
        </div>))}
      </div>
      <div className="row between">
        <output aria-live="polite">{tile === 'H' ? 'Fell into a hole' : tile === 'G' ? 'Goal reached' : steps >= 100 ? 'Time limit' : 'Step ' + steps} · Reward {tile === 'G' ? 1 : 0}</output>
        <button aria-label="Reset lake" className="icon" onClick={() => setEpisode({ x: 0, y: 0, steps: 0 })}>
          <RotateCcw size={16} />
        </button>
      </div>
      <div className="row" role="group" aria-label="Move across ice" style={{ justifyContent: 'center' }}>
        {moves.map(m => <button key={m.name} className="outline" aria-label={'Move ' + m.name.toLowerCase()} disabled={done} onClick={() => step(m)}>
          <m.icon size={18} />
        </button>)}
      </div>
    </div>
  </Workspace>
}

const startingPole = { x: 0, velocity: 0, angle: 0.035, angularVelocity: 0, steps: 0 }

function poleFinished(p: typeof startingPole) {
  return Math.abs(p.x) > 2.4 || Math.abs(p.angle) > Math.PI / 15 || p.steps >= 500
}

// Classic-control CartPole-v1 uses Euler integration at 50 Hz and ±10 N actions.
function pushCart(p: typeof startingPole, force: number) {
  if (poleFinished(p)) return p
  const cos = Math.cos(p.angle)
  const sin = Math.sin(p.angle)
  const drive = (force + 0.05 * p.angularVelocity ** 2 * sin) / 1.1
  const angularAcceleration = (9.8 * sin - cos * drive) / (0.5 * (4 / 3 - 0.1 * cos ** 2 / 1.1))
  const acceleration = drive - 0.05 * angularAcceleration * cos / 1.1
  return {
    x: p.x + 0.02 * p.velocity, velocity: p.velocity + 0.02 * acceleration,
    angle: p.angle + 0.02 * p.angularVelocity, angularVelocity: p.angularVelocity + 0.02 * angularAcceleration, steps: p.steps + 1
  }
}

export function CartPole() {
  const [pole, setPole] = useState(startingPole)
  const [running, setRunning] = useState(false)
  const done = poleFinished(pole)
  useEffect(() => {
    if (!running || done) return
    const timer = window.setInterval(() => setPole(p => pushCart(p, p.angle + 0.2 * p.angularVelocity > 0 ? 10 : -10)), 20)
    return () => window.clearInterval(timer)
  }, [running, done])
  const cx = 160 + 56 * pole.x
  const degrees = pole.angle * 180 / Math.PI
  return <Workspace
    name="OpenAI Gym CartPole"
    css={`
    .oa-work .pole-stage{width:100%;height:156px;background:var(--paper)}.oa-work .pole-obs{font:12px/1.6 ui-monospace,monospace;font-variant-numeric:tabular-nums}
  `}
  >
    <Title icon={<CircleDot size={16} />} after={<small>OpenAI Gym</small>}>CartPole-v1</Title>
    <div className="pad stack">
      <svg
        className="pole-stage"
        viewBox="0 0 320 156"
        role="img"
        aria-label={'Cart with pole at ' + degrees.toFixed(1) + ' degrees'}
      >
        <path stroke="var(--ink)" d="M0 126 H320" />
        <path d="M26 122v9m268-9v9" stroke="var(--sub)" />
        <rect x={cx - 18} y="111" width="36" height="15" fill="var(--ink)" />
        <g transform={`rotate(${degrees} ${cx} 115)`}>
          <rect x={cx - 4} y="39" width="8" height="79" fill="#ce9969" rx="1" />
        </g>
        <circle cx={cx} cy="115" r="4" fill="#7894aa" />
      </svg>
      <div className="row between">
        <output className="pole-obs">x {pole.x.toFixed(2)} m · θ {degrees.toFixed(1)}°</output>
        <b>Reward {pole.steps}</b>
      </div>
      {done && <p role="status">{pole.steps >= 500 ? 'Time limit reached' : 'Episode terminated'}</p>}
      <div className="row between">
        <div className="row">
          <button className="outline" aria-label="Push left" disabled={done || running} onClick={() => setPole(p => pushCart(p, -10))}>
            <ArrowLeft size={16} />
          </button>
          <button className="outline" aria-label="Push right" disabled={done || running} onClick={() => setPole(p => pushCart(p, 10))}>
            <ArrowRight size={16} />
          </button>
          <button className="solid" disabled={done} onClick={() => setRunning(!running)}>
            {running && !done ? <><Pause size={14} />Pause</> : <><Play size={14} />Run policy</>}
          </button>
        </div>
        <button aria-label="Reset pole" className="icon" onClick={() => {
          setRunning(false)
          setPole(startingPole)
        }}>
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  </Workspace>
}
