import { useRef, useState, type ReactNode } from 'react'
import {
  Armchair, BedDouble, Building2, CalendarDays, Check, ChevronLeft, ChevronRight,
  CircleCheck, Globe, Heart, House, KeyRound, MapPin, Minus, MountainSnow, Plus,
  Search, ShieldCheck, Star, Sun, X,
} from 'lucide-react'
import { alpineNight, concreteFacade, neonStreet, portraitPhoto, portoFacade, portoDining, portoRiver } from '../../data/studioImages'

const airStyles = `
.air-case{--paper:#fff;--ink:#222;--muted:#626262;--line:#ddd;--soft:#f7f7f7;--rausch:#ff385c;--action:#e31c5f;--lift:0 2px 6px #0001,0 6px 20px #00000012;color-scheme:light;background:var(--paper);color:var(--ink);container-type:inline-size;width:100%;min-width:0;box-sizing:border-box;border-radius:20px;font:400 15px/1.45 "Airbnb Cereal VF","Circular",system-ui,sans-serif;text-align:left}
.dark .air-case,.air-case.dark{--paper:#222;--ink:#f7f7f7;--muted:#bdbdbd;--line:#505050;--soft:#303030;--lift:0 2px 8px #0005;color-scheme:dark}
.air-case *{box-sizing:border-box}
.air-case :where(h2,h3,p,figure){margin:0}
.air-case h2{font-size:24px;font-weight:650;letter-spacing:-.045em;line-height:1.15}
.air-case h3{font-size:17px;font-weight:620;line-height:1.3;letter-spacing:-.025em}
.air-case :where(button,input,select){font:inherit;color:inherit}
.air-case button{cursor:pointer}
.air-case button:disabled{cursor:default;opacity:.36}
.air-case :focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.air-case .air-pad{padding:clamp(14px,4cqi,26px)}
.air-stack{display:grid;gap:16px}
.air-row,.air-split,.air-steps{display:flex;align-items:center;gap:10px}
.air-split{justify-content:space-between}
.air-case small,.air-muted{color:var(--muted);font-size:13px}
.air-case .air-round,.air-choice,.air-field,.air-solid{border:1px solid var(--line);background:var(--paper);border-radius:12px;padding:9px 13px}
.air-case .air-round{border-radius:50%;padding:0;display:inline-grid;place-items:center;width:34px;height:34px;flex:none}
.air-choice[aria-pressed=true]{background:var(--soft);border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.air-case .air-solid{border-color:transparent;font-weight:600;background:var(--ink);color:var(--paper)}
.air-link{padding:4px 0;background:none;border:0;text-decoration:underline;font-weight:600;text-underline-offset:3px}
.air-divider{border:0;border-top:1px solid var(--line);padding-top:14px}
.air-wrap{display:flex;flex-wrap:wrap;gap:8px}
.air-steps{gap:11px;font-variant-numeric:tabular-nums}
.air-steps output{min-width:2ch;text-align:center}
.air-case img{display:block;object-fit:cover}
.air-mini{width:78px;height:68px;border-radius:12px}
.air-case .air-photo{position:relative;overflow:hidden;border-radius:16px}
.air-photo>img{width:100%;height:clamp(145px,52cqi,290px)}
.air-rate{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.air-case .air-hero{font-size:clamp(30px,10cqi,50px);font-weight:650;line-height:1.05;letter-spacing:-.06em}
@media(pointer:coarse){.air-case .air-round{width:44px;height:44px}.air-choice,.air-solid,.air-link{min-height:44px}}
`

function AirCase({ label, children, styles }: { label: string; children: ReactNode; styles?: string }) {
  return <section className="air-case w-full" aria-label={label} lang="en">
    <style href="airbnb-case-base" precedence="study-family">{airStyles}</style>
    {styles && <style href={'airbnb-' + label.toLowerCase().replaceAll(' ', '-')} precedence="study-family">{styles}</style>}
    <div className="air-pad air-stack">{children}</div>
  </section>
}

function Stepper({ label, value, min, max, change }: {
  label: string; value: number; min: number; max: number; change: (n: number) => void
}) {
  return <div className="air-steps" role="group" aria-label={label}>
    <button className="air-round" aria-label={'Decrease ' + label} disabled={value <= min} onClick={() => change(value - 1)}><Minus size={15} /></button>
    <output aria-label={label}>{value}</output>
    <button className="air-round" aria-label={'Increase ' + label} disabled={value >= max} onClick={() => change(value + 1)}><Plus size={15} /></button>
  </div>
}

