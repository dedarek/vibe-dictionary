import { useState } from 'react'
import {
  Armchair, ArrowUp, BedDouble, Building2, Camera, Check, ChefHat, ChevronDown,
  ChevronRight, Coffee, DoorClosed, House, Image as ImageIcon, KeyRound,
  Landmark, Minus, Mountain, Paintbrush, Plus, Sailboat, Search,
  WashingMachine, Wifi,
} from 'lucide-react'
import { portoDiningSmall, portoFacadeSmall, portoRiverSmall } from '../../data/studioImages'
import { AirCase } from './AirCase'

const styles = `
.air3-list{display:grid;gap:8px}.air3-list button{text-align:left}
.air3-option{display:flex;align-items:center;gap:12px;min-height:54px;width:100%}
.air3-option>span:first-of-type{flex:1;min-width:0}
.air3-option svg,.air3-note svg{flex:none}
.air3-option strong,.air3-option small{display:block}
.air3-photo{width:58px;height:58px;border-radius:9px}
.air3-note{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:14px}
.air3-primary{background:var(--action);color:white;border:0;border-radius:12px;padding:12px 17px;font-weight:650}
.air3-field{display:grid;gap:5px}.air3-field input,.air3-field select{width:100%;min-width:0}
.air3-detail{border-radius:14px;background:var(--soft);padding:14px;display:grid;gap:6px}
.air3-bill{display:grid;gap:8px;font-variant-numeric:tabular-nums}
.air3-pill{border:1px solid var(--line);border-radius:99px;background:var(--paper);padding:8px 14px}
.air3-pill[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.air3-foot{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.air3-check{accent-color:var(--ink);width:20px;height:20px}
`

const days = [
  { label: 'Fri 12', date: 'Friday, June 12', events: [
    { time: '3:00 PM', name: 'Check in', place: 'The tiled townhouse', photo: portoFacadeSmall, detail: '18 Rua do Sol · Ring the brass bell.' },
  ] },
  { label: 'Sat 13', date: 'Saturday, June 13', events: [
    { time: '10:00 AM', name: 'Paint an azulejo', place: 'Bonfim tile studio', photo: portoDiningSmall, detail: 'Meet Marta in the courtyard. Materials and firing included.' },
    { time: '6:00 PM', name: 'Riverfront portraits', place: 'Ribeira waterfront', photo: portoRiverSmall, detail: 'Meet Luís at the ferry steps for your 30-minute session.' },
  ] },
  { label: 'Sun 14', date: 'Sunday, June 14', events: [
    { time: '11:00 AM', name: 'Check out', place: 'The tiled townhouse', photo: portoFacadeSmall, detail: 'Return the front-door key to the entry table before leaving.' },
  ] },
]

// Airbnb May 2025 release — Trips brings homes, services and experiences into one itinerary.
export function TripItinerary() {
  const [day, setDay] = useState(1)
  const [expanded, setExpanded] = useState('')
  return <AirCase label="Trip itinerary" styles={styles + `
    .air3-timeline{border-left:2px solid var(--line);margin-left:5px;padding-left:18px;display:grid;gap:18px}
    .air3-time{position:relative}.air3-time::before{content:'';position:absolute;left:-24px;top:6px;border:2px solid var(--paper);background:var(--rausch);width:10px;height:10px;border-radius:50%}
  `}>
    <header><small>Trips · June 12–14</small><h2>Weekend in Porto</h2></header>
    <div className="air-wrap" role="group" aria-label="Itinerary day">{days.map((d, i) =>
      <button className="air3-pill" key={d.label} aria-pressed={day === i} onClick={() => { setDay(i); setExpanded('') }}>{d.label}</button>)}</div>
    <h3>{days[day].date}</h3>
    <div className="air3-timeline">{days[day].events.map(event => <article className="air3-list" key={event.name}>
      <small className="air3-time">{event.time}</small>
      <button className="air-choice air3-option" aria-expanded={expanded === event.name} onClick={() => setExpanded(expanded === event.name ? '' : event.name)}>
        <img src={event.photo} className="air3-photo" alt="" /><span><strong>{event.name}</strong><small>{event.place}</small></span><ChevronDown size={16} />
      </button>{expanded === event.name && <p className="air3-detail">{event.detail}</p>}
    </article>)}</div>
  </AirCase>
}

