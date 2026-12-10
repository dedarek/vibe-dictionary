import { useState } from 'react'
import {
  ArrowDown, ArrowUp, Banknote, Check,
  GitBranch, GripVertical, Image as ImageIcon, Languages, Layers, ListOrdered,
  MapPin, Play, Plus, Search, ShoppingBag, Store, Tag, Truck, Workflow, X,
} from 'lucide-react'
import { fieldWatchThumb } from '../../data/studioImages'
import { money, Panel, Product, products, Stepper, Tabs } from './PolarisCase'

const orders = [{ id: '#1064', total: 232 }, { id: '#1063', total: 64 }]

export function FlowTestRun() {
  const [order, setOrder] = useState(0)
  const [tested, setTested] = useState(false)
  const matches = orders[order].total >= 200
  return <Panel title="Flow · Test workflow" icon={<Workflow size={19} />}>
    <div className="sp-body sp-stack">
      <label className="sp-field">Test event<select value={order} onChange={e => { setOrder(+e.target.value); setTested(false) }}>
        {orders.map((o, i) => <option key={o.id} value={i}>{o.id} · {money(o.total)}</option>)}
      </select></label>
      <div style={{ backgroundColor: 'var(--soft)', backgroundImage: 'radial-gradient(var(--line) 1px,transparent 1px)', backgroundSize: '9px 9px', borderRadius: 9, padding: 14 }}>
        <div className="sp-slab sp-inline" style={{ background: 'var(--paper)' }}><ShoppingBag size={16} /><b>Order created</b></div>
        <div style={{ marginLeft: 18, height: 16, borderLeft: '2px solid var(--stroke)' }} />
        <div className="sp-slab sp-between" style={{ background: 'var(--paper)' }}><b className="sp-inline"><GitBranch size={16} />Order total ≥ $200</b>
          {tested && <span className={'sp-badge ' + (matches ? 'good' : '')}>{matches ? 'True' : 'False'}</span>}</div>
        <div style={{ margin: '0 0 0 18px', padding: '3px 10px', borderLeft: '2px solid var(--green)' }}><small>Then</small></div>
        <div className="sp-slab sp-between" style={{ marginLeft: 18, background: 'var(--paper)' }}><span className="sp-inline"><Tag size={15} />Add order tags</span><b>VIP</b></div>
      </div>
    </div>
    <div className="sp-foot"><span role="status">{tested ? (matches ? 'Would add tag “VIP”' : 'Tag action skipped') : 'Ready to test'}</span>
      <button className="sp-primary" onClick={() => setTested(true)}><Play size={13} />Run test</button></div>
  </Panel>
}

const cashActivity = [['Starting float', 100], ['Cash payments', 168], ['Cash refund', -32], ['Cash removed', -20]] as const

export function RegisterSession() {
  const [stage, setStage] = useState<'open' | 'count' | 'closed'>('open')
  const [count, setCount] = useState('')
  const expected = cashActivity.reduce((total, [, amount]) => total + amount, 0)
  const valid = /^\d{1,7}(\.\d{1,2})?$/.test(count)
  const difference = valid ? Math.round((Number(count) - expected) * 100) / 100 : 0
  return <Panel title="POS · Register session" icon={<Banknote size={19} />}>
    <div className="sp-body sp-stack">
      <div className="sp-between"><b className="sp-inline"><Store size={16} />Ottawa · Register 1</b><span className={'sp-badge ' + (stage === 'closed' ? '' : 'good')}>{stage === 'closed' ? 'Closed' : 'Open'}</span></div>
      <dl className="sp-lines">{cashActivity.map(([label, amount]) => <div className="sp-line sp-between" key={label}><dt>{label}</dt><dd>{money(amount)}</dd></div>)}</dl>
      <div className="sp-slab sp-between"><b>Expected cash</b><b className="sp-total">{money(expected)}</b></div>
      {stage === 'count' && <label className="sp-field">Counted cash (USD)<input inputMode="decimal" autoFocus placeholder="0.00" value={count} onChange={e => setCount(e.target.value)} /></label>}
      {stage === 'closed' && <div className="sp-between"><b>Counted cash</b><span>{money(Number(count))}</span></div>}
    </div>
    <div className="sp-foot"><span role="status">{stage !== 'open' && valid ? 'Difference ' + money(difference) : 'Cash tracking'}</span>
      {stage === 'count' ? <div className="sp-inline"><button onClick={() => setStage('open')}>Back</button><button className="sp-primary" disabled={!valid} onClick={() => setStage('closed')}>End session</button></div> :
        stage === 'open' && <button className="sp-primary" onClick={() => setStage('count')}>Count cash</button>}</div>
  </Panel>
}

