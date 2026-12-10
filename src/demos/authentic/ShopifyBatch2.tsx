import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUp, Boxes, Check, ChevronRight, CornerDownRight,
  CreditCard, Eye, EyeOff, Gift, GripVertical, Landmark, LayoutTemplate, ListTree,
  MapPin, PackageCheck, RotateCcw, Search, ShoppingBag, Truck, UsersRound,
} from 'lucide-react'
import { fieldWatchBanner, fieldWatchThumb } from '../../data/studioImages'
import { money, Panel, Product, products, Stepper, Tabs } from './PolarisCase'

// Products › Gift cards. Shopify shows only the final four characters on the detail page.
export function GiftCardIssue() {
  const [value, setValue] = useState('50.00')
  const [customer, setCustomer] = useState('No customer')
  const [code, setCode] = useState('')
  const [detail, setDetail] = useState(false)
  const amount = Number(value)
  return <Panel title={code ? 'Gift card details' : 'Create gift card'} icon={<Gift size={19} />}>
    <form onSubmit={e => {
      e.preventDefault()
      const bytes = crypto.getRandomValues(new Uint8Array(8))
      setCode(Array.from(bytes, n => n.toString(16).padStart(2, '0')).join('').toUpperCase())
    }}>
      <div className="sp-body sp-stack">
        <div style={{ background: '#004c3f', color: '#effff6', padding: '16px 18px', borderRadius: 10 }}>
          <div className="sp-between"><b>Field Supply</b><CreditCard size={22} /></div>
          <div className="sp-total" style={{ margin: '13px 0 5px' }}>{money(amount || 0)}</div>
          <code aria-live="polite">{code && !detail ? code.match(/.{4}/g)?.join(' ') : '•••• •••• •••• ' + (code.slice(-4) || '••••')}</code>
        </div>
        {code ? <div className="sp-between"><span className="sp-badge good">Active</span><b>{customer}</b></div> : <>
          <label className="sp-field">Initial value (USD)<input required type="number" min=".01" step=".01" max="2000" value={value} onChange={e => setValue(e.target.value)} /></label>
          <label className="sp-field">Customer<select value={customer} onChange={e => setCustomer(e.target.value)}><option>No customer</option><option>Avery Stone</option><option>Noor Malik</option></select></label>
        </>}
      </div>
      <div className="sp-foot">{!code ? <><small>No expiration date</small><button className="sp-primary" disabled={amount <= 0 || amount > 2000}>Create gift card</button></> :
        <><small>{detail ? 'Balance ' + money(amount) : 'Save this code before closing.'}</small>
          {detail ? <button type="button" onClick={() => { setCode(''); setDetail(false); setValue('50.00'); setCustomer('No customer') }}>Create another</button> :
            <button type="button" className="sp-primary" onClick={() => setDetail(true)}>Done</button>}</>}
      </div>
    </form>
  </Panel>
}

const payouts = [
  { day: 'Dec 8', status: 'Deposited', rows: [{ order: '#1048', gross: 232, fee: 7.03 }, { order: '#1047', gross: 64, fee: 2.16 }, { order: '#1041', gross: -32, fee: 0 }] },
  { day: 'Dec 5', status: 'Deposited', rows: [{ order: '#1045', gross: 54, fee: 1.87 }, { order: '#1044', gross: 168, fee: 5.17 }] },
]

export function PayoutDetail() {
  const [selected, setSelected] = useState(0)
  const [view, setView] = useState('Breakdown')
  const payout = payouts[selected]
  const charges = payout.rows.reduce((sum, r) => sum + Math.max(r.gross, 0), 0)
  const refunds = payout.rows.reduce((sum, r) => sum + Math.min(r.gross, 0), 0)
  const fees = payout.rows.reduce((sum, r) => sum + r.fee, 0)
  return <Panel title="Shopify Payments payouts" icon={<Landmark size={19} />}><div className="sp-body sp-stack">
    <div className="sp-between"><select aria-label="Payout date" value={selected} onChange={e => setSelected(+e.target.value)}>
      {payouts.map((p, i) => <option key={p.day} value={i}>{p.day} payout</option>)}</select><span className="sp-badge good"><Check size={12} />{payout.status}</span></div>
    <div><div className="sp-total">{money(charges + refunds - fees)}</div><small>USD · Checking •••• 4208</small></div>
    <Tabs values={['Breakdown', 'Transactions']} value={view} change={setView} />
    {view === 'Breakdown' ? <dl className="sp-lines">{Object.entries({ Charges: charges, Refunds: refunds, Fees: -fees }).map(([label, n]) =>
      <div className="sp-line sp-between" key={label}><dt>{label}</dt><dd>{money(n)}</dd></div>)}</dl> :
      <table><thead><tr><th>Order</th><th>Type</th><th className="sp-num">Net</th></tr></thead><tbody>{payout.rows.map(r =>
        <tr key={r.order}><td>{r.order}</td><td>{r.gross < 0 ? 'Refund' : 'Charge'}</td><td className="sp-num">{money(r.gross - r.fee)}</td></tr>)}</tbody></table>}
  </div></Panel>
}