// Airbnb Summer 2024 — a destination postcard invites fellow travelers into a booked trip.
export function TripPostcard() {
  const [details, setDetails] = useState(false)
  const [joined, setJoined] = useState(false)
  return <AirCase label="Trip invitation" styles={styles + `
    .air3-postcard{position:relative;overflow:hidden;border:6px solid #fff8e9;border-radius:4px;box-shadow:var(--lift);background:#b7dace;color:#204a46}
    .air3-postcard svg{display:block;width:100%;height:auto}.air3-postcard figcaption{position:absolute;top:6%;left:6%;font:italic 700 clamp(38px,14cqi,76px)/1 Georgia,serif;letter-spacing:-.065em}
    .air3-postcard figcaption small{display:block;margin-left:7px;letter-spacing:.22em;font:600 10px/1.8 system-ui;color:#204a46}
  `}>
    <figure className="air3-postcard">
      <svg viewBox="0 0 420 212" aria-hidden="true">
        <rect width="420" height="212" fill="#cbe1d2"/><circle cx="341" cy="45" r="26" fill="#ffdc91"/>
        <path d="M0 115Q84 78 166 114T333 98L420 72V212H0Z" fill="#81a79b"/>
        <path d="M0 150L60 107l48 12 47-14 82 43 73-23 110-38v125H0Z" fill="#d7956c"/>
        {[12, 48, 84, 120, 156].map((x,i) => <g key={x} transform={'translate('+x+' '+(128-i%3*8)+')'}>
          <rect width="30" height="38" fill={i%2 ? '#efc68f' : '#f4dfb6'}/><path d="M-2 0l17-12L32 0Z" fill="#a74f3f"/>
          <path d="M6 8h4v7H6zm13 0h4v7h-4zM6 21h4v7H6zm13 0h4v7h-4z" fill="#52766b"/>
        </g>)}
        <path d="M0 177q96-27 209-13t211-29v77H0Z" fill="#4e928f"/>
        <g stroke="#29565a" fill="none"><path d="M182 111h238M188 117h232" strokeWidth="4"/>
          <path d="M202 169q91-104 193-17m-175-7v-28m31 6v-6m55-5v-1m34 10v-5m31 18v-17" strokeWidth="4"/></g>
        <path d="M30 188q28-6 53-7m128 13q42 2 72-4m-179 13 41-3" stroke="#b7d5bb" strokeWidth="3" fill="none"/>
      </svg><figcaption>Porto<small>PORTUGAL</small></figcaption>
    </figure>
    <header><small>June 12–14 · 2 nights</small><h2>{joined ? 'You’re going to Porto' : 'Inês invited you to Porto'}</h2></header>
    {details || joined ? <><div className="air-row"><img src={portoFacadeSmall} className="air-mini" alt="" /><div><h3>The tiled townhouse</h3><small>{joined ? 'Travelers · Inês and you' : 'Booked by Inês'}</small></div></div>
      {joined ? <p role="status" className="air3-note"><Check size={18}/> Trip added to your itinerary</p> :
        <div className="air3-foot"><button className="air-link" onClick={() => setDetails(false)}>Back</button><button className="air3-primary" onClick={() => setJoined(true)}>Join trip</button></div>}</> :
      <button className="air3-primary" onClick={() => setDetails(true)}>View invitation</button>}
  </AirCase>
}

const offerings = [
  { name: 'Ribeira mini session', fee: 65, duration: '30 min', deliverable: '12 edited portraits', image: portoRiverSmall, times: ['9:00 AM', '5:30 PM'] },
  { name: 'Old town photo walk', fee: 110, duration: '1 hr', deliverable: '30 edited portraits', image: portoFacadeSmall, times: ['10:30 AM', '4:00 PM'] },
]