function Rating({ value }: { value: string }) {
  return <span className="air-rate" aria-label={value + ' out of 5'}><Star size={13} fill="currentColor" />{value}</span>
}

const portoHomes = [
  { title: 'Tile house in Ribeira', district: 'Ribeira', capacity: 2, price: 350, photo: portoFacade, rating: '4.96', weekends: [7, 14] },
  { title: 'Balcony above the Douro', district: 'Miragaia', capacity: 4, price: 410, photo: portoRiver, rating: '4.93', weekends: [14] },
  { title: 'Courtyard room in Bonfim', district: 'Bonfim', capacity: 2, price: 284, photo: portoDining, rating: '4.89', weekends: [7, 14] },
]

function HomeRow({ home }: { home: (typeof portoHomes)[number] }) {
  return <div className="air-row"><img className="air-mini" src={home.photo} alt="" /><div>
    <h3>{home.title}</h3><p className="air-muted">{home.district} · <Rating value={home.rating} /></p><p><b>${home.price}</b> for 2 nights</p>
  </div></div>
}

// Traditional split search, Airbnb Help Center 252 and 479.
export function AirbnbSplitSearch() {
  const [panel, setPanel] = useState<string | null>('Where')
  const [district, setDistrict] = useState('Porto')
  const [day, setDay] = useState(7)
  const [guests, setGuests] = useState(2)
  const values = [district, 'May ' + day + '–' + (day + 2), guests + (guests === 1 ? ' guest' : ' guests')]
  const results = portoHomes.filter(h => (district === 'Porto' || h.district === district) && h.weekends.includes(day) && h.capacity >= guests)
  return <AirCase label="Split search" styles={`
    .air-pill{display:flex;align-items:center;border:1px solid var(--line);border-radius:32px;padding:5px;box-shadow:var(--lift)}
    .air-pill>button:not(:last-child){min-width:0;flex:1;background:none;border:0;border-radius:26px;text-align:left;padding:6px clamp(5px,2cqi,16px);line-height:1.2}
    .air-pill>button[aria-expanded=true]{background:var(--soft)}
    .air-pill small,.air-pill b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .air-pill b{font-size:12px}.air-pill small{margin-top:3px}
    .air-case .air-search{border:0;background:var(--action);color:white}
    .air-place{width:100%;text-align:left;background:none;border:0;padding:7px 0}.air-place svg:first-child{padding:8px;background:var(--soft);border-radius:10px;width:36px;height:36px}
  `}>
    <div className="air-pill">{['Where', 'When', 'Who'].map((label, i) =>
      <button key={label} aria-expanded={panel === label} onClick={() => setPanel(label)}><b>{label}</b><small>{values[i]}</small></button>)}
      <button className="air-round air-search" aria-label="Search homes" onClick={() => setPanel(null)}><Search size={18} /></button>
    </div>
    {panel === 'Where' && <div><h3>Search destinations</h3>{['Porto', ...portoHomes.map(h => h.district)].map(place =>
      <button className="air-place air-row" key={place} onClick={() => { setDistrict(place); setPanel('When') }}><MapPin />{place}{place === district && <Check size={15} />}</button>)}</div>}
    {panel === 'When' && <><h3>When’s your trip?</h3><div className="air-wrap">{[7, 14].map(d => <button key={d} className="air-choice" aria-pressed={day === d} onClick={() => { setDay(d); setPanel('Who') }}>May {d}–{d + 2}</button>)}</div></>}
    {panel === 'Who' && <div className="air-split"><h3>Guests</h3><Stepper label="guests" min={1} max={4} value={guests} change={setGuests} /></div>}
    {!panel && <div className="air-stack" aria-live="polite"><h3>{results.length ? results.length + (results.length === 1 ? ' home' : ' homes') + ' in ' + district : 'No homes for this search'}</h3>
      {results.map(home => <HomeRow key={home.title} home={home} />)}
      {!results.length && <button className="air-choice" onClick={() => setPanel('Where')}>Change search</button>}
    </div>}
  </AirCase>
}

const guestTypes = [
  ['Adults', 'Ages 13 or above'], ['Children', 'Ages 2–12'], ['Infants', 'Under 2'], ['Pets', 'Bringing a pet?'],
]

