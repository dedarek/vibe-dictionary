import { useEffect, useState, type ReactNode } from 'react'
import {
  BedDouble, Check, ChevronDown, ChevronLeft, Cloud,
  CloudRain, CloudSun, FileText, Folder, GalleryHorizontalEnd, History, Layers,
  PanelRight, Pin, PinOff, Search, SquareStack, Sun,
} from 'lucide-react'
import { portoDining, portoFacade, portoRiver } from '../../data/studioImages'

const appleStyles = `
.a2{color-scheme:light;--paper:light-dark(#fff,#1c1c1e);--wash:light-dark(#f2f2f7,#2c2c2e);--ink:light-dark(#1d1d1f,#f5f5f7);--sub:light-dark(#636366,#aeaeb2);--line:light-dark(#dedee3,#414145);--blue:light-dark(#0068cf,#64aaff);--green:light-dark(#217d46,#52d881);--gold:light-dark(#926000,#ffd15b);--accent:var(--blue);width:100%;min-width:0;container-type:inline-size;background:var(--paper);color:var(--ink);font:400 15px/1.38 -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;letter-spacing:-.015em;text-align:start;border-radius:18px;box-shadow:0 0 0 1px light-dark(#00000012,#ffffff1d),0 2px 9px #00000012}
.dark .a2,[data-theme=dark] .a2{color-scheme:dark}
.a2 *{box-sizing:border-box}.a2 :where(h2,h3,p,figure,ol,ul){margin:0;padding:0}.a2 :where(ol,ul){list-style:none}
.a2 h2{font-size:27px;font-weight:700;letter-spacing:-.045em;line-height:1.1}.a2 h3{font-size:16px;font-weight:650}
.a2 :where(button,input,select,textarea){font:inherit;color:inherit;max-width:100%}
.a2 button{border:0;background:none;padding:0;cursor:pointer}.a2 button:disabled{opacity:.36;cursor:default}
.a2 :focus-visible{outline:2px solid var(--accent);outline-offset:2px}.a2 svg{flex:none}
.a2 small,.a2 .sub{color:var(--sub);font-size:12px}.a2 img{display:block;max-width:100%;object-fit:cover}
.a2 .pad{padding:clamp(13px,4cqi,22px)}.a2 .stack{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.a2 .row,.a2 .between{display:flex;align-items:center;gap:8px}.a2 .between{justify-content:space-between}
.a2 .link,.a2 .icon{color:var(--accent);min-height:36px}.a2 .icon{display:inline-grid;place-items:center;min-width:36px}
.a2 .pill{border-radius:20px;background:var(--wash);padding:6px 13px;font-weight:550}
.a2 .seg{display:flex;padding:3px;border-radius:9px;background:var(--wash)}
.a2 .seg button{flex:1;padding:5px 8px;border-radius:7px;font-size:13px}.a2 .seg button[aria-pressed=true]{background:var(--paper);box-shadow:0 1px 4px #0002;font-weight:600}
.a2 .lines>*+*{border-top:1px solid var(--line)}.a2 .rule{border-top:1px solid var(--line)}
.a2 .macbar{border-radius:14px 14px 0 0;background:var(--wash);padding:6px 12px;border-bottom:1px solid var(--line);font-size:13px}
.a2 .lights{display:flex;gap:5px}.a2 .lights i{width:10px;height:10px;border-radius:50%;background:#ff6058;border:1px solid #0001}.a2 .lights i:nth-child(2){background:#ffbd2e}.a2 .lights i:last-child{background:#28c840}
.a2 .numeric{font-variant-numeric:tabular-nums}
@media(pointer:coarse){.a2 button,.a2 .icon,.a2 select{min-height:44px}}
@media(prefers-reduced-motion:reduce){.a2 *{transition:none!important}}
`

function Surface({ name, styles, children }: { name: string; styles: string; children: ReactNode }) {
  return <section className="a2 w-full" aria-label={name} lang="en">
    <style href="apple-batch-two-base" precedence="study-family">{appleStyles}</style>
    <style href={'apple-case-' + name.toLowerCase().replaceAll(' ', '-')} precedence="study-family">{styles}</style>
    {children}
  </section>
}