// Airbnb Services — photographers offer separately priced packages and time slots.
export function PhotographyService() {
  const [offering, setOffering] = useState(0)
  const [time, setTime] = useState('')
  const [review, setReview] = useState(false)
  const pkg = offerings[offering]
  return <AirCase label="Photography service" styles={styles}>
    <header><small className="air3-note"><Camera size={16}/> Photography in Porto</small><h2>{review ? 'Review your service' : 'Portraits by the Douro'}</h2></header>
    {review ? <><figure className="air-photo"><img src={pkg.image} alt="Porto session location"/></figure>
      <div><h3>{pkg.name}</h3><p>June 13 · {time} · {pkg.duration}</p><small>{pkg.deliverable}</small></div>
      <div className="air-split air-divider"><strong>Group total</strong><strong>€{pkg.fee}</strong></div>
      <button className="air-choice" onClick={() => setReview(false)}>Edit selection</button></> : <>
      <div className="air3-list">{offerings.map((item, i) => <button className="air-choice air3-option" key={item.name} aria-pressed={offering === i} onClick={() => { if (i !== offering) { setOffering(i); setTime('') } }}>
        <img src={item.image} className="air3-photo" alt=""/><span><strong>{item.name}</strong><small>€{item.fee} / group · {item.duration}</small></span></button>)}</div>
      <p className="air3-note"><ImageIcon size={16}/>{pkg.deliverable}</p>
      <h3>Saturday, June 13</h3>
      <div className="air-wrap">{pkg.times.map(t => <button className="air3-pill" key={t} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}</div>
      <button className="air3-primary" disabled={!time} onClick={() => setReview(true)}>Review selection</button></>}
  </AirCase>
}

const sessions = [{ time: '10:00 AM', seats: 2 }, { time: '2:00 PM', seats: 6 }, { time: '5:00 PM', seats: 4 }]

export function ExperienceSessions() {
  const [guests, setGuests] = useState(2)
  const [slot, setSlot] = useState<number | null>(null)
  function changeGuests(next: number) {
    setGuests(next)
    if (slot !== null && sessions[slot].seats < next) setSlot(null)
  }
  return <AirCase label="Experience availability" styles={styles + `
    .air3-tilehead{display:flex;align-items:center;gap:16px}.air3-tile{display:grid;place-items:center;width:66px;height:66px;flex:none;border-radius:12px;color:#214d75;background-color:#f5eee2;background-image:repeating-conic-gradient(from 45deg,#b5c7ce 0 25%,transparent 0 50%);background-size:16px 16px}
    .air3-tile svg{padding:7px;background:#fbf6ea;border-radius:50%}
  `}>
    <header className="air3-tilehead"><span className="air3-tile"><Paintbrush size={42}/></span><div><small>Experience in Bonfim</small><h2>Paint an azulejo</h2></div></header>
    <div className="air-split air-divider"><div><h3>Guests</h3><small>€42 per person</small></div><div className="air-steps">
      <button className="air-round" aria-label="Remove guest" disabled={guests === 1} onClick={() => changeGuests(guests - 1)}><Minus size={16}/></button><output>{guests}</output>
      <button className="air-round" aria-label="Add guest" disabled={guests === 6} onClick={() => changeGuests(guests + 1)}><Plus size={16}/></button>
    </div></div>
    <h3>Saturday, June 13</h3><div className="air3-list">{sessions.map((s,i) => <button key={s.time} className="air-choice air3-option" disabled={s.seats < guests} aria-pressed={slot === i} onClick={() => setSlot(i)}>
      <span><strong>{s.time}</strong><small>2 hours · {s.seats} spots left</small></span>{slot === i ? <Check size={18}/> : <ChevronRight size={16}/>}</button>)}</div>
    <div className="air3-foot air-divider" aria-live="polite"><span>{slot === null ? 'Choose a session' : sessions[slot].time + ' · ' + guests + (guests === 1 ? ' guest' : ' guests')}</span><strong>€{guests * 42} total</strong></div>
  </AirCase>
}

const stamps = [
  { city: 'Porto', date: 'Jun 2025', trips: 2, Icon: Sailboat, ink: '#255c6c', paper: '#e3f0e9' },
  { city: 'Kyoto', date: 'Apr 2024', trips: 1, Icon: Landmark, ink: '#9a433f', paper: '#fae6db' },
  { city: 'Chamonix', date: 'Feb 2023', trips: 1, Icon: Mountain, ink: '#436344', paper: '#e6edd6' },
]

// Airbnb Help 3802 — guests choose which destination stamps appear on their profile.
export function TravelStamps() {
  const [visible, setVisible] = useState(stamps.map(() => true))
  const [draft, setDraft] = useState<boolean[] | null>(null)
  const selected = draft ?? visible
  return <AirCase label="Travel stamps" styles={styles + `
    .air3-stamps{display:flex;gap:12px;flex-wrap:wrap;align-items:center;padding:10px 0}
    .air3-stamp{display:grid;justify-items:center;align-content:center;gap:1px;width:100px;height:100px;border:4px double currentColor;border-radius:50%;transform:rotate(-6deg);line-height:1.1}
    .air3-stamp[data-city="Kyoto"]{border-radius:12px;transform:rotate(4deg)}.air3-stamp[data-city="Chamonix"]{border-radius:45% 45% 12px 12px;transform:rotate(-3deg)}
    .air3-stamp strong{font-family:Georgia,serif;font-size:17px}.air3-stamp span{font-size:10px;letter-spacing:.08em;text-transform:uppercase}
  `}>
    <header><small>Guest profile</small><h2>Where I’ve been</h2></header>
    <div className="air3-stamps">{stamps.map(({ city, date, trips, Icon, ink, paper },i) => selected[i] && <div key={city} className="air3-stamp" data-city={city} style={{color:ink,background:paper}}>
      <Icon size={28}/><strong>{city}</strong><span>{trips > 1 ? trips + ' trips' : date}</span></div>)}
      {!selected.some(Boolean) && <p className="air-muted">No stamps on your profile</p>}</div>
    {draft ? <><div className="air3-list">{stamps.map((s,i) => <label className="air-split air-divider" key={s.city}>{s.city}
      <input className="air3-check" type="checkbox" checked={draft[i]} onChange={() => setDraft(draft.map((v,j) => i === j ? !v : v))}/></label>)}</div>
      <div className="air3-foot"><button className="air-link" onClick={() => setDraft(null)}>Cancel</button><button className="air-solid" onClick={() => { setVisible(draft); setDraft(null) }}>Save</button></div></> :
      <button className="air-choice" onClick={() => setDraft([...visible])}>Edit travel stamps</button>}
  </AirCase>
}

const welcome = 'The keys are ready. I left the courtyard lights on for your arrival.'
const reactions = [{ symbol: '❤️', label: 'Love' }, { symbol: '👍', label: 'Like' }, { symbol: '🎉', label: 'Celebrate' }]

// Airbnb Summer 2024 — all travelers can reply and react in one reservation thread.
export function GroupMessages() {
  const [reaction, setReaction] = useState('')
  const [picker, setPicker] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<string[]>([])
  return <AirCase label="Trip group messages" styles={styles + `
    .air3-chat{display:grid;gap:8px;justify-items:start}.air3-bubble{padding:12px 15px;border-radius:17px 17px 17px 4px;background:var(--soft);overflow-wrap:anywhere;max-width:88%}
    .air3-reply{justify-self:end;border-radius:17px 17px 4px 17px;background:var(--ink);color:var(--paper)}
    .air3-compose{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:24px;padding:5px}
    .air3-compose input{flex:1;min-width:0;border:0;background:transparent;padding:8px 10px}
  `}>
    <header className="air-row"><img className="air3-photo" src={portoFacadeSmall} alt=""/><div><h2>Porto weekend</h2><small>Inês, Sam and Marta · Host</small></div></header>
    <div className="air3-chat air-divider"><small>Marta · Host · 2:18 PM</small><p className="air3-bubble">{welcome}</p>
      <div className="air-wrap">{reaction && <button className="air3-pill" aria-label={'Remove ' + reaction + ' reaction'} onClick={() => setReaction('')}>{reactions.find(r => r.label === reaction)?.symbol} 1</button>}
        <button className="air-link" aria-expanded={picker} onClick={() => setPicker(!picker)}>{reaction ? 'Change reaction' : 'React'}</button></div>
      {picker && <div className="air-wrap" role="group" aria-label="Message reactions">{reactions.map(r =>
        <button className="air-choice" key={r.label} aria-label={r.label} aria-pressed={reaction === r.label} onClick={() => { setReaction(r.label === reaction ? '' : r.label); setPicker(false) }}>{r.symbol}</button>)}</div>}
    </div>
    {messages.length > 0 && <div className="air3-chat" role="log" aria-label="Your replies">{messages.map((message,i) =>
      <p key={i} className="air3-bubble air3-reply">{message}</p>)}</div>}
    <form className="air3-compose" onSubmit={e => { e.preventDefault(); if (draft.trim()) { setMessages([...messages, draft.trim()]); setDraft('') } }}>
      <input aria-label="Message the group" placeholder="Message the group…" maxLength={500} value={draft} onChange={e => setDraft(e.target.value)}/>
      <button className="air-round" aria-label="Send message" disabled={!draft.trim()}><ArrowUp size={18}/></button>
    </form>
  </AirCase>
}

function euro(value: number) {
  return value.toLocaleString('en-IE', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2,
  })
}

