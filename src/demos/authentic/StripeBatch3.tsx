import { useId, useState, type ReactNode } from 'react'
import {
  BookOpen, CalendarDays, ChartColumn, Check, ChevronRight, CircleDollarSign,
  FileMinus2, FileText, Landmark, Link2, Package, ReceiptText, RotateCw, Search, Truck, Wallet,
} from 'lucide-react'

const usd = (cents: number) => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const stripeCSS = `
.sp-dash {
  color-scheme: light;
  --ink: light-dark(#0a2540,#e9eff8); --muted: light-dark(#52647a,#aebbd0);
  --paper: light-dark(#fff,#172132); --wash: light-dark(#f6f8fa,#202d40);
  --line: light-dark(#d8dee6,#3b495d); --brand: light-dark(#5346c9,#bcb5ff);
  --tint: light-dark(#f0edff,#343052); --good: light-dark(#096144,#98e5c5);
  --mint: light-dark(#dcf5e9,#193e34);
  container-type:inline-size; width:100%; min-width:0; text-align:start; color:var(--ink);
  background:var(--paper); border:1px solid var(--line); border-radius:10px;
  box-shadow:0 2px 6px #0a25400c; font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  font-variant-numeric:tabular-nums;
}
.dark .sp-dash,[data-theme=dark] .sp-dash {color-scheme:dark}
.sp-dash * {box-sizing:border-box}
.sp-dash .sp-body {display:grid;gap:16px;padding:clamp(15px,4cqi,25px);min-width:0}
.sp-dash h3,.sp-dash p,.sp-dash figure,.sp-dash dl,.sp-dash dd {margin:0}
.sp-dash h3 {font-size:clamp(21px,5.5cqi,27px);line-height:1.15;letter-spacing:-.04em;font-weight:650}
.sp-dash .crumb,.sp-dash .group,.sp-dash .line,.sp-dash .action {display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.sp-dash .crumb,.sp-dash small {font-size:12px;color:var(--muted)}
.sp-dash .crumb {margin-bottom:7px;font-weight:550}
.sp-dash .crumb svg:first-child {color:var(--brand)}
.sp-dash .line {justify-content:space-between}
.sp-dash .stack,.sp-dash .field {display:grid;gap:8px;min-width:0}
.sp-dash .field {font-weight:550}
.sp-dash .card {background:var(--wash);border-radius:7px;padding:14px}
.sp-dash .rule {padding-top:11px;border-top:1px solid var(--line)}
.sp-dash .amount {font-size:clamp(25px,7cqi,36px);font-weight:620;letter-spacing:-.05em;line-height:1.15}
.sp-dash .badge {display:inline-flex;align-items:center;gap:4px;border-radius:5px;padding:2px 7px;color:var(--brand);background:var(--tint);font-size:12px;font-weight:600}
.sp-dash .done {color:var(--good);background:var(--mint)}
.sp-dash .mark {display:inline-grid;place-items:center;width:35px;height:35px;border-radius:8px;background:var(--tint);color:var(--brand);flex:none}
.sp-dash :where(input,button,select) {font:inherit;color:inherit;accent-color:#635bff}
.sp-dash :where(button,select,input:not([type=checkbox],[type=radio])) {padding:6px 10px;border:1px solid var(--line);border-radius:6px;background:var(--paper);max-width:100%;min-width:0;min-height:35px}
.sp-dash :where(button,select,label.option) {cursor:pointer}
.sp-dash :where(button,select):hover:enabled {border-color:var(--brand)}
.sp-dash :focus-visible {outline:2px solid var(--brand);outline-offset:2px}
.sp-dash button:disabled {opacity:.5;cursor:default}
.sp-dash .primary {background:#5a50db;color:white;border-color:#5a50db;font-weight:600}
.sp-dash button[aria-pressed=true],.sp-dash .option:has(input:checked) {border-color:var(--brand);background:var(--tint);color:var(--brand)}
.sp-dash .options {display:grid;gap:7px;border:0;margin:0;padding:0;min-width:0}
.sp-dash .options legend {margin-bottom:7px;font-weight:600}
.sp-dash .option {display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid var(--line);border-radius:7px;min-width:0}
.sp-dash .option strong,.sp-dash .option small {display:block}
.sp-dash .option b {margin-left:auto}
.sp-dash code {font:12px ui-monospace,Menlo,monospace;overflow-wrap:anywhere}
.sp-dash .receipt {border:1px solid var(--line);border-top:3px solid #635bff;border-radius:4px 4px 8px 8px;padding:16px;box-shadow:0 2px 3px #0a254008}
.sp-dash .bank {display:flex;align-items:center;justify-content:center;gap:14px;padding:16px;background:var(--wash);border-radius:9px}
.sp-dash .bank .mark {width:46px;height:46px;border:1px solid var(--line);background:var(--paper);border-radius:12px}
.sp-dash .chart,.sp-dash .week {display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
.sp-dash .chart button {display:grid;align-content:end;gap:6px;height:99px;text-align:center;padding:4px 0;border-color:transparent}
.sp-dash .chart i {display:block;width:55%;margin:auto;background:#938cff;border-radius:3px 3px 0 0}
.sp-dash .chart button[aria-pressed=true] i {background:#635bff}
.sp-dash .week > span {display:grid;gap:4px;justify-items:center;padding:7px 0;border-radius:6px;background:var(--wash);font-size:12px}
.sp-dash .week > span[data-active=true] {background:var(--tint);color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand)}
.sp-dash .attempt {display:flex;align-items:center;gap:10px;position:relative;min-height:38px}
.sp-dash .attempt i {display:grid;place-items:center;width:24px;height:24px;border-radius:50%;font-style:normal;color:var(--brand);background:var(--tint);font-size:12px;z-index:1}
.sp-dash .attempt + .attempt:before {content:'';position:absolute;left:11px;bottom:50%;height:100%;border-left:1px solid var(--line)}
.sp-dash .result {text-align:start;display:grid;gap:3px;width:100%}
.sp-dash .book {display:grid;place-items:center;background:#fcdeba;color:#5c3829;border-left:4px solid #a85636;width:36px;height:44px;font:italic bold 19px Georgia,serif;border-radius:1px 4px 4px 1px}
.sp-dash .searchbox {display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:7px;padding-left:10px}
.sp-dash .searchbox input {border:0;flex:1}
@media(pointer:coarse){.sp-dash :where(button,select,input:not([type=checkbox],[type=radio]),.option){min-height:44px}}
`

