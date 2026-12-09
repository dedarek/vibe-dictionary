import { useEffect, useId, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  BatteryFull, Clock, Image, LayoutGrid, Moon, Pause, Play, RotateCcw, Sun, Timer,
  Volume2, Wifi,
} from 'lucide-react'
import { Study, IconButton, Toggle, Range } from './authentic/Study'

const appleSpecs = [
  { label: 'Chip', value: 'M4 Pro', detail: 'Up to 14 CPU cores and 20 GPU cores.' },
  { label: 'Neural Engine', value: '16 cores', detail: 'A dedicated Neural Engine accelerates on-device machine learning.' },
  { label: 'Battery', value: 'Up to 22 hr', detail: 'Video streaming on the 14-inch MacBook Pro with M4 Pro.' },
  { label: 'Liquid Retina XDR', value: '1,600 nits', detail: 'Peak brightness for HDR content.' },
]

export function AppleSpecBento() {
  const [selected, setSelected] = useState(0)
  return (
    <Study family="apple">
      <section className="bt-panel bt-stack">
        <h2>MacBook Pro</h2>
        <div className="bt-bento" aria-label="MacBook Pro specifications" role="group">
          {appleSpecs.map((spec, index) => (
            <button className="bt-spec" key={spec.label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {index === 0 ? <><span className="bt-chip"><strong>{spec.value}</strong></span><span>{spec.label}</span></> : <><span>{spec.label}</span><strong>{spec.value}</strong></>}
            </button>
          ))}
        </div>
        <p className="bt-spec-detail bt-muted" role="status">{appleSpecs[selected].detail}</p>
      </section>
    </Study>
  )
}

export function AppleDynamicIsland() {
  const [expanded, setExpanded] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [startedAt, setStartedAt] = useState<number | null>(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  const seconds = Math.floor((elapsed + (startedAt === null ? 0 : Math.max(0, now - startedAt))) / 1000)
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const controls = useId()

  useEffect(() => {
    if (startedAt === null) return
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [startedAt])

  function toggleTimer() {
    const time = Date.now()
    setNow(time)
    if (startedAt === null) {
      setStartedAt(time)
    } else {
      setElapsed(elapsed + time - startedAt)
      setStartedAt(null)
    }
  }

  function resetTimer() {
    const time = Date.now()
    setNow(time)
    setElapsed(0)
    if (startedAt !== null) setStartedAt(time)
  }

  return (
    <Study family="apple">
      <section className="bt-panel bt-island-screen" aria-label="Dynamic Island">
        <div className="bt-island-status bt-row bt-between" aria-hidden="true">
          <span>9:41</span><span className="bt-row"><Wifi size={13} /><BatteryFull size={18} /></span>
        </div>
        <div className="bt-island" data-expanded={expanded}>
          <button type="button" className="bt-island-head bt-row bt-between bt-live" aria-expanded={expanded}
            aria-controls={expanded ? controls : undefined} aria-label={expanded ? 'Collapse live activity' : 'Expand live activity'}
            onClick={() => setExpanded(!expanded)}>
            <span className="bt-timer-art" aria-hidden="true"><Timer size={17} /></span>
            <time className="bt-number" aria-label={`Elapsed time ${clock}`}>{clock}</time>
            <span aria-hidden="true" className="bt-wave" data-running={startedAt !== null}>
              {[7, 13, 9, 16, 7].map((height, index) => <i key={index} style={{ '--bar': `${height}px`, '--delay': `${index * -100}ms` } as CSSProperties} />)}
            </span>
          </button>
          {expanded && (
            <div id={controls} className="bt-island-main bt-row bt-between">
              <span>Studio timer</span>
              <div className="bt-row">
                <IconButton label={startedAt === null ? 'Resume timer' : 'Pause timer'} onClick={toggleTimer}>
                  {startedAt === null ? <Play size={16} /> : <Pause size={16} />}
                </IconButton>
                <IconButton label="Reset timer" onClick={resetTimer}><RotateCcw size={15} /></IconButton>
              </div>
            </div>
          )}
        </div>
      </section>
    </Study>
  )
}

export function AppleControlCenter() {
  const [wifi, setWifi] = useState(true)
  const [focus, setFocus] = useState(false)
  const [brightness, setBrightness] = useState(68)
  const [volume, setVolume] = useState(37)

  return (
    <Study family="apple">
      <section aria-label="Control Center" className="bt-panel bt-control-center bt-stack">
        <div className="bt-control-tiles">
          <Toggle active={wifi} onClick={() => setWifi(!wifi)}>
            <Wifi size={17} /><span>Wi-Fi<br /><small className="bt-muted">{wifi ? 'Studio' : 'Off'}</small></span>
          </Toggle>
          <Toggle active={focus} onClick={() => setFocus(!focus)}>
            <Moon size={17} /><span>Focus<br /><small className="bt-muted">{focus ? 'On' : 'Off'}</small></span>
          </Toggle>
        </div>
        <Range label="Display" icon={<Sun size={15} />} value={brightness} onChange={setBrightness} unit="%" mac />
        <Range label="Sound" icon={<Volume2 size={15} />} value={volume} onChange={setVolume} unit="%" mac />
      </section>
    </Study>
  )
}

const finishes = [
  { name: 'Natural Titanium', light: '#e2dcd2', mid: '#bcb3a6', shade: '#948b80' },
  { name: 'Desert Titanium', light: '#f6dfcc', mid: '#cda78f', shade: '#98715b' },
]
const storageOptions = [
  { capacity: '256 GB', price: 1199 },
  { capacity: '512 GB', price: 1399 },
  { capacity: '1 TB', price: 1599 },
]
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export function AppleStorePicker() {
  const [finish, setFinish] = useState(0)
  const [storage, setStorage] = useState(0)

  return (
    <Study family="apple">
      <section className="bt-panel bt-stack">
        <header className="bt-row bt-between"><h2>iPhone 16 Pro Max</h2><strong className="bt-number" aria-live="polite">{usd.format(storageOptions[storage].price)}</strong></header>
        <div className="bt-stack" role="group" aria-label="Finish">
          <h3>Finish · {finishes[finish].name}</h3>
          <div className="bt-row">
            {finishes.map((item, index) => (
              <button type="button" className="bt-swatch" key={item.name} aria-label={item.name} title={item.name}
                aria-pressed={finish === index} onClick={() => setFinish(index)}>
                <span style={{ '--finish-light': item.light, '--finish-mid': item.mid, '--finish-shade': item.shade } as CSSProperties} />
              </button>
            ))}
          </div>
        </div>
        <div className="bt-stack" role="group" aria-label="Storage">
          <h3>Storage</h3>
          <div className="bt-storage">
            {storageOptions.map((item, index) => (
              <Toggle key={item.capacity} active={storage === index} onClick={() => setStorage(index)}>
                <strong>{item.capacity}</strong><span>{usd.format(item.price)}</span>
              </Toggle>
            ))}
          </div>
        </div>
      </section>
    </Study>
  )
}

const visionPhotos = {
  portrait: `${import.meta.env.BASE_URL}images/portrait.jpg`,
  artwork: `${import.meta.env.BASE_URL}images/abstract-art.jpg`,
  watch: `${import.meta.env.BASE_URL}images/macro-watch.jpg`,
}
const visionDestinations = [
  { label: 'Library', icon: LayoutGrid, title: 'Spatial library', items: [['Portraits', visionPhotos.portrait], ['Abstract art', visionPhotos.artwork]] },
  { label: 'Explore', icon: Image, title: 'Explore in space', items: [['Watchmaking', visionPhotos.watch], ['Color studies', visionPhotos.artwork]] },
  { label: 'Sessions', icon: Clock, title: 'Recent sessions', items: [['Design review', visionPhotos.artwork], ['Studio session', visionPhotos.portrait]] },
]

export function AppleVisionOrnament() {
  const [tab, setTab] = useState(0)
  const destination = visionDestinations[tab]
  return (
    <Study family="apple">
      <div className="bt-panel bt-vision">
        <img className="bt-vision-backdrop" src={visionPhotos.artwork} alt="" />
        <section className="bt-panel bt-vision-window bt-stack" aria-live="polite">
          <h2>{destination.title}</h2>
          <ul className="bt-vision-content">
            {destination.items.map(([name, image]) => <li key={name}><img src={image} alt="" />{name}</li>)}
          </ul>
        </section>
        <nav className="bt-ornament bt-row" aria-label="Spatial library navigation">
          {visionDestinations.map(({ label, icon: Icon }, index) => (
            <button key={label} type="button" className="bt-button bt-quiet bt-icon" aria-label={label} title={label}
              aria-current={tab === index ? 'page' : undefined} onClick={() => setTab(index)}>
              <Icon size={18} />
            </button>
          ))}
        </nav>
      </div>
    </Study>
  )
}