export function AirbnbGuestPicker() {
  const [saved, setSaved] = useState([1, 0, 0, 0])
  const [draft, setDraft] = useState(saved)
  const [open, setOpen] = useState(true)
  const total = saved[0] + saved[1]
  const summary = [total + (total === 1 ? ' guest' : ' guests'), ...['infant', 'pet'].map((label, i) => {
    const n = saved[i + 2]
    return n ? n + ' ' + label + (n > 1 ? 's' : '') : ''
  }).filter(Boolean)].join(', ')
  return <AirCase label="Guest picker">
    <button className="air-choice air-split" aria-expanded={open} onClick={() => { setDraft(saved); setOpen(!open) }}>
      <span style={{ textAlign: 'left' }}><b>Guests</b><br />{summary}</span><ChevronRight size={17} style={{ transform: open ? 'rotate(-90deg)' : 'rotate(90deg)' }} />
    </button>
    {open && <><div className="air-stack">{guestTypes.map(([label, hint], i) =>
      <div key={label} className={'air-split ' + (i ? 'air-divider' : '')}><div><h3>{label}</h3><small>{hint}</small></div>
        <Stepper label={label.toLowerCase()} value={draft[i]} min={i === 0 ? 1 : 0} max={i < 2 ? 4 - draft[1 - i] : 2}
          change={n => setDraft(draft.map((count, j) => i === j ? n : count))} /></div>)}</div>
      <div className="air-split air-divider"><small>Up to 4 guests</small><button className="air-solid" onClick={() => { setSaved(draft); setOpen(false) }}>Save</button></div></>}
  </AirCase>
}

const flexMonths = ['May', 'June', 'July', 'August']
export function AirbnbFlexibleDates() {
  const [length, setLength] = useState('Weekend')
  const [months, setMonths] = useState<string[]>([])
  const [editing, setEditing] = useState(true)
  const summary = length + ' · ' + (months.length ? flexMonths.filter(m => months.includes(m)).join(', ') + ' 2027' : 'Anytime')
  return <AirCase label="Flexible dates" styles={`
    .air-months{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(85px,45%),1fr));gap:8px}
    .air-months button{display:grid;place-items:center;gap:4px;padding:12px 5px}
    .air-months svg{margin-bottom:4px}.air-duration .air-choice{border-radius:24px}
  `}>
    <h2>{editing ? 'When’s your trip?' : 'Flexible dates'}</h2>
    {editing ? <><h3>How long would you like to stay?</h3><div className="air-wrap air-duration">{['Weekend', 'Week', 'Month'].map(l =>
      <button className="air-choice" key={l} aria-pressed={length === l} onClick={() => setLength(l)}>{l}</button>)}</div>
      <h3>When do you want to go?</h3><div className="air-months">{flexMonths.map(m => <button key={m} className="air-choice" aria-pressed={months.includes(m)}
        onClick={() => setMonths(months.includes(m) ? months.filter(x => x !== m) : [...months, m])}><CalendarDays size={25} strokeWidth={1.4} /><b>{m}</b><small>2027</small></button>)}</div>
      <div className="air-split air-divider"><button className="air-link" onClick={() => { setMonths([]); setLength('Weekend') }}>Clear</button><button className="air-solid" onClick={() => setEditing(false)}>Apply dates</button></div></>
      : <div className="air-split"><span>{summary}</span><button className="air-link" onClick={() => setEditing(true)}>Edit dates</button></div>}
  </AirCase>
}

