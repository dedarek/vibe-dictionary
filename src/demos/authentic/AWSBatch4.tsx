import { useRef, useState, type ReactNode } from 'react'
import { Activity, Archive, BarChart3, Braces, CheckCircle2, ChevronRight, Circle, Clock3, DollarSign, FileText, Film, GitPullRequest, ListFilter, ScanText, UploadCloud, X, XCircle, type LucideIcon } from 'lucide-react'

const cloudscape = `
.aws-case {
  color-scheme:light; --paper:light-dark(#fff,#161d26); --surface:light-dark(#f6f8fa,#1d2937);
  --ink:light-dark(#0f1b2a,#f3f7fc); --muted:light-dark(#465566,#b6c3d1); --line:light-dark(#c6cdd5,#52606f);
  --blue:light-dark(#0972d3,#75baff); --tint:light-dark(#f0f7ff,#19334f); --purple:light-dark(#773acb,#c69aff);
  --green:light-dark(#087443,#6ee7a8); --red:light-dark(#b42318,#ffa7a1);
  width:100%;min-width:0;container-type:inline-size;box-sizing:border-box;overflow-wrap:anywhere;text-align:start;
  background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:16px;
  font:14px/1.45 "Amazon Ember","Helvetica Neue",Arial,sans-serif;box-shadow:0 2px 5px #001c3610;
}
.dark .aws-case,[data-theme=dark] .aws-case {color-scheme:dark}
.aws-case * {box-sizing:border-box}
.aws-case :where(h2,h3,p,pre,figure,dl,dd,ol){margin:0}
.aws-case h2 {font-size:21px;line-height:1.22;letter-spacing:-.025em}
.aws-case h3 {font-size:15px}
.aws-case h2,.aws-case h3 {font-weight:700}
.aws-case dt {font-size:12px;color:var(--muted)}
.aws-case dd + dt {margin-top:8px}
.aws-case header {display:flex;align-items:center;gap:12px;padding:16px;border-bottom:1px solid var(--line)}
.aws-case .svc {display:grid;place-items:center;flex:none;width:34px;height:34px;border-radius:4px;color:white}
.aws-case .crumb,.aws-case small {font-size:12px;color:var(--muted)}
.aws-case .crumb,.aws-case .row {display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.aws-case .body,.aws-case .stack {display:grid;min-width:0;gap:10px}
.aws-case .body {padding:16px;gap:15px}
.aws-case .pair {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(138px,100%),1fr));gap:12px}
.aws-case .apart {justify-content:space-between}
.aws-case .box,.aws-case pre {background:var(--surface);border-radius:8px;padding:12px}
.aws-case :where(button,select,input,textarea) {font:inherit;color:inherit}
.aws-case :where(button,select,input[type=range],summary) {cursor:pointer}
.aws-case button {background:var(--paper);color:var(--blue);border:2px solid var(--blue);border-radius:18px;padding:4px 14px;min-height:32px;font-weight:700}
.aws-case button:hover:enabled {background:var(--tint)}
.aws-case button:disabled {opacity:.45;cursor:default}
.aws-case .primary {background:#ff9900;color:#16191f;border-color:#ff9900}
.aws-case .primary:hover:enabled {background:#ec8b00;border-color:#ec8b00}
.aws-case :focus-visible {outline:2px solid var(--blue);outline-offset:2px}
.aws-case .field {display:grid;min-width:0;gap:4px;align-content:start;font-weight:700}
.aws-case :where(input:not([type=range],[type=checkbox],[type=file]),select,textarea) {min-width:0;width:100%;border:1px solid var(--muted);border-radius:6px;padding:6px 8px;background:var(--paper);font-weight:400}
.aws-case input[type=range] {width:100%;accent-color:var(--blue)}
.aws-case :where(pre,code,textarea) {white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.6 ui-monospace,Menlo,monospace}
.aws-case .actions {display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}
.aws-case .ok {color:var(--green)}.aws-case .bad {color:var(--red)}
.aws-case .metric {font-size:23px;line-height:1.25;font-weight:700;font-variant-numeric:tabular-nums}
.aws-case .flat {width:100%;text-align:start;border:1px solid var(--line);border-radius:6px;color:var(--ink);padding:8px 10px}
.aws-case button[aria-pressed=true] {background:var(--tint);border-color:var(--blue)}
.aws-case .list {display:grid;gap:5px}
.aws-case .drop {padding:16px;border:2px dashed var(--line);border-radius:8px;text-align:center}
.aws-case .drop[data-over=true] {background:var(--tint);border-color:var(--blue)}
.aws-case .drop svg {display:block;margin:0 auto 4px;color:var(--blue)}
.aws-case .record {padding:7px 0;border-bottom:1px solid var(--line)}
.aws-case .icon {display:grid;place-items:center;padding:5px;min-width:32px}
.aws-case .trace {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);align-items:center;gap:7px}
.aws-case .lane {position:relative;height:12px;background:var(--surface);border-inline:1px solid var(--line)}
.aws-case .lane i,.aws-case .clip i {position:absolute;height:100%;background:var(--blue);border-radius:2px}
.aws-case .pipeline {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0;list-style:none;gap:4px}
.aws-case .pipeline li {border-block-start:4px solid var(--line);background:var(--surface);padding:8px 7px}
.aws-case .pipeline li[data-state=pass] {border-color:var(--green)}
.aws-case .pipeline li[data-state=wait] {border-color:var(--blue)}
.aws-case .pipeline li[data-state=fail] {border-color:var(--red)}
.aws-case .pipeline small,.aws-case .sheet small {display:block}
.aws-case .sheet {padding:18px;background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:0 2px 5px #00132218}
.aws-case .sheet h3 {font:700 21px Georgia,serif;border-bottom:2px solid currentColor;padding-bottom:6px}
.aws-case .sheet button {display:block;text-align:start;width:100%;border:1px dashed transparent;border-radius:2px;padding:5px;color:inherit;font-family:Georgia,serif}
.aws-case .sheet button[aria-pressed=true] {border-color:var(--blue)}
.aws-case .sheet small {font-family:Arial,sans-serif}
.aws-case .plot {display:grid;grid-template-columns:5ch minmax(0,1fr);align-items:center;gap:8px}
.aws-case .price-axis {position:relative;height:112px}
.aws-case .price-axis small {position:absolute;right:0;transform:translateY(-50%);font-variant-numeric:tabular-nums}
.aws-case .price-chart {width:100%;height:112px;display:block}
.aws-case .track,.aws-case .clip {position:relative;height:14px;background:var(--line);border-radius:3px}
.aws-case .track b {display:block;height:100%;background:var(--blue);border-radius:3px}
.aws-case .track i {position:absolute;top:-5px;bottom:-5px;border-inline-start:2px dashed var(--ink)}
.aws-case .bars button {display:grid;grid-template-columns:minmax(62px,1fr) minmax(60px,2fr) 5ch;gap:6px;align-items:center}
.aws-case .bars i {display:block;height:16px;background:var(--blue);border-radius:0 3px 3px 0}
.aws-case .clip {background:repeating-linear-gradient(90deg,var(--line) 0 1px,var(--surface) 1px 10%);height:32px;border:1px solid var(--line)}
.aws-case .clip i {background:var(--purple)}
.aws-case table {width:100%;border-collapse:collapse;text-align:start;font-size:13px}
.aws-case th,.aws-case td {text-align:start;padding:6px 4px;border-bottom:1px solid var(--line)}
.aws-case summary {font-weight:700;color:var(--blue)}
@media(pointer:coarse){.aws-case :where(button,select,input:not([type=checkbox])){min-height:44px}}
`

