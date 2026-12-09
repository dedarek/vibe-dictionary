import { useRef, useState } from 'react'
import {
  ChevronDown, ChevronRight, Circle, CircleAlert, CircleCheck, Info, Menu,
  SlidersHorizontal, TriangleAlert, X,
} from 'lucide-react'
import { createStudy, IconButton, CopyButton, Tag, Toggle } from './Study'

const AwsStudy = createStudy('aws', `
.bt-study[data-family="aws"] {
  --font: "Amazon Ember", "Helvetica Neue", Arial, sans-serif;
  --surface: light-dark(#fff, #192534);
  --soft: light-dark(#f4f4f4, #243344); --ink: light-dark(#16191f, #f2f8fd);
  --muted: light-dark(#414d5c, #b4c0cc); --line: light-dark(#c6c6cd, #526273);
  --accent: light-dark(#0972d3, #89bdee); --on-accent: light-dark(#fff, #0f1b2a);
  --selected: light-dark(#e9f2fc, #273d55); --selected-ink: var(--ink);
  --good: light-dark(#037f0c, #67d66c); --bad: light-dark(#d91515, #ff8d8d);
  --radius: 16px; --control: 18px;
}

.bt-study[data-family="aws"] h2 { letter-spacing: -.02em; font-weight: 700; }
.bt-study[data-family="aws"] .bt-button:not(.bt-primary, .bt-quiet) { color: var(--accent); border-color: var(--accent); }
.bt-flash {
  display: grid; grid-template-columns: auto minmax(0,1fr) auto; align-items: start; gap: 9px;
  padding: 8px 7px 8px 12px; border-radius: 10px; background: var(--flash); color: var(--flash-ink, #fff);
}
.bt-flash > svg { margin-top: 4px; }
.bt-flash p { margin-top: 1px; }
.bt-flash .bt-icon { margin-top: -3px; }
.bt-flash .bt-button { color: inherit; }
.bt-flash .bt-button:hover { background: #0002; }
.bt-flash .bt-button:focus-visible { outline-color: var(--flash-ink, #fff); }
.bt-flash[data-level="info"] { --flash: light-dark(#0972d3, #144a7c); }
.bt-flash[data-level="success"] { --flash: light-dark(#037f0c, #095521); }
.bt-flash[data-level="warning"] { --flash: light-dark(#f2c94c, #e5b746); --flash-ink: #261b00; }
.bt-flash[data-level="error"] { --flash: light-dark(#d91515, #901d21); }
.bt-kv { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); column-gap: 10px; row-gap: 13px; }
.bt-kv > div { min-width: 0; }
.bt-kv > div:nth-child(-n+3):not(:first-child) { padding-inline-start: 8px; border-inline-start: 1px solid var(--line); }
.bt-kv dt { font-size: 12px; font-weight: 700; margin-bottom: 3px; }
.bt-kv dd { overflow-wrap: anywhere; }
.bt-arn { grid-column: 1 / -1; padding-top: 8px; border-top: 1px solid var(--line); }
.bt-arn code { flex: 1 1 180px; }
.bt-cloud-table .bt-table { min-width: 360px; }
.bt-cloud-table .bt-table th { box-shadow: inset -1px 0 var(--line); }
.bt-cloud-table .bt-table th:last-child { box-shadow: none; }
.bt-cloud-table .bt-table td:first-child { font-weight: 650; }
.bt-cloud-table .bt-table tr:hover td { background: var(--soft); }
.bt-cloud-table .bt-table td { white-space: nowrap; }
.bt-cloud-table .bt-tag { border-color: var(--accent); background: var(--selected); }
.bt-property-options { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: var(--soft); }
.bt-console { padding: 0; overflow: hidden; }
.bt-console-chrome { background: #232f3e; color: #fff; padding: 4px 10px; }
.bt-console-chrome .bt-button { color: white; }
.bt-console-chrome .bt-button:hover { background: #ffffff25; }
.bt-console-content { display: grid; grid-template-columns: minmax(0, 1fr); }
.bt-console-content[data-open="true"] { grid-template-columns: minmax(90px, 27%) minmax(0,1fr); }
.bt-console-content > nav { border-inline-end: 1px solid var(--line); padding: 7px; }
.bt-console-content > nav .bt-button { width: 100%; justify-content: start; text-align: start; font-size: 12px; border-radius: 5px; }
.bt-console-content > nav .bt-button[aria-current="page"] { border-color: transparent; color: var(--accent); }
.bt-console-main { padding: 9px 12px 16px; }
.bt-breadcrumb .bt-button { color: var(--accent); padding: 0 3px; }
.bt-iam-tabs { gap: 14px; border-bottom: 1px solid var(--line); }
.bt-study[data-family="aws"] .bt-iam-tabs .bt-button {
  border: 0; border-radius: 0; border-bottom: 3px solid transparent; background: transparent; color: var(--muted); padding-inline: 6px;
}
.bt-study[data-family="aws"] .bt-iam-tabs .bt-button[aria-pressed="true"] { border-bottom-color: var(--accent); color: var(--accent); }
.bt-policy .bt-pre { border: 1px solid var(--line); tab-size: 2; }
.bt-policy .bt-cell { padding-inline: 0; }
.bt-policy .bt-cell small { display: block; overflow-wrap: anywhere; }
`)

