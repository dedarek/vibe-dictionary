import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  Check, ChevronDown, Circle, GitBranch, Globe, LayoutGrid, List, ShieldCheck,
  SlidersHorizontal, X,
} from 'lucide-react'
import { Study, IconButton, CopyButton, Tag, Toggle } from './Study'

const issueOptions = {
  Priority: ['High', 'Medium', 'Low'],
  Status: ['In Progress', 'Todo', 'Done'],
  Cycle: ['Cycle 14', 'Cycle 15', 'Backlog'],
  Label: ['Platform', 'Design', 'Frontend'],
}

function LinearPriority({ priority }: { priority: string }) {
  const filledBars = issueOptions.Priority.length - issueOptions.Priority.indexOf(priority)
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      {[4, 8, 12].map((height, index) => (
        <rect key={height} x={1 + index * 5} y={14 - height} width="3" height={height} rx="1" fill="currentColor" opacity={index < filledBars ? 1 : .22} />
      ))}
    </svg>
  )
}

function LinearStatus({ status }: { status: string }) {
  const done = status === 'Done'
  const active = status === 'In Progress'
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" className={done ? 'bt-linear-done' : active ? 'bt-warning' : 'bt-muted'}>
      <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.4" fill={done ? 'currentColor' : 'none'} />
      {active && <path d="M8 3.4a4.6 4.6 0 0 1 0 9.2Z" fill="currentColor" />}
      {done && <path d="m4.6 8.2 2.2 2.2 4.6-4.6" fill="none" stroke="var(--surface)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

export function LinearIssueRow() {
  const [issue, setIssue] = useState({ Priority: 'High', Status: 'In Progress', Cycle: 'Cycle 14', Label: 'Platform' })
  const [editing, setEditing] = useState<keyof typeof issueOptions | null>(null)
  const [details, setDetails] = useState(false)
  const field = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    if (editing) field.current?.focus()
  }, [editing])

  function handleShortcut(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.nativeEvent.isComposing) return
    if (event.target instanceof HTMLSelectElement) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setEditing(null)
        event.currentTarget.focus()
      }
      return
    }
    const key = event.key.toLowerCase()
    const attribute = key === 'c' ? 'Cycle' : key === 'l' ? 'Label' : key === 'p' && event.shiftKey ? 'Priority' : null
    if (!attribute) return
    event.preventDefault()
    event.stopPropagation()
    setEditing(attribute)
  }

  return (
    <Study family="linear">
      <section className="bt-panel bt-stack bt-linear-issues" tabIndex={0} aria-label="Issue ENG-412" onKeyDown={handleShortcut}>
        <header><h2>Platform issues</h2></header>
        <div className="bt-issue bt-row">
          <IconButton label={`Priority: ${issue.Priority}`} pressed={editing === 'Priority'} onClick={() => setEditing('Priority')}>
            <LinearPriority priority={issue.Priority} />
          </IconButton>
          <IconButton label={`Status: ${issue.Status}`} pressed={editing === 'Status'} onClick={() => setEditing('Status')}>
            <LinearStatus status={issue.Status} />
          </IconButton>
          <code className="bt-muted">ENG-412</code>
          <button type="button" className="bt-button bt-quiet bt-issue-title" aria-expanded={details} onClick={() => setDetails(!details)}>Improve keyboard navigation</button>
          <Toggle active={editing === 'Cycle'} onClick={() => setEditing('Cycle')}>{issue.Cycle}</Toggle>
        </div>
        {details && <div className="bt-row bt-divider"><Tag>{issue.Priority}</Tag><Tag>{issue.Status}</Tag><Tag>{issue.Label}</Tag></div>}
        {editing && (
          <label className="bt-label">{editing}
            <select ref={field} className="bt-select" value={issue[editing]} onChange={event => {
              setIssue({ ...issue, [editing]: event.target.value })
              setEditing(null)
              event.currentTarget.closest('section')?.focus()
            }}>
              {issueOptions[editing].map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
        )}
        <div className="bt-keys bt-row bt-end" aria-label="Issue shortcuts" role="group">
          <button type="button" className="bt-button bt-quiet" aria-label="Change cycle (C)" onClick={() => setEditing('Cycle')}><kbd>C</kbd></button>
          <button type="button" className="bt-button bt-quiet" aria-label="Change label (L)" onClick={() => setEditing('Label')}><kbd>L</kbd></button>
          <button type="button" className="bt-button bt-quiet" aria-label="Change priority (Shift+P)" onClick={() => setEditing('Priority')}><kbd>⇧P</kbd></button>
        </div>
      </section>
    </Study>
  )
}

