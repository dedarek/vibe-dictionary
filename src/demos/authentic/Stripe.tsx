import { useState, type ReactNode } from 'react'
import { ArrowDownLeft, Check, ChevronDown, CircleX, CreditCard, FileText, Landmark, Minus, Plus, Users } from 'lucide-react'

const stripeStyles = `
.st-case {width:100%;min-width:0;text-align:start;color-scheme:light;color:light-dark(#0a2540,#ebf0f8);background:light-dark(white,#141b2a);border:1px solid var(--st-line);border-radius:10px;padding:16px;box-shadow:0 1px 3px #0a25400c;font:13px/1.45 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;--st-line:light-dark(#dde3eb,#344055);--st-muted:light-dark(#536579,#b4c1d3);--st-soft:light-dark(#f6f8fa,#1e293a);--st-indigo:light-dark(#5146d6,#b1aaff)}
.dark .st-case,[data-theme="dark"] .st-case {color-scheme:dark}
.st-case * {box-sizing:border-box}
.st-case h3 {margin:0 0 12px;font-weight:650;letter-spacing:-.035em;font-size:19px}
.st-case .st-amount {font-size:26px;font-weight:630;letter-spacing:-.045em}
.st-case button,.st-case select {font:inherit;color:inherit;cursor:pointer}
.st-case button:disabled {opacity:.42;cursor:default}
.st-case :focus-visible {outline:2px solid #635bff;outline-offset:2px}
.st-case .st-row {display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap;padding:8px 0}
.st-case .st-inline {display:inline-flex;align-items:center;gap:6px}
.st-case .st-muted {color:var(--st-muted);font-size:12px}
.st-case .st-rule {border-top:1px solid var(--st-line)}
.st-case .st-control {padding:4px 7px;background:var(--st-soft);border:1px solid var(--st-line);border-radius:6px;font-size:12px}
.st-case .st-status {display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:2px 6px;border-radius:5px;background:light-dark(#d9f3df,#163d32);color:light-dark(#17653d,#8de2ac)}
.st-case .st-status[data-tone=bad] {color:light-dark(#a72c36,#ffabad);background:light-dark(#fde5e8,#4b252f)}
.st-case .st-status[data-tone=neutral] {color:var(--st-muted);background:var(--st-soft)}
.st-case .st-tabs {display:flex;gap:12px;flex-wrap:wrap;margin-bottom:2px;border-bottom:1px solid var(--st-line)}
.st-case .st-tabs button {border:0;border-bottom:2px solid transparent;padding:4px 0;background:none;font-size:12px}
.st-case .st-tabs button[aria-pressed=true] {border-color:#635bff;color:var(--st-indigo);font-weight:600}
.st-case code,.st-case pre {font:11px/1.6 ui-monospace,Menlo,monospace;overflow-wrap:anywhere}
.st-case details summary {cursor:pointer;list-style:none;display:flex;align-items:center;gap:6px;color:var(--st-indigo);font-weight:550;padding:8px 0}
.st-case details summary::-webkit-details-marker {display:none}
.st-case details[open] summary svg:last-child {transform:rotate(180deg)}
`

function StripePanel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="st-case w-full" aria-label={title}>
    <style href="stripe-dashboard-studies" precedence="default">{stripeStyles}</style>
    <h3>{title}</h3>{children}
  </section>
}

const formatUsd = (cents: number) => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const payments = [
  { customer: 'Studio Finch', amount: 9600, status: 'Succeeded' },
  { customer: 'Index Press', amount: 2400, status: 'Failed' },
  { customer: 'Fold Editions', amount: 4800, status: 'Succeeded' },
]

export function StripePayments() {
  const [filter, setFilter] = useState('All')
  return <StripePanel title="Payments">
    <div className="st-tabs" role="group" aria-label="Payment status">{['All', 'Succeeded', 'Failed'].map(status =>
      <button key={status} type="button" aria-pressed={filter === status} onClick={() => setFilter(status)}>{status}</button>)}</div>
    {payments.filter(p => filter === 'All' || p.status === filter).map(p => <div className="st-row st-rule" key={p.customer}>
      <div><strong>{formatUsd(p.amount)}</strong><div className="st-muted">{p.customer}</div></div>
      <span className="st-status" data-tone={p.status === 'Failed' ? 'bad' : 'good'}>{p.status === 'Failed' ? <CircleX size={12} /> : <Check size={12} />}{p.status}</span>
    </div>)}
  </StripePanel>
}