// The 2022 Categories rail organizes homes by architecture, setting or activity.
const collections = [
  { label: 'Design', Icon: Armchair, title: 'Azulejo townhouse', place: 'Porto, Portugal', image: portoFacade },
  { label: 'Amazing views', Icon: Sun, title: 'Balcony over the Douro', place: 'Porto, Portugal', image: portoRiver },
  { label: 'Rooms', Icon: BedDouble, title: 'Room at the long table', place: 'Bonfim, Portugal', image: portoDining },
  { label: 'Iconic cities', Icon: Building2, title: 'After-hours city loft', place: 'Osaka, Japan', image: neonStreet },
  { label: 'Arctic', Icon: MountainSnow, title: 'Northern lights hideaway', place: 'Tromsø, Norway', image: alpineNight },
  { label: 'Creative spaces', Icon: House, title: 'Concrete atelier', place: 'Basel, Switzerland', image: concreteFacade },
]
export function AirbnbCategoryRail() {
  const [index, setIndex] = useState(0)
  const current = collections[index]
  return <AirCase label="Airbnb Categories" styles={`
    .air-rail{display:flex;gap:18px;overflow-x:auto;scrollbar-width:thin;padding:4px 3px;scroll-snap-type:x proximity}
    .air-rail button{display:grid;justify-items:center;gap:5px;flex:none;background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);padding:4px 1px 10px;font-size:12px;font-weight:600;scroll-snap-align:start}
    .air-rail button[aria-pressed=true]{color:var(--ink);border-color:currentColor}
  `}>
    <div className="air-rail" role="group" aria-label="Home categories">{collections.map(({ label, Icon }, i) =>
      <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}><Icon size={25} strokeWidth={1.5} />{label}</button>)}</div>
    <figure className="air-photo"><img src={current.image} alt={current.title} /></figure>
    <div aria-live="polite"><h3>{current.title}</h3><span className="air-muted">{current.place}</span></div>
  </AirCase>
}

const listingPhotos = [
  { src: portoFacade, label: 'Tiled street frontage' }, { src: portoDining, label: 'Dining room' }, { src: portoRiver, label: 'View of the Douro' },
]
export function AirbnbListingCard() {
  const [photo, setPhoto] = useState(0)
  const [saved, setSaved] = useState(false)
  return <AirCase label="Guest favorite listing" styles={`
    .air-badge,.air-heart,.air-prev,.air-next,.air-dots{position:absolute}
    .air-badge{top:12px;left:12px;background:white;color:#222;box-shadow:0 1px 6px #0002;border-radius:16px;padding:4px 10px;font-size:12px;font-weight:650}
    .air-heart{right:8px;top:6px;color:white;background:none;border:0;padding:5px;filter:drop-shadow(0 1px 2px #0007)}
    .air-photo .air-round{background:white;color:#222;border:0;box-shadow:0 1px 6px #0002}
    .air-prev,.air-next{top:50%;transform:translateY(-50%)}.air-prev{left:10px}.air-next{right:10px}
    .air-dots{display:flex;gap:4px;bottom:10px;left:50%;transform:translateX(-50%);background:#2228;border-radius:12px;padding:5px 7px}
    .air-dots i{width:5px;height:5px;border-radius:50%;background:#fff8}.air-dots i[data-on=true]{background:white}
  `}>
    <figure className="air-photo"><img src={listingPhotos[photo].src} alt={listingPhotos[photo].label} />
      <span className="air-badge">Guest favorite</span><button className="air-heart" aria-label="Save to wishlist" aria-pressed={saved} onClick={() => setSaved(!saved)}>
        <Heart size={28} fill={saved ? 'var(--rausch)' : '#2229'} stroke="white" /></button>
      {photo > 0 && <button className="air-round air-prev" aria-label="Previous photo" onClick={() => setPhoto(photo - 1)}><ChevronLeft size={16} /></button>}
      {photo < listingPhotos.length - 1 && <button className="air-round air-next" aria-label="Next photo" onClick={() => setPhoto(photo + 1)}><ChevronRight size={16} /></button>}
      <span className="air-dots" aria-hidden="true">{listingPhotos.map((p, i) => <i key={p.label} data-on={i === photo} />)}</span>
    </figure>
    <div><div className="air-split"><h3>Townhouse in Porto</h3><Rating value="4.96" /></div><p className="air-muted">Tile house in Ribeira · 1 bed</p>
      <p><b>$350</b> for 2 nights</p></div>
  </AirCase>
}