function Panel({ service, resource, title, icon: Icon, color, children }: {
  service: string; resource: string; title: string; icon: LucideIcon; color: string; children: ReactNode
}) {
  return <section className="aws-case w-full" aria-label={title} lang="en">
    <style href="aws-case-139" precedence="study-family">{cloudscape}</style>
    <header><span className="svc" style={{ background: color }}><Icon size={21} aria-hidden="true" /></span>
      <div><div className="crumb">{service}<ChevronRight size={12} />{resource}</div><h2>{title}</h2></div></header>
    <div className="body">{children}</div>
  </section>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field">{label}{children}</label>
}

type UploadEntry = { name: string; size: number }
const sampleFiles: UploadEntry[] = [{ name: 'manifest.json', size: 3812 }, { name: 'orders.csv', size: 18642 }]

export function S3Upload() {
  const [files, setFiles] = useState(sampleFiles)
  const [completed, setCompleted] = useState(false)
  const [over, setOver] = useState(false)
  const picker = useRef<HTMLInputElement>(null)
  function add(incoming: FileList | null) {
    if (!incoming?.length) return
    const additions = Array.from(incoming, file => ({ name: file.name, size: file.size }))
    setFiles(previous => Array.from(new Map([...previous, ...additions].map(file => [file.name, file])).values()))
  }
  return <Panel service="Amazon S3" resource="studio-imports" title={completed ? 'Upload status' : 'Upload objects'} icon={Archive} color="#477b19">
    <code>s3://studio-imports/incoming/</code>
    {!completed && <div className="drop" data-over={over} onDragOver={e => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }}>
      <UploadCloud size={25} /><p>Drag and drop files here</p>
      <input type="file" hidden multiple ref={picker} aria-label="Choose local files" onChange={e => { add(e.target.files); e.target.value = '' }} />
      <button onClick={() => picker.current?.click()}>Add files</button></div>}
    <div><h3>{completed ? 'Files uploaded' : 'Files'} ({files.length})</h3>
      {files.map(file => <div className="row apart record" key={file.name}><span><FileText size={14} /> {file.name}</span>
        <span className="row"><small>{file.size.toLocaleString('en-US')} B</small>
          {completed ? <CheckCircle2 className="ok" size={16} aria-label="Succeeded" /> :
            <button className="icon" aria-label={'Remove ' + file.name} onClick={() => setFiles(files.filter(f => f.name !== file.name))}><X size={14} /></button>}</span></div>)}</div>
    <div className="actions">{completed ? <button onClick={() => { setFiles([]); setCompleted(false) }}>Upload more files</button> :
      <button className="primary" disabled={!files.length} onClick={() => setCompleted(true)}>Upload</button>}</div>
  </Panel>
}

