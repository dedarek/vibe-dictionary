import { useEffect, useState, type ReactNode } from 'react'
import { Archive, ArrowRight, ArrowUp, ChartColumn, CheckCircle2, ChevronRight, Circle, Database, GitBranch, Globe, Mail, Network, RadioTower, Search, Workflow, type LucideIcon } from 'lucide-react'

const cloudStyles = `
.aws-workbench {
  --paper: light-dark(#fff,#192534); --soft: light-dark(#f6f8fa,#202f40);
  --ink: light-dark(#16191f,#f2f8fd); --muted: light-dark(#414d5c,#b7c4d0);
  --line: light-dark(#b6bec9,#526575); --blue: light-dark(#0972d3,#89bdee);
  --tint: light-dark(#f0f8ff,#17344d); --green: light-dark(#037f0c,#70d580);
  --red: light-dark(#ba2416,#ffaaa0); --purple: light-dark(#7d49bd,#bd9ae8);
  color-scheme:light; container-type:inline-size; width:100%; min-width:0; overflow-wrap:anywhere;
  background:var(--paper); color:var(--ink); border:1px solid var(--line); border-radius:16px;
  box-shadow:0 1px 4px #001c3614; font:14px/1.45 "Amazon Ember","Helvetica Neue",Arial,sans-serif; text-align:start;
}
.dark .aws-workbench,[data-theme="dark"] .aws-workbench {color-scheme:dark}
.aws-workbench *, .aws-workbench *::before,.aws-workbench *::after {box-sizing:border-box}
.aws-workbench :where(h2,h3,p,pre,dl,dd,figure,ol) {margin:0}
.aws-workbench header {padding:16px 20px 14px;border-bottom:1px solid var(--line)}
.aws-workbench header small {display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.aws-workbench .service-icon {display:grid;place-items:center;width:24px;height:24px;border-radius:4px;color:#fff}
.aws-workbench h2 {font-size:22px;line-height:1.25;letter-spacing:-.025em;font-weight:700;margin-top:6px}
.aws-workbench h3,.aws-workbench dt,.aws-workbench label {font-size:14px;font-weight:700}
.aws-workbench small,.aws-workbench .sub {color:var(--muted);font-size:12px}
.aws-workbench .body {display:grid;gap:14px;padding:16px 20px 20px;min-width:0}
.aws-workbench :where(input,select,textarea,button) {font:inherit;color:inherit}
.aws-workbench :where(button,select,summary,input[type=checkbox],input[type=range]) {cursor:pointer}
.aws-workbench button {min-height:32px;border:2px solid var(--blue);border-radius:18px;padding:4px 14px;background:var(--paper);color:var(--blue);font-weight:700}
.aws-workbench button:enabled:hover {background:var(--tint)}
.aws-workbench .primary {background:#ff9900;color:#16191f;border-color:#ff9900}
.aws-workbench .primary:enabled:hover {background:#ec8b00;border-color:#ec8b00}
.aws-workbench button:disabled {opacity:.45;cursor:default}
.aws-workbench :focus-visible {outline:2px solid var(--blue);outline-offset:2px}
.aws-workbench label.field {display:grid;gap:4px;min-width:0}
.aws-workbench :where(input:not([type=range],[type=checkbox]),select,textarea) {min-width:0;width:100%;padding:6px 9px;border:1px solid var(--muted);border-radius:6px;color:var(--ink);background:var(--paper);font-weight:400}
.aws-workbench :where(input[type=checkbox],input[type=range]) {accent-color:var(--blue)}
.aws-workbench input[type=range] {width:100%}
.aws-workbench :where(pre,code,textarea) {font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace}
.aws-workbench :where(pre,textarea) {white-space:pre-wrap;overflow-wrap:anywhere}
.aws-workbench textarea {resize:vertical}
.aws-workbench .row {display:flex;flex-wrap:wrap;gap:7px 12px;align-items:center}
.aws-workbench .apart {justify-content:space-between}
.aws-workbench .cols {display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr))}
.aws-workbench .inset {padding:12px;background:var(--soft);border-radius:9px}
.aws-workbench .stack {display:grid;gap:8px;min-width:0}
.aws-workbench .actions {display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}
.aws-workbench .ok,.aws-workbench .err {display:flex;gap:6px;align-items:center;font-weight:600}
.aws-workbench .ok {color:var(--green)}.aws-workbench .err {color:var(--red)}
.aws-workbench .metric {font-size:24px;font-weight:650;line-height:1.2;font-variant-numeric:tabular-nums}
.aws-workbench .track {display:flex;height:12px;border-radius:3px;background:var(--soft);overflow:hidden}
.aws-workbench .track span {height:100%;transition:width .18s ease}
.aws-workbench .node,.aws-workbench .item {text-align:start;border-radius:7px;border:1px solid var(--line);color:var(--ink);padding:8px 10px;font-weight:600}
.aws-workbench .node[aria-pressed=true],.aws-workbench .item[aria-pressed=true] {background:var(--tint);border-color:var(--blue);box-shadow:inset 0 0 0 1px var(--blue)}
.aws-workbench .node small,.aws-workbench .item small {display:block;font-weight:400}
.aws-workbench .stages {list-style:none;padding:0;display:grid;gap:0}
.aws-workbench .stages.inset {padding:12px}
.aws-workbench .stages li {position:relative;padding:0 0 14px 23px}
.aws-workbench .stages li:last-child {padding-bottom:0}
.aws-workbench .stages li::before {content:"";position:absolute;top:4px;left:1px;width:11px;height:11px;border:2px solid var(--blue);border-radius:50%;background:var(--paper)}
.aws-workbench .stages li:not(:last-child)::after {content:"";position:absolute;top:15px;bottom:-3px;left:6px;border-left:2px solid var(--line)}
.aws-workbench .stages small {display:block}
.aws-workbench .plan {display:grid;justify-items:stretch;align-content:center}
.aws-workbench .plan > svg {justify-self:center;color:var(--blue)}
.aws-workbench .maplane {display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:4px}
.aws-workbench .maplane button {height:100%;font-size:13px;padding:7px}
.aws-workbench .edge {color:var(--muted)}.aws-workbench .lit {color:var(--blue)}
.aws-workbench details {padding:8px 0;border-block-start:1px solid var(--line)}
.aws-workbench summary {font-weight:bold;color:var(--blue)}
.aws-workbench .hist {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;align-items:end}
.aws-workbench .bin {display:flex;flex-flow:column;align-items:stretch;justify-content:flex-end;gap:4px;border:0;border-radius:2px;background:transparent;padding:3px;color:var(--muted);font-size:11px;text-align:center}
.aws-workbench .bin i {background:var(--blue);opacity:.6;border-radius:3px 3px 0 0}
.aws-workbench .bin[aria-pressed=true] i {opacity:1}.aws-workbench .bin[aria-pressed=true] {color:var(--ink);background:var(--tint)}
.aws-workbench .code {border-inline-start:3px solid var(--purple);background:var(--soft);padding:10px 12px}
@container (max-width:350px){.aws-workbench header,.aws-workbench .body {padding-inline:13px}.aws-workbench .maplane{gap:2px}.aws-workbench .maplane button{padding:5px}}
@media(pointer:coarse){.aws-workbench :where(button,select,input:not([type=checkbox])) {min-height:44px}}
@media(prefers-reduced-motion:reduce){.aws-workbench .track span {transition:none}}
`

