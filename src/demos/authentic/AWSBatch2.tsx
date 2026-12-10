import { useId, useState, type ReactNode } from 'react'
import { Activity, ArrowDown, Box, Boxes, CheckCircle2, ChevronRight, CircleAlert, CircleDot, Database, FileJson, GitFork, HardDrive, Layers, Package, TrendingUp, Workflow, type LucideIcon } from 'lucide-react'

const consoleStyles = `
.aws-console { color-scheme:light; --ink:light-dark(#16191f,#f2f8fd); --hint:light-dark(#414d5c,#b7c3cf); --blue:light-dark(#0972d3,#89bdee); --surface:light-dark(#fff,#192534); --wash:light-dark(#f6f8fa,#1f2d3d); --line:light-dark(#c6c6cd,#526575); --selected:light-dark(#f1f8ff,#162f48); --ok:light-dark(#037f0c,#66d571); --error:light-dark(#b12704,#ff9a8b); color:var(--ink); background:var(--surface); border:1px solid var(--line); border-radius:16px; box-shadow:0 1px 4px #001c3614; width:100%; min-width:0; container-type:inline-size; overflow-wrap:anywhere; text-align:start; font:400 14px/1.45 "Amazon Ember","Helvetica Neue",Arial,sans-serif; }
.dark .aws-console,[data-theme=dark] .aws-console { color-scheme:dark }
.aws-console *, .aws-console *::before,.aws-console *::after {box-sizing:border-box}
.aws-console :where(h2,h3,p,dl,dd,pre,ol,figure) {margin:0}
.aws-console header {display:flex;align-items:center;gap:12px;padding:16px clamp(14px,4cqi,24px);border-bottom:1px solid var(--line)}
.aws-console .service-mark {width:36px;height:36px;border-radius:4px;display:grid;place-content:center;color:white;flex:none}
.aws-console h2 {font-size:20px;line-height:1.25;letter-spacing:-.025em;font-weight:700}
.aws-console h3,.aws-console dt {font-size:14px;font-weight:700}
.aws-console .context,.aws-console small {color:var(--hint);font-size:12px}
.aws-console .context {display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:2px}
.aws-console .body {padding:clamp(14px,4cqi,24px);display:grid;gap:16px;min-width:0}
.aws-console .row {display:flex;gap:8px 12px;align-items:center;flex-wrap:wrap}
.aws-console .apart {justify-content:space-between}
.aws-console .grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(135px,100%),1fr));gap:12px}
.aws-console label.field {display:grid;align-content:start;gap:4px;min-width:0;font-weight:700}
.aws-console :where(input,textarea,select,button) {font:inherit;color:inherit}
.aws-console :where(select,input:not([type=radio],[type=checkbox]),textarea) {width:100%;min-width:0;border:1px solid var(--hint);border-radius:6px;padding:6px 9px;background:var(--surface);font-weight:400}
.aws-console :where(button,select,input[type=radio],summary) {cursor:pointer}
.aws-console button {border:2px solid var(--blue);border-radius:20px;background:var(--surface);color:var(--blue);font-weight:700;min-height:32px;padding:4px 16px}
.aws-console button:hover:not(:disabled) {background:var(--selected)}
.aws-console button.primary {background:#ff9900;border-color:#ff9900;color:#16191f}
.aws-console button.primary:hover:not(:disabled) {background:#ec8c00}
.aws-console button:disabled {opacity:.45;cursor:default}
.aws-console :focus-visible {outline:2px solid var(--blue);outline-offset:3px}
.aws-console .data {display:grid;gap:8px;background:var(--wash);border-radius:8px;padding:12px}
.aws-console pre,.aws-console textarea,.aws-console code {font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace}
.aws-console pre {white-space:pre-wrap;overflow-wrap:anywhere}
.aws-console textarea {resize:vertical}
.aws-console .ok,.aws-console .error,.aws-console .pending {display:inline-flex;gap:5px;align-items:center;font-weight:600}
.aws-console .ok {color:var(--ok)}.aws-console .error {color:var(--error)}.aws-console .pending {color:var(--blue)}
.aws-console .modes {display:flex;gap:16px;border-bottom:1px solid var(--line)}
.aws-console .modes button {border:0;border-bottom:3px solid transparent;padding:5px 3px 8px;border-radius:0;background:transparent;color:var(--hint)}
.aws-console .modes button[aria-pressed=true] {color:var(--blue);border-color:var(--blue)}
.aws-console table {border-collapse:collapse;width:100%;font-size:13px}
.aws-console th,.aws-console td {padding:8px 5px;text-align:start;vertical-align:middle;border-bottom:1px solid var(--line)}
.aws-console th {background:var(--wash);color:var(--hint);font-weight:700}
.aws-console tr:last-child td {border-bottom:0}
.aws-console tr.chosen {background:var(--selected)}
.aws-console .link {padding:2px 0;border:0;border-radius:2px;background:transparent;text-align:start;text-decoration:underline;text-underline-offset:2px}
.aws-console .figure {background:var(--wash);padding:12px;border-radius:8px}
.aws-console .metric {font-size:26px;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.aws-console .bars {height:106px;display:flex;align-items:stretch;justify-content:space-around;border-bottom:1px solid var(--line);background:repeating-linear-gradient(to top,transparent 0 calc(50% - 1px),var(--line) 50%)}
.aws-console .bars button {display:flex;flex-direction:column-reverse;justify-content:flex-start;width:11%;padding:0;border:0;border-radius:0;background:transparent}
.aws-console .bars button[aria-pressed=true] {outline:2px solid var(--blue);outline-offset:2px}
.aws-console .bars span {display:block;width:100%}
.aws-console .flow {display:grid;justify-items:center;gap:2px;background-color:var(--wash);background-image:radial-gradient(var(--line) .8px,transparent .8px);background-size:9px 9px;border-radius:8px;padding:14px}
.aws-console .flow button {border:1px solid var(--ok);border-left-width:5px;border-radius:4px;color:var(--ink);width:min(100%,200px);text-align:left;display:flex;align-items:center;gap:9px}
.aws-console .flow button[aria-pressed=true]{outline:2px solid var(--blue);outline-offset:1px}
.aws-console .terminal {font-size:12px;background:var(--surface);border:1px solid var(--line);border-radius:15px;padding:2px 12px}
.aws-console .capacity {display:flex;align-items:center;height:12px;border-radius:8px;background:var(--line);overflow:hidden}
.aws-console .capacity span {height:100%;background:var(--blue)}
.aws-console summary {color:var(--blue);font-weight:700}
.aws-console input[type=radio] {accent-color:var(--blue)}
@media(pointer:coarse){.aws-console :where(button,select,input:not([type=radio],[type=checkbox])) {min-height:44px}}
`

