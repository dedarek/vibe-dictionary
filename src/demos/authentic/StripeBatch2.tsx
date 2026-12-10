import { useState, type ReactNode } from 'react'
import { Activity, CalendarClock, ChartNoAxesColumnIncreasing, Check, ChevronRight, CircleCheck, Nfc, CreditCard, Fingerprint, Layers, Link2, LockKeyhole, MonitorSmartphone, Palette, ReceiptText, ShieldCheck } from 'lucide-react'

const money = (cents: number) => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const dashboardCSS = `
.s112 {color-scheme:light;--ink:light-dark(#1a2b45,#eff3fa);--muted:light-dark(#536579,#acbcd2);--surface:light-dark(#fff,#172132);--soft:light-dark(#f6f8fb,#202d40);--edge:light-dark(#dbe1e9,#38465c);--accent:light-dark(#5346cc,#b7adff);--tint:light-dark(#f1efff,#342e57);--good:light-dark(#11623b,#8ee7b8);--mint:light-dark(#def6e8,#193e34);--amber:light-dark(#825100,#ffd580);--honey:light-dark(#fff0cb,#46391e);container-type:inline-size;width:100%;min-width:0;background:var(--surface);color:var(--ink);border:1px solid var(--edge);border-radius:12px;box-shadow:0 2px 6px #0a25400c;text-align:start;font:400 14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
.dark .s112,[data-theme=dark] .s112{color-scheme:dark}
.s112 *{box-sizing:border-box}
.s112 .pad{display:grid;gap:16px;min-width:0;padding:clamp(14px,4cqi,24px)}
.s112 h3,.s112 p,.s112 pre{margin:0}
.s112 h3{font-size:clamp(19px,5.4cqi,25px);line-height:1.18;letter-spacing:-.038em;font-weight:650}
.s112 .crumb,.s112 small,.s112 .sub{font-size:12px;color:var(--muted)}
.s112 .crumb,.s112 .inline,.s112 .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.s112 .crumb{gap:6px;font-weight:550;margin-bottom:7px}
.s112 .crumb svg:first-child{color:var(--accent)}
.s112 .row{justify-content:space-between}
.s112 .stack,.s112 label.field{display:grid;gap:7px;min-width:0}
.s112 .grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
.s112 .surface{background:var(--soft);padding:14px;border-radius:8px}
.s112 .rule{border-top:1px solid var(--edge);padding-top:12px}
.s112 .figure{font-size:clamp(25px,7cqi,34px);font-weight:620;letter-spacing:-.052em;line-height:1.18}
.s112 .tag{width:fit-content;border-radius:5px;padding:2px 7px;background:var(--tint);color:var(--accent);font-size:12px;font-weight:600}
.s112 .ok{background:var(--mint);color:var(--good)}
.s112 .warn{background:var(--honey);color:var(--amber)}
.s112 button,.s112 select,.s112 input{font:inherit;color:inherit;accent-color:#635bff}
.s112 button,.s112 select,.s112 input:not([type=checkbox]):not([type=range]){border:1px solid var(--edge);border-radius:6px;padding:6px 9px;background:var(--surface);min-height:34px;max-width:100%}
.s112 button,.s112 select{cursor:pointer;font-weight:550}
.s112 button:hover:enabled,.s112 select:hover{border-color:var(--accent)}
.s112 button:disabled{opacity:.48;cursor:default}
.s112 .primary{background:#574bd5;border-color:#574bd5;color:white}
.s112 button[aria-pressed=true]{border-color:var(--accent);background:var(--tint);color:var(--accent)}
.s112 :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.s112 .switch{appearance:none;position:relative;display:inline-block;flex:none;width:36px;height:21px;border-radius:20px;border:1px solid var(--muted);background:var(--muted);cursor:pointer}
.s112 .switch:before{content:'';position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:100%;background:white;transition:transform .14s}
.s112 .switch:checked{background:#635bff;border-color:#635bff}
.s112 .switch:checked:before{transform:translateX(15px)}
@media(prefers-reduced-motion:reduce){.s112 .switch:before{transition:none}}
.s112 input{min-width:0}.s112 input[type=range]{width:100%}
.s112 .field{font-weight:550}
.s112 .seg{display:inline-flex;gap:3px;flex-wrap:wrap;border:1px solid var(--edge);border-radius:8px;padding:3px;background:var(--soft);width:fit-content}
.s112 .seg button{border:0;background:transparent;min-height:29px;font-size:12px}
.s112 .seg button[aria-pressed=true]{color:var(--ink);background:var(--surface);box-shadow:0 1px 4px #0a254033}
.s112 table{width:100%;border-collapse:collapse;text-align:left;font-size:13px}
.s112 td,.s112 th{border-bottom:1px solid var(--edge);padding:7px 3px}
.s112 th{font-size:12px;color:var(--muted);font-weight:550}
.s112 .num{text-align:right}
.s112 code,.s112 pre{font:12px/1.55 ui-monospace,Menlo,monospace;overflow-wrap:anywhere;white-space:pre-wrap}
.s112 .meter{height:8px;overflow:hidden;background:var(--edge);border-radius:20px}
.s112 .meter>i{height:100%;display:block;background:#635bff}
.s112 .bankcard{padding:17px;border-radius:11px;color:white;background:linear-gradient(116deg,#45358d,#4448aa 65%,#6463c9);display:grid;gap:18px}
.s112 .bankcard[data-active=false]{background:linear-gradient(116deg,#485367,#344156)}
.s112 .reader{margin:auto;width:min(100%,185px);border:7px solid #2b3140;border-bottom-width:15px;border-radius:19px;background:#16243c;box-shadow:0 2px 6px #10172933;color:white;text-align:center;padding:19px 6px;display:grid;justify-items:center;gap:6px}
.s112 .reader small{color:#b6c6dd}
.s112 .book{display:grid;place-content:center;width:58px;height:72px;border-radius:2px 5px 5px 2px;box-shadow:inset 4px 0 #1d4434;background:#cbe7ae;color:#1d4434;font:italic bold 22px Georgia,serif}
.s112 .water{table-layout:fixed}
.s112 .water td,.s112 .water th{text-align:center}
.s112 .water button{width:100%;padding:4px 0;border-color:transparent;background:var(--tint);font-size:12px}
.s112 .water button[aria-pressed=true]{border-color:var(--accent)}
.s112 .element{padding:15px;background:white;color:#253248;border:1px solid #d6dce4;border-radius:8px}
.s112 .element[data-theme-name=night]{background:#30313d;color:#f8f9fc;border-color:#45465a}
.s112 .element .sample{display:flex;gap:7px;align-items:center;min-height:36px;color:inherit;border:1px solid #aeb6c3;border-radius:5px;padding:7px 9px}
.s112 .element[data-theme-name=flat] .sample{background:#f1f3f7;border-color:transparent}
.s112 .element[data-theme-name=night] .sample{background:#414351;border-color:#626373}
.s112 .joined{display:grid;grid-template-columns:1fr 1fr}
.s112 .joined .sample:first-child{grid-column:span 2;border-radius:5px 5px 0 0}
.s112 .joined .sample:nth-child(2){border-radius:0 0 0 5px}
.s112 .joined .sample:last-child{border-radius:0 0 5px 0}
@container(max-width:420px){.s112 .grid2{grid-template-columns:minmax(0,1fr)}}
@media(pointer:coarse){.s112 button,.s112 select,.s112 .seg button,.s112 input:not([type=checkbox]):not([type=range]){min-height:44px}}
`

