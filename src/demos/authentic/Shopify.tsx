import { useState } from 'react'
import {
  Archive, ArrowUpRight, BarChart3, Boxes, Check, ChevronDown,
  ChevronRight, Layers, MapPin, MonitorSmartphone, Package,
  ReceiptText, Search, ShoppingBag, Store, Tag, Truck, Undo2, X,
} from 'lucide-react'
import { watchPhoto } from '../../data/studioImages'
import { money, Panel, Product, products, Stepper, Tabs } from './PolarisCase'

const orderRows = [
  { id: '#1048', customer: 'Avery Stone', total: 232, shipped: false },
  { id: '#1047', customer: 'Riley Park', total: 64, shipped: true },
  { id: '#1046', customer: 'Noor Malik', total: 222, shipped: false },
  { id: '#1045', customer: 'Sam Ellis', total: 54, shipped: true },
]

export function ShopifyOrderIndex() {
  const [view, setView] = useState('Open')
  const [query, setQuery] = useState('')
  const [archived, setArchived] = useState<string[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const visible = orderRows.filter(order => archived.includes(order.id) === (view === 'Archived')
    && (order.id + ' ' + order.customer).toLowerCase().includes(query.trim().toLowerCase()))
  const toggle = (id: string) => setSelected(ids => ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id])
  function moveOrders() {
    setArchived(ids => view === 'Open' ? [...ids, ...selected] : ids.filter(id => !selected.includes(id)))
    setSelected([])
  }
  return <Panel title="Orders" icon={<ShoppingBag size={19} />}><div className="sp-body sp-stack">
    <div className="sp-between"><Tabs values={['Open', 'Archived']} value={view} change={v => { setView(v); setSelected([]) }} />
      <label className="sp-inline"><Search size={14} /><input aria-label="Search orders" style={{ width: '13ch' }} placeholder="Find order" value={query} onChange={e => { setQuery(e.target.value); setSelected([]) }} /></label></div>
    {selected.length > 0 && <div className="sp-slab sp-between"><b>{selected.length} selected</b><button onClick={moveOrders}>{view === 'Open' ? <Archive size={14} /> : <Undo2 size={14} />}{view === 'Open' ? 'Archive' : 'Unarchive'}</button></div>}
    <table><thead><tr><th><input type="checkbox" aria-label="Select all visible orders" disabled={!visible.length} checked={!!visible.length && selected.length === visible.length}
      ref={node => { if (node) node.indeterminate = selected.length > 0 && selected.length < visible.length }}
      onChange={() => setSelected(selected.length === visible.length ? [] : visible.map(row => row.id))} /></th><th>Order</th><th>Fulfillment</th><th className="sp-num">Total</th></tr></thead>
      <tbody>{visible.map(order => <tr key={order.id}><td><input type="checkbox" aria-label={'Select ' + order.id} checked={selected.includes(order.id)} onChange={() => toggle(order.id)} /></td>
        <td><b>{order.id}</b><br /><small>{order.customer}</small></td><td><span className={'sp-badge ' + (order.shipped ? '' : 'wait')}>{order.shipped ? 'Fulfilled' : 'Unfulfilled'}</span></td><td className="sp-num">{money(order.total)}</td></tr>)}</tbody></table>
    {!visible.length && <p role="status">No matching orders</p>}</div></Panel>
}

