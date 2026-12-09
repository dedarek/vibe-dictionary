import { portraitPhoto, watchPhoto, abstractArtwork } from '../data/studioImages'
import { useEffect, useId, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  BatteryFull, Clock, Image, LayoutGrid, Moon, Pause, Play, RotateCcw, Sun, Timer,
  Volume2, Wifi,
} from 'lucide-react'
import { createStudy, IconButton, Toggle, Range } from './authentic/Study'

const AppleStudy = createStudy('apple', `
.bt-study[data-family="apple"] {
  --font: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
  --surface: light-dark(#fff, #1d1d1f);
  --soft: light-dark(#ededf0, #2c2c2e); --ink: light-dark(#1d1d1f, #f5f5f7);
  --muted: light-dark(#6e6e73, #a1a1a6); --line: light-dark(#d2d2d7, #48484a);
  --accent: light-dark(#0071e3, #2997ff); --on-accent: light-dark(#fff, #111);
  --selected: light-dark(#e4f2ff, #203e59); --selected-ink: var(--ink);
  --radius: 20px; --control: 12px;
}

.bt-bento { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 6px; }
.bt-spec {
  min-width: 0; min-height: 88px; display: flex; flex-direction: column; align-items: start; justify-content: center;
  gap: 4px; padding: clamp(9px, 2.8cqi, 18px); text-align: start; border: 1px solid transparent; background: var(--soft); border-radius: 14px;
}
.bt-spec:hover { border-color: var(--line); }
.bt-spec[aria-pressed="true"] { border-color: var(--accent); }
.bt-spec:first-child { grid-row: span 2; color: #f5f5f7; background: radial-gradient(ellipse at 30% 15%, #423b39, #101011 68%); }
.bt-spec:last-child { grid-column: 1 / -1; min-height: 64px; }
.bt-spec strong { font-size: clamp(16px, 5.5cqi, 38px); line-height: 1.04; letter-spacing: -.055em; overflow-wrap: anywhere; }
.bt-chip {
  display: grid; place-items: center; width: min(100%, 91px); aspect-ratio: 1;
  padding: 5px; margin-block-end: 4px; border-radius: 12%;
  background: linear-gradient(145deg, #171111, #372522 50%, #0c0c0e);
  border: 2px solid #cb9e79; box-shadow: inset 0 0 8px #f4b27959, 0 0 0 3px #0009, 0 6px 18px #0008;
}
.bt-chip strong { color: #f5d5b0; font-size: clamp(15px, 5cqi, 26px); }
.bt-spec-detail { padding-inline: 2px; }
.bt-island-screen {
  display: grid; align-content: start; justify-items: center; gap: 18px; min-height: 164px;
  color: #fff; border-radius: 27px;
  background: radial-gradient(ellipse at 83% 132%, #d78b56 0%, transparent 63%),
    radial-gradient(ellipse at 17% 132%, #c65e3e 0%, transparent 60%), linear-gradient(155deg, #120b16 8%, #2c1923 60%, #703632);
  box-shadow: inset 0 0 0 2px #f1c1a427, var(--shadow);
}
.bt-island-status { width: 100%; padding-inline: 5px; font-size: 12px; font-weight: 650; }
.bt-island {
  width: min(100%, 169px); color: #fff; background: #000; border: 1px solid #fff2; border-radius: 28px;
  overflow: hidden; box-shadow: 0 4px 14px #0006; transition: width 260ms cubic-bezier(.2,.75,.25,1);
}
.bt-island[data-expanded="true"] { width: min(100%, 350px); }
.bt-island-head { width: 100%; padding: 8px 12px; min-height: 42px; background: none; border: none; }
.bt-island :focus-visible { outline-color: #ffb340; outline-offset: -3px; }
.bt-island .bt-button { color: #fff; background: #27272a; border-color: #4a4a4e; }
.bt-island-main { padding: 2px 12px 12px; }
.bt-timer-art {
  display: grid; place-items: center; width: 25px; height: 25px; border-radius: 7px;
  color: #ffd5a0; background: linear-gradient(145deg, #a95221, #482319);
  box-shadow: inset 0 1px 1px #ffdab16b;
}
.bt-island-main .bt-button { border-radius: 50%; }
.bt-live { color: #ffb340; }
.bt-wave { display: inline-flex; align-items: center; gap: 2px; height: 17px; }
.bt-wave > i { width: 2px; height: var(--bar); background: currentColor; border-radius: 2px; }
.bt-wave[data-running="true"] > i { animation: bt-wave .65s ease-in-out alternate infinite; animation-delay: var(--delay); }
@keyframes bt-wave { to { transform: scaleY(.32); } }
.bt-control-center {
  background: linear-gradient(148deg, light-dark(#ffffffd9, #45464ad9), light-dark(#eeeff2d9, #28292dde));
  backdrop-filter: blur(22px) saturate(1.2);
}
.bt-control-tiles { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
.bt-control-tiles .bt-button { min-height: 56px; justify-content: flex-start; text-align: start; }
.bt-control-tiles .bt-button[aria-pressed="true"] { border-color: var(--line); background: var(--surface); }
.bt-control-tiles svg { padding: 6px; width: 29px; height: 29px; border-radius: 100%; background: var(--soft); }
.bt-control-tiles [aria-pressed="true"] svg { background: #007aff; color: white; }
.bt-mac-range {
  appearance: none; display: block; width: 100%; height: 27px; margin: 0; border-radius: 18px;
  border: 1px solid var(--line); cursor: pointer;
  background: linear-gradient(to right, #fff var(--fill), light-dark(#d8d8dd, #505055) var(--fill));
}
.bt-mac-range::-webkit-slider-thumb { appearance: none; width: 25px; height: 25px; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px #0005; }
.bt-mac-range::-moz-range-thumb { width: 25px; height: 25px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px #0005; }
.bt-swatch { display: grid; place-items: center; width: 43px; height: 43px; border-radius: 50%; border: 2px solid transparent; background: transparent; }
.bt-swatch[aria-pressed="true"] { border-color: var(--accent); }
.bt-swatch > span {
  width: 35px; height: 35px; border-radius: 50%; border: 1px solid #0003;
  background: repeating-linear-gradient(100deg, #fff0 0 2px, #fff2 3px, #0001 4px),
    linear-gradient(150deg, var(--finish-shade), var(--finish-light) 32%, var(--finish-mid) 58%, var(--finish-shade));
  box-shadow: inset 0 1px 2px #fff8, inset 0 -2px 2px #0002;
}
.bt-storage { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 100px), 1fr)); gap: 6px; }
.bt-storage .bt-button { flex-direction: column; min-height: 53px; }
.bt-storage .bt-button[aria-pressed="true"] { background: var(--surface); box-shadow: inset 0 0 0 1px var(--accent); }
.bt-vision {
  position: relative; isolation: isolate; overflow: hidden; padding: clamp(12px, 4cqi, 26px);
  border-radius: 28px; background: #233b52;
}
.bt-vision-backdrop { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; }
.bt-vision-window {
  border-radius: 22px; padding: 16px 16px 29px;
  background: linear-gradient(150deg, light-dark(#ffffffb3, #505e6ba8), light-dark(#e2ecf591, #141f2dd6));
  border-color: #ffffff57; backdrop-filter: blur(22px) saturate(1.5);
  box-shadow: inset 0 1px 2px #fff5, inset 0 -1px 2px #13273345, 0 8px 20px #07122450;
}
.bt-vision-content { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
.bt-vision-content li { display: grid; gap: 5px; min-width: 0; font-size: 12px; font-weight: 600; }
.bt-vision-content img { display: block; width: 100%; height: clamp(42px, 15cqi, 95px); object-fit: cover; border-radius: 9px; }
.bt-ornament {
  position: relative; width: fit-content; max-width: 100%; margin: -19px auto 0; padding: 3px;
  border: 1px solid #ffffff66; border-radius: 999px; background: light-dark(#f6fbffbd, #26313cbf);
  backdrop-filter: blur(20px) saturate(1.5); box-shadow: inset 0 1px 2px #ffffff45, 0 5px 13px #0004; gap: 3px;
}
.bt-ornament .bt-button { border-radius: 999px; }
.bt-ornament .bt-button[aria-current="page"] { background: light-dark(#fff9, #ffffff32); border-color: transparent; }
`)

