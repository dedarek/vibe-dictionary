import { useRef, useState } from 'react'
import {
  ChevronDown, ChevronRight, Circle, CircleAlert, CircleCheck, Info, Menu,
  SlidersHorizontal, TriangleAlert, X,
} from 'lucide-react'
import { Study, IconButton, CopyButton, Tag, Toggle } from './Study'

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
    <Study family="aws">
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
    </Study>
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
    <Study family="aws">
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
    </Study>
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
    <Study family="aws">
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
    </Study>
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
    <Study family="aws">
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
    </Study>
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
    <Study family="aws">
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
    </Study>
  )
}