export function StripeInvoice() {
  const lines = [{ name: 'Studio seats', quantity: 3, price: 2400 }, { name: 'Archive storage', quantity: 1, price: 1200 }]
  const total = lines.reduce((sum, item) => sum + item.quantity * item.price, 0)
  return <StripePanel title="Invoice">
    <div className="st-inline st-muted"><FileText size={15} />FIN-0042</div>
    <div className="st-row"><strong className="st-amount">{formatUsd(total)}</strong><span className="st-status"><Check size={12} />Paid</span></div>
    <div className="st-row st-rule"><span className="st-muted">Billed to</span><strong>Studio Finch</strong></div>
    <details className="st-rule"><summary>Line items <ChevronDown size={14} /></summary>
      {lines.map(item => <div className="st-row" key={item.name}><div>{item.name}<div className="st-muted">{item.quantity} × {formatUsd(item.price)}</div></div>
        <strong>{formatUsd(item.quantity * item.price)}</strong></div>)}
      <div className="st-row st-rule"><strong>Total paid</strong><strong>{formatUsd(total)}</strong></div>
    </details>
  </StripePanel>
}

export function StripeSubscriptionQuantity() {
  const [seats, setSeats] = useState(3)
  const [annual, setAnnual] = useState(false)
  const rate = annual ? 24000 : 2400
  return <StripePanel title="Subscription preview">
    <div className="st-row"><span className="st-inline"><Users size={16} /><strong>Studio seats</strong></span>
      <select className="st-control" aria-label="Billing period" value={annual ? 'Yearly' : 'Monthly'} onChange={e => setAnnual(e.target.value === 'Yearly')}>
        <option>Monthly</option><option>Yearly</option></select></div>
    <div className="st-row st-rule"><div>Quantity<div className="st-muted">{formatUsd(rate)} per seat / {annual ? 'year' : 'month'}</div></div>
      <div className="st-inline"><button type="button" className="st-control" aria-label="Remove seat" disabled={seats === 1} onClick={() => setSeats(seats - 1)}><Minus size={13} /></button>
        <output aria-label="Seats">{seats}</output><button type="button" className="st-control" aria-label="Add seat" onClick={() => setSeats(seats + 1)}><Plus size={13} /></button></div></div>
    <div className="st-row st-rule"><strong>Recurring total</strong><output className="st-amount">{formatUsd(seats * rate)}</output></div>
  </StripePanel>
}

const payouts = [
  { date: 'Nov 12', gross: 16800, fees: 577, refunds: 2400 },
  { date: 'Nov 05', gross: 21600, fees: 716, refunds: 0 },
]
export function StripePayout() {
  const [index, setIndex] = useState(0)
  const payout = payouts[index]
  return <StripePanel title="Payout reconciliation">
    <div className="st-row"><span className="st-inline st-muted"><Landmark size={15} />Bank •••• 6789</span>
      <select className="st-control" aria-label="Payout batch" value={index} onChange={e => setIndex(Number(e.target.value))}>
        {payouts.map((p, i) => <option key={p.date} value={i}>{p.date}</option>)}</select></div>
    <div className="st-row st-rule"><span className="st-inline"><CreditCard size={14} />Charges</span><span>{formatUsd(payout.gross)}</span></div>
    <div className="st-row"><span>Fees</span><span>{formatUsd(-payout.fees)}</span></div>
    <div className="st-row"><span>Refunds</span><span>{formatUsd(-payout.refunds || 0)}</span></div>
    <div className="st-row st-rule"><strong className="st-inline"><ArrowDownLeft size={16} />Net payout</strong>
      <output className="st-amount">{formatUsd(payout.gross - payout.fees - payout.refunds)}</output></div>
  </StripePanel>
}

const deliveries = [
  { type: 'invoice.paid', time: '14:32:08', response: 200, id: 'evt_demo_0042' },
  { type: 'payment_intent.succeeded', time: '14:31:56', response: 503, id: 'evt_demo_0041' },
]
export function StripeEventDeliveries() {
  const [selected, setSelected] = useState(0)
  const event = deliveries[selected]
  return <StripePanel title="Event deliveries">
    {deliveries.map((d, i) => <button type="button" key={d.id} aria-pressed={selected === i} onClick={() => setSelected(i)}
      className="st-row" style={{ width: '100%', border: 0, borderLeft: '2px solid ' + (selected === i ? '#635bff' : 'transparent'),
        textAlign: 'left', padding: '6px', background: selected === i ? 'var(--st-soft)' : 'transparent' }}>
      <div><code>{d.type}</code><div className="st-muted">{d.time}</div></div>
      <span className="st-status" data-tone={d.response === 200 ? 'good' : 'bad'}>{d.response}</span>
    </button>)}
    <div className="st-row st-rule"><strong>Delivery attempt</strong><span className="st-muted">{event.response === 200 ? 'Delivered' : 'Failed'}</span></div>
    <pre style={{ whiteSpace: 'pre-wrap', margin: 0, padding: 9, background: 'var(--st-soft)', borderRadius: 6 }}>{JSON.stringify({ id: event.id, type: event.type }, null, 2)}</pre>
  </StripePanel>
}