// Airbnb Help 35 and 844 — the offer covers the entire stay and can be withdrawn before acceptance.
export function SpecialOffer() {
  const [amount, setAmount] = useState('285')
  const [stage, setStage] = useState<'draft' | 'sent' | 'withdraw'>('draft')
  return <AirCase label="Special offer" styles={styles}>
    <header><small>Reservation inquiry · Sam</small><h2>{stage === 'draft' ? 'Special offer' : stage === 'sent' ? 'Offer sent to Sam' : 'Withdraw this offer?'}</h2></header>
    <div className="air-row"><img src={portoFacadeSmall} className="air-mini" alt=""/><div><h3>The tiled townhouse</h3><small>Jun 12–14 · 2 guests</small></div></div>
    {stage === 'draft' ? <form className="air-stack air-divider" onSubmit={e => { e.preventDefault(); setStage('sent') }}>
      <label className="air3-field"><strong>Subtotal for 2 nights (€)</strong>
        <input className="air-field" type="number" min="1" step=".01" required value={amount} onChange={e => setAmount(e.target.value)}/></label>
      <small>Include the cleaning fee. Airbnb adds guest fees and applicable taxes separately.</small>
      <button className="air3-primary" disabled={Number(amount) <= 0}>Send special offer</button>
    </form> : <><div className="air3-detail"><small>Entire stay</small><strong className="air-hero">{euro(Number(amount))}</strong>
      <p>{stage === 'sent' ? 'Sam has 24 hours to accept.' : 'Sam will no longer be able to book at this price.'}</p></div>
      {stage === 'sent' ? <button className="air-link" onClick={() => setStage('withdraw')}>Withdraw offer</button> :
        <div className="air3-foot"><button className="air-link" onClick={() => setStage('sent')}>Keep offer</button><button className="air-solid" onClick={() => setStage('draft')}>Yes, withdraw</button></div>}</>}
  </AirCase>
}