export function BuyGetOffer() {
  const [minimum, setMinimum] = useState(2)
  const [straps, setStraps] = useState(2)
  const [rolls, setRolls] = useState(0)
  const free = Math.min(Math.floor(straps / minimum), rolls)
  return <Panel title="Buy X get Y" icon={<Tag size={19} />}>
    <div className="sp-body sp-stack">
      <div className="sp-slab sp-stack"><div className="sp-between"><b>Customer buys</b><label className="sp-inline"><select aria-label="Qualifying strap quantity" value={minimum} onChange={e => setMinimum(+e.target.value)}>
        {[1, 2, 3].map(n => <option key={n} value={n}>{n} woven {n === 1 ? 'strap' : 'straps'}</option>)}</select></label></div>
        <div className="sp-between"><b>Customer gets</b><span className="sp-inline">1 travel roll <span className="sp-badge good">Free</span></span></div></div>
      <h3>Cart preview</h3>
      <div className="sp-lines">{([1, 2] as const).map(index => <div className="sp-between sp-line" key={index}><Product index={index} /><Stepper name={products[index].name} value={index === 1 ? straps : rolls} change={index === 1 ? setStraps : setRolls} max={6} /></div>)}</div>
      <div className="sp-between"><span>Automatic discount</span><b>{free ? '−' + money(free * products[2].price) : money(0)}</b></div>
    </div><div className="sp-foot"><b>Subtotal</b><output className="sp-total">{money(straps * products[1].price + (rolls - free) * products[2].price)}</output></div>
  </Panel>
}

export function CollectionOrder() {
  const [order, setOrder] = useState([0, 1, 2])
  const [sort, setSort] = useState('Manually')
  const [drag, setDrag] = useState<number | null>(null)
  const manual = sort === 'Manually'
  const shown = manual ? order : [...order].sort((a, b) => sort === 'Product title A–Z'
    ? products[a].name.localeCompare(products[b].name) : products[a].price - products[b].price)
  function move(from: number, to: number) {
    const next = [...order]
    next.splice(to, 0, ...next.splice(from, 1))
    setOrder(next)
  }
  return <Panel title="Field essentials · Collection" icon={<ListOrdered size={19} />}>
    <div className="sp-body sp-stack"><div className="sp-between"><h3>Collection items</h3>
      <select aria-label="Default sort" value={sort} onChange={e => { setSort(e.target.value); setDrag(null) }}>
        {['Manually', 'Product title A–Z', 'Lowest price'].map(value => <option key={value}>{value}</option>)}
      </select></div>
      <ol className="sp-lines" style={{ margin: 0, padding: 0, listStyle: 'none' }}>{shown.map((id, index) =>
        <li className="sp-line sp-between" key={id} draggable={manual} onDragStart={e => { setDrag(index); e.dataTransfer.setData('text/plain', String(id)) }}
          onDragEnd={() => setDrag(null)} onDragOver={e => { if (manual && drag !== null) e.preventDefault() }}
          onDrop={e => { e.preventDefault(); if (manual && drag !== null) move(drag, index); setDrag(null) }}>
          <div className="sp-inline">{manual ? <GripVertical size={14} aria-hidden="true" /> : <small>{index + 1}</small>}<Product index={id} watchImage={fieldWatchThumb} /></div>
          {manual ? <div className="sp-inline">{[-1, 1].map(delta => <button key={delta} disabled={index + delta < 0 || index + delta >= shown.length}
            aria-label={'Move ' + products[id].name + (delta < 0 ? ' up' : ' down')} onClick={() => move(index, index + delta)}>
            {delta < 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}</button>)}</div> : <b>{money(products[id].price)}</b>}
        </li>)}</ol>
    </div></Panel>
}