const linearIssues = [
  { id: 'ENG-412', title: 'Keyboard navigation', status: 'In Progress' },
  { id: 'ENG-418', title: 'Focus indicator audit', status: 'Todo' },
  { id: 'ENG-421', title: 'Keyboard shortcuts panel', status: 'Todo' },
]
const linearStatuses = ['Todo', 'In Progress']

export function LinearViewFilter() {
  const [mode, setMode] = useState<'List' | 'Board'>('List')
  const [filter, setFilter] = useState('')
  const [command, setCommand] = useState(false)
  const [query, setQuery] = useState('')
  const filterButton = useRef<HTMLButtonElement>(null)
  const results = linearIssues.filter(item => !filter || item.status === filter)
  const options = linearStatuses.filter(status => status.toLowerCase().includes(query.trim().toLowerCase()))

  function closeCommand() {
    setCommand(false)
    filterButton.current?.focus()
  }

  function selectStatus(status: string) {
    setFilter(status)
    closeCommand()
  }

  return (
    <Study family="linear">
      <section className="bt-panel bt-stack bt-linear-filters" aria-label="Project issues" tabIndex={0} onKeyDown={event => {
        if (event.key === 'Escape' && command) {
          event.stopPropagation()
          closeCommand()
        } else if (event.key.toLowerCase() === 'f' && !event.ctrlKey && !event.metaKey && !event.altKey && !(event.target instanceof HTMLInputElement)) {
          event.preventDefault()
          setQuery('')
          setCommand(true)
        }
      }}>
        <div className="bt-row bt-between">
          <button ref={filterButton} type="button" className="bt-button" aria-expanded={command} onClick={() => { setQuery(''); setCommand(!command) }}><SlidersHorizontal size={14} />Filter <kbd>F</kbd></button>
          <div className="bt-row" role="group" aria-label="View layout">
            <Toggle active={mode === 'List'} onClick={() => setMode('List')}><List size={15} />List</Toggle>
            <Toggle active={mode === 'Board'} onClick={() => setMode('Board')}><LayoutGrid size={15} />Board</Toggle>
          </div>
        </div>
        {command && (
          <div className="bt-panel bt-command bt-stack" aria-label="Filter by status">
            <input className="bt-field" autoFocus type="search" placeholder="Filter by status…" aria-label="Search statuses" value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter' && options.length) {
                  event.preventDefault()
                  selectStatus(options[0])
                }
              }} />
            {options.map(status => <button type="button" key={status} className="bt-button bt-quiet" onClick={() => selectStatus(status)}><Circle size={13} />{status}{status === filter && <Check size={13} />}</button>)}
            {!options.length && <span className="bt-muted">No matching statuses</span>}
          </div>
        )}
        {filter && <div className="bt-row"><Tag>Status · {filter}<IconButton label="Clear status filter" onClick={() => setFilter('')}><X size={12} /></IconButton></Tag></div>}
        {mode === 'List' ? (
          <ul className="bt-list">{results.map(item => <li className="bt-cell bt-row" key={item.id}><LinearStatus status={item.status} /><span className="bt-sr-only">{item.status}</span><code className="bt-muted">{item.id}</code>{item.title}</li>)}</ul>
        ) : (
          <div className="bt-board">
            {linearStatuses.filter(status => !filter || status === filter).map(status => (
              <section className="bt-stack" key={status}><h3>{status}</h3>
                <ul className="bt-list">
                  {results.filter(item => item.status === status).map(item => <li className="bt-cell" key={item.id}><code className="bt-muted">{item.id}</code><p>{item.title}</p></li>)}
                </ul>
              </section>
            ))}
          </div>
        )}
      </section>
    </Study>
  )
}