function Console({ service, resource, title, icon: Icon, color, children }: {
  service: string; resource: string; title: string; icon: LucideIcon; color: string; children: ReactNode
}) {
  return <section className="aws-workbench w-full" aria-label={title} lang="en">
    <style href="aws-workbench-123" precedence="study-family">{cloudStyles}</style>
    <header><small><span className="service-icon" style={{ background: color }}><Icon size={16} aria-hidden="true" /></span>{service}<ChevronRight size={12} />{resource}</small><h2>{title}</h2></header>
    <div className="body">{children}</div>
  </section>
}

function Field({ name, children }: { name: string; children: ReactNode }) {
  return <label className="field">{name}{children}</label>
}

function Success({ children }: { children: ReactNode }) {
  return <p className="ok" role="status"><CheckCircle2 size={16} />{children}</p>
}

export function S3Lifecycle() {
  const [prefix, setPrefix] = useState('receipts/')
  const [days, setDays] = useState('30')
  const [storage, setStorage] = useState('Standard-IA')
  const [saved, setSaved] = useState('')
  const minimum = storage === 'Standard-IA' ? 30 : 0
  const valid = days !== '' && Number.isInteger(Number(days)) && Number(days) >= minimum
  const summary = (prefix || 'All objects') + ' → ' + storage + ' on day ' + days
  return <Console service="Amazon S3" resource="studio-archive" title="Lifecycle transition" icon={Archive} color="#3f7d18">
    <Field name="Object key prefix"><input value={prefix} placeholder="All objects" onChange={e => setPrefix(e.target.value)} /></Field>
    <div className="cols">
      <Field name="Storage class"><select value={storage} onChange={e => setStorage(e.target.value)}>
        {['Standard-IA', 'Glacier Flexible Retrieval', 'Glacier Deep Archive'].map(s => <option key={s}>{s}</option>)}</select></Field>
      <Field name="Days after object creation"><input type="number" min={minimum} value={days} onChange={e => setDays(e.target.value)} /></Field>
    </div>
    <ol className="stages inset" aria-label="Transition timeline"><li><strong>S3 Standard</strong><small>Day 0 · Object created</small></li>
      <li><strong>S3 {storage}</strong><small>{valid ? 'Day ' + days : 'Choose a valid transition day'}</small></li></ol>
    {!valid && <p className="err" role="alert">Enter a whole number of at least {minimum} days.</p>}
    {saved === summary && <Success>Rule saved · {saved}</Success>}
    <div className="actions"><button className="primary" disabled={!valid || saved === summary} onClick={() => setSaved(summary)}>Save rule</button></div>
  </Console>
}