export function ShopifyFulfillment() {
  const [remaining, setRemaining] = useState([1, 2])
  const [pick, setPick] = useState([1, 2])
  const [shipments, setShipments] = useState<number[][]>([])
  const units = pick[0] + pick[1]
  const left = remaining[0] + remaining[1]
  function fulfill() {
    const next = remaining.map((n, i) => n - pick[i])
    setShipments(list => [...list, pick])
    setRemaining(next)
    setPick(next)
  }
  return <Panel title="Fulfillment · #1048" icon={<Package size={19} />}><div className="sp-body sp-stack">
    <div className="sp-between"><span className={'sp-badge ' + (left ? 'wait' : 'good')}>{left ? (shipments.length ? 'Partially fulfilled' : 'Unfulfilled') : 'Fulfilled'}</span><small className="sp-inline"><MapPin size={13} />Ottawa studio</small></div>
    <div className="sp-lines">{remaining.map((n, i) => n > 0 && <div className="sp-between sp-line" key={i}><Product watchImage={watchPhoto} index={i} /><Stepper name={products[i].name} value={pick[i]} max={n} change={v => setPick(values => values.map((prev, j) => j === i ? v : prev))} /></div>)}</div>
    {shipments.map((batch, i) => <div key={i} className="sp-slab"><b className="sp-inline"><Truck size={15} />Shipment #1048-F{i + 1}</b><p>{batch.map((n, j) => n ? products[j].name + ' × ' + n : '').filter(Boolean).join(' · ')}</p></div>)}</div>
    {left > 0 && <div className="sp-foot"><span>{units} of {left} items</span><button className="sp-primary" disabled={!units} onClick={fulfill}>Fulfill items</button></div>}</Panel>
}

export function ShopifyOrderDiscount() {
  const [code, setCode] = useState('FIELD15')
  const [type, setType] = useState('Percentage')
  const [amount, setAmount] = useState('15')
  const [created, setCreated] = useState(false)
  const valid = !!code.trim() && Number.isFinite(+amount) && +amount > 0 && (type !== 'Percentage' || +amount <= 100)
  const offer = type === 'Percentage' ? amount + '%' : money(+amount || 0)
  return <Panel title="Amount off order" icon={<Tag size={19} />}><div className="sp-body sp-stack">
    {!created && <><label className="sp-field">Discount code<input value={code} onChange={e => setCode(e.target.value)} /></label>
      <div className="sp-pair"><label className="sp-field">Value type<select value={type} onChange={e => setType(e.target.value)}><option>Percentage</option><option>Fixed amount</option></select></label>
        <label className="sp-field">{type === 'Percentage' ? 'Percentage off' : 'Amount off (USD)'}<input type="number" min="0.01" max={type === 'Percentage' ? 100 : undefined} step="0.01" value={amount} onChange={e => setAmount(e.target.value)} /></label></div></>}
    <div className="sp-slab sp-stack"><div className="sp-between"><b className="sp-inline"><Tag size={14} />{code.trim() || 'Discount code'}</b><span className={'sp-badge ' + (created ? 'good' : '')}>{created ? 'Active' : 'Draft'}</span></div>
      <div>{valid ? offer + ' off entire order' : 'Enter a code and a valid discount value.'}<br /><small>All customers · Online store</small></div></div></div>
    <div className="sp-foot"><span>Order discount</span><button className="sp-primary" disabled={!valid} onClick={() => setCreated(!created)}>{created ? 'Edit discount' : 'Save discount'}</button></div></Panel>
}

export function ShopifyCheckoutSummary() {
  const [expanded, setExpanded] = useState(true)
  const [entry, setEntry] = useState('')
  const [applied, setApplied] = useState(false)
  const [error, setError] = useState(false)
  const subtotal = products[0].price + products[1].price
  const discount = applied ? subtotal * .15 : 0
  const total = subtotal - discount + 6
  return <Panel title="Order summary" icon={<ReceiptText size={19} />}><div className="sp-body sp-stack">
    <button className="sp-between" style={{ justifyContent: 'space-between' }} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>2 items {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</button>
    {expanded && <div className="sp-lines">{products.slice(0, 2).map((p, i) => <div key={p.sku} className="sp-line sp-between"><Product watchImage={watchPhoto} index={i} /><b>{money(p.price)}</b></div>)}</div>}
    <form className="sp-row" onSubmit={e => { e.preventDefault(); const match = entry.trim().toUpperCase() === 'FIELD15'; setError(!match); if (match) { setApplied(true); setEntry('') } }}>
      <input style={{ flex: '1 1 120px' }} aria-label="Discount code or gift card" placeholder="Discount code or gift card" value={entry} onChange={e => { setEntry(e.target.value); setError(false) }} />
      <button disabled={!entry.trim() || applied}>Apply</button></form>
    {error && <p role="alert">Enter a valid discount code.</p>}
    {applied && <div><button aria-label="Remove FIELD15" onClick={() => { setApplied(false); setError(false) }}><Tag size={13} />FIELD15<X size={13} /></button></div>}
    <dl className="sp-stack"><div className="sp-between"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
      {applied && <div className="sp-between" style={{ color: 'var(--green)' }}><dt>Order discount</dt><dd>−{money(discount)}</dd></div>}
      <div className="sp-between"><dt>Shipping</dt><dd>{money(6)}</dd></div></dl></div>
    <div className="sp-foot"><h2>Total</h2><div className="sp-inline"><small>USD</small><output className="sp-total">{money(total)}</output></div></div></Panel>
}

const locations = [
  { name: 'Ottawa studio', committed: 3, unavailable: 1, available: 18 },
  { name: 'Toronto shop', committed: 1, unavailable: 0, available: 7 },
]

export function ShopifyInventoryMatrix() {
  const [counts, setCounts] = useState(locations.map(location => location.available))
  const [pending, setPending] = useState(counts)
  const [editing, setEditing] = useState<number | null>(null)
  const [entry, setEntry] = useState('')
  const dirty = pending.some((v, i) => counts[i] !== v)
  const valid = /^\d+$/.test(entry) && Number.isSafeInteger(+entry)
  return <Panel title="Inventory" icon={<Boxes size={19} />}><div className="sp-body sp-stack"><Product watchImage={watchPhoto} index={0} />
    <table><thead><tr><th>Location</th><th className="sp-num">Committed</th><th className="sp-num">Available</th><th className="sp-num">On hand</th></tr></thead>
      <tbody>{locations.map((place, i) => <tr key={place.name}><td>{place.name}</td><td className="sp-num">{place.committed}</td><td className="sp-num">
        <button className="sp-link" aria-label={'Edit available at ' + place.name} onClick={() => { setEditing(i); setEntry(String(pending[i])) }}>{pending[i]}</button></td>
        <td className="sp-num">{pending[i] + place.committed + place.unavailable}</td></tr>)}</tbody></table>
    {editing !== null && <form className="sp-slab sp-stack" onSubmit={e => {
      e.preventDefault()
      if (valid) { setPending(values => values.map((v, i) => i === editing ? +entry : v)); setEditing(null) }
    }}><h3>{locations[editing].name}</h3><label className="sp-field">Set available to<input autoFocus type="number" min="0" step="1" value={entry} onChange={e => setEntry(e.target.value)} /></label>
      <div className="sp-row"><button disabled={!valid}><Check size={14} />Apply</button><button type="button" onClick={() => setEditing(null)}>Cancel</button></div></form>}
    </div><div className="sp-foot"><small>{dirty ? 'Unsaved inventory changes' : 'Tracked at 2 locations'}</small>
      {dirty && <div className="sp-row"><button onClick={() => { setPending(counts); setEditing(null) }}>Discard</button><button className="sp-primary" disabled={editing !== null} onClick={() => setCounts(pending)}>Save</button></div>}</div></Panel>
}

const salesWeeks = [
  { label: 'Nov 16–22', days: [312, 428, 360, 468, 504, 392, 528] },
  { label: 'Nov 23–29', days: [396, 348, 482, 420, 726, 884, 637] },
  { label: 'Nov 30–Dec 6', days: [526, 448, 615, 542, 812, 758, 920] },
]
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)

export function ShopifySalesTrend() {
  const [week, setWeek] = useState(2)
  const [day, setDay] = useState(6)
  const current = salesWeeks[week].days
  const previous = salesWeeks[week - 1].days
  const change = (sum(current) / sum(previous) - 1) * 100
  const point = (value: number, i: number) => (12 + 46 * i) + ',' + (91 - value * .08)
  return <Panel title="Total sales over time" icon={<BarChart3 size={19} />}><div className="sp-body sp-stack">
    <div className="sp-between"><div className="sp-row"><strong className="sp-total">{money(sum(current))}</strong>
      <span className="sp-badge good"><ArrowUpRight size={12} />{change.toFixed(1)}%</span></div>
      <select aria-label="Sales period" value={week} onChange={e => setWeek(+e.target.value)}>{[1, 2].map(i => <option key={i} value={i}>{salesWeeks[i].label}</option>)}</select></div>
    <figure><svg role="img" aria-label="Daily sales with dashed previous week comparison" viewBox="0 0 300 100" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 110 }}>
      {[20, 55, 90].map(y => <path key={y} d={'M0 ' + y + ' h300'} stroke="var(--line)" />)}
      <polygon points={'12,91 ' + current.map(point).join(' ') + ' 288,91'} fill="var(--chart)" opacity=".09" />
      <polyline points={previous.map(point).join(' ')} fill="none" stroke="var(--chart)" strokeWidth="1.6" strokeDasharray="4 4" opacity=".65" />
      <polyline points={current.map(point).join(' ')} fill="none" stroke="var(--chart)" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1={12 + day * 46} x2={12 + day * 46} y1="4" y2="91" stroke="var(--stroke)" strokeDasharray="2 3" />
      <circle cx={12 + day * 46} cy={91 - current[day] * .08} r="4" fill="var(--chart)" stroke="var(--paper)" strokeWidth="2" />
      {weekdays.map((name, i) => <rect key={name} x={i * 46 - 11} width="46" height="100" fill="transparent" onPointerEnter={() => setDay(i)} onClick={() => setDay(i)} />)}
    </svg><div style={{ display: 'flex', justifyContent: 'space-between' }}>{weekdays.map((name, i) =>
      <button className="sp-link" style={{ color: i === day ? 'var(--blue)' : 'var(--sub)' }} aria-pressed={day === i} key={name} onClick={() => setDay(i)}>{name}</button>)}</div></figure></div>
    <div className="sp-foot"><b>{weekdays[day]} · {money(current[day])}</b><small>Previous week {money(previous[day])}</small></div></Panel>
}