const spans = [
  { name: 'checkout-api', start: 0, end: 240, operation: 'POST /orders', parent: '' },
  { name: 'ValidateCart', start: 12, end: 65, operation: 'Cart validation', parent: 'checkout-api' },
  { name: 'DynamoDB', start: 76, end: 210, operation: 'PutItem · Orders', parent: 'checkout-api' },
]

export function TraceTimeline() {
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(true)
  const span = spans[selected]
  return <Panel service="AWS X-Ray" resource="Trace details" title="Segment timeline" icon={Activity} color="#b52a69">
    <div className="row apart"><strong>POST /orders</strong><span className="ok">200 OK · 240 ms</span></div>
    <div className="list"><div className="row apart"><small>Segments</small><small>0 – 240 ms</small></div>
      {spans.map((s, i) => (!s.parent || expanded) && <button key={s.name} className="flat trace" aria-pressed={selected === i} onClick={() => setSelected(i)}>
        <span>{s.parent && '↳ '}{s.name}</span><span className="lane"><i style={{ left: s.start / spans[0].end * 100 + '%', width: (s.end - s.start) / spans[0].end * 100 + '%', background: i ? 'var(--purple)' : 'var(--blue)' }} /></span></button>)}</div>
    <div><button aria-expanded={expanded} onClick={() => { setExpanded(!expanded); if (expanded) setSelected(0) }}>{expanded ? 'Hide' : 'Show'} subsegments</button></div>
    <div className="box stack" aria-live="polite"><h3>{span.operation}</h3>
      <div className="row apart"><span>{span.parent ? 'Subsegment' : 'Segment'} duration</span><strong>{span.end - span.start} ms</strong></div>
      <small>Start +{span.start} ms · End +{span.end} ms</small></div>
  </Panel>
}