const deployments = [
  { name: 'Latest deployment', status: 'Ready', duration: '24s', environment: 'Production', domain: 'studio.example.com', branch: 'main', hash: 'a72e4c1', steps: ['Install dependencies · 8s', 'Build output · 12s', 'Assign domain · 4s'] },
  { name: 'Previous deployment', status: 'Ready', duration: '31s', environment: 'Preview', domain: 'preview.studio.example.com', branch: 'keyboard-nav', hash: 'c9d7fb2', steps: ['Install dependencies · 9s', 'Build output · 18s', 'Assign domain · 4s'] },
]

function VercelMark() {
  return <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 16 15H0Z" fill="currentColor" /></svg>
}

export function VercelDeploymentCard() {
  const [selected, setSelected] = useState(0)
  const deployment = deployments[selected]

  return (
    <Study family="vercel">
      <section className="bt-panel bt-stack">
        <div className="bt-row bt-between">
          <h2 className="bt-vercel-title bt-row"><VercelMark />Deployment</h2>
          <select className="bt-select" aria-label="Choose deployment" value={selected} onChange={event => setSelected(Number(event.target.value))}>
            {deployments.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
          </select>
        </div>
        <div className="bt-row bt-deploy-meta" aria-live="polite">
          <span className="bt-row"><span className="bt-dot" />{deployment.status}</span><span aria-hidden="true">•</span>
          <span className="bt-number">{deployment.duration}</span><span aria-hidden="true">•</span><span>{deployment.environment}</span>
        </div>
        <div className="bt-stack bt-deploy-source">
          <div className="bt-row bt-wrap"><Globe size={15} />{deployment.domain}</div>
          <div className="bt-row"><GitBranch size={15} /><code>{deployment.branch}</code><code className="bt-muted">{deployment.hash}</code></div>
        </div>
        <details className="bt-disclosure bt-divider">
          <summary>Deployment pipeline</summary>
          <ol className="bt-stack">{deployment.steps.map(step => <li key={step} className="bt-row"><Check className="bt-good" size={14} />{step}</li>)}</ol>
        </details>
      </section>
    </Study>
  )
}

const edgeRegions = [
  { code: 'iad1', city: 'Washington, D.C.', latency: '19 ms' },
  { code: 'hnd1', city: 'Tokyo', latency: '36 ms' },
  { code: 'fra1', city: 'Frankfurt', latency: '24 ms' },
]

export function VercelEdgeRegions() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <Study family="vercel">
      <section className="bt-panel bt-stack bt-edge" aria-label="Edge regions">
        <div className="bt-row bt-between">
          <h2 className="bt-vercel-title bt-row bt-wrap"><Globe size={16} />studio.example.com</h2><Tag tone="good"><ShieldCheck size={14} />TLS active</Tag>
        </div>
        <ul className="bt-list">
          {edgeRegions.map((region, index) => (
            <li key={region.code}>
              <button type="button" className="bt-cell bt-row bt-between" aria-expanded={selected === index}
                onClick={() => setSelected(selected === index ? null : index)}>
                <span className="bt-row"><code className="bt-region-code">{region.code}</code>{region.city}</span>
                <span className="bt-row bt-number">{region.latency}<ChevronDown size={14} /></span>
              </button>
              {selected === index && <div className="bt-cell bt-row"><Tag tone="good"><span className="bt-dot" />Operational</Tag></div>}
            </li>
          ))}
        </ul>
      </section>
    </Study>
  )
}

export function VercelGeistCli() {
  const [manager, setManager] = useState<'npx' | 'pnpm'>('npx')
  const snippet = manager === 'npx' ? 'npx vercel deploy' : 'pnpm dlx vercel deploy'

  return (
    <Study family="vercel">
      <section className="bt-panel bt-stack">
        <h2 className="bt-vercel-title bt-row"><VercelMark />Deploy with the CLI</h2>
        <div className="bt-cli">
          <div className="bt-row bt-cli-tabs" role="group" aria-label="Package manager">
            <Toggle active={manager === 'npx'} onClick={() => setManager('npx')}>npx</Toggle>
            <Toggle active={manager === 'pnpm'} onClick={() => setManager('pnpm')}>pnpm</Toggle>
          </div>
          <div className="bt-cli-command">
            <code className="bt-wrap"><span aria-hidden="true" className="bt-muted">$ </span>{snippet}</code>
            <CopyButton key={manager} value={snippet} label="Copy command" toast />
          </div>
        </div>
      </section>
    </Study>
  )
}