function Surface({ area, title, icon, children }: { area: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="sp-dash w-full" aria-label={title}>
    <style href="stripe-dashboard-batch-three" precedence="default">{stripeCSS}</style>
    <div className="sp-body"><header><div className="crumb">{icon}{area}<ChevronRight size={12} /></div><h3>{title}</h3></header>{children}</div>
  </section>
}

function AmountRow({ label, cents }: { label: string; cents: number }) {
  return <div className="line"><span>{label}</span><strong>{usd(cents)}</strong></div>
}

export function QuoteConversion() {
  const [status, setStatus] = useState<'Draft' | 'Open' | 'Accepted'>('Draft')
  const [quantity, setQuantity] = useState(3)
  return <Surface area="Billing / Quotes" title="Studio print run" icon={<FileText size={16} />}>
    <div className="line"><span>Fieldwork Press</span><span className={'badge ' + (status === 'Accepted' ? 'done' : '')} role="status">{status}</span></div>
    <div className="receipt stack">
      <small>{status === 'Draft' ? 'Quote preview' : 'QT-FIELD-0001-1'}</small>
      <div className="line"><strong>Edition proof set</strong><label>Qty <select aria-label="Quote quantity" disabled={status !== 'Draft'} value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
        {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}</select></label></div>
      <small>{usd(4800)} per set</small><div className="rule"><AmountRow label="Quote total" cents={quantity * 4800} /></div>
    </div>
    {status === 'Draft' && <button className="primary" onClick={() => setStatus('Open')}>Finalize quote</button>}
    {status === 'Open' && <button className="primary" onClick={() => setStatus('Accepted')}>Convert to invoice</button>}
    {status === 'Accepted' && <div className="line card"><span className="group"><ReceiptText size={16} /> Draft invoice</span><strong>{usd(quantity * 4800)}</strong></div>}
  </Surface>
}

export function CreditNote() {
  const [copies, setCopies] = useState(1)
  const [issued, setIssued] = useState(false)
  const credit = copies * 1800
  return <Surface area="Invoicing" title="Credit note" icon={<FileMinus2 size={16} />}>
    <div className="line"><code>Invoice FW-0048</code><span className={'badge ' + (issued ? 'done' : '')}>{issued ? 'Credit issued' : 'Open invoice'}</span></div>
    <div className="card stack"><div className="group"><span className="book" aria-hidden="true">F.</span><div><strong>Field Notes, issue 8</strong><p><small>6 copies × $18.00</small></p></div></div>
      <label className="line rule">Copies credited<select value={copies} disabled={issued} onChange={e => setCopies(Number(e.target.value))}>
        {[1,2,3,4,5,6].map(n => <option key={n}>{n}</option>)}</select></label></div>
    <div className="stack"><AmountRow label="Invoice total" cents={10800} /><AmountRow label="Credit amount" cents={-credit} />
      <div className="rule"><AmountRow label="Amount remaining" cents={10800-credit} /></div></div>
    {issued ? <div className="line" role="status"><code>CN-FW-0048-01</code><strong>{copies === 6 ? 'Invoice paid' : 'Invoice open'}</strong></div>
      : <button className="primary" onClick={() => setIssued(true)}>Issue {usd(credit)} credit note</button>}
  </Surface>
}

export function PortalCancellation() {
  const [stage, setStage] = useState<'active' | 'confirm' | 'ending'>('active')
  const [reason, setReason] = useState('')
  return <Surface area="Fieldwork Press / Billing portal" title={stage === 'confirm' ? 'Cancel subscription' : 'Your subscription'} icon={<BookOpen size={16} />}>
    <div className="group"><span className="mark"><BookOpen size={20} /></span><div><strong>Archive membership</strong><p><small>Monthly plan</small></p></div></div>
    <div><strong className="amount">$24.00</strong> <small>per month</small></div>
    <div className="line rule"><span>{stage === 'active' ? 'Next billing date' : 'Access through'}</span><strong>January 1, 2027</strong></div>
    {stage === 'confirm' ? <><label className="field">Cancellation reason (optional)<select value={reason} onChange={e=>setReason(e.target.value)}>
      <option value="">Select a reason</option><option>Too expensive</option><option>Unused</option><option>Other</option></select></label>
      <div className="action"><button onClick={()=>setStage('active')}>Go back</button><button className="primary" onClick={()=>setStage('ending')}>Confirm cancellation</button></div></>
      : stage === 'ending' ? <><p role="status" className="badge">Cancels January 1</p><button onClick={()=>{setReason('');setStage('active')}}>Renew subscription</button></>
      : <button onClick={()=>setStage('confirm')}>Cancel subscription</button>}
  </Surface>
}

export function PriceTaxBehavior() {
  const [inclusive, setInclusive] = useState(false)
  const [raw, setRaw] = useState('24.00')
  const valid = /^\d{1,7}(\.\d{1,2})?$/.test(raw) && Number(raw) > 0
  const cents = Math.round(Number(raw)*100)
  const net = inclusive ? Math.round(cents / 1.2) : cents
  const tax = inclusive ? cents - net : Math.round(net * .2)
  return <Surface area="Product catalog / Prices" title="Price tax behavior" icon={<CircleDollarSign size={16} />}>
    <label className="field">Unit price (USD)<input inputMode="decimal" value={raw} aria-invalid={!valid} onChange={e=>setRaw(e.target.value)} /></label>
    <fieldset className="options"><legend>Include tax in price</legend><div className="action">
      {[false,true].map(v=><button key={String(v)} aria-pressed={v===inclusive} onClick={()=>setInclusive(v)}>{v ? 'Inclusive' : 'Exclusive'}</button>)}</div></fieldset>
    {valid ? <div className="receipt stack"><small>Invoice preview</small><AmountRow label="Subtotal before tax" cents={net} />
      <AmountRow label="Sample tax · 20%" cents={tax} /><div className="rule"><AmountRow label="Customer pays" cents={net+tax} /></div></div>
      : <p role="status">Enter a positive USD price with up to two decimal places.</p>}
  </Surface>
}

const bankAccounts = ['Checking •• 6789','Savings •• 4321']

export function FinancialConnections() {
  const [accounts, setAccounts] = useState<string[]>([bankAccounts[0]])
  const [linked, setLinked] = useState(false)
  return <Surface area="Financial Connections" title={linked ? 'Accounts connected' : 'Select accounts'} icon={<Landmark size={16} />}>
    <div className="bank" aria-label="Test Bank connection to Fieldwork Press"><span className="mark"><Landmark /></span><Link2 size={18} /><span className="mark"><BookOpen /></span></div>
    {linked ? <div className="stack" role="status">{accounts.map(a=><div className="line" key={a}><strong>{a}</strong><span className="badge done"><Check size={12}/> Connected</span></div>)}</div>
      : <fieldset className="options"><legend>Test Bank</legend>{bankAccounts.map(a=><label key={a} className="option">
        <input type="checkbox" checked={accounts.includes(a)} onChange={e=>setAccounts(e.target.checked ? [...accounts,a] : accounts.filter(x=>x!==a))} />{a}
      </label>)}</fieldset>}
    <p className="rule"><small>{linked ? 'Fieldwork Press can view balances for these accounts.' : 'Share account balances with Fieldwork Press.'}</small></p>
    {linked ? <button onClick={()=>{setLinked(false);setAccounts([])}}>Disconnect accounts</button>
      : <button className="primary" disabled={!accounts.length} onClick={()=>setLinked(true)}>Connect {accounts.length || ''} {accounts.length===1?'account':'accounts'}</button>}
  </Surface>
}

export function RetrySchedule() {
  const [intervals, setIntervals] = useState([1, 3])
  const [saved, setSaved] = useState([1, 3])
  const changed = intervals.join() !== saved.join()
  const retryDate = (index: number) => 'Nov ' + (2 + intervals.slice(0, index+1).reduce((sum, n)=>sum+n, 0))
  return <Surface area="Revenue recovery" title="Custom retry schedule" icon={<RotateCw size={16} />}>
    <div className="card"><div className="attempt"><i>×</i><strong>Payment failed</strong><small>Nov 2</small></div>
      {intervals.map((_,i)=><div className="attempt" key={i}><i>{i+1}</i> Retry {i+1}<small>{retryDate(i)}</small></div>)}</div>
    <div className="stack">{intervals.map((n,i)=><label className="line" key={i}>Retry {i+1} after
      <select value={n} onChange={e=>setIntervals(intervals.map((v,j)=>j===i?Number(e.target.value):v))}>
        {[1,2,3,5,7].map(d=><option key={d} value={d}>{d} {d===1?'day':'days'}</option>)}</select></label>)}</div>
    <div className="action"><button disabled={intervals.length===3} onClick={()=>setIntervals([...intervals,7])}>Add retry</button>
      <button disabled={intervals.length===1} onClick={()=>setIntervals(intervals.slice(0,-1))}>Remove last retry</button></div>
    <div className="line rule"><small role="status">{changed?'Unsaved changes':'Schedule saved'}</small><button className="primary" disabled={!changed} onClick={()=>setSaved([...intervals])}>Save schedule</button></div>
  </Surface>
}

const directory = [
  {group:'Payments', title:'Studio Finch', id:'pi_Finch18', detail:'Visa •••• 4242', amount:4800, status:'succeeded'},
  {group:'Payments', title:'Index Press', id:'pi_Index07', detail:'Visa •••• 6789', amount:2400, status:'failed'},
  {group:'Invoices', title:'Studio Finch', id:'in_Finch04', detail:'FIN-0004', amount:9600, status:'open'},
  {group:'Invoices', title:'Fold Editions', id:'in_Fold12', detail:'FOLD-0012', amount:4800, status:'paid'},
]
function matchesTerm(item: typeof directory[number], term: string) {
  if (term.startsWith('status:')) return item.status === term.slice(7)
  if (term.startsWith('amount:')) return Number(term.slice(7)) === item.amount / 100
  return [item.title,item.id,item.detail,item.status].join(' ').toLowerCase().includes(term)
}

export function DashboardSearch() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<typeof directory[number] | null>(null)
  const terms = query.toLowerCase().trim().split(/\s+/)
  const results = directory.filter(item=>terms.every(t=>matchesTerm(item,t)))
  return <Surface area="Dashboard" title="Search" icon={<Search size={16} />}>
    <label className="searchbox"><Search size={16} /><input aria-label="Search payments and invoices" placeholder="Name, last 4 digits, or ID" type="search"
      value={query} onChange={e=>{setQuery(e.target.value);setSelected(null)}} /></label>
    <div className="group">{['status:open','amount:48'].map(q=><button key={q} aria-pressed={query===q} onClick={()=>{setQuery(query===q?'':q);setSelected(null)}}><code>{q}</code></button>)}</div>
    {selected ? <div className="card stack"><div className="line"><strong>{selected.title}</strong><span className="badge">{selected.status}</span></div>
      <b className="amount">{usd(selected.amount)}</b><code>{selected.id}</code><p>{selected.detail}</p><button onClick={()=>setSelected(null)}>Back to results</button></div>
      : <div className="stack">{['Payments','Invoices'].map(group=>{
        const rows=results.filter(r=>r.group===group)
        return rows.length>0 && <div className="stack" key={group}><small>{group}</small>{rows.map(r=><button className="result" key={r.id} onClick={()=>setSelected(r)}>
          <span className="line"><strong>{r.title}</strong>{usd(r.amount)}</span><small>{r.detail}</small></button>)}</div>
      })}{!results.length && <p role="status">No matches. Try another name or amount.</p>}</div>}
  </Surface>
}

