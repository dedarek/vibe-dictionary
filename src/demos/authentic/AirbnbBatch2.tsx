import { useId, useState } from 'react'
import {
  Bath, Check, ChevronLeft, ChevronRight, Clock3, DoorOpen, Eye, EyeOff,
  KeyRound, Lamp, LockKeyhole, MapPin, MessageSquare, Plus, ThumbsDown, ThumbsUp, Trash2,
} from 'lucide-react'
import { portoDiningCover, portoDiningSmall, portoFacadeCover, portoFacadeSmall, portoRiverCover, portoRiverSmall } from '../../data/studioImages'
import { AirCase } from './AirCase'

const homes = [
  { name: 'The tiled townhouse', area: 'Bonfim', photo: portoFacadeSmall, features: ['entry', 'parking'] },
  { name: 'Douro terrace', area: 'Ribeira', photo: portoRiverSmall, features: ['entry', 'shower'] },
  { name: 'The courtyard flat', area: 'Cedofeita', photo: portoDiningSmall, features: ['shower', 'parking'] },
]

function HomeLine({ home }: { home: typeof homes[number] }) {
  return <div className="air-row"><img className="air-mini" src={home.photo} alt="" />
    <div><h3>{home.name}</h3><small>{home.area} · Porto</small></div>
  </div>
}

// Airbnb Help Center 1236 — collaborators can vote up or down and leave listing notes.
function WishlistEntry({ home, initialVotes }: { home: typeof homes[number]; initialVotes: number }) {
  const [vote, setVote] = useState(0)
  const [note, setNote] = useState('')
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState(false)
  return <article className="air-stack air-divider">
    <HomeLine home={home} />
    <div className="air-split"><div className="air-row" role="group" aria-label={'Votes for ' + home.name}>
      <button className="air-choice air-row" aria-label={'Vote up for ' + home.name} aria-pressed={vote === 1} onClick={() => setVote(vote === 1 ? 0 : 1)}><ThumbsUp size={15} />{initialVotes + Number(vote === 1)}</button>
      <button className="air-choice air-row" aria-label={'Vote down for ' + home.name} aria-pressed={vote === -1} onClick={() => setVote(vote === -1 ? 0 : -1)}><ThumbsDown size={15} />{Number(vote === -1)}</button>
    </div><button className="air-link" aria-expanded={editing} onClick={() => { setDraft(note); setEditing(!editing) }}>{note ? 'Edit note' : 'Add note'}</button></div>
    {editing ? <form className="air-row" onSubmit={e => { e.preventDefault(); setNote(draft.trim()); setEditing(false) }}>
      <input className="air-field" style={{ minWidth: 0, flex: 1 }} autoFocus aria-label={'Note for ' + home.name} maxLength={180} value={draft} onChange={e => setDraft(e.target.value)} placeholder="Note for the group" />
      <button className="air-solid" disabled={!draft.trim() && !note}>Save</button>
    </form> : note && <p className="air-row"><MessageSquare size={16} />{note}</p>}
  </article>
}

export function SharedWishlist() {
  return <AirCase label="Shared wishlist" styles={'.air-case[aria-label="Shared wishlist"] article p{overflow-wrap:anywhere}'}>
    <header><h2>Porto weekend</h2><small>Shared wishlist · You, Inês and Sam</small></header>
    {homes.slice(0, 2).map((home, i) => <WishlistEntry key={home.name} home={home} initialVotes={2 - i} />)}
  </AirCase>
}

const spaces = [
  { name: 'Dining area', image: portoDiningCover, alt: 'Dining space in Porto', caption: 'The table by the window is yours for breakfast.' },
  { name: 'Exterior', image: portoFacadeCover, alt: 'Street-facing exterior in Porto', caption: 'The guest entrance faces the street.' },
  { name: 'Scenic views', image: portoRiverCover, alt: 'Looking across the Douro waterfront', caption: 'Look across the river toward Gaia.' },
]

