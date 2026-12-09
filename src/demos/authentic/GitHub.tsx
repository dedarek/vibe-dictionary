import { useState, type ReactNode } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CircleDot,
  FileCode2,
  GitPullRequest,
  ListChecks,
  Tag,
} from 'lucide-react'

const primerStyles = `
.gh-case {color-scheme:light;--gh-canvas:light-dark(#fff,#0d1117);--gh-inset:light-dark(#f6f8fa,#151b23);--gh-border:light-dark(#d1d9e0,#3d444d);--gh-fg:light-dark(#1f2328,#f0f6fc);--gh-muted:light-dark(#59636e,#9198a1);--gh-accent:light-dark(#0969da,#4493f8);--gh-green:light-dark(#1a7f37,#3fb950);--gh-purple:light-dark(#8250df,#ab7df8);box-sizing:border-box;min-width:0;width:100%;overflow:hidden;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-canvas);color:var(--gh-fg);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:start}
.dark .gh-case,[data-theme=dark] .gh-case {color-scheme:dark}
.gh-case .gh-head {display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;background:var(--gh-inset);border-bottom:1px solid var(--gh-border);font-weight:600}
.gh-case .gh-head svg {color:var(--gh-muted)}
.gh-case button,.gh-case input {font:inherit;color:inherit}
.gh-case button,.gh-case label,.gh-case summary {cursor:pointer}
.gh-case :focus-visible {outline:2px solid var(--gh-accent);outline-offset:-2px}
.gh-case .gh-pad {padding:12px}
.gh-case .gh-row {display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0}
.gh-case small,.gh-case .gh-muted {color:var(--gh-muted)}
.gh-case .gh-line {padding:8px 12px;border-bottom:1px solid var(--gh-border)}
.gh-case .gh-line:last-child {border-bottom:none}
.gh-case .gh-good {color:var(--gh-green)}
.gh-case .gh-closed {color:var(--gh-purple)}
.gh-case .gh-button {padding:3px 10px;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-inset);box-shadow:0 1px 0 light-dark(#1f23280a,#0003);font-size:12px;font-weight:550}
.gh-case button:hover,.gh-case summary:hover {color:var(--gh-accent)}
.gh-case .gh-counter {background:light-dark(#818b981f,#656c7633);border-radius:14px;padding:0 6px;font-size:12px}
.gh-case summary {display:flex;align-items:center;gap:6px;list-style:none}
.gh-case summary::-webkit-details-marker {display:none}
.gh-case details[open] summary .gh-caret {transform:rotate(90deg)}
.gh-case .gh-diff {display:grid;grid-template-columns:27px minmax(0,1fr);font:12px/1.8 ui-monospace,monospace;overflow-wrap:anywhere}
.gh-case .gh-diff span {padding-inline:6px;text-align:right;opacity:.7}
.gh-case .gh-minus {background:light-dark(#ffebe9,#3c1618)}
.gh-case .gh-plus {background:light-dark(#dafbe1,#12261e)}
.gh-case .gh-hunk {padding:4px 10px;color:var(--gh-muted);background:light-dark(#ddf4ff,#152537);font:12px/1.6 ui-monospace,monospace}
.gh-case .gh-state {display:flex;align-items:center;gap:4px;font-weight:400;color:var(--gh-muted)}
.gh-case .gh-state[aria-pressed=true] {font-weight:600;color:var(--gh-fg)}
.gh-case .gh-pill {display:inline-flex;align-items:center;gap:4px;border:1px solid var(--gh-border);border-radius:20px;padding:1px 8px;font-size:12px;font-weight:550}
.gh-case .gh-pill i {border-radius:100%;width:9px;height:9px}
.gh-case input[type=checkbox] {accent-color:var(--gh-accent)}
.gh-case .gh-progress {height:6px;border-radius:8px;background:var(--gh-border);overflow:hidden;flex:1 1 50px}
.gh-case .gh-progress i {display:block;height:100%;background:var(--gh-green)}
.gh-case .gh-tasks {display:grid;gap:5px;margin:10px 0 0}
.gh-case .gh-tasks label {display:flex;align-items:center;gap:8px}
.gh-case .gh-task-done {color:var(--gh-muted);text-decoration:line-through}
.gh-case .gh-filter {width:100%;background:var(--gh-canvas);border:1px solid var(--gh-border);padding:4px 8px;border-radius:6px}
.gh-case .gh-pop {border:1px solid var(--gh-border);border-radius:8px;margin-top:9px;box-shadow:0 4px 12px light-dark(#1f232815,#0004)}
.gh-case .gh-pop label {display:flex;align-items:center;gap:7px}
@media(pointer:coarse){.gh-case .gh-state,.gh-case .gh-tasks label,.gh-case .gh-button,.gh-case summary {min-height:40px}}
`
function PrimerBox({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="gh-case w-full" aria-label={label}>
      <style href="vibe-github-primer" precedence="default">
        {primerStyles}
      </style>
      {children}
    </section>
  )
}

export function GitHubChecks() {
  const jobs = [
    ['Build', '32s'],
    ['Unit tests', '18s'],
    ['Type check', '9s'],
  ]
  return (
    <PrimerBox label="Pull request checks">
      <div className="gh-head">
        <GitPullRequest size={16} />
        Refine color tokens <small>#128</small>
      </div>
      <details>
        <summary className="gh-pad">
          <CircleCheck size={20} className="gh-good" />
          <span>
            <strong>All checks have passed</strong>
            <br />
            <small>3 successful checks</small>
          </span>
          <ChevronRight size={16} className="gh-caret" style={{ marginLeft: 'auto' }} />
        </summary>
        {jobs.map(([name, time]) => (
          <div key={name} className="gh-line gh-row">
            <Check size={15} className="gh-good" />
            <strong>CI</strong> / {name}
            <small style={{ marginLeft: 'auto' }}>{time}</small>
          </div>
        ))}
      </details>
    </PrimerBox>
  )
}