const payoutOptions = ['Cleaning fee', 'Cleaning fee plus percentage', 'Percentage', 'Fixed amount'] as const

// Airbnb Help 3389 — proposals use potential earnings after fees and require co-host confirmation.
export function CohostPayout() {
  const [mode, setMode] = useState<string>('Cleaning fee plus percentage')
  const [rate, setRate] = useState(15)
  const [fixed, setFixed] = useState('60')
  const [includeFee, setIncludeFee] = useState(false)
  const [pending, setPending] = useState(false)
  const earnings = 400
  const cleaning = 40
  const percentage = mode === 'Percentage' || mode === 'Cleaning fee plus percentage'
  const base = mode === 'Percentage' && includeFee ? earnings : earnings - cleaning
  let share = cleaning
  if (mode === 'Fixed amount') share = Math.min(earnings, Math.max(0, Number(fixed)))
  if (percentage) share = base * rate / 100 + (mode === 'Percentage' ? 0 : cleaning)
  return <AirCase label="Co-host payout proposal" styles={styles}>
    <header><small>Co-hosts · Inês</small><h2>{pending ? 'Awaiting confirmation' : 'Share a payout'}</h2></header>
    <div className="air3-detail"><small>Example booking · potential earnings</small><strong className="air-hero">€400</strong><small>Includes €40 cleaning fee</small></div>
    <form className="air-stack" onSubmit={e => { e.preventDefault(); setPending(true) }}>
      {pending ? <h3>{mode}</h3> : <><label className="air3-field">Payout option<select className="air-field" value={mode} onChange={e => setMode(e.target.value)}>
        {payoutOptions.map(p => <option key={p}>{p}</option>)}</select></label>
        {percentage && <label className="air3-field"><span className="air-split">Booking percentage<strong>{rate}%</strong></span>
          <input type="range" min="1" max="100" value={rate} onChange={e => setRate(Number(e.target.value))} style={{accentColor:'var(--action)'}}/></label>}
        {mode === 'Percentage' && <label className="air-split">Include cleaning fee<input className="air3-check" type="checkbox" checked={includeFee} onChange={e => setIncludeFee(e.target.checked)}/></label>}
        {mode === 'Fixed amount' && <label className="air3-field">Amount per booking (€)<input className="air-field" type="number" min="0.01" step=".01" required value={fixed} onChange={e => setFixed(e.target.value)}/></label>}</>}
      <div className="air3-bill air-divider" aria-live="polite"><div className="air-split"><span>Co-host · Inês</span><strong>{euro(share)}</strong></div>
        <div className="air-split"><span>Your share</span><strong>{euro(earnings - share)}</strong></div></div>
      {pending ? <button key="cancel" type="button" className="air-link" onClick={() => setPending(false)}>Cancel proposal</button> :
        <button key="submit" className="air-solid">Confirm with co-host</button>}
    </form>
  </AirCase>
}