const themeSections = ['Image banner', 'Rich text', 'Featured collection']

export function ThemeSections() {
  const [order, setOrder] = useState(themeSections)
  const [hidden, setHidden] = useState<string[]>([])
  function move(from: number, to: number) {
    if (from < 0 || to < 0 || to >= order.length) return
    const next = [...order]
    next.splice(to, 0, next.splice(from, 1)[0])
    setOrder(next)
  }
  return <Panel title="Theme editor" icon={<LayoutTemplate size={19} />}>
    <div className="sp-body sp-stack"><div className="sp-between"><b>Dawn</b><span className="sp-badge">Home page</span></div>
      <div className="sp-slab" aria-label="Storefront preview" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="sp-between" style={{ padding: '7px 12px', background: 'var(--paper)' }}><b style={{ fontFamily: 'Georgia, serif' }}>FIELD SUPPLY</b><ShoppingBag size={14} /></div>
        {order.filter(s => !hidden.includes(s)).map(s => <div key={s} data-section={s}>
          {s === 'Image banner' ? <div style={{ position: 'relative', background: '#242724', color: 'white' }}>
            <img src={fieldWatchBanner} alt="Field watch movement" style={{ height: 82, width: '100%', objectFit: 'cover', display: 'block', opacity: .56 }} />
            <strong style={{ position: 'absolute', left: 12, bottom: 9, font: 'bold 21px Georgia, serif' }}>The Field Series</strong></div> :
          s === 'Rich text' ? <p style={{ padding: '9px 12px', fontFamily: 'Georgia, serif' }}>Instruments for the everyday.</p> :
            <div className="sp-row" style={{ padding: '7px 12px' }}><span className="sp-thumb" aria-hidden="true"><i className="sp-strap" /></span><span>Woven strap<br /><small>{money(32)}</small></span></div>}
        </div>)}
      </div>
      <div className="sp-lines">{order.map((s, i) => <div className="sp-line sp-between" key={s} onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault(); move(order.indexOf(e.dataTransfer.getData('text/plain')), i) }}>
        <b className="sp-inline"><span draggable title={'Drag ' + s} style={{ cursor: 'grab', display: 'inline-flex' }} onDragStart={e => e.dataTransfer.setData('text/plain', s)}><GripVertical size={15} /></span>{s}</b>
        <div className="sp-inline"><button aria-label={'Move ' + s + ' up'} disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp size={13} /></button>
          <button aria-label={'Move ' + s + ' down'} disabled={i === order.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={13} /></button>
          <button aria-label={'Show ' + s} aria-pressed={!hidden.includes(s)} onClick={() => setHidden(hidden.includes(s) ? hidden.filter(x => x !== s) : [...hidden, s])}>{hidden.includes(s) ? <EyeOff size={14} /> : <Eye size={14} />}</button></div>
      </div>)}</div>
    </div></Panel>
}