export function GitHubViewedDiff() {
  const [viewed, setViewed] = useState(false)
  const [expanded, setExpanded] = useState(true)
  return (
    <PrimerBox label="Files changed">
      <div className="gh-head">
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse file diff' : 'Expand file diff'}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
        <FileCode2 size={16} />
        <code>src/theme.ts</code>
        <label className="gh-button gh-row" style={{ marginLeft: 'auto' }}>
          <input
            type="checkbox"
            checked={viewed}
            onChange={(e) => {
              setViewed(e.target.checked)
              setExpanded(!e.target.checked)
            }}
          />{' '}
          Viewed
        </label>
      </div>
      {expanded && (
        <div>
          <div className="gh-hunk">@@ -1 +1 @@</div>
          <div className="gh-diff gh-minus">
            <span>1</span>
            <code>− export const gap = 4;</code>
          </div>
          <div className="gh-diff gh-plus">
            <span>1</span>
            <code>+ export const gap = 8;</code>
          </div>
        </div>
      )}
    </PrimerBox>
  )
}

const issues = [
  { id: 125, title: 'Respect reduced motion', closed: false },
  { id: 122, title: 'Align field labels', closed: false },
  { id: 119, title: 'Use semantic color tokens', closed: true },
]
export function GitHubIssueList() {
  const [closed, setClosed] = useState(false)
  return (
    <PrimerBox label="Repository issues">
      <div className="gh-head">
        {[false, true].map((state) => (
          <button
            type="button"
            key={String(state)}
            className="gh-state"
            aria-pressed={closed === state}
            onClick={() => setClosed(state)}
          >
            {state ? <Check size={16} /> : <CircleDot size={16} />}{' '}
            {issues.filter((issue) => issue.closed === state).length} {state ? 'Closed' : 'Open'}
          </button>
        ))}
      </div>
      {issues
        .filter((issue) => issue.closed === closed)
        .map((issue) => (
          <div key={issue.id} className="gh-line gh-row">
            {closed ? (
              <CircleCheck size={17} className="gh-closed" />
            ) : (
              <CircleDot size={17} className="gh-good" />
            )}
            <div>
              <strong>{issue.title}</strong>
              <br />
              <small>
                #{issue.id} · {closed ? 'Closed' : 'Opened'} by mira
              </small>
            </div>
          </div>
        ))}
    </PrimerBox>
  )
}

export function GitHubTaskList() {
  const tasks = ['Map semantic colors', 'Check dark mode', 'Update snapshots']
  const [done, setDone] = useState([tasks[0]])
  return (
    <PrimerBox label="Issue task list">
      <div className="gh-head">
        <ListChecks size={16} />
        Release checklist
      </div>
      <div className="gh-pad">
        <div className="gh-row">
          <div className="gh-progress" aria-hidden="true">
            <i style={{ width: (done.length / tasks.length) * 100 + '%' }} />
          </div>
          <output>
            {done.length} of {tasks.length} tasks
          </output>
        </div>
        <div className="gh-tasks">
          {tasks.map((task) => (
            <label key={task}>
              <input
                type="checkbox"
                checked={done.includes(task)}
                onChange={(e) =>
                  setDone(e.target.checked ? [...done, task] : done.filter((name) => name !== task))
                }
              />
              <span className={done.includes(task) ? 'gh-task-done' : ''}>{task}</span>
            </label>
          ))}
        </div>
      </div>
    </PrimerBox>
  )
}

const repoLabels = [
  { name: 'bug', color: '#d73a4a' },
  { name: 'documentation', color: '#0075ca' },
  { name: 'enhancement', color: '#a2eeef' },
]
export function GitHubLabels() {
  const [chosen, setChosen] = useState(['documentation'])
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const visible = repoLabels.filter((label) => label.name.includes(query.trim().toLowerCase()))
  return (
    <PrimerBox label="Issue labels">
      <div className="gh-head">
        <Tag size={16} />
        Labels
        <button
          type="button"
          className="gh-button"
          aria-expanded={open}
          style={{ marginLeft: 'auto' }}
          onClick={() => {
            setOpen(!open)
            setQuery('')
          }}
        >
          {open ? 'Done' : 'Edit labels'}
        </button>
      </div>
      <div className="gh-pad">
        <div className="gh-row">
          {repoLabels
            .filter((label) => chosen.includes(label.name))
            .map((label) => (
              <span className="gh-pill" key={label.name}>
                <i style={{ background: label.color }} />
                {label.name}
              </span>
            ))}
          {!chosen.length && <small>None yet</small>}
        </div>
        {open && (
          <div className="gh-pop">
            <div className="gh-line">
              <input
                autoFocus
                className="gh-filter"
                aria-label="Filter labels"
                placeholder="Filter labels"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            {visible.map((label) => (
              <label className="gh-line" key={label.name}>
                <input
                  type="checkbox"
                  checked={chosen.includes(label.name)}
                  onChange={(e) =>
                    setChosen(
                      e.target.checked
                        ? [...chosen, label.name]
                        : chosen.filter((name) => name !== label.name),
                    )
                  }
                />
                <span className="gh-pill">
                  <i style={{ background: label.color }} />
                  {label.name}
                </span>
              </label>
            ))}
            {!visible.length && <div className="gh-line gh-muted">No matching labels</div>}
          </div>
        )}
      </div>
    </PrimerBox>
  )
}