const amenities = [
  { name: 'Wifi', Icon: Wifi }, { name: 'Kitchen', Icon: ChefHat }, { name: 'Coffee maker', Icon: Coffee },
  { name: 'Washer', Icon: WashingMachine }, { name: 'Dedicated workspace', Icon: Armchair }, { name: 'Self check-in', Icon: KeyRound },
]

// Airbnb Help 586 and Listings tab — search the inventory and preview what guests will see.
export function ListingAmenities() {
  const [included, setIncluded] = useState(['Wifi', 'Kitchen'])
  const [draft, setDraft] = useState<string[] | null>(null)
  const [search, setSearch] = useState('')
  const items = draft ? amenities.filter(a => a.name.toLowerCase().includes(search.trim().toLowerCase())) : amenities.filter(a => included.includes(a.name))
  return <AirCase label="Listing amenities" styles={styles}>
    <header><small>{draft ? 'Listing editor · Your space' : 'The tiled townhouse'}</small><h2>{draft ? 'Edit amenities' : 'What this place offers'}</h2></header>
    {draft && <label className="air-choice air-row"><Search size={17}/><input type="search" aria-label="Search amenities" placeholder="Search amenities" value={search} onChange={e => setSearch(e.target.value)} style={{background:'transparent',border:0,minWidth:0,width:'100%'}}/></label>}
    <div className="air3-list">{items.map(({name,Icon}) => <div className="air-split air-divider" key={name}>
      <span className="air-row"><Icon size={23} strokeWidth={1.5}/>{name}</span>{draft && <button className="air-round" aria-label={(draft.includes(name) ? 'Remove ' : 'Add ') + name} onClick={() => setDraft(draft.includes(name) ? draft.filter(v => v !== name) : [...draft,name])}>
        {draft.includes(name) ? <Check size={17}/> : <Plus size={17}/>}</button>}</div>)}
      {!items.length && <p className="air-muted">{draft ? 'No matching amenities' : 'No amenities listed'}</p>}</div>
    {draft ? <div className="air3-foot"><button className="air-link" onClick={() => setDraft(null)}>Cancel</button><button className="air-solid" onClick={() => { setIncluded(draft); setDraft(null) }}>Done</button></div> :
      <button className="air-choice" onClick={() => { setDraft([...included]); setSearch('') }}>Edit amenities</button>}
  </AirCase>
}