const componentStock = [8, 14]
export function BundleInventory() {
  const [quantities, setQuantities] = useState([1, 2])
  const capacity = quantities.map((qty, i) => Math.floor(componentStock[i] / qty))
  return <Panel title="Field kit bundle" icon={<Boxes size={19} />}><div className="sp-body sp-stack">
    <h3>Components</h3><div className="sp-lines">{quantities.map((qty, i) =>
      <div className="sp-line sp-between" key={products[i].sku}><Product index={i} watchImage={fieldWatchThumb} />
        <label className="sp-field">{'Units per bundle'}<select aria-label={'Units per bundle for ' + products[i].name} value={qty}
          onChange={e => setQuantities(quantities.map((n, j) => i === j ? +e.target.value : n))}>{[1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}</select></label></div>)}</div>
    <div className="sp-slab sp-stack"><div className="sp-between"><h3>Bundle inventory</h3><span className="sp-badge good">{Math.min(...capacity)} available</span></div>
      {capacity.map((n, i) => <div key={i}><div className="sp-between"><span>{products[i].name}</span><small>{componentStock[i]} in stock · {n} kits</small></div>
        <div style={{ marginTop: 4, height: 5, background: 'var(--line)', borderRadius: 4 }}><div style={{ width: n / 14 * 100 + '%', height: '100%', borderRadius: 4, background: 'var(--green)' }} /></div>
      </div>)}</div>
  </div></Panel>
}

// Receive a shipment in separate passes. Only accepted units enter destination stock.
export function TransferReceipt() {
  const [received, setReceived] = useState({ Accept: 0, Reject: 0, Cancel: 0 })
  const [action, setAction] = useState<keyof typeof received>('Accept')
  const [quantity, setQuantity] = useState(4)
  const remaining = 6 - received.Accept - received.Reject - received.Cancel
  return <Panel title="Receive transfer #T1006" icon={<PackageCheck size={19} />}>
    <div className="sp-body sp-stack"><div className="sp-slab sp-between"><b className="sp-inline"><MapPin size={14} />Ottawa <ArrowRight size={14} /> Toronto</b>
      <span className={'sp-badge ' + (remaining ? 'wait' : 'good')}>{remaining ? 'In progress' : 'Transferred'}</span></div>
      <Product index={1} />
      {remaining > 0 && <div className="sp-between"><label className="sp-field">Receive action<select value={action} onChange={e => setAction(e.target.value as keyof typeof received)}>
        {Object.keys(received).map(s => <option key={s}>{s}</option>)}</select></label><div className="sp-field">Receiving<Stepper name="Receiving quantity" value={quantity} max={remaining} change={setQuantity} /></div></div>}
      <dl className="sp-lines">{Object.entries({ Accepted: received.Accept, Rejected: received.Reject, Canceled: received.Cancel }).map(([k, v]) =>
        <div key={k} className="sp-between sp-line"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </div><div className="sp-foot"><b aria-live="polite">{remaining} of 6 remaining</b>
      {remaining > 0 && <button className="sp-primary" disabled={!quantity} onClick={() => {
        setReceived({ ...received, [action]: received[action] + quantity })
        setQuantity(remaining - quantity)
      }}>Save receipt</button>}</div>
  </Panel>
}

export function CreateReturn() {
  const [qty, setQty] = useState(1)
  const [reason, setReason] = useState('Changed mind')
  const [created, setCreated] = useState(false)
  return <Panel title={created ? 'Return #1048-R1' : 'Create return · #1048'} icon={<RotateCcw size={19} />}>
    <div className="sp-body sp-stack"><div className="sp-between"><Product index={1} />
      {created ? <b>× {qty}</b> : <Stepper name="Return quantity" value={qty} max={2} change={setQty} />}</div>
      {created ? <div className="sp-slab sp-stack"><div className="sp-between"><b>Return in progress</b><span className="sp-badge wait">Open</span></div><span>{reason} · No shipping required</span></div> :
        <><label className="sp-field">Return reason<select value={reason} onChange={e => setReason(e.target.value)}>
          <option>Changed mind</option><option>Item damaged</option><option>Wrong item</option></select></label>
          <div className="sp-between"><span>Return shipping</span><b>No shipping required</b></div></>}
    </div><div className="sp-foot"><div><small>Items subtotal</small><div className="sp-total">{money(qty * products[1].price)}</div></div>
      {created ? <span className="sp-badge">Refund pending</span> : <button className="sp-primary" disabled={!qty} onClick={() => setCreated(true)}>Create return</button>}</div>
  </Panel>
}

const customers = [
  { name: 'Avery Stone', orders: 5, spent: 418, color: '#bce5dd' },
  { name: 'Noor Malik', orders: 3, spent: 254, color: '#e1d4f5' },
  { name: 'Riley Park', orders: 1, spent: 64, color: '#f5d7b6' },
]

export function CustomerSegment() {
  const [field, setField] = useState('number_of_orders')
  const [threshold, setThreshold] = useState('3')
  const [applied, setApplied] = useState({ field, threshold })
  const matches = customers.filter(c => (applied.field === 'number_of_orders' ? c.orders : c.spent) >= +applied.threshold)
  const changed = field !== applied.field || threshold !== applied.threshold
  return <Panel title="Customer segment" icon={<UsersRound size={19} />}>
    <form className="sp-body sp-stack" onSubmit={e => { e.preventDefault(); setApplied({ field, threshold }) }}>
      <div className="sp-pair"><label className="sp-field">Filter<select value={field} onChange={e => setField(e.target.value)}>
        <option value="number_of_orders">Number of orders</option><option value="amount_spent">Amount spent</option></select></label>
        <label className="sp-field">At least<input type="number" min="0" step={field === 'number_of_orders' ? '1' : '.01'} required value={threshold} onChange={e => setThreshold(e.target.value)} /></label></div>
      <div className="sp-slab" style={{ overflowWrap: 'anywhere' }}><code><b style={{ color: 'var(--green)' }}>WHERE</b> {field} &gt;= {threshold || '…'}</code></div>
      <div className="sp-between"><b aria-live="polite">{matches.length} matching {matches.length === 1 ? 'customer' : 'customers'}</b><button className="sp-primary" disabled={!changed || !threshold || +threshold < 0}>Run query</button></div>
      <div className="sp-lines">{matches.map(c => <div className="sp-between sp-line" key={c.name}><div className="sp-inline">
        <b aria-hidden="true" style={{ display: 'grid', placeItems: 'center', width: 29, height: 29, borderRadius: 8, background: c.color, color: '#303030' }}>{c.name.split(' ').map(word => word[0]).join('')}</b>
        <b>{c.name}</b></div><small>{c.orders} orders · {money(c.spent)}</small></div>)}
        {!matches.length && <p className="sp-line">No customers match this query.</p>}</div>
    </form></Panel>
}

const menuDestinations = [
  { title: 'Field watches', path: '/collections/watches' },
  { title: 'Straps', path: '/collections/straps' },
  { title: 'Travel rolls', path: '/collections/travel-rolls' },
]
export function StoreMenu() {
  const [links, setLinks] = useState([{ title: 'Field watches', destination: 0, nested: true }])
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState('')
  const [destination, setDestination] = useState(1)
  const [nested, setNested] = useState(true)
  const [expanded, setExpanded] = useState(true)
  return <Panel title="Main menu" icon={<ListTree size={19} />}><div className="sp-body sp-stack">
    <div className="sp-slab sp-lines">
      <div className="sp-line"><b>Home</b></div>
      <button className="sp-link" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} style={{ width: '100%', justifyContent: 'space-between', color: 'var(--ink)' }}>
        Shop<ChevronRight size={15} style={{ transform: expanded ? 'rotate(90deg)' : undefined }} /></button>
      {links.filter(item => !item.nested || expanded).map(item => <div key={item.title} className="sp-inline sp-line" style={{ paddingLeft: item.nested ? 17 : 0, overflowWrap: 'anywhere' }}>
        {item.nested && <CornerDownRight size={15} />}<span><b>{item.title}</b><br /><small>{menuDestinations[item.destination].path}</small></span></div>)}
    </div>
    {editing ? <form className="sp-stack" onSubmit={e => {
      e.preventDefault()
      setLinks([...links, { title: title.trim(), destination, nested }].sort((a, b) => Number(b.nested) - Number(a.nested)))
      if (nested) setExpanded(true)
      setEditing(false)
    }}>
      <label className="sp-field">Link<select value={destination} onChange={e => { setDestination(+e.target.value); setTitle(menuDestinations[+e.target.value].title) }}>
        {menuDestinations.map((d, i) => <option key={d.path} value={i}>{d.title}</option>)}</select></label>
      <label className="sp-field">Label<input value={title} required maxLength={60} onChange={e => setTitle(e.target.value)} /></label>
      <label className="sp-field">Place in<select value={nested ? 'Shop' : 'Main menu'} onChange={e => setNested(e.target.value === 'Shop')}><option>Shop</option><option>Main menu</option></select></label>
      <div className="sp-between"><button type="button" onClick={() => setEditing(false)}>Cancel</button>
        <button className="sp-primary" disabled={!title.trim() || links.some(item => item.title === title.trim())}>Add item</button></div>
    </form> : <button onClick={() => { setDestination(1); setTitle('Straps'); setNested(true); setEditing(true) }}>Add menu item</button>}
  </div></Panel>
}

export function ShippingThreshold() {
  const [rate, setRate] = useState('6.00')
  const [minimum, setMinimum] = useState('75')
  const [freeShipping, setFreeShipping] = useState(true)
  const [subtotal, setSubtotal] = useState(60)
  const valid = rate.trim() !== '' && +rate >= 0 && (!freeShipping || (minimum.trim() !== '' && +minimum >= 0))
  const free = (freeShipping && subtotal >= +minimum) || +rate === 0
  return <Panel title="Standard shipping" icon={<Truck size={19} />}><div className="sp-body sp-stack">
    <div className="sp-between"><b>Domestic shipping</b><span className="sp-badge">United States</span></div>
    <label className="sp-field">Flat rate (USD)<input type="number" min="0" step=".01" value={rate} onChange={e => setRate(e.target.value)} /></label>
    <label className="sp-inline"><input type="checkbox" checked={freeShipping} onChange={e => setFreeShipping(e.target.checked)} />Offer free shipping</label>
    {freeShipping && <label className="sp-field">Minimum order amount (USD)<input type="number" min="0" step=".01" value={minimum} onChange={e => setMinimum(e.target.value)} /></label>}
    <div className="sp-slab sp-stack"><div className="sp-between"><b>Checkout preview</b><small>USD</small></div>
      <label className="sp-field"><span className="sp-between">Order subtotal <b>{money(subtotal)}</b></span>
        <input type="range" min="0" max="200" step="1" value={subtotal} onChange={e => setSubtotal(+e.target.value)} style={{ accentColor: 'var(--green)', padding: 0 }} /></label>
      <div className="sp-between"><span>Standard shipping</span><output className={'sp-badge ' + (valid && free ? 'good' : '')}>{!valid ? 'Enter a valid rate' : free ? 'Free' : money(+rate)}</output></div>
    </div>
  </div></Panel>
}

// Search & Discovery › Product boosts. Each saved search term promotes its assigned product.
const searchQueries = ['watch accessories', 'travel essentials']
const searchOrder = [[1, 2, 0], [2, 0, 1]]
export function ProductBoost() {
  const [query, setQuery] = useState(0)
  const [product, setProduct] = useState(2)
  const [boosts, setBoosts] = useState<(number | null)[]>([null, null])
  const boosted = boosts[query]
  const order = boosted === null ? searchOrder[query] : [boosted, ...searchOrder[query].filter(i => i !== boosted)]
  function save(value: number | null) {
    setBoosts(boosts.map((n, i) => i === query ? value : n))
  }
  return <Panel title="Product boosts" icon={<Search size={19} />}><div className="sp-body sp-stack">
    <label className="sp-field">Search term<select value={query} onChange={e => setQuery(+e.target.value)}>{searchQueries.map((q, i) => <option value={i} key={q}>{q}</option>)}</select></label>
    <div className="sp-between"><label className="sp-field" style={{ flex: 1 }}>Product<select value={product} onChange={e => setProduct(+e.target.value)}>
      {products.map((p, i) => <option key={p.sku} value={i}>{p.name}</option>)}</select></label><button style={{ alignSelf: 'end' }} className="sp-primary" disabled={boosted === product} onClick={() => save(product)}>Save boost</button></div>
    <div className="sp-slab"><div className="sp-between"><h3>Search preview</h3>{boosted !== null && <button className="sp-link" onClick={() => save(null)}>Remove boost</button>}</div>
      <ol style={{ padding: 0, margin: 0, listStyle: 'none' }}>{order.map((i, rank) => <li className="sp-line sp-between" key={i}><div className="sp-inline"><small>{rank + 1}</small><Product index={i} watchImage={fieldWatchThumb} /></div>
        {i === boosted && <span className="sp-badge good">Boosted</span>}</li>)}</ol>
    </div>
  </div></Panel>
}