export function ShopifyCollectionRules() {
  const [mode, setMode] = useState('All conditions')
  const [kind, setKind] = useState('Accessories')
  const [price, setPrice] = useState('60')
  const matches = products.filter((product, i) => {
    const rules = [(i === 0 ? 'Watches' : 'Accessories') === kind, price !== '' && product.price < Number(price)]
    return mode === 'All conditions' ? rules.every(Boolean) : rules.some(Boolean)
  })
  return <Panel title="Collection conditions" icon={<Layers size={19} />}><div className="sp-body sp-stack">
    <Tabs values={['All conditions', 'Any condition']} value={mode} change={setMode} />
    <div className="sp-slab sp-stack"><label className="sp-field">Product type is equal to<select value={kind} onChange={e => setKind(e.target.value)}><option>Accessories</option><option>Watches</option></select></label>
      <label className="sp-field">Price is less than (USD)<input type="number" min="0" value={price} onChange={e => setPrice(e.target.value)} /></label></div>
    <div className="sp-between"><h3>Matching products</h3><span className="sp-badge">{matches.length}</span></div>
    <div className="sp-lines">{matches.map(p => <div key={p.sku} className="sp-between sp-line"><Product watchImage={watchPhoto} index={products.indexOf(p)} /><b>{money(p.price)}</b></div>)}
      {!matches.length && <p role="status">No products match these conditions.</p>}</div></div></Panel>
}