const networks = [
  {name:'Visa', attempts:[87,105,96,112,124,79,82], declines:[5,4,6,5,7,2,3]},
  {name:'Mastercard', attempts:[68,70,73,87,91,56,64], declines:[7,2,5,5,5,3,6]},
]
const weekdays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const percent = (n: number, total: number) => (100*n/total).toFixed(1)+'%'

export function AcceptanceAnalytics() {
  const [network, setNetwork] = useState('All networks')
  const [day, setDay] = useState(0)
  const filtered = networks.filter(n=>network==='All networks'||n.name===network)
  const series = weekdays.map((_,i)=>{
    const attempts = filtered.reduce((s,n)=>s+n.attempts[i],0)
    return { attempts, approved:attempts-filtered.reduce((s,n)=>s+n.declines[i],0) }
  })
  const attempts = series.reduce((s,d)=>s+d.attempts,0)
  const approved = series.reduce((s,d)=>s+d.approved,0)
  const current = series[day]
  return <Surface area="Payments / Analytics" title="Network authorization" icon={<ChartColumn size={16} />}>
    <div className="line"><small>Nov 2–8, 2026 · UTC</small><select aria-label="Card network" value={network} onChange={e=>setNetwork(e.target.value)}>
      {['All networks',...networks.map(n=>n.name)].map(n=><option key={n}>{n}</option>)}</select></div>
    <div className="stack"><b className="amount">{percent(approved,attempts)}</b><small>{approved} authorized of {attempts} network attempts</small></div>
    <figure aria-label="Authorized payment volume by day"><figcaption><small>Authorized payments</small></figcaption><div className="chart">{series.map((d,i)=><button key={i} aria-pressed={day===i} aria-label={weekdays[i]+', '+d.approved+' authorized'} onClick={()=>setDay(i)}>
      <i aria-hidden="true" style={{height:Math.round(65*d.approved/Math.max(...series.map(v=>v.approved)))}}/><small>{weekdays[i]}</small></button>)}</div></figure>
    <div className="line rule" role="status"><span>{weekdays[day]} · {current.approved} of {current.attempts}</span><strong>{percent(current.approved,current.attempts)}</strong></div>
  </Surface>
}