function WindowLights() {
  return <span className="lights" aria-hidden="true"><i /><i /><i /></span>
}

const pictures = [
  { name: 'Ribeira', src: portoRiver, size: '39 KB' },
  { name: 'Azulejos', src: portoFacade, size: '57 KB' },
  { name: 'Dining room', src: portoDining, size: '36 KB' },
]

export function AppleFinderGallery() {
  const [selected, setSelected] = useState(0)
  const [info, setInfo] = useState(false)
  const picture = pictures[selected]
  return <Surface name="Finder Gallery" styles={`
    .a2 .finder-grid{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.a2 .finder-img{flex:2 1 140px;min-width:0;height:clamp(118px,38cqi,180px);object-fit:contain}
    .a2 .finder-info{flex:1 1 100px;border-left:1px solid var(--line);padding-left:12px}.a2 .film{display:flex;gap:7px;justify-content:center}
    .a2 .film button{padding:3px;border-radius:7px}.a2 .film button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--blue)}
    .a2 .film img{width:42px;height:36px;border-radius:4px}
  `}>
    <header className="macbar between"><WindowLights /><b className="row"><Folder size={16} color="#4aacf0" />Porto</b>
      <button className="icon" aria-label="Preview information" aria-pressed={info} onClick={() => setInfo(!info)}><PanelRight size={17} /></button></header>
    <div className="pad stack">
      <div className="finder-grid"><img className="finder-img" src={picture.src} alt={picture.name} />
        {info && <aside className="finder-info"><b>{picture.name}.webp</b><p><small>WebP image · {picture.size}</small></p><p>560 × 560</p></aside>}</div>
      <div className="film" role="group" aria-label="Gallery filmstrip" onKeyDown={e => {
        const offset = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
        if (!offset) return
        e.preventDefault()
        const next = (selected + offset + pictures.length) % pictures.length
        setSelected(next)
        e.currentTarget.querySelectorAll('button')[next].focus()
      }}>{pictures.map((p, i) => <button key={p.name} aria-label={p.name} aria-pressed={selected === i} onClick={() => setSelected(i)}><img src={p.src} alt="" /></button>)}</div>
      <div className="between sub"><span className="row"><GalleryHorizontalEnd size={14} />{picture.name}.webp</span><span>{selected + 1} of {pictures.length}</span></div>
    </div>
  </Surface>
}

const groceries = [
  { name: 'Lemons', group: 'Produce' }, { name: 'Basil', group: 'Produce' },
  { name: 'Ricotta', group: 'Dairy, Eggs & Cheese' }, { name: 'Eggs', group: 'Dairy, Eggs & Cheese' },
]

export function AppleGroceryList() {
  const [done, setDone] = useState<string[]>([])
  const [showDone, setShowDone] = useState(false)
  return <Surface name="Reminders groceries" styles={`
    .a2 .grocery{--accent:var(--green)}.a2 .grocery h2,.a2 .grocery h3{color:var(--accent)}
    .a2 .grocery-item{width:100%;min-height:40px;text-align:left}.a2 .grocery-item i{width:21px;height:21px;border:1.5px solid var(--sub);border-radius:50%;display:grid;place-items:center}
    .a2 .grocery-item[aria-pressed=true]{color:var(--sub);text-decoration:line-through}.a2 .grocery-item[aria-pressed=true] i{background:var(--green);border-color:var(--green);color:var(--paper)}
  `}><div className="grocery pad stack"><h2>Groceries</h2>
    <div className="between"><small aria-live="polite">{done.length} Completed</small><button className="link" aria-pressed={showDone} onClick={() => setShowDone(!showDone)}>{showDone ? 'Hide Completed' : 'Show Completed'}</button></div>
    {['Produce', 'Dairy, Eggs & Cheese'].map(group => {
      const items = groceries.filter(item => item.group === group && (showDone || !done.includes(item.name)))
      return items.length > 0 && <div key={group}><h3>{group}</h3><div className="lines">{items.map(item => {
        const checked = done.includes(item.name)
        return <button className="grocery-item row" key={item.name} aria-pressed={checked} onClick={() => setDone(prev => checked ? prev.filter(x => x !== item.name) : [...prev, item.name])}>
          <i aria-hidden="true">{checked && <Check size={15} />}</i>{item.name}</button>
      })}</div></div>
    })}
    {!showDone && done.length === groceries.length && <p>All groceries completed</p>}
  </div></Surface>
}