const finishes = ['Forest', 'Sand', 'Midnight']
export function ShopifyBulkPrices() {
  const [saved, setSaved] = useState(['32.00', '32.00', '36.00'])
  const [draft, setDraft] = useState(saved)
  const dirty = draft.filter((v, i) => v !== saved[i]).length
  const valid = draft.every(v => /^\d+(\.\d{1,2})?$/.test(v) && Number.isFinite(+v))
  function save() {
    const formatted = draft.map(v => (+v).toFixed(2))
    setSaved(formatted)
    setDraft(formatted)
  }
  return <Panel title="Bulk editor" icon={<Layers size={19} />}><div className="sp-body sp-stack">
    <div className="sp-between"><b>Woven strap</b><span className="sp-badge">3 variants</span></div>
    <table><thead><tr><th>Variant</th><th>SKU</th><th className="sp-num">Price (USD)</th></tr></thead><tbody>
      {finishes.map((name, i) => <tr key={name}><td><span className="sp-inline"><i aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 3, border: '1px solid var(--stroke)', background: ['#495e50', '#d3c2a6', '#272f39'][i] }} />{name}</span></td>
        <td>WS-02{i}</td><td className="sp-num"><input aria-label={name + ' price'} type="number" min="0" step=".01" value={draft[i]} style={{ width: '8ch', textAlign: 'right', borderColor: draft[i] !== saved[i] ? 'var(--blue)' : 'var(--line)' }}
          onChange={e => setDraft(values => values.map((v, j) => j === i ? e.target.value : v))} /></td></tr>)}</tbody></table>
    {!valid && <p role="alert">Use a positive price or zero, with up to two decimal places.</p>}</div>
    <div className="sp-foot"><small>{dirty ? dirty + ' edited' : 'All changes saved'}</small><div className="sp-row"><button disabled={!dirty} onClick={() => setDraft(saved)}>Discard</button>
      <button className="sp-primary" disabled={!dirty || !valid} onClick={save}>Save</button></div></div></Panel>
}