export function ConnectSchedule() {
  const [frequency, setFrequency] = useState('Weekly')
  const [weekday, setWeekday] = useState(4)
  const [saved, setSaved] = useState('Weekly on Friday')
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday']
  const description = frequency==='Weekly' ? 'Weekly on '+days[weekday] : frequency
  return <Surface area="Connect / Payouts" title="Payout schedule" icon={<CalendarDays size={16} />}>
    <div className="group"><span className="mark"><Wallet size={19}/></span><div><strong>Fieldwork Press</strong><p><small>US connected account · USD</small></p></div></div>
    <div className="line"><label className="field">Frequency<select value={frequency} onChange={e=>setFrequency(e.target.value)}>
      <option>Manual</option><option>Daily</option><option>Weekly</option></select></label>
      {frequency==='Weekly' && <label className="field">Payout day<select value={weekday} onChange={e=>setWeekday(Number(e.target.value))}>
        {days.map((d,i)=><option key={d} value={i}>{d}</option>)}</select></label>}</div>
    <div className="stack"><small>November 2026 · scheduled payouts</small><div className="week">{weekdays.map((d,i)=>{
      const active = frequency==='Daily' ? i<5 : frequency==='Weekly' && i===weekday
      return <span key={d} data-active={active} aria-label={d+' '+(i+2)+(active?', scheduled payout':'')}><small>{d.slice(0,1)}</small><b>{i+2}</b>{active ? <Check size={12}/> : <b aria-hidden="true">–</b>}</span>
    })}</div></div>
    <div className="line rule"><small role="status">Current schedule · {saved}</small><button className="primary" disabled={description===saved} onClick={()=>setSaved(description)}>Save changes</button></div>
  </Surface>
}