const photoFilters = ['Original', 'Vivid', 'Dramatic', 'Mono']
function filterStyle(index: number, strength: number) {
  const n = strength / 100
  return ['none', 'saturate(' + (1 + n) + ') contrast(' + (1 + n * .15) + ')',
    'contrast(' + (1 + n * .5) + ') saturate(' + (1 - n * .45) + ')', 'grayscale(' + n + ')'][index]
}

export function ApplePhotosFilters() {
  const [saved, setSaved] = useState({ index: 0, strength: 100 })
  const [draft, setDraft] = useState(saved)
  const [editing, setEditing] = useState(true)
  const value = editing ? draft : saved
  return <Surface name="Photos filters" styles={`
    .a2 .photo-shot{width:100%;height:clamp(120px,45cqi,235px);border-radius:7px}
    .a2 .filters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.a2 .filters button{font-size:12px;color:var(--sub)}
    .a2 .filters img{width:100%;height:40px;border-radius:6px;margin-bottom:5px}.a2 .filters [aria-pressed=true]{color:var(--gold);font-weight:650}
    .a2 .filters [aria-pressed=true] img{outline:2px solid var(--gold);outline-offset:1px}.a2 .strength{width:100%;min-width:0;accent-color:var(--gold)}
  `}><div className="pad stack"><header className="between">
    {editing ? <button className="link" onClick={() => setEditing(false)}>Cancel</button> : <span />}
    <b>{editing ? 'Filters' : 'Porto'}</b><button className="link" onClick={() => {
      if (editing) setSaved(draft)
      else setDraft(saved)
      setEditing(!editing)
    }}>{editing ? 'Done' : 'Edit'}</button></header>
    <img className="photo-shot" src={portoFacade} style={{ filter: filterStyle(value.index, value.strength) }} alt="Tilework and windows on a Porto façade" />
    {editing && <><div className="filters">{photoFilters.map((name, i) => <button key={name} aria-pressed={i === draft.index} onClick={() => setDraft({ index: i, strength: 100 })}>
      <img src={portoFacade} style={{ filter: filterStyle(i, 100) }} alt="" />{name}</button>)}</div>
      {draft.index !== 0 && <label className="row"><small>Intensity</small><input className="strength" type="range" min="0" max="100" value={draft.strength} onChange={e => setDraft({ ...draft, strength: Number(e.target.value) })} /><output>{draft.strength}</output></label>}</>}
  </div></Surface>
}

function clockTime(ms: number) {
  const cs = Math.floor(ms / 10)
  const pad = (n: number) => String(n).padStart(2, '0')
  return pad(Math.floor(cs / 6000)) + ':' + pad(Math.floor(cs / 100) % 60) + '.' + pad(cs % 100)
}