const initialListing = {
  title: 'Field watch – Northline Supply',
  description: 'A brushed steel case, a legible dial and a woven band. Our everyday 38 mm field watch.',
  handle: 'field-watch',
}
export function ShopifySearchListing() {
  const [listing, setListing] = useState(initialListing)
  const [draft, setDraft] = useState(initialListing)
  const [editing, setEditing] = useState(false)
  const shown = editing ? draft : listing
  const valid = draft.title.trim() && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.handle)
  return <Panel title="Search engine listing" icon={<Search size={19} />}><div className="sp-body sp-stack">
    <div className="sp-slab sp-stack"><div className="sp-row"><Store size={18} /><div><b>Northline Supply</b><br /><small style={{ overflowWrap: 'anywhere' }}>northline.example › products › {shown.handle}</small></div></div>
      <div style={{ overflowWrap: 'anywhere' }}><p style={{ color: 'var(--blue)', fontSize: 19 }}>{shown.title}</p><p>{shown.description}</p></div></div>
    {editing && <><label className="sp-field">Page title<input value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} /></label>
      <label className="sp-field">Meta description<textarea rows={3} style={{ font: 'inherit', color: 'inherit', background: 'var(--paper)', border: '1px solid var(--stroke)', borderRadius: 8, padding: 8, resize: 'vertical' }} value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })} /></label>
      <label className="sp-field">URL handle<input value={draft.handle} onChange={e => setDraft({ ...draft, handle: e.target.value })} /></label>
      {!valid && <p role="alert">Enter a title and a lowercase, hyphen-separated handle.</p>}</>}</div>
    <div className="sp-foot">{editing ? <><button onClick={() => setEditing(false)}>Cancel</button><button className="sp-primary" disabled={!valid} onClick={() => { setListing(draft); setEditing(false) }}>Save listing</button></>
      : <button onClick={() => { setDraft(listing); setEditing(true) }}>Edit website SEO</button>}</div></Panel>
}

export function ShopifyPosGrid() {
  const [quantities, setQuantities] = useState([0, 1, 0])
  const [cart, setCart] = useState(false)
  const count = sum(quantities)
  const total = quantities.reduce((acc, n, i) => acc + n * products[i].price, 0)
  function adjust(index: number, change: number) {
    setQuantities(items => items.map((n, i) => i === index ? n + change : n))
  }
  return <Panel title={cart ? 'Current cart' : 'Smart grid'} icon={<MonitorSmartphone size={19} />}><div className="sp-body sp-stack">
    <div className="sp-inline"><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }} /><b>Ottawa studio</b><small>Register 01</small></div>
    {cart ? <div className="sp-lines">{products.map((p, i) => quantities[i] > 0 && <div key={p.sku} className="sp-between sp-line"><Product watchImage={watchPhoto} index={i} />
      <Stepper name={p.name + ' in cart'} value={quantities[i]} max={99} change={n => adjust(i, n - quantities[i])} /></div>)}
      {!count && <p className="sp-line">Cart is empty</p>}</div> :
      <div className="sp-pair">{products.map((p, i) => <button key={p.sku} disabled={quantities[i] >= 99} onClick={() => adjust(i, 1)} aria-label={'Add ' + p.name}
        style={{ position: 'relative', overflow: 'hidden', gridColumn: i === 0 ? '1 / -1' : undefined, minHeight: 82, flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-between', padding: 10, borderTop: '3px solid var(--green)' }}>
        <ShoppingBag size={16} /><span>{p.name}</span>{i === 0 && <img src={watchPhoto} alt="" style={{ position: 'absolute', right: 0, top: 0, height: '100%', width: '48%', objectFit: 'cover' }} />}</button>)}
      </div>}</div>
    <div className="sp-foot"><div><small>{count} {count === 1 ? 'item' : 'items'}</small><div className="sp-total">{money(total)}</div></div>
      <button className="sp-primary" onClick={() => setCart(!cart)}>{cart ? 'Back to grid' : 'Review cart'}<ChevronRight size={14} /></button></div></Panel>
}
