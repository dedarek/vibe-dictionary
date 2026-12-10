import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  CircleDashed,
  Diamond,
  FileText,
  Folder,
  Inbox,
  Layers,
  Link2,
  ListTree,
  Mail,
  MailOpen,
  MessageSquare,
  Milestone,
  Pencil,
  Plus,
  Search,
  SignalHigh,
  Star,
  Undo2,
  X,
} from 'lucide-react'

const surfaceStyles = `
.ln-work {color-scheme:light;container-type:inline-size;width:100%;min-width:0;box-sizing:border-box;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:8px;text-align:left;font:13px/1.48 Inter,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;letter-spacing:-.012em;--paper:light-dark(#fff,#19191b);--soft:light-dark(#f7f7f8,#202022);--line:light-dark(#e2e2e6,#353539);--ink:light-dark(#222326,#f1f1f3);--mute:light-dark(#63656c,#aaaab2);--accent:light-dark(#515dbb,#a2aafa);--tint:light-dark(#eeeffb,#303148);--green:light-dark(#237848,#73cf92);--amber:light-dark(#94651b,#e5b456);--red:light-dark(#aa3b47,#ff919d)}
.dark .ln-work,[data-theme=dark] .ln-work {color-scheme:dark}
.ln-work * {box-sizing:border-box}
.ln-work :where(h2,h3,p,figure,ul) {margin:0}
.ln-work h2 {font-size:15px;letter-spacing:-.025em;font-weight:630}
.ln-work h3 {font-size:16px;line-height:1.35;letter-spacing:-.025em;font-weight:610}
.ln-work svg {flex:none;vertical-align:middle}
.ln-work :where(button,input,select,textarea) {font:inherit;color:inherit}
.ln-work button,.ln-work select {cursor:pointer}
.ln-work button {border:0;background:transparent}
.ln-work button:disabled {opacity:.48;cursor:default}
.ln-work :focus-visible {outline:2px solid var(--accent);outline-offset:2px}
.ln-work .ln-head,.ln-work .ln-row,.ln-work .ln-between {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ln-work .ln-head {padding:11px 15px;border-bottom:1px solid var(--line);gap:7px}
.ln-work .ln-head>span,.ln-work small,.ln-work .ln-meta {color:var(--mute);font-size:12px}
.ln-work .ln-between {justify-content:space-between}
.ln-work .ln-pad {padding:clamp(12px,4cqi,22px)}
.ln-work .ln-stack {display:grid;gap:12px;min-width:0}
.ln-work .ln-list {display:grid;gap:2px;min-width:0}
.ln-work .ln-entry {width:100%;min-width:0;display:flex;align-items:center;gap:8px;padding:7px 8px;text-align:left;border-radius:5px;min-height:32px}
.ln-work .ln-grow {flex:1;min-width:0;overflow-wrap:anywhere}
.ln-work .ln-entry:hover,.ln-work .ln-btn:hover:not(:disabled) {background:var(--soft)}
.ln-work .ln-entry[aria-pressed=true],.ln-work .ln-btn[aria-pressed=true] {background:var(--tint);color:var(--accent)}
.ln-work .ln-btn,.ln-work select {display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--line);border-radius:5px;background:var(--paper);padding:4px 9px;min-height:30px;font-weight:520}
.ln-work .ln-primary,.ln-work .ln-primary:hover:not(:disabled) {background:#5e6ad2;color:white;border-color:#535fbd}
.ln-work .ln-well {background:var(--soft);border:1px solid var(--line);padding:10px 12px;border-radius:6px}
.ln-work .ln-field {width:100%;min-width:0;border:1px solid var(--line);border-radius:5px;background:var(--paper);padding:7px 9px}
.ln-work textarea {resize:vertical}
.ln-work .ln-stack,.ln-work .ln-entry,.ln-work .ln-well {overflow-wrap:anywhere}
.ln-work .ln-id {font-variant-numeric:tabular-nums;font-size:11px;color:var(--mute);white-space:nowrap}
.ln-work .ln-split {display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.35fr)}
.ln-work .ln-nav {background:var(--soft);padding:10px;border-right:1px solid var(--line);border-radius:0 0 0 8px}
.ln-work .ln-label {color:var(--mute);font-size:12px;font-weight:550}
.ln-work .ln-avatar {display:inline-grid;place-items:center;min-width:22px;height:22px;border-radius:50%;color:light-dark(#744425,#f3cba6);background:light-dark(#f2dfc9,#584131);font-size:10px;font-weight:650}
.ln-work .ln-rule {border-top:1px solid var(--line);padding-top:10px}
.ln-work .ln-dot {width:8px;height:8px;border-radius:50%;background:currentColor;display:inline-block;flex:none}
.ln-work :where(input[type=range],input[type=checkbox]) {accent-color:var(--accent)}
@container (max-width:490px){.ln-work .ln-split {grid-template-columns:minmax(0,1fr)}.ln-work .ln-nav {border:0;border-bottom:1px solid var(--line);border-radius:0}}
@media(pointer:coarse){.ln-work :where(.ln-entry,.ln-btn,select) {min-height:44px}}
`