export function SynonymGroup() {
  const [terms, setTerms] = useState(['strap', 'band'])
  const [draft, setDraft] = useState('')
  const [query, setQuery] = useState('band')
  const word = draft.toLowerCase().trim()
  const search = query.toLowerCase().trim()
  const expanded = terms.includes(search) ? terms : [search]
  const results = products.filter(product => search && expanded.some(term => product.name.toLowerCase().includes(term)))
  function addTerm() {
    if (word && !terms.includes(word)) { setTerms([...terms, word]); setDraft('') }
  }
  return <Panel title="Search & Discovery · Synonyms" icon={<Search size={19} />}>
    <div className="sp-body sp-stack">
      <h3>Synonym group</h3><div className="sp-inline">{terms.map(term =>
        <span className="sp-badge" key={term} style={{ maxWidth: '100%' }}><span style={{ whiteSpace: 'normal', overflowWrap: 'anywhere', minWidth: 0 }}>{term}</span><button className="sp-link" aria-label={'Remove ' + term} disabled={terms.length <= 2} onClick={() => setTerms(terms.filter(t => t !== term))}><X size={13} /></button></span>)}</div>
      <form className="sp-inline" onSubmit={e => { e.preventDefault(); addTerm() }}>
        <input style={{ flex: '1 1 130px' }} aria-label="New synonym" placeholder="e.g. wristband" maxLength={40} value={draft} onChange={e => setDraft(e.target.value)} />
        <button disabled={!word || terms.includes(word)}><Plus size={14} />Add</button></form>
      <div className="sp-slab sp-stack"><label className="sp-field">Storefront search preview<input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <div aria-live="polite">{results.length ? results.map(product => <div className="sp-line sp-between" key={product.sku}><b>{product.name}</b>{money(product.price)}</div>) : <small>{search ? 'No products found' : 'Enter a search term'}</small>}</div></div>
    </div></Panel>
}

export function ComplementaryProducts() {
  const [selected, setSelected] = useState<number[]>([1])
  const [view, setView] = useState('Recommendations')
  const [cart, setCart] = useState<number[]>([])
  return <Panel title="Complementary products" icon={<ShoppingBag size={19} />}>
    <div className="sp-body sp-stack">
      <Product index={0} watchImage={fieldWatchThumb} />
      <Tabs values={['Recommendations', 'Storefront preview']} value={view} change={setView} />
      {view === 'Recommendations' ? <div className="sp-lines">{([1, 2] as const).map(id => <label className="sp-between sp-line" key={id}>
        <Product index={id} /><input type="checkbox" aria-label={'Recommend ' + products[id].name} checked={selected.includes(id)}
          onChange={() => setSelected(selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id])} /></label>)}</div> :
        <div className="sp-slab sp-stack"><h3>Pairs well with</h3>
          {selected.filter(id => !cart.includes(id)).map(id => <div className="sp-between" key={id}><Product index={id} watchImage={fieldWatchThumb} />
            <button aria-label={'Add ' + products[id].name + ' to cart'} onClick={() => setCart([...cart, id])}><Plus size={14} />{money(products[id].price)}</button></div>)}
          {selected.every(id => cart.includes(id)) && <small>No more recommendations</small>}</div>}
    </div>
    {view === 'Storefront preview' && <div className="sp-foot"><span className="sp-inline" role="status"><ShoppingBag size={14} />Cart · {cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
      {cart.length > 0 && <button onClick={() => setCart([])}>Empty preview cart</button>}</div>}
  </Panel>
}

export function VolumePricing() {
  const [quantity, setQuantity] = useState(12)
  const [breakAt, setBreakAt] = useState(24)
  const tiers = [{ min: 6, price: 32 }, { min: breakAt, price: 28 }, { min: 60, price: 24 }]
  const active = quantity >= 60 ? 2 : quantity >= breakAt ? 1 : 0
  return <Panel title="Catalog · Volume pricing" icon={<Layers size={19} />}>
    <div className="sp-body sp-stack"><Product index={1} />
      <label className="sp-field">First quantity price break<select value={breakAt} onChange={e => setBreakAt(+e.target.value)}>
        {[12, 24, 36].map(n => <option key={n} value={n}>{n} units</option>)}</select></label>
      <table><thead><tr><th>Quantity</th><th className="sp-num">Unit price</th></tr></thead>
        <tbody>{tiers.map((tier, i) => <tr key={tier.min} style={{ background: i === active ? 'var(--soft)' : undefined }}><td>{tier.min}+ {i === active && <span className="sp-badge good">Applied</span>}</td><td className="sp-num">{money(tier.price)}</td></tr>)}</tbody></table>
      <div className="sp-between"><div><b>Order quantity</b><br /><small>Minimum 6 · Increments of 6</small></div><div className="sp-step">
        <button aria-label="Remove six units" disabled={quantity <= 6} onClick={() => setQuantity(quantity - 6)}>−</button><output>{quantity}</output>
        <button aria-label="Add six units" onClick={() => setQuantity(quantity + 6)}>+</button></div></div>
    </div><div className="sp-foot"><span>Wholesale subtotal</span><output className="sp-total">{money(quantity * tiers[active].price)}</output></div>
  </Panel>
}