export function LambdaAlias() {
  const [saved, setSaved] = useState(10)
  const [weight, setWeight] = useState(saved)
  const [editing, setEditing] = useState(false)
  const value = editing ? weight : saved
  return <Console service="AWS Lambda" resource="image-resizer / prod" title="Weighted alias" icon={GitBranch} color="#c45100">
    <div className="cols">{[42, 43].map((v, i) => <div key={v}><small>{i ? 'Additional' : 'Primary'} version · {v}</small>
      <div className="metric">{i ? value : 100 - value}%</div></div>)}</div>
    <div className="track" aria-hidden="true"><span style={{ width: (100 - value) + '%', background: 'var(--blue)' }} />
      <span style={{ width: value + '%', background: 'var(--purple)' }} /></div>
    {editing && <Field name="Traffic to version 43"><input type="range" min={0} max={99} value={weight}
      aria-valuetext={weight + ' percent'} onChange={e => setWeight(Number(e.target.value))} /></Field>}
    <div className="actions">{editing ? <><button onClick={() => setEditing(false)}>Cancel</button>
      <button className="primary" onClick={() => { setSaved(weight); setEditing(false) }}>Save changes</button></> :
      <button onClick={() => { setWeight(saved); setEditing(true) }}>Edit weights</button>}</div>
  </Console>
}

const vpcPaths = [
  { subnet: 'public-a', cidr: '10.24.0.0/24', table: 'public-rt', gateway: 'Internet gateway', target: 'igw-studio' },
  { subnet: 'private-a', cidr: '10.24.8.0/24', table: 'private-rt', gateway: 'NAT gateway', target: 'nat-studio-a' },
]