const deliveryOptions = {
  US:[{name:'Ground', window:'3–5 business days', cost:0},{name:'Express', window:'1–2 business days', cost:900}],
  CA:[{name:'International tracked', window:'5–8 business days', cost:1200},{name:'Priority international', window:'2–4 business days', cost:2200}],
}

export function CheckoutShipping() {
  const radioGroup = useId()
  const [destination, setDestination] = useState<keyof typeof deliveryOptions>('US')
  const [index, setIndex] = useState(0)
  const rates = deliveryOptions[destination]
  return <Surface area="Checkout / Fieldwork Press" title="Shipping method" icon={<Truck size={16}/>}>
    <div className="card line"><span className="group"><Package size={20}/><strong>Field Notes box set</strong></span><strong>$48.00</strong></div>
    <label className="field">Ship to<select value={destination} onChange={e=>{setDestination(e.target.value as keyof typeof deliveryOptions);setIndex(0)}}>
      <option value="US">United States</option><option value="CA">Canada</option></select></label>
    <fieldset className="options"><legend>Delivery options</legend>{rates.map((r,i)=><label className="option" key={r.name}>
      <input type="radio" name={radioGroup} checked={i===index} onChange={()=>setIndex(i)}/><span><strong>{r.name}</strong><small>{r.window}</small></span><b>{r.cost===0?'Free':usd(r.cost)}</b></label>)}</fieldset>
    <div className="line rule"><span>Total due</span><output className="amount">{usd(4800+rates[index].cost)}</output></div>
  </Surface>
}