function Panel({ area, title, icon, children }: { area: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="s112 w-full" aria-label={title}>
    <style href="stripe-products-112" precedence="default">{dashboardCSS}</style>
    <div className="pad"><header><div className="crumb">{icon}<span>{area}</span><ChevronRight size={12} /></div><h3>{title}</h3></header>{children}</div>
  </section>
}

function Choices({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return <div role="group" aria-label={label} className="seg">{options.map(option =>
    <button type="button" key={option} aria-pressed={value === option} onClick={() => onChange(option)}>{option}</button>)}</div>
}

export function PaymentLinkPreview() {
  const [adjustable, setAdjustable] = useState(false)
  const [quantity, setQuantity] = useState(1)
  return <Panel area="Payment Links" title="Create a payment link" icon={<Link2 size={16} />}>
    <label className="row"><span>Let customers adjust quantity</span><input className="switch" type="checkbox" aria-label="Let customers adjust quantity" checked={adjustable} onChange={e => { setAdjustable(e.target.checked); setQuantity(1) }} /></label>
    <div className="surface stack" aria-label="Checkout preview">
      <div className="row"><strong>Fieldwork Press</strong><span className="tag">Preview</span></div>
      <div className="inline"><span className="book" aria-hidden="true">F/1</span><div><strong>Field Notes · Vol. 1</strong><p className="sub">$18.00 each</p></div></div>
      <div className="row"><span>Quantity</span>{adjustable ? <select aria-label="Checkout quantity" value={quantity} onChange={e => setQuantity(Number(e.target.value))}>{[1, 2, 3, 4, 5].map(q => <option key={q}>{q}</option>)}</select> : <strong>1</strong>}</div>
      <div className="row rule"><strong>Total due</strong><output className="figure">{money(1800 * quantity)}</output></div>
    </div>
  </Panel>
}

const reviews = [
  { customer: 'Morgan Ellis', amount: 24600, score: 72, insight: 'Billing and IP countries differ', card: '8912' },
  { customer: 'Alex Chen', amount: 18400, score: 68, insight: 'First payment with this card', card: '2249' },
]
export function RadarReviews() {
  const [approved, setApproved] = useState<number[]>([])
  const [index, setIndex] = useState(0)
  const [tab, setTab] = useState('Open')
  const visible = reviews.map((_, i) => i).filter(i => approved.includes(i) === (tab === 'Closed'))
  const selected = visible.includes(index) ? index : visible[0]
  const payment = reviews[selected]
  return <Panel area="Radar" title="Reviews" icon={<Fingerprint size={16} />}>
    <Choices label="Review queue" options={['Open', 'Closed']} value={tab} onChange={setTab} />
    {payment ? <>
      <label className="field">Payment<select value={selected} onChange={e => setIndex(Number(e.target.value))}>{visible.map(i => <option key={i} value={i}>{reviews[i].customer} · {money(reviews[i].amount)}</option>)}</select></label>
      <div className="surface stack"><div className="row"><strong>Risk score</strong><span className="tag warn">Elevated</span></div>
        <div><b className="figure">{payment.score}</b><small> / 99</small></div>
        <div className="meter"><i style={{ width: payment.score / 99 * 100 + '%', background: '#dc962e' }} /></div>
        <p>{payment.insight}</p><small>Visa •••• {payment.card}</small>
      </div>
      {tab === 'Open' ? <button type="button" className="primary" onClick={() => setApproved([...approved, selected])}>Approve payment</button> : <div className="inline"><ShieldCheck size={16} />Review closed · Approved</div>}
    </> : <p role="status" className="surface">{tab === 'Open' ? 'No payments awaiting review.' : 'No closed reviews.'}</p>}
  </Panel>
}

export function IssuingCardControls() {
  const [active, setActive] = useState(true)
  const [authorization, setAuthorization] = useState('')
  return <Panel area="Issuing" title="Virtual card" icon={<CreditCard size={16} />}>
    <div className="bankcard" data-active={active}><div className="row"><strong>Fieldwork Press</strong>{active ? <Nfc size={21} /> : <LockKeyhole size={21} />}</div>
      <code>••••　••••　••••　8042</code><div className="row"><span>Avery Lane</span><b>VISA</b></div></div>
    <div className="row"><span className={'tag ' + (active ? 'ok' : '')}>{active ? 'Active' : 'Inactive'}</span>
      <button type="button" onClick={() => { setActive(!active); setAuthorization('') }}>{active ? 'Deactivate card' : 'Activate card'}</button></div>
    <div className="row rule"><div><strong>Test authorization</strong><p className="sub">Office supplies · $24.00</p></div>
      <button type="button" onClick={() => setAuthorization(active ? 'Approved · $24.00' : 'Declined · Card inactive')}>Simulate</button></div>
    {authorization && <output className="surface">{authorization}</output>}
  </Panel>
}

export function TerminalReader() {
  const [stage, setStage] = useState<'ready' | 'collect' | 'paid' | 'declined'>('ready')
  const [card, setCard] = useState('Approved')
  const display = { ready: 'Ready', collect: 'Tap, insert, or swipe', paid: 'Payment complete', declined: 'Card declined' }
  return <Panel area="Terminal" title="Simulated reader" icon={<MonitorSmartphone size={16} />}>
    <div className="grid2"><div className="reader"><small>Fieldwork Press</small>{stage === 'paid' ? <CircleCheck size={32} /> : <Nfc size={32} />}<b className="figure">$32.00</b><span aria-live="polite">{display[stage]}</span></div>
      <div className="stack"><strong>Counter 01</strong><span className="tag ok">Online</span>
        <label className="field">Test card<select value={card} disabled={stage === 'paid'} onChange={e => setCard(e.target.value)}><option>Approved</option><option>Declined</option></select></label>
        {stage === 'collect' ? <><button type="button" className="primary" onClick={() => setStage(card === 'Approved' ? 'paid' : 'declined')}>Present test card</button><button type="button" onClick={() => setStage('ready')}>Cancel collection</button></>
          : <button type="button" className="primary" onClick={() => setStage(stage === 'paid' ? 'ready' : 'collect')}>{stage === 'ready' ? 'Collect payment' : stage === 'declined' ? 'Retry payment' : 'New payment'}</button>}
      </div></div>
  </Panel>
}

const clockEvents = [
  { date: 'Apr 1', event: 'Trial started', status: 'Trialing', billed: 0 },
  { date: 'Apr 8', event: 'Trial ended · Invoice paid', status: 'Active', billed: 2400 },
  { date: 'May 8', event: 'Subscription renewed', status: 'Active', billed: 2400 },
  { date: 'Jun 8', event: 'Subscription renewed', status: 'Active', billed: 2400 },
]
export function BillingTestClock() {
  const [step, setStep] = useState(0)
  const [target, setTarget] = useState(1)
  const remaining = clockEvents.slice(step + 1, step + 3)
  return <Panel area="Billing simulations" title="Subscription test clock" icon={<CalendarClock size={16} />}>
    <div className="row surface"><div><small>Simulated time · UTC</small><div className="figure">{clockEvents[step].date}, 2026</div></div><span className="tag">{clockEvents[step].status}</span></div>
    <div className="stack" aria-label="Simulation history">{clockEvents.slice(0, step + 1).map(event => <div className="row" key={event.date}><span className="inline"><Check size={14} /><strong>{event.date}</strong> {event.event}</span>{event.billed > 0 && <span>{money(event.billed)}</span>}</div>)}</div>
    <div className="row rule">{remaining.length ? <><label className="inline">Advance to<select value={target} onChange={e => setTarget(Number(e.target.value))}>{remaining.map((event, i) => <option key={event.date} value={i + step + 1}>{event.date}</option>)}</select></label>
      <button type="button" className="primary" onClick={() => { setStep(target); setTarget(target + 1) }}>Advance time</button></> : <button type="button" onClick={() => { setStep(0); setTarget(1) }}>New simulation</button>}</div>
  </Panel>
}

const periods = ['Apr', 'May', 'Jun']
const bookings = [
  { name: 'Fieldwork Press', invoice: 'FW-0101', schedule: [30000, 31000, 30000] },
  { name: 'Index Studio', invoice: 'IX-0034', schedule: [0, 15500, 15000] },
  { name: 'Paper Works', invoice: 'PW-0008', schedule: [0, 0, 12000] },
]
export function RevenueWaterfall() {
  const [cell, setCell] = useState({ cohort: 0, period: 1 })
  const booking = bookings[cell.cohort]
  const recognized = booking.schedule[cell.period]
  const deferred = booking.schedule.slice(cell.period + 1).reduce((a, b) => a + b, 0)
  return <Panel area="Revenue Recognition" title="Revenue waterfall" icon={<ChartNoAxesColumnIncreasing size={16} />}>
    <table className="water"><caption className="sub">Recognition period · USD · Q2 2026</caption>
      <thead><tr><th scope="col">Booked</th>{periods.map(month => <th key={month} scope="col">{month}</th>)}</tr></thead>
      <tbody>{bookings.map((row, cohort) => <tr key={row.invoice}><th scope="row">{periods[cohort]}</th>{row.schedule.map((cents, period) =>
        <td key={period}>{cents ? <button type="button" aria-label={'Booked ' + periods[cohort] + ', recognized ' + periods[period]} aria-pressed={cohort === cell.cohort && period === cell.period}
          onClick={() => setCell({ cohort, period })}>{money(cents)}</button> : '—'}</td>)}</tr>)}</tbody>
    </table>
    <div className="stack surface"><div className="row"><strong>{booking.name}</strong><code>{booking.invoice}</code></div>
      <div className="row"><span>Recognized in {periods[cell.period]}</span><output className="figure">{money(recognized)}</output></div>
      <div className="row rule"><span>Deferred at month end</span><strong>{money(deferred)}</strong></div></div>
  </Panel>
}

const tiers = [
  { label: '1–10', min: 1, max: 10, price: 300 },
  { label: '11–25', min: 11, max: 25, price: 240 },
  { label: '26+', min: 26, max: Infinity, price: 180 },
]
export function TieredPrice() {
  const [mode, setMode] = useState('Graduated')
  const [units, setUnits] = useState(18)
  const lines = tiers.map(tier => {
    const count = mode === 'Graduated' ? Math.max(0, Math.min(units, tier.max) - tier.min + 1)
      : units >= tier.min && units <= tier.max ? units : 0
    return { ...tier, count, amount: count * tier.price }
  })
  return <Panel area="Product catalog" title="Tiered pricing" icon={<Layers size={16} />}>
    <Choices label="Pricing model" options={['Graduated', 'Volume']} value={mode} onChange={setMode} />
    <label className="field"><span className="row"><span>Monthly units</span><b>{units}</b></span>
      <input type="range" min="1" max="50" aria-label="Monthly units" value={units} onChange={e => setUnits(Number(e.target.value))} /></label>
    <table><thead><tr><th>Tier</th><th>Unit price</th><th className="num">Units billed</th><th className="num">Amount</th></tr></thead>
      <tbody>{lines.map(line => <tr key={line.min}><td>{line.label}</td><td>{money(line.price)}</td><td className="num">{line.count}</td><td className="num">{money(line.amount)}</td></tr>)}</tbody></table>
    <div className="row"><strong>Monthly total</strong><output className="figure">{money(lines.reduce((sum, line) => sum + line.amount, 0))}</output></div>
  </Panel>
}

export function MeterPreview() {
  const [method, setMethod] = useState('Sum')
  const [values, setValues] = useState([120, 80, 150])
  const total = method === 'Sum' ? values.reduce((a, b) => a + b, 0) : method === 'Count' ? values.length : values[values.length - 1]
  return <Panel area="Billing meters" title="Meter preview" icon={<Activity size={16} />}>
    <div className="row"><code>render_seconds</code><span className="tag">Draft</span></div>
    <label className="field">Aggregation method<select value={method} onChange={e => setMethod(e.target.value)}><option>Sum</option><option>Count</option><option>Last</option></select></label>
    <div className="stack surface"><strong>Example events</strong>{values.map((value, i) => <label key={i} className="row"><span>Event {i + 1}</span>
      <select aria-label={'Event ' + (i + 1) + ' value'} value={value} onChange={e => setValues(values.map((v, j) => i === j ? Number(e.target.value) : v))}>{[0, 40, 80, 120, 150, 200].map(n => <option key={n}>{n}</option>)}</select></label>)}</div>
    <div className="row"><strong>Aggregated usage</strong><output className="figure">{total} <small>{method === 'Count' ? 'events' : 'seconds'}</small></output></div>
  </Panel>
}

export function PartialRefund() {
  const original = 9600
  const [refunds, setRefunds] = useState<{ cents: number; reason: string }[]>([])
  const [editing, setEditing] = useState(false)
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('Requested by customer')
  const remaining = original - refunds.reduce((sum, refund) => sum + refund.cents, 0)
  const cents = Math.round(Number(amount) * 100)
  const valid = /^\d+(?:\.\d{0,2})?$/.test(amount) && cents > 0 && cents <= remaining
  return <Panel area="Payments" title="Payment details" icon={<ReceiptText size={16} />}>
    <div className="row"><b className="figure">{money(original)}</b><span className="tag ok">{remaining === original ? 'Succeeded' : remaining ? 'Partially refunded' : 'Refunded'}</span></div>
    <div className="row"><span className="inline"><CreditCard size={16} />Visa •••• 4242</span><small>Fieldwork Press</small></div>
    {refunds.map((refund, i) => <div className="row rule" key={i}><span><strong>Refund {i + 1}</strong><br /><small>{refund.reason}</small></span><strong>−{money(refund.cents)}</strong></div>)}
    <div className="row rule"><span>Available to refund</span><strong>{money(remaining)}</strong></div>
    {editing ? <form className="surface stack" onSubmit={e => {
      e.preventDefault()
      if (valid) { setRefunds([...refunds, { cents, reason }]); setEditing(false) }
    }}><label className="field">Refund amount (USD)<input inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} aria-invalid={!valid} /></label>
      {!valid && <small role="status">Enter $0.01 to {money(remaining)}, with up to two decimal places.</small>}
      <label className="field">Reason<select value={reason} onChange={e => setReason(e.target.value)}><option>Requested by customer</option><option>Duplicate</option><option>Fraudulent</option></select></label>
      <div className="row"><button type="button" onClick={() => setEditing(false)}>Cancel</button><button type="submit" className="primary" disabled={!valid}>Refund {valid ? money(cents) : 'payment'}</button></div>
    </form> : remaining > 0 && <button type="button" onClick={() => { setAmount((remaining / 100).toFixed(2)); setReason('Requested by customer'); setEditing(true) }}>Refund payment</button>}
  </Panel>
}

export function ElementsAppearance() {
  const [theme, setTheme] = useState('stripe')
  const [inputs, setInputs] = useState('spaced')
  return <Panel area="Elements" title="Payment Element appearance" icon={<Palette size={16} />}>
    <div className="row"><Choices label="Theme" options={['stripe', 'night', 'flat']} value={theme} onChange={setTheme} />
      <label className="inline">Inputs<select value={inputs} onChange={e => setInputs(e.target.value)}><option>spaced</option><option>condensed</option></select></label></div>
    <div className="element stack" data-theme-name={theme} aria-label="Payment Element preview"><strong className="inline"><CreditCard size={16} />Card information</strong>
      <div className={inputs === 'condensed' ? 'joined' : 'stack'}>
        <span className="sample">4242 4242 4242 4242</span><span className="sample">MM / YY</span><span className="sample">CVC</span></div></div>
    <pre className="surface" aria-label="Appearance configuration">{JSON.stringify({ appearance: { theme, inputs } }, null, 2)}</pre>
  </Panel>
}