const flashItems = [
  { level: 'info', icon: Info, label: 'Info', message: 'Scheduled maintenance at 02:00 UTC.' },
  { level: 'success', icon: CircleCheck, label: 'Success', message: 'Snapshot created.' },
  { level: 'warning', icon: TriangleAlert, label: 'Warning', message: 'The volume is 85% full.' },
  { level: 'error', icon: CircleAlert, label: 'Error', message: 'Backup validation failed.' },
]

export function AwsFlashbar() {
  const [dismissed, setDismissed] = useState<string[]>([])
  const active = flashItems.filter(item => !dismissed.includes(item.level))

  return (
    <AwsStudy>
      <section className="bt-panel bt-stack" aria-label="Service notifications">
        {active.map(({ level, icon: Icon, label, message }) => (
          <div className="bt-flash" data-level={level} key={level}>
            <Icon size={16} /><div><strong>{label}</strong><p>{message}</p></div>
            <IconButton label={`Dismiss ${label.toLowerCase()} alert`} onClick={() => setDismissed(previous => [...previous, level])}><X size={16} /></IconButton>
          </div>
        ))}
        {active.length === 0 && <p role="status">All notifications dismissed.</p>}
        <div><button type="button" className="bt-button" disabled={!dismissed.length} onClick={() => setDismissed([])}>Reset alerts</button></div>
      </section>
    </AwsStudy>
  )
}

const awsInstances = [
  { name: 'studio-web', id: 'i-0c6a8d1f20b3e491a', state: 'Running', type: 't3.medium', zone: 'us-east-1a' },
  { name: 'studio-worker', id: 'i-01b214ca8b3c251fe', state: 'Stopped', type: 't3.small', zone: 'us-east-1b' },
  { name: 'studio-preview', id: 'i-0d2f14ca14afafcc8', state: 'Running', type: 't3.micro', zone: 'us-east-1a' },
]

function InstanceStatus({ state }: { state: string }) {
  return state === 'Running'
    ? <span className="bt-row bt-good"><CircleCheck size={15} />Running</span>
    : <span className="bt-row bt-muted"><Circle size={15} />Stopped</span>
}

export function AwsKeyValueSummary() {
  const [selected, setSelected] = useState(0)
  const instance = awsInstances[selected]
  const arn = `arn:aws:ec2:us-east-1:111122223333:instance/${instance.id}`

  return (
    <AwsStudy>
      <section className="bt-panel bt-stack">
        <div className="bt-row bt-between">
          <h2>Instance summary</h2>
          <select className="bt-select" aria-label="Select instance" value={selected} onChange={event => setSelected(Number(event.target.value))}>
            {awsInstances.map(({ name }, index) => <option key={name} value={index}>{name}</option>)}
          </select>
        </div>
        <dl className="bt-kv">
          <div><dt>Instance state</dt><dd><InstanceStatus state={instance.state} /></dd></div>
          <div><dt>Instance type</dt><dd>{instance.type}</dd></div>
          <div><dt>Availability Zone</dt><dd>{instance.zone}</dd></div>
          <div><dt>Instance ID</dt><dd><code>{instance.id}</code></dd></div>
          <div><dt>Region</dt><dd>US East (N. Virginia)</dd></div>
          <div className="bt-arn"><dt>Instance ARN</dt><dd className="bt-row"><code>{arn}</code><CopyButton key={arn} value={arn} label="Copy ARN" /></dd></div>
        </dl>
      </section>
    </AwsStudy>
  )
}

export function AwsEc2Table() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [picker, setPicker] = useState(false)
  const [stateQuery, setStateQuery] = useState('')
  const filterButton = useRef<HTMLButtonElement>(null)
  const normalized = query.trim().toLowerCase()
  const choices = ['Running', 'Stopped'].filter(item => item.toLowerCase().includes(stateQuery.trim().toLowerCase()))
  const visible = awsInstances.filter(item =>
    (!state || item.state === state) && (!normalized || [item.name, item.id, item.type].some(value => value.toLowerCase().includes(normalized))))

  function closePicker() {
    setPicker(false)
    filterButton.current?.focus()
  }

  return (
    <AwsStudy>
      <section className="bt-panel bt-stack bt-cloud-table">
        <h2>Instances <small className="bt-muted" aria-live="polite">({visible.length})</small></h2>
        <div className="bt-row bt-toolbar">
          <input className="bt-field" type="search" aria-label="Find instances" placeholder="Find instances" value={query} onChange={event => setQuery(event.target.value)} />
          <button type="button" ref={filterButton} className="bt-button" aria-expanded={picker}
            onClick={() => { setStateQuery(''); setPicker(!picker) }}><SlidersHorizontal size={14} />Instance state<ChevronDown size={13} /></button>
          {state && (
            <Tag>
              Instance state = {state}
              <IconButton label="Remove state filter" onClick={() => setState('')}><X size={13} /></IconButton>
            </Tag>
          )}
        </div>
        {picker && (
          <form className="bt-row bt-toolbar bt-property-options" aria-label="Available instance state values" onSubmit={event => {
            event.preventDefault()
            if (!choices.length) return
            setState(choices[0])
            closePicker()
          }} onKeyDown={event => {
            if (event.key === 'Escape') { event.stopPropagation(); closePicker() }
          }}>
            <input className="bt-field" autoFocus type="search" aria-label="Search instance states" placeholder="Search states"
              value={stateQuery} onChange={event => setStateQuery(event.target.value)} />
            {choices.map(item => <Toggle key={item} active={state === item} onClick={() => { setState(item); closePicker() }}>{item}</Toggle>)}
            {!choices.length && <span className="bt-muted">No matching states</span>}
          </form>
        )}
        <div className="bt-table-wrap" role="region" aria-label="EC2 instance results" tabIndex={0}>
          <table className="bt-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Instance ID</th><th scope="col">Instance state</th><th scope="col">Instance type</th></tr></thead>
            <tbody>
              {visible.map(item => <tr key={item.id}><td>{item.name}</td><td><code className="bt-wrap">{item.id}</code></td><td><InstanceStatus state={item.state} /></td><td>{item.type}</td></tr>)}
              {!visible.length && <tr><td colSpan={4}>No matching instances. <button type="button" className="bt-button" onClick={() => { setState(''); setQuery('') }}>Clear filters</button></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </AwsStudy>
  )
}