function Surface({
  context,
  title,
  icon,
  children,
}: {
  context: string
  title: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="ln-work w-full" aria-label={title}>
      <style href="ln-workspace-surfaces" precedence="linear">
        {surfaceStyles}
      </style>
      <header className="ln-head">
        {icon}
        <span>{context}</span>
        <ChevronRight size={12} />
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  )
}

const intake = [
  {
    id: 'ENG-204',
    title: 'Search skips archived projects',
    source: 'Support · Mira',
    detail: 'Searching for the exact project name returns no results when archived projects are included.',
  },
  {
    id: 'ENG-205',
    title: 'Keep focus after assigning an issue',
    source: 'Design · Leon',
    detail: 'After closing the assignee picker, the keyboard cursor jumps back to the top of the list.',
  },
  {
    id: 'ENG-206',
    title: 'Duplicate unread counts',
    source: 'Support · June',
    detail: 'Two notifications for the same mention appear after reconnecting the desktop app.',
  },
]
export function LinearTriage() {
  const [history, setHistory] = useState<{ id: string; status: string }[]>([])
  const [selected, setSelected] = useState(intake[0].id)
  const queue = intake.filter((issue) => !history.some((entry) => entry.id === issue.id))
  const issue = queue.find((item) => item.id === selected) ?? queue[0]
  const last = history.at(-1)
  function resolve(status: string) {
    setHistory([...history, { id: issue.id, status }])
  }
  return (
    <Surface context="Engineering" title="Triage" icon={<Inbox size={16} />}>
      <div className="ln-split">
        <div className="ln-nav">
          <small>Incoming · {queue.length}</small>
          {queue.map((item) => (
            <button
              className="ln-entry"
              key={item.id}
              aria-pressed={issue.id === item.id}
              onClick={() => setSelected(item.id)}
            >
              <CircleDashed size={14} />
              <span className="ln-grow">{item.title}</span>
            </button>
          ))}
        </div>
        <div className="ln-pad ln-stack">
          {issue ? (
            <>
              <span className="ln-id">{issue.id}</span>
              <h3>{issue.title}</h3>
              <p>{issue.detail}</p>
              <small>{issue.source}</small>
              <div className="ln-row">
                <button className="ln-btn ln-primary" onClick={() => resolve('Backlog')}>
                  <Check size={14} />
                  Accept
                </button>
                <button className="ln-btn" onClick={() => resolve('Canceled')}>
                  <X size={14} />
                  Decline
                </button>
              </div>
            </>
          ) : (
            <h3>Triage is clear</h3>
          )}
          {last && (
            <div className="ln-between ln-rule">
              <small role="status">
                {last.id} → {last.status}
              </small>
              <button
                className="ln-btn"
                onClick={() => {
                  setSelected(last.id)
                  setHistory(history.slice(0, -1))
                }}
              >
                <Undo2 size={13} />
                Undo
              </button>
            </div>
          )}
        </div>
      </div>
    </Surface>
  )
}