export function VpcMap() {
  const [selected, setSelected] = useState({ lane: 0, column: 0 })
  const [detail, setDetail] = useState(false)
  const path = vpcPaths[selected.lane]
  const info = [path.subnet + ' · ' + path.cidr, path.table + ' · 2 routes', path.target + ' · us-east-1'][selected.column]
  return <Console service="Amazon VPC" resource="studio-vpc" title="Resource map" icon={Network} color="#693cc5">
    <div className="row apart"><strong>10.24.0.0/16</strong><label><input type="checkbox" checked={detail} onChange={e => setDetail(e.target.checked)} /> Show details</label></div>
    <div className="inset stack">{vpcPaths.map((p, lane) => <div className="maplane" key={p.subnet}>
      {[p.subnet, p.table, p.gateway].map((node, column) => <MapPoint key={node} node={node} column={column}
        related={selected.lane === lane} active={selected.lane === lane && selected.column === column}
        detail={detail ? [p.cidr, '2 routes', p.target][column] : ''} choose={() => setSelected({ lane, column })} />)}
    </div>)}</div>
    <div className="stack" aria-live="polite"><h3>{['Subnet', 'Route table', 'Network connection'][selected.column]} details</h3>
      <code>{info}</code><small>Default route · 0.0.0.0/0 → {path.target}</small></div>
  </Console>
}

function MapPoint({ node, column, related, active, detail, choose }: {
  node: string; column: number; related: boolean; active: boolean; detail: string; choose: () => void
}) {
  return <>{column > 0 && <ArrowRight size={12} aria-hidden="true" className={related ? 'lit' : 'edge'} />}
    <button className="node" aria-pressed={active} onClick={choose}>{node}{detail && <small>{detail}</small>}</button></>
}

const athenaStages = [
  { op: 'Output', time: '0.08', input: '24 rows', output: '24 rows', operator: 'Output[day, total]' },
  { op: 'Aggregate', time: '1.24', input: '9,216 rows', output: '24 rows', operator: 'Aggregate(FINAL) · group by day' },
  { op: 'Scan + partial aggregate', time: '8.67', input: '418,752 rows', output: '9,216 rows', operator: 'TableScan[studio.events] → Aggregate(PARTIAL)' },
]

export function AthenaStages() {
  const [index, setIndex] = useState(2)
  const stage = athenaStages[index]
  return <Console service="Amazon Athena" resource="primary / Query stats" title="Execution details" icon={Workflow} color="#7440a8">
    <div className="cols">
      <div className="inset plan" aria-label="Query stages">{athenaStages.map((s, i) => <div className="plan" key={s.op}>
        {i > 0 && <ArrowUp size={16} aria-hidden="true" />}
        <button className="node" aria-pressed={i === index} onClick={() => setIndex(i)}>
          Stage {i} · {s.time} s<small>{s.op}</small></button></div>)}</div>
      <div className="stack" aria-live="polite"><h3>Stage {index}</h3><dl className="stack"><div><dt>Input</dt><dd>{stage.input}</dd></div>
        <div><dt>Output</dt><dd>{stage.output}</dd></div></dl>
        <details key={index}><summary>Operator tree</summary><pre>{stage.operator}</pre></details></div>
    </div>
  </Console>
}

type Invalidation = { id: string; paths: string[]; complete: boolean }

export function CloudFrontInvalidations() {
  const [jobs, setJobs] = useState<Invalidation[]>([{ id: 'I0001', paths: ['/index.html', '/images/*'], complete: true }])
  const [selected, setSelected] = useState('I0001')
  const [draft, setDraft] = useState<string | null>(null)
  const job = jobs.find(j => j.id === selected)!
  const paths = [...new Set((draft ?? '').split(/\r?\n/).map(s => s.trim()).filter(Boolean))]
  const valid = paths.length > 0 && paths.every(p => p.startsWith('/') && !/\s/.test(p))
  const pending = jobs.find(j => !j.complete)?.id
  useEffect(() => {
    if (!pending) return
    const timer = setTimeout(() => setJobs(list => list.map(j => j.id === pending ? { ...j, complete: true } : j)), 2400)
    return () => clearTimeout(timer)
  }, [pending])
  function create() {
    const id = 'I' + String(jobs.length + 1).padStart(4, '0')
    setJobs([{ id, paths, complete: false }, ...jobs])
    setSelected(id)
    setDraft(null)
  }
  return <Console service="Amazon CloudFront" resource="E2STUDIOCDN" title="Invalidations" icon={Globe} color="#693cc5">
    {draft === null ? <>
      <Field name="Invalidation ID"><select value={selected} onChange={e => setSelected(e.target.value)}>
        {jobs.map(j => <option key={j.id} value={j.id}>{j.id} · {j.complete ? 'Completed' : 'In progress'}</option>)}</select></Field>
      <div className="stack"><div className="row apart"><h3>Object paths ({job.paths.length})</h3>
        <span className={job.complete ? 'ok' : 'sub'} role="status">{job.complete ? <CheckCircle2 size={14} /> : <Circle size={14} />}{job.complete ? 'Completed' : 'In progress'}</span></div>
        <pre className="code">{job.paths.join('\n')}</pre></div>
      <div className="actions"><button onClick={() => setDraft(job.paths.join('\n'))}>Copy to new</button>
        <button className="primary" onClick={() => setDraft('')}>Create invalidation</button></div>
    </> : <>
      <Field name="Object paths"><textarea rows={4} placeholder={'/index.html\n/assets/*'} value={draft} onChange={e => setDraft(e.target.value)} /></Field>
      {paths.length > 0 && !valid && <p className="err" role="alert">Start each path with / and encode spaces as %20.</p>}
      <div className="actions"><button onClick={() => setDraft(null)}>Cancel</button><button className="primary" disabled={!valid} onClick={create}>Create invalidation</button></div>
    </>}
  </Console>
}