const ec2Pages = [
  { name: 'Dashboard', summary: '2 running instances · 1 stopped instance' },
  { name: 'Instances', summary: 'studio-web · studio-worker · studio-preview' },
  { name: 'Volumes', summary: 'studio-data · studio-cache' },
  { name: 'Snapshots', summary: 'studio-data-2025-01-23' },
]

export function AwsNavigationBreadcrumb() {
  const [page, setPage] = useState(1)
  const [nav, setNav] = useState(true)

  return (
    <AwsStudy>
      <section className="bt-panel bt-console">
        <div className="bt-console-chrome bt-row bt-between">
          <div className="bt-row"><IconButton label={nav ? 'Collapse navigation' : 'Expand navigation'} pressed={nav} onClick={() => setNav(!nav)}><Menu size={17} /></IconButton><strong>EC2 Console</strong></div>
          <span>us-east-1</span>
        </div>
        <div className="bt-console-content" data-open={nav}>
          {nav && (
            <nav className="bt-stack" aria-label="EC2 resources">
              {ec2Pages.map((item, index) => (
                <button key={item.name} type="button" className="bt-button bt-quiet" aria-current={index === page ? 'page' : undefined} onClick={() => setPage(index)}>{item.name}</button>
              ))}
            </nav>
          )}
          <div className="bt-console-main bt-stack">
            <nav className="bt-row bt-breadcrumb" aria-label="Breadcrumb">
              <button type="button" className="bt-button bt-quiet" onClick={() => setPage(0)}>EC2</button><ChevronRight size={13} /><span aria-current="page">{ec2Pages[page].name}</span>
            </nav>
            <h2>{ec2Pages[page].name}</h2>
            <p className="bt-wrap">{ec2Pages[page].summary}</p>
          </div>
        </div>
      </section>
    </AwsStudy>
  )
}

const policyActions = [
  { title: 'List report bucket', action: 's3:ListBucket', resource: 'arn:aws:s3:::example-reports' },
  { title: 'Read report objects', action: 's3:GetObject', resource: 'arn:aws:s3:::example-reports/*' },
]

export function AwsIamPolicy() {
  const [view, setView] = useState<'Visual' | 'JSON'>('Visual')
  const [effects, setEffects] = useState(['Allow', 'Deny'])
  const policy = JSON.stringify({
    Version: '2012-10-17',
    Statement: policyActions.map((item, index) => ({ Effect: effects[index], Action: item.action, Resource: item.resource })),
  }, null, 2)

  return (
    <AwsStudy>
      <section className="bt-panel bt-stack bt-policy">
        <h2>Policy editor</h2>
        <div className="bt-row bt-iam-tabs" role="group" aria-label="Policy view">
          <Toggle active={view === 'Visual'} onClick={() => setView('Visual')}>Visual</Toggle>
          <Toggle active={view === 'JSON'} onClick={() => setView('JSON')}>JSON</Toggle>
        </div>
        {view === 'Visual' ? (
          <ul className="bt-list">
            {policyActions.map((item, index) => (
              <li key={item.action} className="bt-cell bt-row bt-between">
                <div><h3>{item.title}</h3><code>{item.action}</code><small className="bt-muted">{item.resource}</small></div>
                <div className="bt-row" aria-label={item.title} role="group">
                  {['Allow', 'Deny'].map(next => <Toggle key={next} active={effects[index] === next} onClick={() => setEffects(previous => previous.map((effect, position) => position === index ? next : effect))}>{next}</Toggle>)}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <pre className="bt-pre" aria-label="Policy JSON">{policy}</pre>
            <CopyButton value={policy} label="Copy JSON" />
          </>
        )}
      </section>
    </AwsStudy>
  )
}