export function PipelineApproval() {
  const [decision, setDecision] = useState<'Pending' | 'Approved' | 'Rejected'>('Pending')
  const [review, setReview] = useState(false)
  const [note, setNote] = useState('')
  const [execution, setExecution] = useState(18)
  function decide(value: 'Approved' | 'Rejected') { setDecision(value); setReview(false) }
  const next = decision === 'Approved' ? 'In progress' : 'Not started'
  return <Panel service="AWS CodePipeline" resource="storefront" title="Manual approval" icon={GitPullRequest} color="#3c58a4">
    <div className="row apart"><strong>Release pipeline</strong><code>Execution #{execution}</code></div>
    <ol className="pipeline">
      <li data-state="pass"><CheckCircle2 size={17} /><h3>Build</h3><small>Succeeded</small></li>
      <li data-state={decision === 'Pending' ? 'wait' : decision === 'Approved' ? 'pass' : 'fail'}>
        {decision === 'Pending' ? <Clock3 size={17} /> : decision === 'Approved' ? <CheckCircle2 size={17} /> : <XCircle size={17} />}<h3>Approval</h3><small>{decision}</small></li>
      <li data-state={decision === 'Approved' ? 'wait' : ''}><Circle size={17} /><h3>Deploy</h3><small>{next}</small></li>
    </ol>
    {review ? <><Field label="Comments (optional)"><textarea rows={2} value={note} onChange={e => setNote(e.target.value)} /></Field>
      <div className="actions"><button onClick={() => { setReview(false); setNote('') }}>Cancel</button>
        <button onClick={() => decide('Rejected')}>Reject</button><button className="primary" onClick={() => decide('Approved')}>Approve</button></div></> :
      <><div className="box" role="status">{decision === 'Pending' ? 'Review the staging build before production deployment.' :
        (decision === 'Approved' ? 'Approved · Deployment started' : 'Rejected · Execution failed')}{note && <p>{note}</p>}</div>
        <div className="actions">{decision === 'Pending' ? <button className="primary" onClick={() => setReview(true)}>Review</button> :
          <button onClick={() => { setExecution(execution + 1); setDecision('Pending'); setNote('') }}>Start new execution</button>}</div></>}
  </Panel>
}

const formPairs = [
  { key: 'Purchase order', value: 'PO-4108', confidence: '99.8' },
  { key: 'Ship to', value: 'North Pier Studio', confidence: '98.6' },
  { key: 'Delivery date', value: '12/18/2026', confidence: '97.4' },
]

export function TextractForms() {
  const [selected, setSelected] = useState(1)
  const field = formPairs[selected]
  return <Panel service="Amazon Textract" resource="purchase-order.pdf" title="Analyze document" icon={ScanText} color="#157d77">
    <div className="pair"><div className="box"><div className="sheet"><h3>Purchase order</h3>{formPairs.map((f, i) =>
      <button key={f.key} aria-label={'Locate ' + f.key} aria-pressed={i === selected} onClick={() => setSelected(i)}><small>{f.key}</small>{f.value}</button>)}</div></div>
      <div className="stack"><Field label="Form key"><select value={selected} onChange={e => setSelected(Number(e.target.value))}>
        {formPairs.map((f, i) => <option value={i} key={f.key}>{f.key}</option>)}</select></Field>
        <dl aria-live="polite"><dt>Extracted value</dt><dd><strong>{field.value}</strong></dd><dt>Confidence</dt><dd>{field.confidence}%</dd></dl></div></div>
  </Panel>
}

const logEvents = [
  { time: '09:41:05', level: 'INFO', message: 'Accepted order 4108' },
  { time: '09:41:07', level: 'ERROR', message: 'Inventory lookup timed out' },
  { time: '09:41:09', level: 'WARN', message: 'Retrying inventory lookup' },
  { time: '09:41:10', level: 'INFO', message: 'Reserved 2 items' },
  { time: '09:42:18', level: 'ERROR', message: 'Receipt delivery failed' },
  { time: '09:42:20', level: 'INFO', message: 'Receipt queued for retry' },
]
const logQueries = [
  { name: 'Recent events', text: 'fields @timestamp, @message\n| sort @timestamp desc\n| limit 4' },
  { name: 'Application errors', text: 'fields @timestamp, @message\n| filter level = "ERROR"\n| sort @timestamp desc' },
]

// Evaluate the commands offered by these samples without executing user-supplied code.
function runLogQuery(text: string) {
  let rows = [...logEvents]
  for (const raw of text.split('|')) {
    const command = raw.trim()
    const filter = /^filter\s+level\s*=\s*"([^"]+)"$/i.exec(command)
    const sort = /^sort\s+@timestamp\s+(asc|desc)$/i.exec(command)
    const limit = /^limit\s+(\d+)$/i.exec(command)
    if (/^fields\s+@timestamp\s*,\s*@message$/i.test(command)) continue
    if (filter) rows = rows.filter(row => row.level === filter[1])
    else if (sort) rows.sort((a, b) => a.time.localeCompare(b.time) * (sort[1].toLowerCase() === 'desc' ? -1 : 1))
    else if (limit) rows = rows.slice(0, Number(limit[1]))
    else return { rows: [], error: 'Choose a sample or use its fields, filter, sort and limit commands.' }
  }
  return { rows, error: '' }
}