const translations = { French: 'Bracelet tissé', German: 'Gewebtes Armband' }
export function TranslateProduct() {
  const [language, setLanguage] = useState<keyof typeof translations>('French')
  const [saved, setSaved] = useState(translations)
  const [drafts, setDrafts] = useState(translations)
  const dirty = drafts[language] !== saved[language]
  return <Panel title="Translate & Adapt" icon={<Languages size={19} />}>
    <div className="sp-body sp-stack"><div className="sp-between"><Product index={1} />
      <select aria-label="Translation language" value={language} onChange={e => setLanguage(e.target.value as keyof typeof translations)}><option>French</option><option>German</option></select></div>
      <div className="sp-pair"><div className="sp-field"><b>English</b><div className="sp-slab">{products[1].name}</div></div>
        <label className="sp-field">{language}<input aria-label={language + ' product title'} maxLength={100} value={drafts[language]} onChange={e => setDrafts({ ...drafts, [language]: e.target.value })} /></label></div>
      <div className="sp-slab sp-stack"><small className="sp-inline"><Store size={14} />Online store · {language}</small>
        <b lang={saved[language] ? language === 'French' ? 'fr' : 'de' : 'en'} style={{ fontSize: 20, overflowWrap: 'anywhere' }}>{saved[language] || products[1].name}</b></div>
    </div><div className="sp-foot"><span role="status">{dirty ? 'Unsaved translation' : 'Saved'}</span><div className="sp-inline">
      {dirty && <button onClick={() => setDrafts({ ...drafts, [language]: saved[language] })}>Discard</button>}
      <button className="sp-primary" disabled={!dirty} onClick={() => {
        const title = drafts[language].trim()
        setSaved({ ...saved, [language]: title }); setDrafts({ ...drafts, [language]: title })
      }}>Save translation</button></div></div>
  </Panel>
}

const deliveryStops = [{ name: 'Centretown', km: 3 }, { name: 'Westboro', km: 7 }, { name: 'Bayshore', km: 11 }]
export function LocalDeliveryZone() {
  const [radius, setRadius] = useState(8)
  const [stop, setStop] = useState(1)
  const [basket, setBasket] = useState(32)
  const address = deliveryStops[stop]
  const eligible = address.km <= radius && basket >= 30
  const pinX = 108 + address.km * 8
  return <Panel title="Local delivery · Ottawa" icon={<Truck size={19} />}>
    <div className="sp-body sp-stack">
      <svg viewBox="0 0 320 116" role="img" aria-label={'Delivery radius ' + radius + ' km. ' + address.name + ' is ' + address.km + ' km from the store.'}
        style={{ display: 'block', width: '100%', height: 142, background: 'var(--soft)', borderRadius: 9, border: '1px solid var(--line)' }}>
        <g stroke="var(--line)" strokeWidth="2" transform="rotate(-14 160 58)">
          {[0, 28, 56, 84, 112, 140].map(y => <path key={y} d={'M-50 ' + y + 'h420'} />)}
          {[8, 40, 72, 104, 136, 168, 200, 232, 264, 296, 328].map(x => <path key={x} d={'M' + x + ' -60v235'} />)}
        </g>
        <path d="M-10 76Q35 29 90 40T175 24T250 22T333 0" fill="none" stroke="var(--chart)" opacity=".35" strokeWidth="12" />
        <circle cx="108" cy="65" r={radius * 8} fill="var(--green)" fillOpacity=".12" stroke="var(--green)" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d={'M108 65H' + pinX} stroke="var(--ink)" strokeDasharray="3 3" />
        <rect x="96" y="53" width="24" height="24" rx="6" fill="var(--primary)" /><Store x="100" y="57" width="16" height="16" stroke="var(--on-primary)" />
        <circle cx={pinX} cy="65" r="4" fill="var(--blue)" /><MapPin x={pinX - 9} y="45" width="18" height="20" fill="var(--paper)" stroke="var(--blue)" />
      </svg>
      <div className="sp-between"><label className="sp-inline">Delivery radius<select value={radius} onChange={e => setRadius(+e.target.value)}>
        {[4, 8, 12].map(n => <option key={n} value={n}>{n} km</option>)}</select></label><small>$5 delivery · $30 minimum</small></div>
      <div className="sp-pair"><label className="sp-field">Test address<select value={stop} onChange={e => setStop(+e.target.value)}>{deliveryStops.map((item, i) => <option key={item.name} value={i}>{item.name} · {item.km} km</option>)}</select></label>
        <label className="sp-field">Cart subtotal<select value={basket} onChange={e => setBasket(+e.target.value)}>{[20, 32, 64].map(n => <option key={n} value={n}>{money(n)}</option>)}</select></label></div>
    </div><div className="sp-foot"><b>Checkout preview</b><span role="status" className={'sp-badge ' + (eligible ? 'good' : 'wait')}>{eligible ? 'Local delivery · $5.00' : address.km > radius ? 'Outside delivery radius' : 'Below order minimum'}</span></div>
  </Panel>
}