// Listings editor — photo tour with room-specific captions and accessible image descriptions.
export function PhotoTour() {
  const [room, setRoom] = useState(0)
  const [captions, setCaptions] = useState(spaces.map(space => space.caption))
  const [draft, setDraft] = useState<string | null>(null)
  const space = spaces[room]
  return <AirCase label="Photo tour" styles={`
    .air-tour-spaces{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
    .air-tour-spaces button{min-width:0;background:none;border:0;text-align:left;padding:4px;border-radius:12px;font-size:13px}
    .air-tour-spaces img{width:100%;aspect-ratio:1.9;border-radius:9px;margin-bottom:5px}
    .air-tour-spaces button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--ink)}
  `}>
    <h2>Photo tour</h2>
    <div className="air-tour-spaces">{spaces.map((s, i) => <button key={s.name} aria-pressed={room === i} onClick={() => { setRoom(i); setDraft(null) }}><img src={s.image} alt="" />{s.name}</button>)}</div>
    <figure className="air-photo"><img src={space.image} alt={space.alt} /></figure>
    <div className="air-split"><h3>{space.name}</h3><button className="air-link" onClick={() => setDraft(draft === null ? captions[room] : null)}>{draft === null ? 'Edit caption' : 'Cancel'}</button></div>
    {draft === null ? <p>{captions[room]}</p> : <form className="air-stack" onSubmit={e => { e.preventDefault(); setCaptions(captions.map((c, i) => i === room ? draft.trim() : c)); setDraft(null) }}>
      <input aria-label="Photo caption" className="air-field" autoFocus maxLength={240} value={draft} onChange={e => setDraft(e.target.value)} />
      <button className="air-solid">Save caption</button>
    </form>}
  </AirCase>
}

const accessFeatures = [
  { key: 'entry', name: 'Step-free guest entrance' },
  { key: 'parking', name: 'Disabled parking spot' },
  { key: 'shower', name: 'Step-free shower' },
]

// Airbnb Help Center 3138 — search by the specific features a guest needs.
export function AccessibilityFilters() {
  const [selection, setSelection] = useState<string[]>([])
  const [editing, setEditing] = useState(true)
  const matches = homes.filter(home => selection.every(feature => home.features.includes(feature)))
  const count = matches.length + (matches.length === 1 ? ' home' : ' homes')
  return <AirCase label="Accessibility filters" styles={`
    .air-check-row{padding:12px 0;cursor:pointer}.air-check-row input{width:21px;height:21px;accent-color:var(--ink)}
  `}>
    <header><h2>{editing ? 'Accessibility features' : 'Homes in Porto'}</h2>{!editing && <small>{count} matching your filters</small>}</header>
    {editing ? <><div>{accessFeatures.map(f => <label key={f.key} className="air-check-row air-split air-divider"><span>{f.name}</span>
      <input type="checkbox" checked={selection.includes(f.key)} onChange={e => setSelection(e.target.checked ? [...selection, f.key] : selection.filter(k => k !== f.key))} />
    </label>)}</div>
      <div className="air-split"><button className="air-link" disabled={!selection.length} onClick={() => setSelection([])}>Clear all</button>
        <button className="air-solid" disabled={!matches.length} onClick={() => setEditing(false)}>{matches.length ? 'Show ' + count : 'No matching homes'}</button></div></> :
      <>{matches.map(home => <HomeLine key={home.name} home={home} />)}<button className="air-choice" onClick={() => setEditing(true)}>Edit filters</button></>}
  </AirCase>
}

const arrivalSteps = [
  { title: 'Find the tiled entrance', detail: 'From the river, walk uphill to the blue-tiled house with the brass number 18.', Icon: MapPin },
  { title: 'Open the lockbox', detail: 'The lockbox is beside the guest door. Enter the code, then pull the silver tab.', Icon: LockKeyhole },
  { title: 'Let yourself in', detail: 'Use the brass key for the street door. Your flat is the first door on the left.', Icon: DoorOpen },
]