export function LogsInsights() {
  const [query, setQuery] = useState(logQueries[0].text)
  const [result, setResult] = useState<ReturnType<typeof runLogQuery> | null>(null)
  function edit(value: string) { setQuery(value); setResult(null) }
  return <Panel service="Amazon CloudWatch" resource="Logs Insights" title="Query editor" icon={Braces} color="#b52a69">
    <small>Log group · /aws/lambda/checkout</small>
    <Field label="Sample query"><select value={logQueries.find(q => q.text === query)?.name ?? 'Custom'} onChange={e => {
      const sample = logQueries.find(q => q.name === e.target.value)
      if (sample) edit(sample.text)
    }}>{!logQueries.some(q => q.text === query) && <option>Custom</option>}{logQueries.map(q => <option key={q.name}>{q.name}</option>)}</select></Field>
    <Field label="Logs Insights QL"><textarea rows={3} spellCheck={false} value={query} onChange={e => edit(e.target.value)} /></Field>
    <div className="actions"><button className="primary" disabled={!query.trim()} onClick={() => setResult(runLogQuery(query))}>Run query</button></div>
    {result && (result.error ? <p className="bad" role="alert">{result.error}</p> : <div className="stack">
      <h3 role="status">Log results ({result.rows.length})</h3>{result.rows.length > 0 && <table><thead><tr><th>@timestamp</th><th>@message</th></tr></thead>
        <tbody>{result.rows.map(row => <tr key={row.time}><td>{row.time}</td><td>{row.message}</td></tr>)}</tbody></table>}</div>)}
  </Panel>
}

const trailEvents = [
  { name: 'RunInstances', time: '09:42:16', user: 'deploy-role', service: 'ec2.amazonaws.com', resource: 'i-018a0437ab1000001' },
  { name: 'CreateVolume', time: '09:38:04', user: 'deploy-role', service: 'ec2.amazonaws.com', resource: 'vol-04414c20ab1000002' },
  { name: 'CreateBucket', time: '09:15:32', user: 'studio-admin', service: 's3.amazonaws.com', resource: 'studio-imports' },
]

export function TrailCompare() {
  const [selected, setSelected] = useState<number[]>([0])
  const [comparing, setComparing] = useState(false)
  return <Panel service="AWS CloudTrail" resource="us-east-1" title={comparing ? 'Compare events' : 'Event history'} icon={ListFilter} color="#a32867">
    {comparing ? <><div className="pair">{selected.map(index => {
      const event = trailEvents[index]
      return <div key={index} className="box stack"><h3>{event.name}</h3><dl><dt>Event time (UTC)</dt><dd>{event.time}</dd>
        <dt>User name</dt><dd>{event.user}</dd><dt>Event source</dt><dd>{event.service}</dd><dt>Resource name</dt><dd><code>{event.resource}</code></dd></dl></div>
    })}</div><div className="actions"><button onClick={() => setComparing(false)}>Back to history</button></div></> :
      <><div className="list">{trailEvents.map((event, index) => <label className="row record" key={event.name}>
        <input type="checkbox" aria-label={event.name} checked={selected.includes(index)} onChange={e => setSelected(e.target.checked ? [...selected, index] : selected.filter(i => i !== index))} />
        <span><strong>{event.name}</strong><br /><small>{event.user} · {event.time} UTC</small></span></label>)}</div>
        <div className="actions"><button disabled={selected.length < 2} onClick={() => setComparing(true)}>Compare events ({selected.length})</button></div></>}
  </Panel>
}

const spotSamples = [
  { type: 'm6i.large', prices: [[31, 31, 33, 32, 32, 29, 30], [36, 36, 35, 34, 35, 34, 33]] },
  { type: 'c6i.large', prices: [[25, 26, 26, 28, 27, 25, 25], [29, 30, 29, 31, 30, 30, 28]] },
]
const zones = ['us-east-1a', 'us-east-1b']