const restoreStart = '2026-09-10T00:00'
const restoreEnd = '2026-09-16T18:25'

export function RdsRestore() {
  const [mode, setMode] = useState('Latest restorable time')
  const [custom, setCustom] = useState('2026-09-16T09:30')
  const [name, setName] = useState('orders-restored')
  const [review, setReview] = useState(false)
  const time = mode === 'Custom' ? custom : restoreEnd
  const validTime = time >= restoreStart && time <= restoreEnd
  const validName = /^[a-z][a-z0-9-]{0,62}$/.test(name) && !name.endsWith('-') && !name.includes('--') && name !== 'orders-prod'
  return <Console service="Amazon RDS" resource="orders-prod" title="Restore to point in time" icon={Database} color="#3553b0">
    {review ? <>
      <h3>Restore summary</h3>
      <div className="row inset"><strong>orders-prod</strong><ArrowRight size={16} /><strong>{name}</strong></div>
      <dl><dt>Restore time (UTC)</dt><dd>{time.replace('T', ' ')}</dd></dl>
      <div className="actions"><button onClick={() => setReview(false)}>Edit restore settings</button></div>
    </> : <>
      <div className="inset"><h3>Restorable window (UTC)</h3><p>{restoreStart.replace('T', ' ')} → {restoreEnd.replace('T', ' ')}</p></div>
      <Field name="Restore time"><select value={mode} onChange={e => setMode(e.target.value)}><option>Latest restorable time</option><option>Custom</option></select></Field>
      {mode === 'Custom' && <Field name="Date and time (UTC)"><input type="datetime-local" value={custom} min={restoreStart} max={restoreEnd} onChange={e => setCustom(e.target.value)} /></Field>}
      {!validTime && <p className="err" role="alert">Choose a time inside the restorable window.</p>}
      <Field name="New DB instance identifier"><input value={name} onChange={e => setName(e.target.value)} /></Field>
      {!validName && <p className="err" role="alert">{name === 'orders-prod' ? 'Choose a name different from the source instance.' : 'Use 1–63 lowercase letters, digits or single hyphens. Start with a letter and end with a letter or digit.'}</p>}
      <div className="actions"><button className="primary" disabled={!validName || !validTime} onClick={() => setReview(true)}>Review restore</button></div>
    </>}
  </Console>
}

const queueSeed = [
  { id: 'e1f4', body: { order: 'ORD-1042', event: 'packed' } },
  { id: 'fb83', body: { order: 'ORD-1043', event: 'dispatched' } },
  { id: 'a7c2', body: { order: 'ORD-1044', event: 'packed' } },
]