// Trips — the arrival guide combines the check-in window, method and step-by-step instructions.
export function ArrivalGuide() {
  const [step, setStep] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const { title, detail, Icon } = arrivalSteps[step]
  return <AirCase label="Arrival guide" styles={`
    .air-step-track{display:flex;gap:5px}.air-step-track span{height:4px;flex:1;border-radius:4px;background:var(--line)}.air-step-track .read{background:var(--ink)}
    .air-code{background:var(--soft);border-radius:12px;padding:10px 14px;font-variant-numeric:tabular-nums;letter-spacing:.12em}
  `}>
    <header className="air-row"><img className="air-mini" src={portoFacadeSmall} alt="The street-facing facade" />
      <div><small>The tiled townhouse · Porto</small><h2>Check-in instructions</h2></div>
    </header>
    <div className="air-split"><span className="air-row"><KeyRound size={17} /> Self check-in</span><small>After 3:00 PM</small></div>
    <div className="air-step-track" aria-hidden="true">{arrivalSteps.map((s, i) => <span key={s.title} className={i <= step ? 'read' : ''} />)}</div>
    <div aria-live="polite"><h3 className="air-row"><Icon size={19} />{title}</h3><p>{detail}</p></div>
    {step === 1 && <div className="air-code air-split"><strong aria-live="polite">{revealed ? '4 1 8 6' : '• • • •'}</strong><button className="air-round" aria-label={revealed ? 'Hide code' : 'Show code'} onClick={() => setRevealed(!revealed)}>{revealed ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>}
    <div className="air-split"><small>Step {step + 1} of 3</small><div className="air-row">
      <button className="air-round" aria-label="Previous step" disabled={step === 0} onClick={() => { setStep(step - 1); setRevealed(false) }}><ChevronLeft size={17} /></button>
      <button className="air-round" aria-label="Next step" disabled={step === 2} onClick={() => { setStep(step + 1); setRevealed(false) }}><ChevronRight size={17} /></button>
    </div></div>
  </AirCase>
}

const checkoutTasks = [
  { name: 'Gather used towels', Icon: Bath, detail: 'Leave towels in the bathroom basket.' },
  { name: 'Throw trash away', Icon: Trash2, detail: 'Use the bins in the courtyard.' },
  { name: 'Turn things off', Icon: Lamp, detail: 'Switch off the lights and air conditioning.' },
  { name: 'Lock up', Icon: LockKeyhole, detail: 'Close the windows and lock the street door.' },
  { name: 'Return keys', Icon: KeyRound, detail: 'Put both keys back in the lockbox.' },
]

// Listings editor — choose common checkout tasks and inspect the instructions guests see.
export function CheckoutInstructions() {
  const [selected, setSelected] = useState(['Return keys'])
  const [preview, setPreview] = useState(false)
  return <AirCase label="Checkout instructions" styles={`
    .air-task{width:100%;text-align:left;border:0;background:none;padding:10px 0}
    .air-task>svg:last-child{border:1px solid var(--line);border-radius:50%;padding:3px;width:24px;height:24px}
    .air-task[aria-pressed=true]>svg:last-child{background:var(--ink);color:var(--paper)}
  `}>
    <header><small>{preview ? 'Guest view' : 'Arrival guide'}</small><h2>Checkout instructions</h2></header>
    {preview ? <><p className="air-row"><Clock3 size={19} />Check out before 11:00 AM</p>
      {checkoutTasks.filter(t => selected.includes(t.name)).map(({ name, Icon, detail }) => <div key={name} className="air-divider air-row"><Icon size={22} /><div><h3>{name}</h3><p>{detail}</p></div></div>)}
      <button className="air-choice" onClick={() => setPreview(false)}>Edit instructions</button></> :
      <><div>{checkoutTasks.map(({ name, Icon }) => {
        const active = selected.includes(name)
        return <button className="air-task air-split" key={name} aria-pressed={active} onClick={() => setSelected(active ? selected.filter(n => n !== name) : [...selected, name])}>
          <span className="air-row"><Icon size={20} />{name}</span>{active ? <Check /> : <Plus />}
        </button>
      })}</div><button className="air-solid" onClick={() => setPreview(true)}>Preview guest instructions</button></>}
  </AirCase>
}

const places = [
  { name: 'Mercado do Bolhão', category: 'Food scene' },
  { name: 'Jardins do Palácio de Cristal', category: 'Parks' },
  { name: 'Ponte Luís I', category: 'Sightseeing' },
]

// Airbnb Help Center 249 — add a place and the host's local advice to a guidebook.
export function HostGuidebook() {
  const [entries, setEntries] = useState([{ place: places[0], tip: 'Start downstairs for fruit, cheese and flowers.' }])
  const [placeName, setPlaceName] = useState<string | null>(null)
  const [tip, setTip] = useState('')
  const remaining = places.filter(p => !entries.some(e => e.place.name === p.name))
  return <AirCase label="Host guidebook" styles={`
    .air-book-cover{position:relative;isolation:isolate;border-radius:16px;overflow:hidden;color:white;padding:54px 18px 16px;background:#252525}
    .air-book-cover img{position:absolute;inset:0;width:100%;height:100%;z-index:-2}.air-book-cover:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(transparent,#000c)}
    .air-book-tip{border-left:2px solid var(--line);padding-left:12px;margin-top:7px!important;overflow-wrap:anywhere}
  `}>
    <header className="air-book-cover"><img src={portoRiverCover} alt="" /><span>Inês’s guidebook</span><h2>Around Porto</h2></header>
    {entries.map(({ place, tip: advice }) => <article key={place.name}><small>{place.category}</small><h3>{place.name}</h3><p className="air-book-tip">{advice}</p></article>)}
    {placeName === null ? remaining.length > 0 && <button className="air-choice" onClick={() => { setPlaceName(remaining[0].name); setTip('') }}>Add to guidebook</button> :
      <form className="air-stack air-divider" onSubmit={e => {
        e.preventDefault()
        const place = remaining.find(p => p.name === placeName)
        if (place && tip.trim()) { setEntries([...entries, { place, tip: tip.trim() }]); setPlaceName(null) }
      }}>
        <label>Place<select className="air-field w-full" value={placeName} onChange={e => setPlaceName(e.target.value)}>{remaining.map(p => <option key={p.name}>{p.name}</option>)}</select></label>
        <label>Your local tip<input className="air-field w-full" maxLength={180} value={tip} placeholder="What makes this place special?" onChange={e => setTip(e.target.value)} /></label>
        <div className="air-split"><button type="button" className="air-link" onClick={() => setPlaceName(null)}>Cancel</button><button className="air-solid" disabled={!tip.trim()}>Add place</button></div>
      </form>}
  </AirCase>
}

const replyTimeline = [
  { title: 'Welcome to Porto', timing: 'After booking', when: 'May 2 · 10:10 AM', message: 'Hi Sam, thanks for choosing the townhouse! I’ll send your arrival details before check-in.' },
  { title: 'Getting here', timing: '1 day before check-in', when: 'May 13 · 3:00 PM', message: 'Hi Sam, your check-in guide is ready. Look for the tiled entrance on the left.' },
  { title: 'Before you leave', timing: '1 day before checkout', when: 'May 16 · 6:00 PM', message: 'Hope you enjoyed Porto, Sam. Checkout is at 11 tomorrow. Leave the keys in the lockbox.' },
]

// Airbnb Help Center 2897 — review a reservation's scheduled quick replies, skip and resume.
export function ScheduledReplies() {
  const [expanded, setExpanded] = useState<number | null>(1)
  const [skipped, setSkipped] = useState<number[]>([])
  return <AirCase label="Scheduled quick replies" styles={`
    .air-timeline{list-style:none;margin:0;padding:0}.air-timeline li{position:relative;padding:0 0 18px 28px;border-left:1px solid var(--line);margin-left:8px}
    .air-timeline li:last-child{border-color:transparent;padding-bottom:0}
    .air-timeline li:before{content:"";position:absolute;left:-6px;top:5px;width:11px;height:11px;border:2px solid var(--paper);border-radius:50%;background:var(--ink)}
    .air-timeline li[data-skipped=true]:before{background:var(--line)}
    .air-message-toggle{border:0;background:none;text-align:left;padding:0;width:100%}
    .air-message-toggle[aria-expanded=true]>svg{transform:rotate(90deg)}
    .air-message-bubble{border-radius:14px 14px 14px 3px;background:var(--soft);padding:12px 14px;margin:10px 0!important}
  `}>
    <header><h2>Scheduled messages</h2><small>Sam’s stay · May 14–17</small></header>
    <ol className="air-timeline">{replyTimeline.map((reply, i) => {
      const skip = skipped.includes(i)
      return <li key={reply.title} data-skipped={skip}>
        <button className="air-message-toggle air-split" aria-label={reply.title} aria-expanded={expanded === i} onClick={() => setExpanded(expanded === i ? null : i)}>
          <span><small>{i === 0 ? 'Sent' : skip ? 'Skipped' : 'Scheduled'} · {reply.when}</small><strong style={{ display: 'block' }}>{reply.title}</strong></span><ChevronRight size={17} />
        </button>
        {expanded === i && <><p className="air-message-bubble">{reply.message}</p><div className="air-split"><small>{reply.timing}</small>
          {i > 0 && <button className="air-link" onClick={() => setSkipped(skip ? skipped.filter(n => n !== i) : [...skipped, i])}>{skip ? 'Resume message' : 'Skip message'}</button>}</div></>}
      </li>
    })}</ol>
  </AirCase>
}

const earningMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
const earnings = [
  { listing: 'The tiled townhouse', nightly: 110, nights: [8, 10, 14, 13, 18, 21] },
  { listing: 'Douro terrace', nightly: 140, nights: [6, 9, 13, 18, 15, 23] },
]
const euro = (amount: number) => amount.toLocaleString('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2, minimumFractionDigits: 0 })

// Airbnb Resource Center 675 — interactive monthly earnings chart, listing filter and booked nights.
export function HostEarnings() {
  const [listing, setListing] = useState('All listings')
  const [month, setMonth] = useState(4)
  const rows = earnings.filter(row => listing === 'All listings' || row.listing === listing)
  const totals = earningMonths.map((_, i) => rows.reduce((total, r) => total + r.nights[i] * r.nightly, 0))
  const nights = rows.reduce((total, r) => total + r.nights[month], 0)
  return <AirCase label="Host earnings" styles={`
    .air-earn-bars{display:flex;align-items:end;gap:clamp(4px,2cqi,14px);border-bottom:1px solid var(--line);padding-bottom:6px}
    .air-earn-bars button{flex:1;min-width:0;border:0;background:none;display:grid;gap:6px;text-align:center;padding:0 2px}
    .air-earn-bars i{border-radius:6px 6px 2px 2px;background:var(--line)}
    .air-earn-bars button[aria-pressed=true] i{background:var(--rausch)}.air-earn-bars button[aria-pressed=true] small{font-weight:700;color:var(--ink)}
  `}>
    <div className="air-split air-wrap"><h2>Earnings</h2><select className="air-field" aria-label="Filter by listing" value={listing} onChange={e => setListing(e.target.value)}>
      <option>All listings</option>{earnings.map(r => <option key={r.listing}>{r.listing}</option>)}</select></div>
    <div aria-live="polite"><small>{earningMonths[month]} 2026 earnings</small><p className="air-hero">{euro(totals[month])}</p></div>
    <div className="air-earn-bars" role="group" aria-label="Monthly earnings">{earningMonths.map((m, i) => <button key={m} aria-label={m + ' earnings'} aria-pressed={i === month} onClick={() => setMonth(i)}>
      <i style={{ height: 96 * totals[i] / Math.max(...totals) }} /><small>{m}</small></button>)}</div>
    <div className="air-split"><span>Nights booked</span><strong>{nights}</strong></div>
  </AirCase>
}

// Airbnb Resource Center 182 — per-period discount slider with a live stay-price preview.
export function StayDiscounts() {
  const [period, setPeriod] = useState(0)
  const [saved, setSaved] = useState([10, 18])
  const [draft, setDraft] = useState(saved[0])
  const labels = ['Weekly', 'Monthly']
  const nights = period === 0 ? 7 : 28
  const base = nights * 100
  return <AirCase label="Length of stay discounts" styles={`
    .air-discount-rail{width:100%;accent-color:var(--ink);cursor:pointer;min-height:28px;margin:0}
    .air-discount-figure{text-align:center;padding:16px 0}.air-discount-figure .air-hero{font-size:clamp(48px,16cqi,80px)}
    .air-discount-period{display:flex;gap:6px}.air-discount-period button{flex:1}
  `}>
    <h2>Length-of-stay discounts</h2>
    <div className="air-discount-period">{labels.map((label, i) => <button className="air-choice" key={label} aria-pressed={period === i} onClick={() => { setPeriod(i); setDraft(saved[i]) }}>{label}</button>)}</div>
    <div className="air-discount-figure"><p className="air-hero">{draft}%</p><small>For stays of {nights} nights or more</small></div>
    <input className="air-discount-rail" type="range" min={0} max={99} aria-label={labels[period] + ' discount'} aria-valuetext={draft + ' percent'} value={draft} onChange={e => setDraft(Number(e.target.value))} />
    <div className="air-split air-divider"><span>{nights}-night price</span><div className="air-row">{draft > 0 && <del className="air-muted">{euro(base)}</del>}<strong>{euro(base * (100 - draft) / 100)}</strong></div></div>
    <button className="air-solid" disabled={saved[period] === draft} onClick={() => setSaved(saved.map((n, i) => i === period ? draft : n))}>{saved[period] === draft ? 'Saved' : 'Save discount'}</button>
  </AirCase>
}

const permissions = [
  { name: 'Calendar access', detail: 'See the calendar and check-in details.' },
  { name: 'Calendar and messaging access', detail: 'See the calendar and message guests.' },
  { name: 'Full access', detail: 'Edit the listing and pricing, manage reservations and message guests.' },
]

// Airbnb Help Center 1534 — listing owners choose one of three co-host permission levels.
export function CohostPermissions() {
  const groupName = useId()
  const [saved, setSaved] = useState(0)
  const [draft, setDraft] = useState(0)
  return <AirCase label="Co-host permissions" styles={`
    .air-cohost-avatar{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:50%;background:#38232b;color:white;font-weight:650}
    .air-permission{display:flex;align-items:center;gap:12px;border:1px solid var(--line);border-radius:14px;padding:12px 14px;cursor:pointer}
    .air-permission:has(input:checked){background:var(--soft);border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
    .air-permission input{width:18px;height:18px;accent-color:var(--ink);flex:none}.air-permission small{display:block}
  `}>
    <h2>Co-host permissions</h2>
    <div className="air-row"><span className="air-cohost-avatar" aria-hidden="true">ML</span><div><h3>Marta Lopes</h3><small aria-live="polite">{permissions[saved].name}</small></div></div>
    <fieldset className="air-stack" style={{ border: 0, padding: 0, margin: 0 }} aria-label="Access level">
      {permissions.map((level, i) => <label className="air-permission" key={level.name}>
        <input type="radio" name={groupName} checked={draft === i} onChange={() => setDraft(i)} /><span><strong>{level.name}</strong><small>{level.detail}</small></span>
      </label>)}
    </fieldset>
    <button className="air-solid" disabled={saved === draft} onClick={() => setSaved(draft)}>{saved === draft ? 'Saved' : 'Save permissions'}</button>
  </AirCase>
}