function ConsolePanel({ service, resource, title, icon: Icon, color, children }: {
  service: string; resource?: string; title: string; icon: LucideIcon; color: string; children: ReactNode
}) {
  return <section className="aws-console w-full" lang="en" aria-label={title}>
    <style href="aws-console-batch-two" precedence="study-family">{consoleStyles}</style>
    <header><span className="service-mark" style={{ backgroundColor: color }}><Icon size={23} aria-hidden="true" /></span>
      <div><div className="context">{service}{resource && <><ChevronRight size={12} />{resource}</>}</div><h2>{title}</h2></div>
    </header><div className="body">{children}</div>
  </section>
}

function Modes({ values, current, change, label }: { values: string[]; current: string; change: (value: string) => void; label: string }) {
  return <div className="modes" role="group" aria-label={label}>{values.map(value =>
    <button key={value} aria-pressed={current === value} onClick={() => change(value)}>{value}</button>)}</div>
}

const objectVersions = [
  { id: 'X9q7cV30', time: '14:32 UTC', content: '{"edition":3,"palette":"indigo"}' },
  { id: 'W2k5bA18', time: '11:08 UTC', content: '{"edition":2,"palette":"ochre"}' },
  { id: 'P4m1dZ62', time: '09:16 UTC', content: '{"edition":1,"palette":"chalk"}' },
]

export function AwsObjectVersions() {
  const [selected, setSelected] = useState(0)
  const group = useId()
  const item = objectVersions[selected]
  return <ConsolePanel service="Amazon S3" resource="studio-assets" title="manifest.json" color="#3f7d13" icon={Package}>
    <div className="row apart"><h3>Versions ({objectVersions.length})</h3><small>December 8, 2026</small></div>
    <table><thead><tr><th>Version ID</th><th>Last modified</th></tr></thead><tbody>{objectVersions.map((version, index) =>
      <tr key={version.id} className={selected === index ? 'chosen' : ''}><td><label><input type="radio" name={group} aria-label={version.id} checked={selected === index} onChange={() => setSelected(index)} /> <code>{version.id}</code></label> {index === 0 && <small>Current</small>}</td><td>{version.time}</td></tr>)}</tbody></table>
    <div className="data"><h3>Object preview</h3><pre>{JSON.stringify(JSON.parse(item.content), null, 2)}</pre></div>
    <div><a className="link" style={{ color:'var(--blue)', textDecoration:'underline' }} download="manifest.json" href={'data:application/json;charset=utf-8,' + encodeURIComponent(item.content)}>Download selected version</a></div>
  </ConsolePanel>
}