// Price pins use the same two-night totals as the selected home.
export function AirbnbMapPrices() {
  const [selected, setSelected] = useState(0)
  const points = [{ x: 50, y: 65 }, { x: 23, y: 46 }, { x: 78, y: 24 }]
  return <AirCase label="Map prices" styles={`
    .air-map{position:relative;isolation:isolate;overflow:hidden;border-radius:16px;background:var(--land);--land:#f1ede5;--water:#a5d7e7;--park:#c4d7b9;--street:#fff;--maptext:#4d6570}
    .dark .air-map{--land:#373835;--water:#365b69;--park:#415640;--street:#5a5955;--maptext:#cfdee3}
    .air-map>svg{display:block;width:100%;height:clamp(185px,55cqi,300px)}
    .air-map button{position:absolute;transform:translate(-50%,-50%);border:0;border-radius:22px;padding:6px 10px;background:var(--paper);color:var(--ink);box-shadow:0 2px 5px #0003;font-weight:650}
    .air-map button[aria-pressed=true]{background:var(--ink);color:var(--paper);z-index:1}
  `}>
    <div className="air-split"><h2>Porto</h2><small>May 14–16 · 2 nights</small></div>
    <div className="air-map" role="group" aria-label="Homes around the Douro">
      <svg viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--park)" d="m8 25 33-14 23 12-9 24-34 6zM265 18l26-12 15 15-12 17-21-4zM176 144l31-11 29 10-12 20-35 4z" />
        <g fill="none" stroke="var(--street)" strokeWidth="3">
          {[0, 32, 60, 95, 136, 174, 218, 250, 292, 323, 359].map((x, i) => <path key={x} d={`M${x} -10l${i % 2 ? -14 : 17} 53 -12 28 18 69 -8 62`} />)}
          {[8, 33, 61, 90, 119, 145, 175].map((y, i) => <path key={y} d={`M-10 ${y}l72 5 57 -12 47 16 75 ${i % 2 ? -13 : -8} 61 11 77 -17`} />)}
        </g>
        <path d="M-20 84Q55 91 110 124T216 141Q301 112 380 123" fill="none" stroke="var(--street)" strokeWidth="43" />
        <path d="M-20 84Q55 91 110 124T216 141Q301 112 380 123" fill="none" stroke="var(--water)" strokeWidth="36" />
        <path d="m241 104 17 51" stroke="var(--land)" strokeWidth="9" /><path d="m241 104 17 51" stroke="var(--street)" strokeWidth="4" />
        <g fill="var(--maptext)" fontSize="9" letterSpacing="1"><text x="117" y="31">PORTO</text><text x="142" y="149" fontStyle="italic">Douro</text><text x="221" y="181">V. N. DE GAIA</text></g>
      </svg>
      {portoHomes.map((h, i) => <button key={h.title} style={{ left: points[i].x + '%', top: points[i].y + '%' }} aria-label={h.title + ', $' + h.price}
        aria-pressed={selected === i} onClick={() => setSelected(i)}>${h.price}</button>)}
    </div><div aria-live="polite"><HomeRow home={portoHomes[selected]} /></div>
  </AirCase>
}