export function AppleStopwatch() {
  const [started, setStarted] = useState<number | null>(null)
  const [base, setBase] = useState(0)
  const [now, setNow] = useState(0)
  const [splits, setSplits] = useState<number[]>([])
  useEffect(() => {
    if (started === null) return
    const timer = window.setInterval(() => setNow(performance.now()), 32)
    return () => window.clearInterval(timer)
  }, [started])
  const elapsed = started === null ? base : base + now - started
  const laps = splits.map((end, i) => end - (splits[i - 1] ?? 0))
  const times = [...laps, elapsed - (splits.at(-1) ?? 0)]
  return <Surface name="Clock stopwatch" styles={`
    .a2 .watch-time{display:block;text-align:center;font-size:clamp(40px,16cqi,80px);font-weight:200;letter-spacing:-.055em;line-height:1.5}
    .a2 .dial-btn{border-radius:50%;height:61px;width:61px;background:var(--wash);font-size:14px;outline:1px solid var(--line);outline-offset:2px}
    .a2 .dial-btn:focus-visible{outline:2px solid var(--blue)}.a2 .dial-start{color:var(--green);background:light-dark(#e0f6e6,#153222)}
    .a2 .dial-stop{color:light-dark(#bb2823,#ff6961);background:light-dark(#fce7e5,#401c1c)}.a2 .lap{padding:9px 0}
  `}><div className="pad stack"><h2>Stopwatch</h2><div className="watch-time numeric" role="timer">{clockTime(elapsed)}</div>
    <div className="between"><button className="dial-btn" disabled={started === null && base === 0} onClick={() => {
      if (started === null) { setBase(0); setSplits([]) }
      else setSplits(prev => [...prev, base + performance.now() - started])
    }}>{started !== null || !base ? 'Lap' : 'Reset'}</button>
    <button className={'dial-btn ' + (started === null ? 'dial-start' : 'dial-stop')} onClick={() => {
      const stamp = performance.now()
      if (started === null) { setNow(stamp); setStarted(stamp) }
      else { setBase(base + stamp - started); setStarted(null) }
    }}>{started === null ? 'Start' : 'Stop'}</button></div>
    {(started !== null || base > 0) && <ol className="lines numeric">{times.map((duration, i) =>
      <li key={i} className="between lap" style={{ color: laps.length < 2 || i === laps.length ? undefined : duration === Math.min(...laps) ? 'var(--green)' : duration === Math.max(...laps) ? 'light-dark(#bb2823,#ff6961)' : undefined }}>
        <span>Lap {i + 1}</span><span>{clockTime(Math.max(0, duration))}</span></li>).reverse()}</ol>}
  </div></Surface>
}

const cities = [
  { city: 'Cupertino', temp: 19, high: 22, low: 12, sky: 'Mostly Sunny', hours: [19, 20, 21, 22, 21], icons: [CloudSun, Sun, Sun, Sun, CloudSun], tone: 'sunny' },
  { city: 'Porto', temp: 16, high: 18, low: 13, sky: 'Light Rain', hours: [16, 16, 17, 18, 17], icons: [CloudRain, CloudRain, Cloud, CloudSun, Cloud], tone: 'rainy' },
  { city: 'Kyoto', temp: 9, high: 11, low: 5, sky: 'Cloudy', hours: [9, 10, 11, 10, 9], icons: [Cloud, Cloud, CloudSun, Cloud, Cloud], tone: 'cloudy' },
]

export function AppleWeatherLocations() {
  const [selected, setSelected] = useState<number | null>(null)
  const city = selected === null ? null : cities[selected]
  return <Surface name="Weather locations" styles={`
    .a2 .weather-sky{--sky1:light-dark(#15648d,#123c62);--sky2:light-dark(#478bb0,#2f5976);color:#fff;border-radius:13px;background:radial-gradient(ellipse at 84% -70%,#fff7,transparent 58%),linear-gradient(115deg,var(--sky1),var(--sky2));padding:12px 15px}
    .a2 .weather-sky.rainy{--sky1:light-dark(#425567,#283947);--sky2:light-dark(#687889,#435567)}.a2 .weather-sky.cloudy{--sky1:light-dark(#526576,#333951);--sky2:light-dark(#75828e,#575b71)}
    .a2 .city-card{width:100%;text-align:left;display:grid;gap:8px}.a2 .city-card strong{font-size:20px}.a2 .city-temp{font-weight:300;font-size:34px;line-height:1}.a2 .weather-sky small{color:#fff}
    .a2 .weather-detail{text-align:center}.a2 .weather-detail h2{font-weight:500}.a2 .weather-detail .temp{font-size:58px;font-weight:200;line-height:1.1}.a2 .hours{display:flex;justify-content:space-around;gap:4px;border-radius:10px;background:#0002;padding:10px 0;margin-top:15px}.a2 .hours>div{display:grid;justify-items:center;gap:7px}
  `}><div className="pad stack">
    {!city ? <><h2>Weather</h2>{cities.map((c, i) => <button key={c.city} className={'weather-sky city-card ' + c.tone} onClick={() => setSelected(i)}>
      <span className="between"><strong>{c.city}</strong><span className="city-temp">{c.temp}°</span></span>
      <span className="between"><small>{c.sky}</small><small>H:{c.high}° L:{c.low}°</small></span></button>)}</>
    : <><button className="link row" onClick={() => setSelected(null)}><ChevronLeft size={17} />Locations</button>
      <div className={'weather-sky weather-detail ' + city.tone}><h2>{city.city}</h2><p className="temp">{city.temp}°</p><b>{city.sky}</b><p>H:{city.high}° L:{city.low}°</p>
        <div className="hours" aria-label="Hourly forecast">{city.hours.map((temp, i) => {
          const Icon = city.icons[i]
          return <div key={i}><small>{['Now', '12PM', '1PM', '2PM', '3PM'][i]}</small><Icon size={20} aria-hidden="true" /><b>{temp}°</b></div>
        })}</div></div></>}
  </div></Surface>
}