export function SqsReceive() {
  const [queue, setQueue] = useState(queueSeed.map(m => ({ ...m, until: 0, receives: 0 })))
  const [limit, setLimit] = useState(1)
  const [batch, setBatch] = useState<string[] | null>(null)
  const [selected, setSelected] = useState('')
  const [confirm, setConfirm] = useState(false)
  const nextExpiry = Math.min(...queue.filter(m => m.until).map(m => m.until))
  useEffect(() => {
    if (!Number.isFinite(nextExpiry)) return
    const tick = setTimeout(() => {
      const now = Date.now()
      setQueue(q => q.map(m => m.until && m.until <= now ? { ...m, until: 0 } : m))
    }, Math.max(0, nextExpiry - Date.now()))
    return () => clearTimeout(tick)
  }, [nextExpiry])
  function poll() {
    const now = Date.now()
    const ids = queue.filter(m => m.until <= now).slice(0, limit).map(m => m.id)
    setQueue(q => q.map(m => ids.includes(m.id) ? { ...m, until: now + 30000, receives: m.receives + 1 } : m))
    setBatch(ids)
    setSelected(ids[0] ?? '')
    setConfirm(false)
  }
  const messages = queue.filter(m => batch?.includes(m.id))
  const message = messages.find(m => m.id === selected)
  return <Console service="Amazon SQS" resource="shipping-events" title="Receive messages" icon={Mail} color="#bb2769">
    <div className="cols inset"><div><small>Available</small><div className="metric">{queue.filter(m => !m.until).length}</div></div>
      <div><small>In flight</small><div className="metric">{queue.filter(m => m.until).length}</div></div></div>
    <div className="row apart"><label>Maximum messages <select style={{ width: 'auto' }} value={limit} onChange={e => setLimit(Number(e.target.value))}>
      {[1, 2, 3].map(n => <option key={n}>{n}</option>)}</select></label><button className="primary" onClick={poll}>Poll for messages</button></div>
    {batch !== null && <div className="stack"><h3>Messages ({messages.length})</h3>
      {!messages.length && <p role="status">No messages in this batch.</p>}
      {messages.length > 0 && <div className="row">{messages.map(m => <button className="item" aria-pressed={selected === m.id} key={m.id}
        onClick={() => { setSelected(m.id); setConfirm(false) }}>{m.id}</button>)}</div>}
      {message && <><pre className="code">{JSON.stringify(message.body, null, 2)}</pre><small>Receive count {message.receives} · Visibility timeout 30 seconds</small>
        {confirm && <p>Delete message {message.id} from shipping-events?</p>}
        <div className="actions">{confirm && <button onClick={() => setConfirm(false)}>Cancel</button>}
          <button disabled={!message.until} onClick={() => {
            if (!confirm) { setConfirm(true); return }
            setQueue(q => q.filter(m => m.id !== selected))
            setSelected(messages.find(m => m.id !== selected)?.id ?? '')
            setConfirm(false)
          }}>{confirm ? 'Confirm delete' : 'Delete message'}</button></div></>}
    </div>}
  </Console>
}

const states = ['pending', 'running', 'stopping', 'stopped']

export function EventPattern() {
  const [sample, setSample] = useState('running')
  const [allowed, setAllowed] = useState(['stopped'])
  const [result, setResult] = useState<boolean | null>(null)
  return <Console service="Amazon EventBridge" resource="Sandbox" title="Test event pattern" icon={RadioTower} color="#bb2769">
    <Field name="Sample event · EC2 instance state"><select value={sample} onChange={e => { setSample(e.target.value); setResult(null) }}>
      {states.map(s => <option key={s}>{s}</option>)}</select></Field>
    <div className="stack" role="group" aria-label="States to match"><h3>States to match</h3><div className="row">{states.map(s =>
      <label key={s}><input type="checkbox" checked={allowed.includes(s)} onChange={e => {
        setAllowed(e.target.checked ? [...allowed, s] : allowed.filter(a => a !== s)); setResult(null)
      }} /> {s}</label>)}</div></div>
    <pre className="code">{`{\n  "source": ["aws.ec2"],\n  "detail-type": ["EC2 Instance State-change Notification"],\n  "detail": { "state": ${JSON.stringify(allowed)} }\n}`}</pre>
    {result !== null && <p className={result ? 'ok' : 'err'} role="status">{result ? 'Sample event matches the event pattern.' : 'Sample event does not match the event pattern.'}</p>}
    <div className="actions"><button className="primary" disabled={!allowed.length} onClick={() => setResult(allowed.includes(sample))}>Test pattern</button></div>
  </Console>
}