const sheetStyles = `
.air-sheet{box-sizing:border-box;width:min(420px,calc(100vw - 32px));max-height:calc(100vh - 32px);margin:auto;border:0;border-radius:20px;padding:24px;background:var(--paper);color:var(--ink);box-shadow:0 12px 60px #0003;overflow:auto}
.air-sheet::backdrop{background:#0006}
.air-sheet header{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid var(--line);padding-bottom:14px}
`
function Sheet({ label, trigger, children }: {
  label: string; trigger: ReactNode; children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  return <><button className="air-link" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>{trigger}</button>
    <dialog ref={ref} className="air-sheet" aria-label={label}><div className="air-stack">
      <header><h3>{label}</h3><button className="air-round" aria-label={'Close ' + label} onClick={() => ref.current?.close()}><X size={16} /></button></header>
      {children}
    </div></dialog></>
}

// Checkout price breakdown (Help Center 125). Prices and occupancy taxes are sample amounts.
export function AirbnbPriceBreakdown() {
  const [nights, setNights] = useState(2)
  const subtotal = nights * 150
  const cleaning = 50
  const taxes = nights * 6
  const total = subtotal + cleaning + taxes
  return <AirCase label="Checkout total" styles={sheetStyles}>
    <div className="air-row"><img className="air-mini" src={portoFacade} alt="" /><div><h3>Tile house in Ribeira</h3><small>Entire home · Porto</small></div></div>
    <div className="air-divider air-split"><div><h3>May 7–{7 + nights}</h3><small>{nights} {nights === 1 ? 'night' : 'nights'} · 2 guests</small></div>
      <Stepper label="nights" min={1} max={7} value={nights} change={setNights} /></div>
    <div className="air-divider air-split"><div><small>Total (USD)</small><h2>${total}</h2></div>
      <Sheet label="Price breakdown" trigger="Price details">
        <div className="air-split"><span>$150 × {nights} {nights === 1 ? 'night' : 'nights'}</span><span>${subtotal}</span></div>
        <div className="air-split"><span>Cleaning fee</span><span>${cleaning}</span></div><div className="air-split"><span>Taxes</span><span>${taxes}</span></div>
        <div className="air-split air-divider"><b>Total (USD)</b><b>${total}</b></div>
      </Sheet></div>
  </AirCase>
}

// 2023 Winter Release: distribution of star ratings and review sorting.
const guestReviews = [
  { name: 'Isa', month: 'April', score: 5, detail: 'Morning light filled the dining room. We walked to the river for breakfast.' },
  { name: 'Sam', month: 'March', score: 4, detail: 'Beautiful tiles and an easy check-in. We could hear the street from the front room.' },
  { name: 'Noor', month: 'February', score: 5, detail: 'The balcony was our favorite spot after a day exploring Porto.' },
  { name: 'Eva', month: 'January', score: 5, detail: 'Inês marked her favorite bakery on a map for us. We went back twice.' },
]
export function AirbnbReviewRatings() {
  const [sort, setSort] = useState('Most recent')
  const [query, setQuery] = useState('')
  const sorted = guestReviews.filter(r => (r.name + ' ' + r.detail).toLowerCase().includes(query.trim().toLowerCase()))
  if (sort !== 'Most recent') sorted.sort((a, b) => sort === 'Highest rated' ? b.score - a.score : a.score - b.score)
  const average = guestReviews.reduce((sum, r) => sum + r.score, 0) / guestReviews.length
  return <AirCase label="Guest reviews" styles={`
    .air-ratings{display:grid;grid-template-columns:1fr 1.2fr;gap:24px;align-items:center}
    .air-bars{display:grid;gap:1px}.air-bars>div{display:flex;align-items:center;gap:8px;font-size:11px}
    .air-track{flex:1;height:4px;background:var(--line);border-radius:3px}.air-track i{display:block;height:100%;background:var(--ink);border-radius:3px}
    .air-tools{display:flex;flex-wrap:wrap;gap:8px}.air-tools>*{min-width:0;flex:1 1 125px}
  `}>
    <div className="air-ratings"><div><div className="air-hero">{average.toFixed(2)}</div><span>{guestReviews.length} reviews</span></div>
      <div className="air-bars">{[5, 4, 3, 2, 1].map(stars => {
        const count = guestReviews.filter(r => r.score === stars).length
        return <div key={stars} role="img" aria-label={stars + ' stars: ' + count + ' reviews'}>{stars}<span className="air-track"><i style={{ width: count / guestReviews.length * 100 + '%' }} /></span></div>
      })}</div></div>
    <div className="air-tools"><input className="air-field" type="search" aria-label="Search reviews" placeholder="Search reviews" value={query} onChange={e => setQuery(e.target.value)} />
      <select className="air-field" aria-label="Sort reviews" value={sort} onChange={e => setSort(e.target.value)}>{['Most recent', 'Highest rated', 'Lowest rated'].map(v => <option key={v}>{v}</option>)}</select></div>
    <div aria-live="polite" className="air-stack">{sorted.map(r => <article key={r.name} className="air-divider">
      <div className="air-split"><b>{r.name}</b><Rating value={String(r.score)} /></div><small>{r.month} 2027</small><p>{r.detail}</p>
    </article>)}{!sorted.length && <p>No reviews match “{query}”.</p>}</div>
  </AirCase>
}

// The Airbnb Rooms Host Passport pairs the host portrait and statistics with personal prompts.
export function AirbnbHostPassport() {
  return <AirCase label="Host passport" styles={sheetStyles + `
    .air-passport{border:1px solid var(--line);border-radius:24px;padding:20px;box-shadow:var(--lift);display:grid;grid-template-columns:1.35fr 1fr;align-items:center;gap:18px}
    .air-profile{text-align:center}.air-portrait{width:80px;height:80px;margin:0 auto 6px;position:relative}
    .air-portrait img{width:100%;height:100%;border-radius:50%}.air-portrait svg{position:absolute;right:0;bottom:0;background:var(--action);border:2px solid white;border-radius:50%;color:white;padding:3px}
    .air-passport dl,.air-passport dd{margin:0}.air-stat{display:flex;flex-direction:column-reverse;padding:8px 0}.air-stat+.air-stat{border-top:1px solid var(--line)}.air-stat dd{font-size:21px;line-height:1.15;font-weight:650}.air-stat dt{font-size:11px}
  `}>
    <h2>Meet your host</h2><div className="air-passport"><div className="air-profile">
      <div className="air-portrait"><img src={portraitPhoto} alt="Inês" /><ShieldCheck size={25} aria-label="Identity verified" /></div><h2>Inês</h2><small>Superhost</small></div>
      <dl>{[['Reviews', '81'], ['Rating', '4.96 ★'], ['Years hosting', '7']].map(([label, value]) =>
        <div key={label} className="air-stat"><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    <div><Sheet label="About Inês" trigger="Get to know Inês">
      <div className="air-row"><MapPin size={19} />Lives in Porto, Portugal</div>
      <div className="air-row"><Globe size={19} />Speaks Portuguese and English</div>
      <div className="air-row"><KeyRound size={19} />My work: ceramicist</div>
      <p className="air-divider">I grew up two streets from the river. Ask me where to find hand-painted tiles and a good late breakfast.</p>
    </Sheet></div>
  </AirCase>
}

type HostNight = { price: number; blocked: boolean }
const defaultNight: HostNight = { price: 150, blocked: false }
const bookedNights = [10, 11, 12]
export function AirbnbHostCalendar() {
  const [nights, setNights] = useState<Record<number, HostNight>>({ 3: { price: 150, blocked: true }, 8: { price: 175, blocked: false } })
  const [day, setDay] = useState(7)
  const [price, setPrice] = useState('150')
  const [blocked, setBlocked] = useState(false)
  const [notice, setNotice] = useState('')
  function selectDay(d: number) {
    const night = nights[d] ?? defaultNight
    setDay(d); setPrice(String(night.price)); setBlocked(night.blocked); setNotice('')
  }
  return <AirCase label="Host calendar" styles={`
    .air-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px}
    .air-calendar>small{text-align:center;font-size:11px}
    .air-calendar button{background:var(--paper);border:1px solid var(--line);border-radius:8px;display:grid;place-items:center;align-content:center;gap:1px;padding:3px 0;min-height:44px;min-width:0;font-variant-numeric:tabular-nums}
    .air-calendar button small{font-size:clamp(9px,2.6cqi,12px)}
    .air-calendar button[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
    .air-calendar [data-state=Blocked]{background:repeating-linear-gradient(135deg,var(--soft) 0 4px,var(--line) 4px 5px)}
    .air-calendar button:disabled{opacity:1;background:var(--soft);color:var(--muted)}
    .air-date-edit{display:flex;gap:12px;align-items:end;flex-wrap:wrap}.air-date-edit label{flex:1;min-width:90px}.air-date-edit label input{display:block;width:100%;margin-top:4px}
  `}>
    <div><small>Tile house in Ribeira</small><h2>May 2027</h2></div>
    <div className="air-calendar" role="group" aria-label="May 2027 availability">{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <small key={d}>{d}</small>)}
      {Array.from({ length: 31 }, (_, i) => {
        const date = i + 1, night = nights[date] ?? defaultNight
        const state = bookedNights.includes(date) ? 'Booked' : night.blocked ? 'Blocked' : 'Open'
        return <button key={date} style={date === 1 ? { gridColumnStart: 7 } : undefined} data-state={state} aria-pressed={day === date}
          aria-label={`May ${date}, ${state}, $${night.price}`} disabled={state === 'Booked'} onClick={() => selectDay(date)}>
          <b>{date}</b><small>{state === 'Open' ? '$' + night.price : state === 'Booked' ? 'Booked' : '—'}</small></button>
      })}</div>
    <form className="air-stack air-divider" onSubmit={e => {
      e.preventDefault()
      const nextPrice = blocked ? (nights[day] ?? defaultNight).price : Number(price)
      setNights({ ...nights, [day]: { price: nextPrice, blocked } }); setPrice(String(nextPrice))
      setNotice('May ' + day + (blocked ? ' blocked' : ' open at $' + nextPrice))
    }}>
      <div className="air-split"><h3>May {day}</h3><label className="air-row"><input type="checkbox" checked={blocked} onChange={e => { setBlocked(e.target.checked); setNotice('') }} />Block night</label></div>
      <div className="air-date-edit"><label>Nightly price ($)<input className="air-field" type="number" min={1} max={9999} step={1} required disabled={blocked}
        value={price} onChange={e => { setPrice(e.target.value); setNotice('') }} /></label><button className="air-solid" type="submit">Save night</button></div>
      {notice && <p role="status" className="air-row"><CircleCheck size={16} />{notice}</p>}
    </form>
  </AirCase>
}