const bookThemes = ['Original', 'Quiet', 'Paper', 'Calm']
export function AppleBooksThemes() {
  const [theme, setTheme] = useState('Paper')
  const [size, setSize] = useState(18)
  const [settings, setSettings] = useState(true)
  return <Surface name="Books themes" styles={`
    .a2 .leaf,.a2 .theme-tile{--page:var(--paper);--print:var(--ink);background:var(--page);color:var(--print)}
    .a2 [data-book=Paper]{--page:light-dark(#f2e6ca,#393129);--print:light-dark(#44372a,#ecdcbf)}
    .a2 [data-book=Quiet]{--page:#39393c;--print:#f0eef1}.a2 [data-book=Calm]{--page:light-dark(#e6e1d8,#35332f);--print:light-dark(#383630,#e5e0d8)}
    .a2 .leaf{padding:20px clamp(14px,6cqi,32px);border-radius:18px 18px 0 0;font-family:Georgia,serif}.a2 .leaf h2{font:normal 1.6em/1.2 Georgia,serif;margin:12px 0 8px}.a2 .leaf p{line-height:1.55}
    .a2 .book-tools .icon{color:inherit}.a2 .themes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
    .a2 .theme-tile{border:1px solid var(--line);border-radius:8px;padding:6px 0;font-size:11px}.a2 .theme-tile b{display:block;font:21px Georgia,serif}.a2 .theme-tile[aria-pressed=true]{outline:2px solid var(--ink);outline-offset:1px}
  `}><article className="leaf" data-book={theme} style={{ fontSize: size }}><small>FIELD JOURNAL · CHAPTER I</small><h2>The river path</h2>
    <p>We left the bridge at dawn. On the far bank, the first open window caught the light, and for a moment the water held two mornings.</p></article>
    <div className="pad stack book-tools"><div className="between"><button className="link" aria-expanded={settings} onClick={() => setSettings(!settings)}>Themes &amp; Settings <ChevronDown size={14} /></button>
      {settings && <div className="row"><button className="icon pill" aria-label="Decrease text size" disabled={size <= 14} onClick={() => setSize(size - 2)}>A</button>
        <button className="icon pill" style={{ fontSize: 19 }} aria-label="Increase text size" disabled={size >= 26} onClick={() => setSize(size + 2)}>A</button></div>}</div>
    {settings && <div className="themes">{bookThemes.map(name => <button className="theme-tile" data-book={name} key={name} aria-pressed={theme === name} onClick={() => setTheme(name)}><b>Aa</b>{name}</button>)}</div>}</div>
  </Surface>
}