const bandMedia = [
  { name: 'Forest', weave: '#405c50', thread: '#779784', ground: '#dfe6df' },
  { name: 'Sand', weave: '#aa885d', thread: '#e2c18e', ground: '#ebe3d3' },
  { name: 'Slate', weave: '#4b586a', thread: '#8998b0', ground: '#dfe3ea' },
]
function BandImage({ image }: { image: number }) {
  const media = bandMedia[image]
  return <svg viewBox="0 0 140 84" role="img" aria-label={media.name + ' woven strap'} style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 6 }}>
    <rect width="140" height="84" fill={media.ground} />
    <g transform="rotate(28 70 42)">
      <rect x="53" y="-22" width="34" height="131" rx="6" fill={media.weave} />
      {Array.from({ length: 32 }, (_, i) => <path key={i} d={'M55 ' + (i * 4 - 24) + 'l30 2'} stroke={media.thread} strokeWidth="1.6" />)}
      <path d="M58 -18v123m24-123v123" stroke={media.thread} strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="50" y="14" width="40" height="19" rx="4" fill="none" stroke="#414a4a" strokeWidth="5" />
      <rect x="50" y="13" width="40" height="19" rx="4" fill="none" stroke="#d1d6d3" strokeWidth="3" />
      <path d="M70 12v15" stroke="#e2e6e3" strokeWidth="3" />{[55, 66, 77].map(y => <circle key={y} cx="70" cy={y} r="2" fill="#303836" />)}
    </g></svg>
}

export function VariantImage() {
  const [assigned, setAssigned] = useState([0, 1, 2])
  const [variant, setVariant] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  return <Panel title="Woven strap · Variant media" icon={<ImageIcon size={19} />}>
    <div className="sp-body sp-stack">
      <label className="sp-field">Variant<select value={variant} onChange={e => { setVariant(+e.target.value); setPick(null) }}>{bandMedia.map((m, i) =>
        <option key={m.name} value={i}>{m.name} / 20 mm</option>)}</select></label>
      {pick === null ? <div className="sp-slab sp-between"><div style={{ width: 124 }}><BandImage image={assigned[variant]} /></div>
        <div><b>{bandMedia[assigned[variant]].name.toLowerCase()}-strap.jpg</b><br /><small>Assigned image</small></div></div> :
        <div className="sp-stack"><h3>Select product image</h3><div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 8 }}>
          {bandMedia.map((m, i) => <button key={m.name} aria-label={'Select ' + m.name + ' image'} aria-pressed={pick === i}
            style={{ display: 'grid', padding: 4, gap: 3, borderColor: pick === i ? 'var(--blue)' : 'var(--line)', boxShadow: pick === i ? 'inset 0 0 0 1px var(--blue)' : undefined }}
            onClick={() => setPick(i)}><BandImage image={i} /><span>{m.name}</span></button>)}</div></div>}
    </div><div className="sp-foot"><small>Product media · 3 images</small>{pick === null ? <button onClick={() => setPick(assigned[variant])}>Change image</button> :
      <div className="sp-inline"><button onClick={() => setPick(null)}>Cancel</button><button className="sp-primary" onClick={() => {
        setAssigned(assigned.map((image, i) => i === variant ? pick : image)); setPick(null)
      }}><Check size={14} />Done</button></div>}</div>
  </Panel>
}