export function AwsLambdaTest() {
  const [eventJson, setEventJson] = useState('{\n  "width": 640,\n  "height": 360\n}')
  const [result, setResult] = useState<{ success: boolean; text: string } | null>(null)
  function invoke() {
    try {
      const event = JSON.parse(eventJson)
      const dimensions = [event?.width, event?.height]
      if (!dimensions.every(n => Number.isSafeInteger(n) && n > 0) || !Number.isSafeInteger(event.width * event.height)) {
        setResult({ success: false, text: 'Use positive integer dimensions with a safe integer pixel count.' })
        return
      }
      setResult({ success: true, text: JSON.stringify({ pixels: event.width * event.height }, null, 2) })
    } catch {
      setResult({ success: false, text: 'Invalid event JSON. Check quotes, commas and braces.' })
    }
  }
  return <ConsolePanel service="AWS Lambda" resource="Functions" title="image-dimensions" icon={FileJson} color="#c45b09">
    <label className="field">Event JSON<textarea rows={5} spellCheck={false} value={eventJson} onChange={e => { setEventJson(e.target.value); setResult(null) }} /></label>
    <div className="row apart"><small>Test event · thumbnail</small><button className="primary" onClick={invoke}>Test</button></div>
    {result && <div className="data" role="status"><strong className={result.success ? 'ok' : 'error'}>{result.success ? <CheckCircle2 size={16} /> : <CircleAlert size={16} />}Execution {result.success ? 'succeeded' : 'failed'}</strong><pre>{result.text}</pre></div>}
  </ConsolePanel>
}

const stackEvents = [
  { time: '10:04:31', resource: 'studio-api', state: 'ROLLBACK_COMPLETE', reason: 'Stack rollback finished.' },
  { time: '10:04:15', resource: 'AssetsBucket', state: 'DELETE_COMPLETE', reason: 'Resource removed during rollback.' },
  { time: '10:04:02', resource: 'studio-api', state: 'ROLLBACK_IN_PROGRESS', reason: 'Creation of PublishRole failed.' },
  { time: '10:04:01', resource: 'PublishRole', state: 'CREATE_FAILED', reason: 'A role named studio-publish already exists.' },
  { time: '10:03:44', resource: 'AssetsBucket', state: 'CREATE_COMPLETE', reason: 'Bucket creation succeeded.' },
]

export function AwsStackEvents() {
  const [failedOnly, setFailedOnly] = useState(false)
  const [expanded, setExpanded] = useState('')
  const events = stackEvents.filter(event => !failedOnly || event.state.endsWith('FAILED'))
  return <ConsolePanel service="CloudFormation" resource="studio-api" title="Stack events" icon={Layers} color="#a52c69">
    <div className="row apart"><h3>Events ({events.length})</h3><label><input type="checkbox" checked={failedOnly} onChange={e => setFailedOnly(e.target.checked)} /> Failures only</label></div>
    <div>{events.map(event => <div key={event.time} style={{ paddingBlock:8, borderBottom:'1px solid var(--line)' }}>
      <div className="row apart"><button className="link" aria-expanded={expanded === event.time} onClick={() => setExpanded(expanded === event.time ? '' : event.time)}>{event.resource}</button><small>{event.time} UTC</small></div>
      <div className={event.state.endsWith('FAILED') ? 'error' : event.state.endsWith('PROGRESS') ? 'pending' : 'ok'}>{event.state.endsWith('FAILED') ? <CircleAlert size={14} /> : event.state.endsWith('PROGRESS') ? <CircleDot size={14} /> : <CheckCircle2 size={14} />}<code>{event.state}</code></div>
      {expanded === event.time && <div className="data"><strong>Status reason</strong>{event.reason}</div>}
    </div>)}</div>
  </ConsolePanel>
}

const archiveItems = [
  { collection: 'field', key: 'print#01', stock: 18 }, { collection: 'field', key: 'print#02', stock: 12 },
  { collection: 'field', key: 'proof#01', stock: 4 }, { collection: 'river', key: 'print#03', stock: 9 },
]