export function SpotHistory() {
  const [instance, setInstance] = useState(0)
  const [day, setDay] = useState(6)
  const prices = spotSamples[instance].prices
  const x = (index: number) => 3 + index * 49
  const y = (milli: number) => 96 - (milli - 20) * 4
  return <Panel service="Amazon EC2" resource="Spot Requests" title="Pricing history" icon={Activity} color="#ba5000">
    <Field label="Instance type"><select value={instance} onChange={e => setInstance(Number(e.target.value))}>
      {spotSamples.map((p, i) => <option value={i} key={p.type}>{p.type}</option>)}</select></Field>
    <figure className="box"><figcaption><strong>Linux/UNIX</strong> · USD per hour</figcaption>
      <div className="plot"><div className="price-axis" aria-hidden="true">{[24, 30, 36].map(value =>
        <small key={value} style={{ top: y(value) }}>{(value / 1000).toFixed(3)}</small>)}</div>
      <svg className="price-chart" viewBox="0 0 300 112" preserveAspectRatio="none" role="img" aria-label="Seven days of sample Spot prices by Availability Zone">
        {[24, 30, 36].map(v => <line key={v} x1="0" x2="300" y1={y(v)} y2={y(v)} stroke="var(--line)" strokeDasharray="2 4" />)}
        <line x1={x(day)} x2={x(day)} y1="10" y2="99" stroke="var(--muted)" />
        {prices.map((series, zone) => <g key={zone} stroke={zone ? 'var(--purple)' : 'var(--blue)'}>
          <path fill="none" strokeWidth="2.5" d={series.map((v, i) => i === 0 ? 'M' + x(i) + ' ' + y(v) : 'H' + x(i) + 'V' + y(v)).join(' ')} />
          <circle cx={x(day)} cy={y(series[day])} r="3" fill="var(--paper)" strokeWidth="2" /></g>)}</svg></div>
      <Field label={'Dec ' + (day + 1) + ', 2026'}><input type="range" min={0} max={6} value={day} aria-label="Price history day" aria-valuetext={'December ' + (day + 1)} onChange={e => setDay(Number(e.target.value))} /></Field></figure>
    <div className="pair" aria-live="polite">{zones.map((zone, i) => <div key={zone}><small>{zone}</small><div className="metric" style={{ color: i ? 'var(--purple)' : 'var(--blue)' }}>${(prices[i][day] / 1000).toFixed(3)}</div></div>)}</div>
  </Panel>
}

export function BudgetThreshold() {
  const [basis, setBasis] = useState('Actual')
  const [amount, setAmount] = useState('80')
  const [unit, setUnit] = useState('%')
  const [saved, setSaved] = useState('')
  const budget = 1000
  const spend = basis === 'Actual' ? 720 : 1120
  const threshold = Number(amount) * (unit === '%' ? budget / 100 : 1)
  const valid = amount.trim() !== '' && Number.isFinite(threshold) && threshold > 0
  const scale = Math.max(budget, spend, valid ? threshold : 0) * 1.05
  const rule = basis + ' spend > $' + threshold.toLocaleString('en-US', { maximumFractionDigits: 4 })
  const comparison = spend === threshold ? 'At threshold' : spend > threshold ? 'Threshold exceeded' : 'Below threshold'
  function changeUnit(value: string) {
    if (valid) setAmount(String(Number((value === '%' ? threshold / budget * 100 : threshold).toFixed(4))))
    setUnit(value)
  }
  return <Panel service="AWS Budgets" resource="Studio monthly" title="Alert threshold" icon={DollarSign} color="#447820">
    <div className="row apart"><strong>Monthly budget</strong><span className="metric">$1,000</span></div>
    <div className="pair"><Field label="Trigger"><select value={basis} onChange={e => setBasis(e.target.value)}><option>Actual</option><option>Forecasted</option></select></Field>
      <Field label="Threshold type"><select value={unit} onChange={e => changeUnit(e.target.value)}><option value="%">% of budget</option><option value="$">Absolute value</option></select></Field></div>
    <Field label={'Threshold (' + unit + ')'}><input type="number" min="0" step="any" value={amount} onChange={e => setAmount(e.target.value)} /></Field>
    <div className="box stack"><strong>{basis} spend · ${spend.toLocaleString('en-US')}</strong><div className="track" aria-hidden="true">
      <b style={{ width: spend / scale * 100 + '%' }} />{valid && <i style={{ left: threshold / scale * 100 + '%' }} />}</div>
      <output>{valid ? rule + ' · ' + comparison : 'Enter a positive threshold.'}</output></div>
    <div className="actions"><button className="primary" disabled={!valid || saved === rule} onClick={() => setSaved(rule)}>Save alert</button></div>
    {saved && <p className="ok" role="status">Saved alert · {saved}</p>}
  </Panel>
}