const zoneRecords: Record<string, Partial<Record<string, string>>> = {
  'studio.example': { A: '192.0.2.10', TXT: '"studio-verification=example"' },
  'api.studio.example': { A: '192.0.2.42', AAAA: '2001:db8::42' },
  'www.studio.example': { CNAME: 'studio.example.' },
}

export function Route53Test() {
  const [name, setName] = useState('api')
  const [type, setType] = useState('A')
  const [response, setResponse] = useState<{ fqdn: string; type: string; code: string; value?: string } | null>(null)
  const raw = name.trim().toLowerCase().replace(/\.$/, '')
  const fqdn = !raw || raw === '@' ? 'studio.example' : raw === 'studio.example' || raw.endsWith('.studio.example') ? raw : raw + '.studio.example'
  const valid = fqdn.length <= 253 && fqdn.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
  function test() {
    const record = zoneRecords[fqdn]
    const value = record?.[type] ?? record?.CNAME
    setResponse({ fqdn, type, value, code: record ? 'NOERROR' : 'NXDOMAIN' })
  }
  return <Console service="Amazon Route 53" resource="studio.example" title="Test record" icon={Search} color="#693cc5">
    <div className="cols"><Field name="Record name"><input value={name} placeholder="Zone apex" onChange={e => { setName(e.target.value); setResponse(null) }} /></Field>
      <Field name="Record type"><select value={type} onChange={e => { setType(e.target.value); setResponse(null) }}>{['A', 'AAAA', 'CNAME', 'TXT'].map(t => <option key={t}>{t}</option>)}</select></Field></div>
    <details><summary>Hosted zone records</summary>{Object.entries(zoneRecords).map(([domain, record]) =>
      <p key={domain}><code>{domain}</code> · {Object.keys(record).join(', ')}</p>)}</details>
    {!valid && <p className="err" role="alert">Enter a valid DNS name.</p>}
    {response && <div className="inset stack" role="status"><h3>{response.code}</h3><code>{response.fqdn}. · {response.type}</code>
      <p>{response.value ?? (response.code === 'NXDOMAIN' ? 'Name does not exist in this zone.' : 'No records of this type.')}</p></div>}
    <div className="actions"><button className="primary" disabled={!valid} onClick={test}>Get response</button></div>
  </Console>
}

const profiles = [
  { column: 'delivery_days', bins: [18, 45, 26, 8, 3], edges: ['0–1', '2–3', '4–5', '6–7', '8–9'], median: '3', missing: 0 },
  { column: 'order_value', bins: [9, 34, 37, 14, 4], edges: ['0–24', '25–49', '50–74', '75–99', '100–124'], median: '54', missing: 2 },
]

export function DataBrewProfile() {
  const [column, setColumn] = useState(0)
  const [bin, setBin] = useState(1)
  const p = profiles[column]
  return <Console service="AWS Glue DataBrew" resource="orders / Data profile" title="Column statistics" icon={ChartColumn} color="#7440a8">
    <Field name="Column"><select value={column} onChange={e => { setColumn(Number(e.target.value)); setBin(0) }}>
      {profiles.map((profile, i) => <option key={profile.column} value={i}>{profile.column}</option>)}</select></Field>
    <div className="row apart"><div><small>Median</small><div className="metric">{p.median}</div></div>
      <div><small>Missing values</small><div className="metric">{p.missing}%</div></div><div><small>Sample rows</small><div className="metric">100</div></div></div>
    <figure className="inset stack"><h3>Value distribution</h3><div className="hist">{p.bins.map((count, i) =>
      <button className="bin" key={i} aria-label={p.edges[i] + ': ' + count + ' rows'} aria-pressed={i === bin} onClick={() => setBin(i)}>
        <i aria-hidden="true" style={{ height: 86 * count / Math.max(...p.bins) }} /><span>{p.edges[i]}</span></button>)}</div>
      <figcaption aria-live="polite"><strong>{p.edges[bin]}</strong> · {p.bins[bin]} rows</figcaption></figure>
  </Console>
}