const properties = [{ name: 'House', Icon: House }, { name: 'Apartment', Icon: Building2 }, { name: 'Cabin', Icon: Mountain }]
const accessTypes = [
  { name: 'An entire place', summary: 'Entire', detail: 'Guests have the whole place to themselves.', Icon: House },
  { name: 'A room', summary: 'Private room in', detail: 'Guests have their own bedroom and share common spaces.', Icon: DoorClosed },
  { name: 'A shared room', summary: 'Shared room in', detail: 'Guests share a sleeping space with others.', Icon: BedDouble },
]

// Airbnb Setup and Help 317 — distinguish the physical property from the space guests can access.
export function PropertySetup() {
  const [step, setStep] = useState(0)
  const [property, setProperty] = useState(0)
  const [access, setAccess] = useState(0)
  return <AirCase label="Property setup" styles={styles + `
    .air3-plan{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:4px;border-radius:12px;overflow:hidden;background:var(--ink)}
    .air3-plan>div{display:grid;place-content:center;justify-items:center;gap:3px;background:var(--paper);min-height:80px;font-size:12px}
    .air3-plan>div:first-child{grid-row:span 2}.air3-plan>div[data-private=true]{background:#dcebe3;color:#224c3c}
    .air3-types{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(92px,100%),1fr));gap:8px}
    .air3-types button{display:grid;justify-items:start;gap:14px;font-size:14px;padding:12px 8px}
    .air3-progress{display:flex;gap:5px}.air3-progress span{width:33.333%;height:4px;background:var(--line);border-radius:2px}.air3-progress span[data-done=true]{background:var(--ink)}
  `}>
    <div className="air3-progress" aria-label={'Step ' + (step + 1) + ' of 3'}>{[0,1,2].map(i => <span key={i} data-done={i <= step}/>)}</div>
    <header><small>Airbnb Setup · About your place</small><h2>{['Which best describes your place?', 'What will guests have?', 'Your listing preview'][step]}</h2></header>
    {step === 0 && <div className="air3-types">{properties.map(({name,Icon},i) => <button className="air-choice" key={name} aria-pressed={property === i} onClick={() => setProperty(i)}><Icon size={28} strokeWidth={1.5}/>{name}</button>)}</div>}
    {step === 1 && <div className="air3-list">{accessTypes.map(({name,detail,Icon},i) => <button className="air-choice air3-option" key={name} aria-pressed={access === i} onClick={() => setAccess(i)}>
      <span><strong>{name}</strong><small>{detail}</small></span><Icon size={24}/></button>)}</div>}
    {step === 2 && <><div className="air3-plan" aria-label="Room access plan">
      {[{room:'Bedroom', Icon:BedDouble}, {room:'Living room', Icon:Armchair}, {room:'Kitchen', Icon:ChefHat}].map(({room,Icon},i) => {
        const privateSpace = access === 0 || (access === 1 && i === 0)
        return <div key={room} data-private={privateSpace}><Icon size={25}/><strong>{room}</strong><span>{privateSpace ? 'Private' : 'Shared'}</span></div>
      })}</div>
      <div><h3>{accessTypes[access].summary} {properties[property].name.toLowerCase()} in Porto</h3><small>{accessTypes[access].detail}</small></div></>}
    <div className="air3-foot air-divider"><small>Step {step + 1} of 3</small><div className="air-row">
      {step > 0 && <button className="air-link" onClick={() => setStep(step - 1)}>Back</button>}
      {step < 2 && <button className="air-solid" onClick={() => setStep(step + 1)}>{step === 0 ? 'Next' : 'Preview listing'}</button>}</div></div>
  </AirCase>
}