const notebook = [
  { title: 'Market morning', date: '9:41 AM', body: 'The flower stalls open before the cafés. Bring the canvas bag and pick up lemons on the way home.' },
  { title: 'Studio measurements', date: '8:16 AM', body: 'North wall: 3.2 m. The oak table fits below the window with room for two chairs.' },
  { title: 'Weekend reading', date: '7:30 AM', body: 'Take the field guide and the little blue notebook to the river.' },
]
export function ApplePinnedNotes() {
  const [pinned, setPinned] = useState([1])
  const [opened, setOpened] = useState<number | null>(null)
  const [query, setQuery] = useState('')
  const visible = notebook.map((n, i) => ({ ...n, i })).filter(n => (n.title + ' ' + n.body).toLowerCase().includes(query.trim().toLowerCase()))
  const toggle = (i: number) => setPinned(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])
  return <Surface name="Notes pinned folder" styles={`
    .a2 .notes{--accent:var(--gold)}.a2 .note-find{display:flex;align-items:center;gap:7px;border-radius:9px;background:var(--wash);padding:7px 10px;color:var(--sub)}
    .a2 .note-find input{border:0;background:transparent;min-width:0;width:100%}.a2 .note-list{background:var(--wash);padding-inline:11px;border-radius:12px;margin-top:6px}
    .a2 .note-item{flex:1;min-width:0;text-align:left;padding-block:10px}.a2 .note-item small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.a2 .note-copy{font-size:16px;line-height:1.6}
  `}><div className="notes pad stack">
    {opened === null ? <><h2>Notes</h2><label className="note-find"><Search size={16} /><input aria-label="Search notes" placeholder="Search" value={query} onChange={e => setQuery(e.target.value)} /></label>
      {[true, false].map(isPinned => {
        const items = visible.filter(n => pinned.includes(n.i) === isPinned)
        return items.length > 0 && <div key={String(isPinned)}><h3>{isPinned ? 'Pinned' : 'Today'}</h3><div className="note-list lines">{items.map(n =>
          <div className="row" key={n.title}><button className="note-item" onClick={() => setOpened(n.i)}><b>{n.title}</b><small>{n.date}　{n.body}</small></button>
            <button className="icon" aria-label={(isPinned ? 'Unpin ' : 'Pin ') + n.title} onClick={() => toggle(n.i)}>{isPinned ? <PinOff size={16} /> : <Pin size={16} />}</button></div>)}</div></div>
      })}{!visible.length && <p role="status">No matching notes</p>}</>
    : <><button className="link row" onClick={() => setOpened(null)}><ChevronLeft size={16} />Notes</button><small>{notebook[opened].date}</small><h2>{notebook[opened].title}</h2><p className="note-copy">{notebook[opened].body}</p></>}
  </div></Surface>
}

const tabGroups = [
  { name: 'Porto trip', tabs: [
    { title: 'Riverside walks', host: 'river.example', image: portoRiver },
    { title: 'Where to eat', host: 'table.example', image: portoDining },
  ] },
  { name: 'Architecture', tabs: [
    { title: 'Tile atlas', host: 'tiles.example', image: portoFacade },
    { title: 'Interiors', host: 'interior.example', image: portoDining },
  ] },
]
export function AppleSafariTabGroups() {
  const [group, setGroup] = useState(0)
  const [chooser, setChooser] = useState(false)
  const [opened, setOpened] = useState<number | null>(null)
  const current = tabGroups[group]
  return <Surface name="Safari tab groups" styles={`
    .a2 .safari{background:var(--wash);border-radius:18px}.a2 .tab-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}
    .a2 .safari-tab{background:var(--paper);border-radius:10px;padding:5px;box-shadow:0 2px 5px #0002;text-align:left}.a2 .safari-tab img{width:100%;height:clamp(72px,24cqi,126px);border-radius:6px}
    .a2 .safari-tab b{font-size:13px;display:block;padding:7px 3px}.a2 .group-menu{border-radius:12px;background:var(--paper);padding:8px 12px}
    .a2 .group-menu button{width:100%;min-height:40px}.a2 .address{display:flex;justify-content:center;align-items:center;border-radius:13px;padding:6px 12px;gap:6px;background:var(--paper);box-shadow:0 2px 6px #0001;font-size:14px}
    .a2 .web-photo{width:100%;height:135px;border-radius:8px}
  `}><div className="safari pad stack">
    {opened !== null ? <><h2>{current.tabs[opened].title}</h2><img className="web-photo" src={current.tabs[opened].image} alt={current.tabs[opened].title} />
      <div className="between"><span className="address">{current.tabs[opened].host}</span><button className="icon" aria-label="Tab overview" onClick={() => setOpened(null)}><SquareStack size={19} /></button></div></>
    : <><h2>{chooser ? 'Tab Groups' : current.name}</h2>
      {chooser ? <div className="group-menu lines">{tabGroups.map((g, i) => <button className="between" key={g.name} aria-pressed={group === i} onClick={() => { setGroup(i); setChooser(false) }}>
        <span className="row"><Layers size={17} />{g.name}</span>{group === i && <Check size={16} />}</button>)}</div>
      : <div className="tab-grid">{current.tabs.map((tab, i) => <button className="safari-tab" key={tab.title} onClick={() => setOpened(i)}><img src={tab.image} alt="" /><b>{tab.title}</b></button>)}</div>}
      <div className="row" style={{ justifyContent: 'center' }}><button className="address" aria-label="Choose tab group" aria-expanded={chooser} onClick={() => setChooser(!chooser)}><SquareStack size={15} />{current.name}<ChevronDown size={13} /></button></div></>}
  </div></Surface>
}