const appleSpecs = [
  { label: 'Chip', value: 'M4 Pro', detail: 'Up to 14 CPU cores and 20 GPU cores.' },
  { label: 'Neural Engine', value: '16 cores', detail: 'A dedicated Neural Engine accelerates on-device machine learning.' },
  { label: 'Battery', value: 'Up to 22 hr', detail: 'Video streaming on the 14-inch MacBook Pro with M4 Pro.' },
  { label: 'Liquid Retina XDR', value: '1,600 nits', detail: 'Peak brightness for HDR content.' },
]

export function AppleSpecBento() {
  const [selected, setSelected] = useState(0)
  return (
    <AppleStudy>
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
    </AppleStudy>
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
    <AppleStudy>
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
    </AppleStudy>
  )
}

export function AppleControlCenter() {
  const [wifi, setWifi] = useState(true)
  const [focus, setFocus] = useState(false)
  const [brightness, setBrightness] = useState(68)
  const [volume, setVolume] = useState(37)

  return (
    <AppleStudy>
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
    </AppleStudy>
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
    <AppleStudy>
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
    </AppleStudy>
  )
}

const visionDestinations = [
  { label: 'Library', icon: LayoutGrid, title: 'Spatial library', items: [['Portraits', portraitPhoto], ['Abstract art', abstractArtwork]] },
  { label: 'Explore', icon: Image, title: 'Explore in space', items: [['Watchmaking', watchPhoto], ['Color studies', abstractArtwork]] },
  { label: 'Sessions', icon: Clock, title: 'Recent sessions', items: [['Design review', abstractArtwork], ['Studio session', portraitPhoto]] },
]

export function AppleVisionOrnament() {
  const [tab, setTab] = useState(0)
  const destination = visionDestinations[tab]
  return (
    <AppleStudy>
      <div className="bt-panel bt-vision">
        <img className="bt-vision-backdrop" src={abstractArtwork} alt="" />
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
    </AppleStudy>
  )
}