const cityOrders = [
  { region: 'West', cities: [{ name: 'Seattle', orders: 146 }, { name: 'Portland', orders: 94 }] },
  { region: 'East', cities: [{ name: 'Boston', orders: 106 }, { name: 'New York', orders: 83 }] },
  { region: 'Central', cities: [{ name: 'Chicago', orders: 87 }, { name: 'Austin', orders: 55 }] },
]

export function QuickSightDrill() {
  const [region, setRegion] = useState<number | null>(null)
  const [selection, setSelection] = useState<number | null>(null)
  const bars = region === null ? cityOrders.map(r => ({ name: r.region, orders: r.cities.reduce((n, c) => n + c.orders, 0) })) : cityOrders[region].cities
  const max = Math.max(...bars.map(bar => bar.orders))
  return <Panel service="Amazon QuickSight" resource="Order analysis" title="Orders by geography" icon={BarChart3} color="#165a99">
    <div className="row apart"><strong>{region === null ? 'Region' : cityOrders[region].region + ' / City'}</strong>
      {region !== null && <button onClick={() => { setSelection(region); setRegion(null) }}>Drill up to Region</button>}</div>
    <div className="list bars">{bars.map((bar, i) => <button className="flat" key={bar.name} aria-pressed={selection === i}
      onClick={() => setSelection(i)}><span>{bar.name}</span><i style={{ width: bar.orders / max * 100 + '%' }} /><b>{bar.orders}</b></button>)}</div>
    {selection !== null && <div className="box row apart"><output>{bars[selection].name} · {bars[selection].orders} orders</output>
      {region === null && <button onClick={() => { setRegion(selection); setSelection(null) }}>Drill down to City</button>}</div>}
  </Panel>
}

const frameRate = 24
const totalFrames = 30 * frameRate
const lastFrame = totalFrames - 1
function timecode(frame: number) {
  return '00:00:' + String(Math.floor(frame / frameRate)).padStart(2, '0') + ':' + String(frame % frameRate).padStart(2, '0')
}

export function InputClips() {
  const [start, setStart] = useState(48)
  const [end, setEnd] = useState(215)
  const [clips, setClips] = useState<{ start: number; end: number }[]>([])
  const minimum = clips.length ? clips[clips.length - 1].end + 1 : 0
  const full = minimum > lastFrame
  function add() {
    setClips([...clips, { start, end }])
    const next = Math.min(end + 1, lastFrame)
    setStart(next)
    setEnd(Math.min(next + frameRate - 1, lastFrame))
  }
  return <Panel service="AWS Elemental MediaConvert" resource="Input 1" title="Input clips" icon={Film} color="#b14242">
    <div className="row apart"><strong>harbor.mov</strong><small>00:00:30:00 · 24 fps</small></div>
    <div className="clip" aria-hidden="true">{clips.map(c => <i key={c.start} style={{ left: c.start / totalFrames * 100 + '%', width: (c.end - c.start + 1) / totalFrames * 100 + '%' }} />)}
      {!full && <i style={{ left: start / totalFrames * 100 + '%', width: (end - start + 1) / totalFrames * 100 + '%', background: 'var(--blue)' }} />}</div>
    {!full && <><div className="pair"><Field label={'Start · ' + timecode(start)}><input aria-label="Start frame" aria-valuetext={timecode(start)} type="range" min={minimum} max={end} value={start} onChange={e => setStart(Number(e.target.value))} /></Field>
      <Field label={'End · ' + timecode(end)}><input aria-label="End frame" aria-valuetext={timecode(end)} type="range" min={start} max={lastFrame} value={end} onChange={e => setEnd(Number(e.target.value))} /></Field></div>
      <div className="row apart"><output>{end - start + 1} frames selected</output><button onClick={add}>Add input clip</button></div></>}
    {clips.length > 0 && <div className="box stack"><h3>Input clips ({clips.length})</h3>{clips.map((c, i) => <code key={c.start}>{i + 1}. {timecode(c.start)} – {timecode(c.end)}</code>)}
      <div className="row apart"><strong>Duration · {timecode(clips.reduce((n, c) => n + c.end - c.start + 1, 0))}</strong>
        <button onClick={() => { const c = clips[clips.length - 1]; setClips(clips.slice(0, -1)); setStart(c.start); setEnd(c.end) }}>Remove last clip</button></div></div>}
  </Panel>
}