export function AwsDynamoExplorer() {
  const [mode, setMode] = useState('Scan')
  const [partition, setPartition] = useState('field')
  const [prefix, setPrefix] = useState('print#')
  const [items, setItems] = useState(archiveItems)
  const [opened, setOpened] = useState<(typeof archiveItems)[number] | null>(null)
  function run() {
    setOpened(null)
    setItems(mode === 'Scan' ? archiveItems : archiveItems.filter(item => item.collection === partition && item.key.startsWith(prefix)))
  }
  return <ConsolePanel service="DynamoDB" resource="Editions" title="Explore table items" icon={Database} color="#4053b9">
    <Modes label="Read operation" values={['Scan','Query']} current={mode} change={setMode} />
    {mode === 'Query' && <div className="grid"><label className="field">Partition key · collection<input value={partition} onChange={e => setPartition(e.target.value)} /></label>
      <label className="field">Sort key begins with<input value={prefix} onChange={e => setPrefix(e.target.value)} /></label></div>}
    <div className="row apart"><h3>Items returned ({items.length})</h3><button className="primary" disabled={mode === 'Query' && !partition} onClick={run}>Run</button></div>
    <table><thead><tr><th>collection</th><th>key</th><th>stock</th></tr></thead><tbody>{items.map(item => <tr key={item.collection+item.key}><td>{item.collection}</td><td><button className="link" onClick={() => setOpened(item)}>{item.key}</button></td><td>{item.stock}</td></tr>)}</tbody></table>
    {!items.length && <p role="status">No matching items. Change the key condition and run again.</p>}
    {opened && <div className="data"><div className="row apart"><strong>DynamoDB JSON</strong><button onClick={() => setOpened(null)}>Close</button></div><pre>{JSON.stringify({ collection:{ S:opened.collection }, key:{ S:opened.key }, stock:{ N:String(opened.stock) } },null,2)}</pre></div>}
  </ConsolePanel>
}

const costServices = [
  { name:'Amazon EC2', color:'#2ea597', daily:[14,18,16,24,22,19,17] },
  { name:'Amazon RDS', color:'#688ae8', daily:[9,9,11,11,11,12,12] },
  { name:'Amazon S3', color:'#a879da', daily:[4,5,5,6,5,7,6] },
]

export function AwsCostExplorer() {
  const [service, setService] = useState('All services')
  const [day, setDay] = useState(3)
  const services = costServices.filter(item => service === 'All services' || service === item.name)
  const totals = costServices[0].daily.map((_, i) => services.reduce((sum, item) => sum + item.daily[i], 0))
  const maximum = Math.ceil(Math.max(...totals) / 10) * 10
  return <ConsolePanel service="Billing and Cost Management" title="Cost Explorer" icon={TrendingUp} color="#217052">
    <div className="grid"><div><small>Total cost · Dec 1–7</small><div className="metric">${totals.reduce((a,b) => a+b,0).toFixed(2)}</div></div>
      <label className="field">Service<select value={service} onChange={e => setService(e.target.value)}>{['All services', ...costServices.map(item => item.name)].map(name => <option key={name}>{name}</option>)}</select></label></div>
    <figure className="figure"><small>Cost (USD) · {maximum}</small>
      <div className="bars">{totals.map((total,i) => <button key={i} aria-label={'Dec ' + (i+1) + ', $' + total} aria-pressed={i === day} onClick={() => setDay(i)}>
        {services.map(item => <span key={item.name} style={{height:item.daily[i]/maximum*100+'%',background:item.color}} />)}</button>)}</div>
      <figcaption className="row apart"><small>Dec 1</small><small>Dec 7</small></figcaption></figure>
    <div className="data" aria-live="polite"><div className="row apart"><h3>December {day+1}</h3><strong>${totals[day].toFixed(2)}</strong></div>
      {services.map(item => <div className="row apart" key={item.name}><span><span style={{ color:item.color }}>■</span> {item.name}</span><span>${item.daily[day].toFixed(2)}</span></div>)}</div>
  </ConsolePanel>
}

const cpuSamples = [31,36,29,39,43,42,53,48,59,71,86,79]