const cycleSeries = [
  { name: 'Scope', color: 'var(--mute)', values: [18, 18, 18, 20, 20, 22, 22] },
  { name: 'Started', color: 'var(--amber)', values: [3, 6, 8, 10, 14, 17, 19] },
  { name: 'Completed', color: 'var(--accent)', values: [0, 2, 4, 7, 9, 13, 16] },
  { name: 'Target', color: 'var(--accent)', values: [0, 3, 6, 9, 12, 15, 18] },
]
export function LinearCycleGraph() {
  const [day, setDay] = useState(6)
  const x = (i: number) => 12 + i * 56
  const y = (n: number) => 111 - n * 4.2
  return (
    <Surface context="Engineering" title="Cycle 42" icon={<CircleDashed size={16} />}>
      <div className="ln-pad ln-stack">
        <div className="ln-between">
          <h3>Cycle progress</h3>
          <small>Dec 7 – 13</small>
        </div>
        <svg
          viewBox="0 0 360 122"
          role="img"
          aria-label="Daily cycle scope, started, completed and target issue counts"
          style={{ width: '100%', background: 'var(--soft)', borderRadius: 5 }}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            setDay(Math.max(0, Math.min(6, Math.round((((e.clientX - rect.left) / rect.width) * 360 - 12) / 56))))
          }}
        >
          {[0, 8, 16, 24].map((n) => (
            <line key={n} x1="12" x2="348" y1={y(n)} y2={y(n)} stroke="var(--line)" />
          ))}
          <line x1={x(day)} x2={x(day)} y1="8" y2="114" stroke="var(--mute)" strokeDasharray="2 3" />
          {cycleSeries.map((series) => (
            <g key={series.name} stroke={series.color}>
              <polyline
                points={series.values.map((n, i) => x(i) + ',' + y(n)).join(' ')}
                fill="none"
                strokeWidth="2"
                strokeDasharray={series.name === 'Target' ? '3 4' : undefined}
              />
              <circle cx={x(day)} cy={y(series.values[day])} r="3" fill="var(--paper)" />
            </g>
          ))}
        </svg>
        <label className="ln-row">
          <span className="ln-label">Dec {day + 7}</span>
          <input
            className="ln-grow"
            aria-label="Inspect cycle day"
            aria-valuetext={'December ' + (day + 7)}
            type="range"
            min="0"
            max="6"
            value={day}
            onChange={(e) => setDay(Number(e.target.value))}
          />
        </label>
        <div className="ln-between">
          {cycleSeries.map((series) => (
            <div key={series.name}>
              <small className="ln-row">
                <i className="ln-dot" style={{ color: series.color }} />
                {series.name}
              </small>
              <strong>{series.values[day]}</strong>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  )
}

const roadmapSeed = [
  { name: 'Quick find', start: 0, end: 2, color: 'var(--accent)' },
  { name: 'Offline sync', start: 1, end: 4, color: 'var(--green)' },
  { name: 'Desktop refresh', start: 3, end: 5, color: 'var(--amber)' },
]
const weeks = ['Nov 30', 'Dec 7', 'Dec 14', 'Dec 21', 'Dec 28', 'Jan 4']
const weekEnds = ['Dec 6', 'Dec 13', 'Dec 20', 'Dec 27', 'Jan 3', 'Jan 10']
export function LinearProjectTimeline() {
  const [projects, setProjects] = useState(roadmapSeed)
  const [active, setActive] = useState(0)
  const selected = projects[active]
  return (
    <Surface context="Projects" title="Timeline" icon={<Layers size={16} />}>
      <div className="ln-pad ln-stack">
        <div className="ln-between">
          <h3>Workspace roadmap</h3>
          <small>Weeks</small>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6,minmax(0,1fr))',
            rowGap: 7,
            background: 'repeating-linear-gradient(to right,var(--line) 0 1px,transparent 1px 16.6667%)',
            paddingBlock: 6,
          }}
        >
          {weeks.map((week) => (
            <small style={{ textAlign: 'center', fontSize: 10 }} key={week}>
              {week}
            </small>
          ))}
          {projects.map((p, i) => (
            <button
              className="ln-btn"
              key={p.name}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              style={{
                gridRow: i + 2,
                gridColumn: p.start + 1 + ' / ' + (p.end + 2),
                borderInlineStart: '3px solid ' + p.color,
                justifyContent: 'flex-start',
                marginInline: 2,
                lineHeight: 1.2,
                overflowWrap: 'anywhere',
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="ln-between ln-rule">
          <span className="ln-row">
            <Box size={14} />
            {selected.name}
          </span>
          <label className="ln-row ln-label">
            Target date{' '}
            <select
              value={selected.end}
              onChange={(e) =>
                setProjects(projects.map((p, i) => (i === active ? { ...p, end: Number(e.target.value) } : p)))
              }
            >
              {weekEnds.map(
                (date, i) =>
                  i >= selected.start && (
                    <option value={i} key={date}>
                      {date}
                    </option>
                  ),
              )}
            </select>
          </label>
        </div>
      </div>
    </Surface>
  )
}

const milestones = [
  { name: 'Internal alpha', date: 'Dec 4', issues: ['Index local history', 'Ship keyboard navigation'] },
  {
    name: 'Private beta',
    date: 'Dec 18',
    issues: ['Tune result ranking', 'Invite pilot teams', 'Collect search feedback'],
  },
  { name: 'General availability', date: 'Jan 8', issues: ['Publish release notes', 'Open workspace rollout'] },
]
export function LinearMilestones() {
  const [active, setActive] = useState(1)
  const [done, setDone] = useState(['Index local history', 'Ship keyboard navigation', 'Tune result ranking'])
  const next = milestones.findIndex((m) => m.issues.some((title) => !done.includes(title)))
  return (
    <Surface context="Quick find" title="Milestones" icon={<Milestone size={16} />}>
      <div className="ln-pad ln-stack">
        <div className="ln-list">
          {milestones.map((m, i) => {
            const percent = Math.round(
              (100 * m.issues.filter((title) => done.includes(title)).length) / m.issues.length,
            )
            return (
              <button key={m.name} className="ln-entry" aria-pressed={active === i} onClick={() => setActive(i)}>
                <Diamond
                  size={15}
                  color={i === next ? 'var(--amber)' : 'var(--mute)'}
                  fill={percent === 100 ? 'currentColor' : 'none'}
                />
                <span className="ln-grow">{m.name}</span>
                <small>{m.date}</small>
                <span className="ln-id">{percent}%</span>
              </button>
            )
          })}
        </div>
        <div className="ln-rule ln-list">
          <span className="ln-label">{milestones[active].name} issues</span>
          {milestones[active].issues.map((title) => (
            <label key={title} className="ln-entry">
              <input
                type="checkbox"
                checked={done.includes(title)}
                onChange={(e) => setDone(e.target.checked ? [...done, title] : done.filter((t) => t !== title))}
              />
              {title}
            </label>
          ))}
        </div>
      </div>
    </Surface>
  )
}

const healthColors: Record<string, string> = {
  'On track': 'var(--green)',
  'At risk': 'var(--amber)',
  'Off track': 'var(--red)',
}
export function LinearProjectUpdates() {
  const [updates, setUpdates] = useState([
    {
      health: 'On track',
      text: 'Keyboard navigation is in the desktop build. The pilot starts with six workspaces.',
      author: 'Mira Chen',
      time: 'Dec 7',
    },
  ])
  const [editing, setEditing] = useState(false)
  const [health, setHealth] = useState('On track')
  const [draft, setDraft] = useState('')
  return (
    <Surface context="Quick find" title="Project updates" icon={<Box size={16} />}>
      <div className="ln-pad ln-stack">
        <div className="ln-between">
          <h3>Latest update</h3>
          {!editing && (
            <button
              className="ln-btn"
              onClick={() => {
                setHealth(updates[0].health)
                setEditing(true)
              }}
            >
              <Pencil size={13} />
              Write update
            </button>
          )}
        </div>
        {editing && (
          <form
            className="ln-well ln-stack"
            onSubmit={(e) => {
              e.preventDefault()
              if (!draft.trim()) return
              setUpdates([{ health, text: draft.trim(), author: 'You', time: 'Just now' }, ...updates])
              setDraft('')
              setEditing(false)
            }}
          >
            <div className="ln-row">
              {Object.keys(healthColors).map((h) => (
                <button
                  type="button"
                  key={h}
                  className="ln-btn"
                  aria-pressed={h === health}
                  onClick={() => setHealth(h)}
                >
                  <i className="ln-dot" style={{ color: healthColors[h] }} />
                  {h}
                </button>
              ))}
            </div>
            <textarea
              className="ln-field"
              aria-label="Project update"
              placeholder="Share a project update…"
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <div className="ln-row">
              <button className="ln-btn ln-primary" disabled={!draft.trim()}>
                Post update
              </button>
              <button
                className="ln-btn"
                type="button"
                onClick={() => {
                  setEditing(false)
                  setDraft('')
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        {updates.map((u, i) => (
          <article key={updates.length - i} className="ln-rule ln-stack">
            <div className="ln-between">
              <strong className="ln-row" style={{ color: healthColors[u.health] }}>
                <SignalHigh size={15} />
                {u.health}
              </strong>
              <small>{u.time}</small>
            </div>
            <p style={{ whiteSpace: 'pre-wrap' }}>{u.text}</p>
            <small className="ln-row">
              <span className="ln-avatar">{u.author === 'You' ? 'Y' : 'MC'}</span>
              {u.author}
            </small>
          </article>
        ))}
      </div>
    </Surface>
  )
}

const issueTemplates = [
  { name: 'Bug report', priority: 'High', label: 'Bug', fields: ['Steps to reproduce', 'Expected behavior'] },
  { name: 'Feature request', priority: 'Normal', label: 'Feature', fields: ['Problem', 'Proposed change'] },
]
export function LinearIssueTemplates() {
  const [templateIndex, setTemplateIndex] = useState(0)
  const template = issueTemplates[templateIndex]
  const [title, setTitle] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})
  const [created, setCreated] = useState(false)
  const [number, setNumber] = useState(217)
  return (
    <Surface context="Engineering" title={created ? 'ENG-' + number : 'New issue'} icon={<FileText size={16} />}>
      <form
        className="ln-pad ln-stack"
        onSubmit={(e) => {
          e.preventDefault()
          if (title.trim()) setCreated(true)
        }}
      >
        {created ? (
          <h3>{title.trim()}</h3>
        ) : (
          <>
            <label className="ln-row ln-label">
              Template{' '}
              <select value={templateIndex} onChange={(e) => setTemplateIndex(Number(e.target.value))}>
                {issueTemplates.map((t, i) => (
                  <option key={t.name} value={i}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>
            <input
              className="ln-field"
              aria-label="Issue title"
              placeholder="Issue title"
              value={title}
              required
              onChange={(e) => setTitle(e.target.value)}
              style={{ fontSize: 17, fontWeight: 600 }}
            />
          </>
        )}
        {template.fields.map((field) =>
          created ? (
            <div key={field}>
              <small>{field}</small>
              <p style={{ whiteSpace: 'pre-wrap' }}>{fields[field]?.trim() || '—'}</p>
            </div>
          ) : (
            <label className="ln-stack" style={{ gap: 4 }} key={field}>
              <span className="ln-label">{field}</span>
              <textarea
                className="ln-field"
                rows={2}
                value={fields[field] ?? ''}
                onChange={(e) => setFields({ ...fields, [field]: e.target.value })}
              />
            </label>
          ),
        )}
        <div className="ln-between ln-rule">
          <small className="ln-row">
            <SignalHigh size={15} />
            {template.priority}
            <i className="ln-dot" style={{ color: templateIndex ? 'var(--accent)' : 'var(--red)' }} />
            {template.label}
          </small>
          {created ? (
            <button
              className="ln-btn"
              type="button"
              onClick={() => {
                setCreated(false)
                setTitle('')
                setFields({})
                setNumber(number + 1)
              }}
            >
              <Plus size={14} />
              New issue
            </button>
          ) : (
            <button className="ln-btn ln-primary" disabled={!title.trim()}>
              Create issue
            </button>
          )}
        </div>
      </form>
    </Surface>
  )
}

export function LinearSubIssues() {
  const [items, setItems] = useState([
    { title: 'Map shortcut conflicts', done: true },
    { title: 'Add focus restoration', done: false },
    { title: 'Test with VoiceOver', done: false },
  ])
  const [draft, setDraft] = useState('')
  const [adding, setAdding] = useState(false)
  const complete = items.filter((item) => item.done).length
  return (
    <Surface context="Engineering" title="ENG-188" icon={<ListTree size={16} />}>
      <div className="ln-pad ln-stack">
        <h3>Ship keyboard navigation</h3>
        <div className="ln-between">
          <strong>Sub-issues</strong>
          <small>
            {complete} of {items.length} done
          </small>
        </div>
        <progress
          aria-label="Completed sub-issues"
          value={complete}
          max={items.length}
          style={{ width: '100%', height: 5, accentColor: 'var(--accent)' }}
        />
        <div className="ln-list">
          {items.map((item, i) => (
            <button
              key={i}
              className="ln-entry"
              aria-pressed={item.done}
              onClick={() => setItems(items.map((row, j) => (i === j ? { ...row, done: !row.done } : row)))}
            >
              {item.done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
              <span className="ln-id">ENG-{189 + i}</span>
              <span className="ln-grow">{item.title}</span>
            </button>
          ))}
        </div>
        {adding ? (
          <form
            className="ln-row"
            onSubmit={(e) => {
              e.preventDefault()
              if (!draft.trim()) return
              setItems([...items, { title: draft.trim(), done: false }])
              setDraft('')
              setAdding(false)
            }}
          >
            <input
              className="ln-field ln-grow"
              aria-label="Sub-issue title"
              placeholder="Sub-issue title"
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button className="ln-btn ln-primary" disabled={!draft.trim()}>
              Add
            </button>
            <button
              type="button"
              className="ln-btn"
              aria-label="Cancel sub-issue"
              onClick={() => {
                setDraft('')
                setAdding(false)
              }}
            >
              <X size={14} />
            </button>
          </form>
        ) : (
          <div>
            <button className="ln-btn" onClick={() => setAdding(true)}>
              <Plus size={14} />
              Add sub-issue
            </button>
          </div>
        )}
      </div>
    </Surface>
  )
}

const relationTargets = [
  { id: 'ENG-153', title: 'Index archived records' },
  { id: 'ENG-164', title: 'Rebuild the search index' },
  { id: 'DES-92', title: 'Empty results layout' },
  { id: 'ENG-181', title: 'Cache recent searches' },
]
export function LinearIssueRelations() {
  const [links, setLinks] = useState([{ id: 'ENG-153', kind: 'Blocked by' }])
  const [adding, setAdding] = useState(false)
  const [kind, setKind] = useState('Related to')
  const [query, setQuery] = useState('')
  const candidates = relationTargets.filter(
    (t) =>
      !links.some((link) => link.id === t.id) &&
      (t.id + ' ' + t.title).toLowerCase().includes(query.toLowerCase().trim()),
  )
  return (
    <Surface context="Engineering" title="ENG-201" icon={<Link2 size={16} />}>
      <div className="ln-pad ln-stack">
        <h3>Include archived projects in search</h3>
        <div className="ln-list">
          {links.map((link) => (
            <div key={link.id} className="ln-rule ln-stack" style={{ gap: 4 }}>
              <small className="ln-row">
                {link.kind === 'Related to' ? (
                  <Link2 size={13} />
                ) : link.kind === 'Blocks' ? (
                  <ArrowUpRight size={13} />
                ) : (
                  <ArrowDownRight size={13} />
                )}
                {link.kind}
              </small>
              <div className="ln-row">
                <span className="ln-id">{link.id}</span>
                <span className="ln-grow">{relationTargets.find((t) => t.id === link.id)?.title}</span>
                <button
                  className="ln-btn"
                  aria-label={'Remove relation ' + link.id}
                  onClick={() => setLinks(links.filter((l) => l.id !== link.id))}
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          ))}
          {!links.length && <small>No linked issues</small>}
        </div>
        {adding ? (
          <div className="ln-well ln-stack">
            <div className="ln-between">
              <select aria-label="Relation type" value={kind} onChange={(e) => setKind(e.target.value)}>
                {['Related to', 'Blocks', 'Blocked by'].map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
              <button className="ln-btn" aria-label="Close relation picker" onClick={() => setAdding(false)}>
                <X size={13} />
              </button>
            </div>
            <label className="ln-row">
              <Search size={15} />
              <input
                className="ln-field ln-grow"
                aria-label="Find issue"
                placeholder="Search by title or ID…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="ln-list">
              {candidates.map((t) => (
                <button
                  key={t.id}
                  className="ln-entry"
                  onClick={() => {
                    setLinks([...links, { id: t.id, kind }])
                    setAdding(false)
                  }}
                >
                  <span className="ln-id">{t.id}</span>
                  {t.title}
                </button>
              ))}
              {!candidates.length && <small>No matching issues</small>}
            </div>
          </div>
        ) : (
          <div>
            <button
              className="ln-btn"
              onClick={() => {
                setQuery('')
                setAdding(true)
              }}
            >
              <Plus size={14} />
              Add relation
            </button>
          </div>
        )}
      </div>
    </Surface>
  )
}

const notifications = [
  {
    id: 'ENG-172',
    title: 'Restore scroll position',
    event: 'mentioned you',
    author: 'Mira',
    text: 'Could you check the back gesture in the latest build?',
    time: '8m',
    priority: true,
  },
  {
    id: 'DES-91',
    title: 'Polish search results',
    event: 'assigned you',
    author: 'Leon',
    text: 'Assigned the result row spacing pass to you.',
    time: '32m',
    priority: true,
  },
  {
    id: 'ENG-163',
    title: 'Cache workspace icons',
    event: 'commented',
    author: 'June',
    text: 'The cache now uses the resized artwork.',
    time: '1h',
    priority: false,
  },
]
export function LinearInbox() {
  const [priority, setPriority] = useState(true)
  const [selected, setSelected] = useState<string | null>(null)
  const [unread, setUnread] = useState(notifications.map((n) => n.id))
  const visible = notifications.filter((n) => !priority || n.priority)
  const active = visible.find((n) => n.id === selected)
  const isUnread = active && unread.includes(active.id)
  function open(id: string) {
    setSelected(id)
    setUnread(unread.filter((key) => key !== id))
  }
  return (
    <Surface context="Workspace" title="Inbox" icon={<Bell size={16} />}>
      <div className="ln-pad ln-stack">
        <div className="ln-between">
          <div className="ln-row">
            {['Priority', 'All'].map((name, i) => (
              <button
                className="ln-btn"
                aria-pressed={priority === (i === 0)}
                key={name}
                onClick={() => setPriority(i === 0)}
              >
                {name}
              </button>
            ))}
          </div>
          <small>{visible.filter((n) => unread.includes(n.id)).length} unread</small>
        </div>
        <div className="ln-list">
          {visible.map((n) => (
            <button className="ln-entry" key={n.id} aria-pressed={n.id === selected} onClick={() => open(n.id)}>
              <i
                className="ln-dot"
                aria-label={unread.includes(n.id) ? 'Unread' : 'Read'}
                style={{ color: unread.includes(n.id) ? 'var(--accent)' : 'transparent' }}
              />
              <span className="ln-grow">
                <strong>{n.title}</strong>
                <br />
                <small>
                  {n.author} {n.event}
                </small>
              </span>
              <small>{n.time}</small>
            </button>
          ))}
        </div>
        {active && (
          <article className="ln-well ln-stack">
            <div className="ln-between">
              <span className="ln-id">{active.id}</span>
              <button
                className="ln-btn"
                onClick={() => setUnread(isUnread ? unread.filter((id) => id !== active.id) : [...unread, active.id])}
              >
                {isUnread ? <MailOpen size={13} /> : <Mail size={13} />}Mark {isUnread ? 'read' : 'unread'}
              </button>
            </div>
            <p>
              <MessageSquare size={14} /> {active.text}
            </p>
          </article>
        )}
      </div>
    </Surface>
  )
}

const resources = [
  {
    name: 'Quick find',
    type: 'Project',
    detail: 'Search across issues, documents, and archived projects.',
    icon: Box,
  },
  {
    name: 'Desktop foundations',
    type: 'Initiative',
    detail: 'Make everyday navigation feel instant on desktop.',
    icon: Layers,
  },
  {
    name: 'Pilot playbook',
    type: 'Document',
    detail: 'Invite six workspaces and collect feedback from each pilot owner.',
    icon: FileText,
  },
]
export function LinearFavorites() {
  const [favorites, setFavorites] = useState(['Desktop foundations', 'Pilot playbook'])
  const [active, setActive] = useState('Quick find')
  const [expanded, setExpanded] = useState(true)
  const resource = resources.find((r) => r.name === active)!
  const saved = favorites.includes(active)
  return (
    <Surface context="Workspace" title="Favorites" icon={<Star size={16} />}>
      <div className="ln-split">
        <nav className="ln-nav" aria-label="Favorite resources">
          <button className="ln-entry" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            <Folder size={14} />
            Favorites <small>{favorites.length}</small>
          </button>
          {expanded && (
            <div className="ln-list" style={{ paddingInlineStart: 9 }}>
              {favorites.map((name) => {
                const item = resources.find((r) => r.name === name)!
                return (
                  <button
                    className="ln-entry"
                    key={name}
                    aria-pressed={active === name}
                    onClick={() => setActive(name)}
                  >
                    <item.icon size={14} />
                    {name}
                  </button>
                )
              })}
              {!favorites.length && <small>No favorites yet</small>}
            </div>
          )}
        </nav>
        <div className="ln-pad ln-stack">
          <label className="ln-label">
            Open resource
            <select
              style={{ display: 'block', width: '100%' }}
              value={active}
              onChange={(e) => setActive(e.target.value)}
            >
              {resources.map((r) => (
                <option key={r.name}>{r.name}</option>
              ))}
            </select>
          </label>
          <small className="ln-row">
            <resource.icon size={14} />
            {resource.type}
          </small>
          <div className="ln-between">
            <h3>{resource.name}</h3>
            <button
              className="ln-btn"
              aria-label={saved ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={saved}
              onClick={() => setFavorites(saved ? favorites.filter((n) => n !== active) : [...favorites, active])}
            >
              <Star size={15} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
          <p>{resource.detail}</p>
        </div>
      </div>
    </Surface>
  )
}