const sleepStages = [
  { name: 'Awake', color: '#ff796b' }, { name: 'REM', color: '#52c6ef' },
  { name: 'Core', color: '#3485f8' }, { name: 'Deep', color: '#6553c7' },
]
const sleepNight = [
  [2, 32], [3, 54], [2, 30], [1, 24], [0, 8], [2, 48], [3, 32], [2, 55],
  [1, 35], [2, 52], [0, 6], [2, 26], [1, 54], [2, 24],
]
function sleepDuration(minutes: number) {
  return [minutes >= 60 && Math.floor(minutes / 60) + ' hr', minutes % 60 > 0 && minutes % 60 + ' min'].filter(Boolean).join(' ')
}
export function AppleSleepStages() {
  const [mode, setMode] = useState('Stages')
  const [stage, setStage] = useState<number | null>(null)
  const totals = sleepStages.map((_, i) => sleepNight.reduce((sum, [band, mins]) => sum + (band === i ? mins : 0), 0))
  const total = totals.reduce((a, b) => a + b, 0)
  const segments = sleepNight.map(([band, mins], i) => ({
    band, mins, start: sleepNight.slice(0, i).reduce((sum, [, duration]) => sum + duration, 0),
  }))
  return <Surface name="Health sleep stages" styles={`
    .a2 .sleep-head{color:light-dark(#24698b,#80c7ec)}.a2 .hypnogram{width:100%;height:124px;display:block}
    .a2 .sleep-scale{display:flex;justify-content:space-between;color:var(--sub);font-size:11px}
    .a2 .stage-row{width:100%;padding:8px 0}.a2 .stage-row i{height:10px;width:10px;border-radius:50%}.a2 .stage-row[aria-pressed=true]{font-weight:650}
    .a2 .amount-bars{display:grid;gap:8px}.a2 .amount-bars div{background:var(--wash);border-radius:6px;height:11px}.a2 .amount-bars i{display:block;height:100%;border-radius:inherit}
  `}><div className="pad stack"><h3 className="row sleep-head"><BedDouble size={18} />Sleep</h3>
    <div><small>{stage === null ? 'TIME ASLEEP' : 'TIME ' + (stage === 0 ? 'AWAKE' : 'IN ' + sleepStages[stage].name.toUpperCase())}</small>
      <h2 aria-live="polite">{sleepDuration(stage === null ? total - totals[0] : totals[stage])}</h2><small>Dec 8–9</small></div>
    <div className="seg">{['Stages', 'Amounts'].map(item => <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}</div>
    {mode === 'Stages' ? <figure><svg className="hypnogram" viewBox={'0 0 ' + total + ' 120'} preserveAspectRatio="none" role="img" aria-label="Sleep stages from 11 PM to 7 AM">
      {[0, 1, 2, 3].map(i => <line key={i} x1="0" x2={total} y1={i * 30 + 29} y2={i * 30 + 29} stroke="var(--line)" strokeWidth=".8" />)}
      {segments.map(({ start, mins, band }, i) => <g key={start} opacity={stage === null || stage === band ? 1 : .22}>
        {i > 0 && <line x1={start} x2={start} y1={segments[i - 1].band * 30 + 15} y2={band * 30 + 15} stroke={sleepStages[band].color} opacity=".5" strokeWidth="2" />}
        <rect x={start} y={band * 30 + 4} width={mins} height="22" rx="4" fill={sleepStages[band].color} /></g>)}
    </svg><figcaption className="sleep-scale"><span>11 PM</span><span>3 AM</span><span>7 AM</span></figcaption></figure>
    : <div className="amount-bars">{sleepStages.map((s, i) => <div key={s.name} title={s.name + ' · ' + sleepDuration(totals[i])}><i style={{ background: s.color, width: totals[i] / total * 100 + '%', opacity: stage === null || i === stage ? 1 : .25 }} /></div>)}</div>}
    <div className="lines">{sleepStages.map((s, i) => <button key={s.name} className="stage-row between" aria-pressed={stage === i} onClick={() => setStage(stage === i ? null : i)}>
      <span className="row"><i style={{ background: s.color }} />{s.name}</span><small>{sleepDuration(totals[i])}</small></button>)}</div></div>
  </Surface>
}

const backups = [
  { date: 'Now', files: ['Field notes.txt'] },
  { date: 'Yesterday', files: ['Field notes.txt', 'Route sketch.pdf'] },
  { date: 'Monday', files: ['Route sketch.pdf', 'Packing list.txt'] },
]
export function AppleTimeMachine() {
  const [snapshot, setSnapshot] = useState(1)
  const [file, setFile] = useState('Route sketch.pdf')
  const [restored, setRestored] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const present = [...backups[0].files, ...restored]
  const files = snapshot === 0 ? present : backups[snapshot].files
  function browse(i: number) {
    setSnapshot(i)
    setNotice('')
    const next = i === 0 ? present : backups[i].files
    if (!next.includes(file)) setFile(next[0])
  }
  return <Surface name="Time Machine backups" styles={`
    .a2 .tm{background:linear-gradient(148deg,light-dark(#c7e1df,#223634),light-dark(#aac3c6,#22303a));border-radius:18px}
    .a2 .tm-window{position:relative;isolation:isolate;margin:13px 3px 0;background:var(--paper);border-radius:11px;box-shadow:0 3px 10px #16302d27}
    .a2 .tm-window:before,.a2 .tm-window:after{content:"";position:absolute;z-index:-1;left:4%;right:4%;height:7px;top:-7px;border-radius:8px 8px 0 0;background:var(--wash);box-shadow:0 -1px 0 #0002}
    .a2 .tm-window:after{top:-13px;left:8%;right:8%;opacity:.8}.a2 .tm-window .macbar{border-radius:11px 11px 0 0;padding:9px}
    .a2 .tm-files{padding:6px;min-height:85px}.a2 .tm-files button{width:100%;padding:5px 8px;border-radius:5px;text-align:left}.a2 .tm-files [aria-pressed=true]{background:var(--blue);color:light-dark(white,#091b30)}
    .a2 .timeline{display:flex;justify-content:space-around;border-radius:9px;background:var(--paper);padding:6px}
    .a2 .timeline button{display:grid;justify-items:center;gap:4px;padding:4px;font-size:12px}.a2 .timeline button:before{content:"";width:2px;height:10px;background:var(--sub)}
    .a2 .timeline [aria-pressed=true]{font-weight:bold;color:light-dark(#b52c44,#ff8796)}.a2 .timeline [aria-pressed=true]:before{background:currentColor}
    .a2 .restore{background:var(--paper);color:var(--ink)}.a2 .tm small{color:var(--ink)}
  `}><div className="tm pad stack"><h3 className="row"><History size={18} />Time Machine</h3>
    <div className="tm-window"><header className="macbar between"><WindowLights /><b>Documents</b><Folder size={15} /></header>
      <div className="tm-files">{files.map(name => <button className="row" aria-pressed={file === name} key={name} onClick={() => { setFile(name); setNotice('') }}><FileText size={16} />{name}</button>)}</div></div>
    <div className="timeline" role="group" aria-label="Backup timeline">{backups.map((b, i) => <button key={b.date} aria-pressed={i === snapshot} onClick={() => browse(i)}>{b.date}</button>).reverse()}</div>
    <div className="between"><small role="status">{notice || (snapshot === 0 ? 'Current folder' : backups[snapshot].date + ' at 6:00 PM')}</small>
      <button className="pill restore" disabled={snapshot === 0 || present.includes(file)} onClick={() => {
        setRestored(prev => [...prev, file]); setSnapshot(0); setNotice('Restored ' + file)
      }}>Restore</button></div></div>
  </Surface>
}