export function AwsMetricAlarm() {
  const [threshold, setThreshold] = useState(75)
  const [required, setRequired] = useState(2)
  const breachCount = cpuSamples.slice(-3).filter(value => value > threshold).length
  const alarm = breachCount >= required
  const x = (i: number) => 6 + i * 288 / (cpuSamples.length-1)
  const y = (v: number) => 107 - v
  return <ConsolePanel service="CloudWatch" resource="Alarms" title="CPUUtilization" icon={Activity} color="#a82960">
    <div className="row apart"><small>Average · 5 minutes</small><strong className={alarm ? 'error' : 'ok'} role="status">{alarm ? <CircleAlert size={16} /> : <CheckCircle2 size={16} />}{alarm ? 'In alarm' : 'OK'}</strong></div>
    <figure className="figure"><svg style={{width:'100%',height:'auto',display:'block'}} viewBox="0 0 300 116" role="img" aria-label={'CPU usage with threshold at ' + threshold + ' percent. Last three samples: 71, 86, 79.'}>
      {[0,50,100].map(v => <line key={v} x1="0" x2="300" y1={y(v)} y2={y(v)} stroke="var(--line)" strokeWidth=".6" />)}
      <rect x={x(9)-8} y="5" width={300-x(9)+8} height="102" fill="var(--blue)" opacity=".08" />
      <polyline points={cpuSamples.map((v,i) => x(i)+','+y(v)).join(' ')} fill="none" stroke="var(--blue)" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="0" x2="300" y1={y(threshold)} y2={y(threshold)} stroke="var(--error)" strokeWidth="1.6" strokeDasharray="5 3" />
      {cpuSamples.slice(-3).map((v,i) => <circle key={i} cx={x(i+9)} cy={y(v)} r="3.5" fill={v > threshold ? 'var(--error)' : 'var(--blue)'} />)}
    </svg><figcaption className="row apart"><small>09:00 UTC</small><small>09:55 UTC</small></figcaption></figure>
    <label className="field">Greater than {threshold}%<input type="range" min="0" max="100" value={threshold} onChange={e => setThreshold(Number(e.target.value))} /></label>
    <div className="grid"><label className="field">Datapoints to alarm<select value={required} onChange={e => setRequired(Number(e.target.value))}>{[1,2,3].map(n => <option key={n} value={n}>{n} out of 3</option>)}</select></label>
      <div className="data"><small>Breaching datapoints</small><strong>{breachCount} of 3</strong></div></div>
  </ConsolePanel>
}

const runStates = [
  { name:'Validate order', icon:FileJson, duration:'42 ms', input:{ order:814, units:3 }, output:{ order:814, units:3, valid:true } },
  { name:'Reserve stock', icon:Box, duration:'186 ms', input:{ order:814, units:3, valid:true }, output:{ order:814, reserved:3 } },
  { name:'Send receipt', icon:Package, duration:'74 ms', input:{ order:814, reserved:3 }, output:{ order:814, receipt:'sent' } },
]

export function AwsExecutionGraph() {
  const [state, setState] = useState(0)
  const [view, setView] = useState('Output')
  const node = runStates[state]
  return <ConsolePanel service="Step Functions" resource="order-814" title="Execution details" icon={Workflow} color="#a72c68">
    <div className="grid"><div className="flow"><span className="terminal">Start</span>
      {runStates.map(({ name, icon:Icon },i) => <div key={name} style={{display:'grid',justifyItems:'center',width:'100%'}}><ArrowDown size={16} /><button aria-pressed={i === state} onClick={() => setState(i)}><Icon size={16} />{name}</button></div>)}
      <ArrowDown size={16} /><span className="terminal">End</span></div>
      <div className="data" style={{alignContent:'start'}}><h3>{node.name}</h3><span className="ok"><CheckCircle2 size={14} />Succeeded</span><small>Duration · {node.duration}</small>
        <Modes label="State data" values={['Input','Output']} current={view} change={setView} /><pre>{JSON.stringify(view === 'Input' ? node.input : node.output,null,2)}</pre></div></div>
  </ConsolePanel>
}

const taskRevisions = [
  { revision:8, cpu:'1024', memory:'2048', image:'studio/render:2.4.0' },
  { revision:7, cpu:'512', memory:'1024', image:'studio/render:2.3.1' },
  { revision:6, cpu:'512', memory:'1024', image:'studio/render:2.3.0' },
]

