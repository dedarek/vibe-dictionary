import { useState } from 'react'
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

import { PrimerBox } from './PrimerBox'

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