export function AwsTaskDefinition() {
  const [revision, setRevision] = useState(8)
  const [view, setView] = useState('Containers')
  const task = taskRevisions.find(item => item.revision === revision)!
  const definition = { family:'studio-render', revision, cpu:task.cpu, memory:task.memory, networkMode:'awsvpc', requiresCompatibilities:['FARGATE'], containerDefinitions:[{ name:'renderer', image:task.image, essential:true }] }
  return <ConsolePanel service="Amazon ECS" resource="Task definitions" title={'studio-render:' + revision} icon={Boxes} color="#ba5b11">
    <div className="grid"><label className="field">Revision<select value={revision} onChange={e => setRevision(Number(e.target.value))}>{taskRevisions.map(item => <option key={item.revision} value={item.revision}>Revision {item.revision}</option>)}</select></label>
      <div className="data"><small>Launch type</small><strong>AWS Fargate</strong></div></div>
    <Modes label="Task definition view" values={['Containers','JSON']} current={view} change={setView} />
    {view === 'Containers' ? <div className="data"><div className="row"><Box size={18} /><h3>renderer</h3></div><code>{task.image}</code>
      <dl className="grid"><div><dt>Task CPU</dt><dd>{Number(task.cpu)/1024} vCPU</dd></div><div><dt>Task memory</dt><dd>{Number(task.memory)/1024} GiB</dd></div></dl></div>
      : <pre className="data">{JSON.stringify(definition,null,2)}</pre>}
  </ConsolePanel>
}

export function AwsVolumeSize() {
  const [size, setSize] = useState(80)
  const [draft, setDraft] = useState('100')
  const [review, setReview] = useState(false)
  const [message, setMessage] = useState('')
  const value = Number(draft)
  const valid = Number.isInteger(value) && value > size && value <= 65536
  return <ConsolePanel service="Amazon EBS" resource="Volumes" title="Modify volume" icon={HardDrive} color="#3f7d13">
    <div className="data"><div className="row"><HardDrive size={19} /><strong>studio-cache</strong></div><code>vol-0a28b71e53d16c924</code>
      <div className="row apart"><span>General Purpose SSD (gp3)</span><strong>{size} GiB</strong></div></div>
    {size === 65536 ? <p className="ok" role="status">Maximum volume size reached.</p> : review ? <><div><h3>Confirm volume modification</h3><p>Increase this volume from {size} GiB to {value} GiB. Volume size can only increase.</p></div>
      <div className="row"><button onClick={() => setReview(false)}>Cancel</button><button className="primary" onClick={() => { setSize(value); setReview(false); setMessage('Volume size updated to ' + value + ' GiB.') }}>Confirm modification</button></div></>
      : <><label className="field">New size (GiB)<input type="number" min={size+1} max="65536" value={draft} onChange={e => { setDraft(e.target.value); setMessage('') }} /></label>
        {message ? <p className="ok" role="status"><CheckCircle2 size={16}/>{message}</p> : !valid && <p className="error">Enter a whole number above {size}, up to 65536 GiB.</p>}
        <div><button className="primary" disabled={!valid} onClick={() => setReview(true)}>Modify</button></div></>}
  </ConsolePanel>
}

export function AwsGroupCapacity() {
  const [saved, setSaved] = useState({ min:2, desired:4, max:8 })
  const [draft, setDraft] = useState({ min:'2', desired:'4', max:'8' })
  const [editing, setEditing] = useState(false)
  const values = { min:Number(draft.min), desired:Number(draft.desired), max:Number(draft.max) }
  const valid = Object.values(draft).every(v => v !== '') && Object.values(values).every(n => Number.isSafeInteger(n) && n >= 0) && values.min <= values.desired && values.desired <= values.max
  return <ConsolePanel service="EC2 Auto Scaling" resource="studio-workers" title="Group size" icon={GitFork} color="#bf5806">
    <div className="figure"><small>Desired capacity</small><div className="metric">{saved.desired} instances</div>
      <div className="capacity"><span style={{width:(saved.max ? 100*saved.desired/saved.max : 0)+'%'}} /></div>
      <div className="row apart"><small>Minimum · {saved.min}</small><small>Maximum · {saved.max}</small></div></div>
    {editing ? <><div className="grid">{(['min','desired','max'] as const).map((key,i) => <label className="field" key={key}>{['Minimum','Desired','Maximum'][i]} capacity
      <input type="number" min="0" value={draft[key]} onChange={e => setDraft({...draft,[key]:e.target.value})} /></label>)}</div>
      {!valid && <p className="error">Use whole, nonnegative capacities with minimum ≤ desired ≤ maximum.</p>}
      <div className="row"><button onClick={() => setEditing(false)}>Cancel</button><button className="primary" disabled={!valid} onClick={() => { setSaved(values); setEditing(false) }}>Update</button></div></>
      : <div><button onClick={() => { setDraft({min:String(saved.min),desired:String(saved.desired),max:String(saved.max)}); setEditing(true) }}>Edit group size</button></div>}
  </ConsolePanel>
}
