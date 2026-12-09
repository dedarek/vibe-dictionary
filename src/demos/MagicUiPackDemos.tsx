import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { Activity, ArrowRight, AudioLines, Box, CalendarDays, Camera, Check, Cloud, Code2, Command, Compass, Cpu, Files, Folder, Globe2, Image, Layers, Link, Magnet, Music2, Pause, Play, RotateCcw, Sparkles, Star, Zap } from 'lucide-react'

const action = 'inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold shadow-sm hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900 in-[.dark]:hover:bg-zinc-800'
const tile = 'rounded-xl border border-zinc-200 bg-white shadow-sm in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900'
const violet = 'text-violet-700 in-[.dark]:text-violet-300'
const grid = 'bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:20px_20px] text-zinc-200 in-[.dark]:text-zinc-800'

function Stage({ children }: { children: ReactNode }) {
  return <div className="relative isolate grid h-full min-h-0 w-full place-items-center overflow-hidden bg-zinc-50 p-3 text-zinc-900 in-[.dark]:bg-zinc-950 in-[.dark]:text-zinc-100">{children}</div>
}

export function MagicShimmerButton() {
  const [ready, setReady] = useState(false)
  return <Stage><button aria-pressed={ready} onClick={() => setReady(!ready)} className="relative isolate inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full bg-violet-700 px-5 text-xs font-semibold text-white shadow-lg shadow-violet-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 in-[.dark]:bg-violet-300 in-[.dark]:text-violet-950">
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(110deg,transparent_20%,rgb(255_255_255/0.42)_50%,transparent_80%)] motion-safe:animate-[shimmer-slide_2.5s_ease-in-out_infinite]" />
    {ready ? <Check size={15} /> : <Sparkles size={15} />}{ready ? 'Enabled' : 'Enable preview'}
  </button></Stage>
}

export function MagicBorderBeam() {
  const [running, setRunning] = useState(true)
  return <Stage><button onClick={() => setRunning(!running)} aria-label={running ? 'Pause border beam' : 'Play border beam'}
    className="relative isolate grid h-24 w-44 place-items-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 p-px focus-visible:outline-2 focus-visible:outline-offset-2 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-700">
    <span aria-hidden="true" className="absolute inset-[-90%] -z-10 bg-[conic-gradient(transparent_290deg,#7c3aed_338deg,#c4b5fd_356deg,transparent_360deg)] motion-safe:animate-[spin_4s_linear_infinite]" style={{ animationPlayState: running ? 'running' : 'paused' }} />
    <span className="flex size-full items-center justify-center gap-2 rounded-[14px] bg-white text-xs font-medium in-[.dark]:bg-zinc-900">{running ? <Pause size={15} /> : <Play size={15} />} Border beam</span>
  </button></Stage>
}

export function MagicOrbitingCircles() {
  const [paused, setPaused] = useState(false)
  return <Stage><button onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume orbit' : 'Pause orbit'}
    className="relative grid size-36 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-violet-500">
    <span className={`grid size-11 place-items-center rounded-full ${tile} ${violet}`}><Globe2 size={21} /></span>
    {[84, 132].map((size, index) => {
      const Icon = index ? Star : Box
      return <span key={size} className="absolute grid place-items-center rounded-full border border-zinc-200 motion-safe:animate-spin in-[.dark]:border-zinc-700"
        style={{ width: size, height: size, animationDuration: index ? '16s' : '10s', animationDirection: index ? 'reverse' : 'normal', animationPlayState: paused ? 'paused' : 'running' }}>
        <span className={`absolute -top-3 grid size-6 place-items-center rounded-full ${tile} ${violet}`}><Icon size={12} /></span>
      </span>
    })}
  </button></Stage>
}

export function MagicAnimatedBeam() {
  const id = useId()
  const [reverse, setReverse] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><div className="relative w-full max-w-[260px]">
    <svg viewBox="0 0 260 96" aria-hidden="true" className="h-24 w-full overflow-visible">
      <path id={id} d="M27 49 C83 -9 173 105 233 49" fill="none" className="stroke-zinc-300 in-[.dark]:stroke-zinc-700" strokeWidth="2" />
      <circle r="5" cy={reduce ? 49 : undefined} cx={reduce ? 130 : undefined} className="fill-violet-600 in-[.dark]:fill-violet-300">
        {!reduce && <animateMotion key={String(reverse)} dur="2.2s" repeatCount="indefinite" keyPoints={reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear"><mpath href={`#${id}`} /></animateMotion>}
      </circle>
    </svg>
    <span className={`absolute top-1/2 left-0 grid size-10 -translate-y-1/2 place-items-center ${tile}`}><Cloud size={17} /></span>
    <span className={`absolute top-1/2 right-0 grid size-10 -translate-y-1/2 place-items-center ${tile}`}><Cpu size={17} /></span>
    <div className="text-center"><button className={action} onClick={() => setReverse(!reverse)}>{reverse ? 'CPU → Cloud' : 'Cloud → CPU'}</button></div>
  </div></Stage>
}

export function MagicMagnifyingDock() {
  const apps = [{ label: 'Files', Icon: Folder }, { label: 'Calendar', Icon: CalendarDays }, { label: 'Camera', Icon: Camera }, { label: 'Music', Icon: Music2 }]
  const [hover, setHover] = useState(-5)
  const [active, setActive] = useState('Files')
  const reduce = useReducedMotion()
  return <Stage><div className="text-center">
    <output className={`font-mono text-xs ${violet}`}>{active}</output>
    <div className={`mt-7 flex items-end gap-1.5 p-2 ${tile}`} onPointerLeave={() => setHover(-5)}>
      {apps.map(({ label, Icon }, index) => {
        const scale = 1 + Math.max(0, 2 - Math.abs(index - hover)) * 0.18
        return <motion.button key={label} aria-pressed={active === label} aria-label={label}
          onFocus={() => setHover(index)} onBlur={() => setHover(-5)} onPointerEnter={() => setHover(index)} onClick={() => setActive(label)}
          animate={{ scale: reduce ? 1 : scale }} initial={false} transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className={`grid size-9 origin-bottom place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-violet-500 ${active === label ? 'bg-violet-100 text-violet-800 in-[.dark]:bg-violet-950 in-[.dark]:text-violet-200' : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`} style={{ zIndex: Math.round(scale * 10) }}><Icon size={17} /></motion.button>
      })}
    </div>
  </div></Stage>
}

export function MagicMarqueeCards() {
  const [paused, setPaused] = useState(false)
  const cards = [{ name: 'Synthesis', Icon: Layers }, { name: 'Beacon', Icon: Zap }, { name: 'Atlas', Icon: Compass }]
  return <Stage><div className="w-full max-w-xs overflow-hidden text-center">
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]">
      <div className="flex w-max motion-safe:animate-[marquee-scroll_9s_linear_infinite]" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        {[0, 1].map((group) => <div key={group} aria-hidden={group === 1} className="flex gap-2 pr-2">{cards.map(({ name, Icon }) => <div key={name}
          className={`flex h-12 w-28 items-center justify-center gap-2 text-xs font-medium ${tile}`}><Icon size={15} className={violet} />{name}</div>)}</div>)}
      </div>
    </div>
    <button className={`${action} mt-4`} onClick={() => setPaused(!paused)}>{paused ? <Play size={14} /> : <Pause size={14} />}{paused ? 'Resume' : 'Pause'}</button>
  </div></Stage>
}

const confettiColors = ['#a78bfa', '#f59e0b', '#f472b6', '#34d399', '#60a5fa']

export function MagicConfettiBurst() {
  const [bursts, setBursts] = useState(0)
  const reduce = useReducedMotion()
  return <Stage>
    {bursts > 0 && !reduce && <div key={bursts} aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
      {Array.from({ length: 22 }, (_, index) => {
        const angle = index * Math.PI * 2 / 22
        const distance = 50 + index % 5 * 12
        return <motion.span key={index} className="absolute size-1.5 rounded-sm" style={{ background: confettiColors[index % confettiColors.length] }}
          initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(angle) * distance, y: [0, Math.sin(angle) * distance - 28, Math.sin(angle) * distance + 48], rotate: index * 39, opacity: [1, 1, 0] }}
          transition={{ duration: 0.8, ease: 'easeOut' }} />
      })}
    </div>}
    <button className={`${action} z-10`} onClick={() => setBursts(bursts + 1)}><Sparkles size={15} className={violet} />{bursts ? 'Celebrate again' : 'Celebrate'}</button>
  </Stage>
}

export function MagicNumberTicker() {
  const [target, setTarget] = useState(2400)
  const [value, setValue] = useState(target)
  const displayed = useRef(target)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) {
      displayed.current = target
      setValue(target)
      return
    }
    const playback = animate(displayed.current, target, {
      duration: 0.85,
      ease: 'easeOut',
      onUpdate: (next) => { displayed.current = next; setValue(next) },
    })
    return () => playback.stop()
  }, [target, reduce])
  return <Stage><div className="text-center">
    <div className="font-mono text-4xl font-semibold tracking-tighter tabular-nums" aria-hidden="true">{Math.round(reduce ? target : value).toLocaleString('en-US')}</div>
    <output className="sr-only">{target.toLocaleString('en-US')}</output>
    <button className={`${action} mt-4`} onClick={() => setTarget(target + 325)}>Add 325</button>
  </div></Stage>
}

export function MagicGlobe() {
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const globe = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (paused || reduce) globe.current?.pauseAnimations()
    else globe.current?.unpauseAnimations()
  }, [paused, reduce])
  return <Stage><button className="relative grid size-32 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
    aria-label={paused ? 'Resume globe' : 'Pause globe'} onClick={() => setPaused(!paused)}>
    <svg ref={globe} aria-hidden="true" viewBox="0 0 128 128" className="absolute inset-0 size-full fill-violet-50 stroke-violet-600 in-[.dark]:fill-violet-950/50 in-[.dark]:stroke-violet-300">
      <circle cx="64" cy="64" r="54" />
      {[40, 64, 88].map((y) => <ellipse key={y} cx="64" cy={y} rx={y === 64 ? 54 : 47} ry="0.9" opacity=".45" />)}
      {[12, 27, 42].map((width, index) => <ellipse key={width} cx="64" cy="64" rx={width} ry="54" fill="none" opacity=".45">
        {!reduce && <animate attributeName="rx" values={`${width};53;1;${width}`} begin={`-${index}s`} dur="6s" repeatCount="indefinite" />}
      </ellipse>)}
      <circle cx="88" cy="40" r="4" className="fill-violet-600 in-[.dark]:fill-violet-300" />
    </svg>
    <span className={`z-10 grid size-8 place-items-center rounded-full ${tile}`}>{paused ? <Play size={14} /> : <Pause size={14} />}</span>
  </button></Stage>
}

export function MagicGridSpotlight() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  const [pinned, setPinned] = useState(false)
  return <Stage><button aria-label="Pin grid spotlight" aria-pressed={pinned} onClick={() => setPinned(!pinned)}
    onPointerMove={(event) => {
      if (pinned) return
      const bounds = event.currentTarget.getBoundingClientRect()
      setPoint({ x: (event.clientX - bounds.left) / bounds.width * 100, y: (event.clientY - bounds.top) / bounds.height * 100 })
    }} onPointerLeave={() => { if (!pinned) setPoint({ x: 50, y: 50 }) }}
    className="relative grid h-32 w-full max-w-[250px] place-items-center overflow-hidden rounded-xl border border-zinc-200 focus-visible:outline-2 focus-visible:outline-violet-500 in-[.dark]:border-zinc-700">
    <span aria-hidden="true" className={`absolute inset-0 ${grid}`} style={{ maskImage: `radial-gradient(circle at ${point.x}% ${point.y}%, black, transparent 62%)` }} />
    <span className={`z-10 rounded-lg px-3 py-2 text-xs font-medium ${tile}`}>{pinned ? 'Spotlight pinned' : 'Pin spotlight'}</span>
  </button></Stage>
}

export function MagicAurora() {
  const [shift, setShift] = useState(false)
  return <Stage><div className="relative isolate grid h-32 w-full max-w-[250px] place-items-center overflow-hidden rounded-2xl border border-zinc-200 bg-white in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900">
    <span aria-hidden="true" className={`absolute -inset-x-4 top-4 -z-10 h-24 skew-x-12 rounded-[55%] blur-2xl motion-safe:animate-[aurora-flow_6s_ease-in-out_infinite] ${shift ? 'bg-sky-300/80 in-[.dark]:bg-sky-600/60' : 'bg-violet-300/80 in-[.dark]:bg-violet-600/60'}`} />
    <button className={action} aria-pressed={shift} onClick={() => setShift(!shift)}>{shift ? 'Blue aurora' : 'Violet aurora'}</button>
  </div></Stage>
}

export function MagicDotRipple() {
  const [ripple, setRipple] = useState({ x: 4, y: 2, run: 0 })
  const reduce = useReducedMotion()
  return <Stage><button aria-label="Send dot ripple" onClick={(event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.detail ? Math.floor((event.clientX - rect.left) / rect.width * 9) : 4
    const y = event.detail ? Math.floor((event.clientY - rect.top) / rect.height * 5) : 2
    setRipple({ x, y, run: ripple.run + 1 })
  }} className="grid h-32 w-full max-w-[250px] grid-cols-9 grid-rows-5 place-items-center rounded-xl border border-zinc-200 focus-visible:outline-2 in-[.dark]:border-zinc-700">
    {Array.from({ length: 45 }, (_, index) => {
      const distance = Math.hypot(index % 9 - ripple.x, Math.floor(index / 9) - ripple.y)
      return <motion.span key={`${ripple.run}-${index}`} aria-hidden="true" className={`size-1.5 rounded-full ${distance === 0 ? 'bg-violet-600 in-[.dark]:bg-violet-300' : 'bg-zinc-300 in-[.dark]:bg-zinc-700'}`}
        animate={ripple.run && !reduce ? { scale: [1, 2.5, 1] } : { scale: 1 }} transition={{ delay: distance * 0.055, duration: 0.42 }} />
    })}
  </button></Stage>
}

export function MagicMeteorShower() {
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><button onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume meteors' : 'Pause meteors'}
    className="relative grid h-32 w-full max-w-[250px] place-items-center overflow-hidden rounded-xl border border-zinc-200 bg-white focus-visible:outline-2 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900">
    {[17, 31, 48, 65, 83].map((left, index) => <motion.span key={left} aria-hidden="true" style={{ left: `${left}%` }}
      className="absolute top-0 h-14 w-px origin-top rotate-45 bg-linear-to-b from-violet-500 to-transparent in-[.dark]:from-violet-300"
      animate={paused || reduce ? { x: -12, y: 32, opacity: 0.55 } : { x: [60, -100], y: [-55, 125], opacity: [0, 1, 0] }}
      transition={paused || reduce ? { duration: 0 } : { duration: 1.7, delay: index * 0.25, repeat: Infinity, repeatDelay: 0.65 }} />)}
    <span className={`z-10 flex items-center gap-2 px-3 py-2 text-xs ${tile}`}>{paused ? <Play size={14} /> : <Pause size={14} />} Meteors</span>
  </button></Stage>
}

export function MagicSparkleBadge() {
  const [saved, setSaved] = useState(false)
  return <Stage><button aria-pressed={saved} onClick={() => setSaved(!saved)} className={`${action} relative`}>
    <Star size={15} className={saved ? 'fill-violet-500 text-violet-600 in-[.dark]:fill-violet-300 in-[.dark]:text-violet-300' : violet} />{saved ? 'Starred' : 'Star collection'}
    {saved && [-12, 12].map((offset) => <Sparkles key={offset} aria-hidden="true" size={13}
      style={{ top: offset, right: -9 }} className={`absolute ${violet} motion-safe:animate-pulse`} />)}
  </button></Stage>
}

export function MagicAnimatedGradient() {
  const [warm, setWarm] = useState(false)
  return <Stage><button aria-pressed={warm} onClick={() => setWarm(!warm)} className="relative isolate grid h-28 w-full max-w-[232px] place-items-center overflow-hidden rounded-2xl border border-zinc-200 focus-visible:outline-2 focus-visible:outline-violet-500 in-[.dark]:border-zinc-700">
    <span aria-hidden="true" className={`absolute -inset-16 -z-10 motion-safe:animate-[spin_9s_linear_infinite] ${warm ? 'bg-[conic-gradient(#fde68a,#f9a8d4,#fef3c7,#fde68a)] in-[.dark]:bg-[conic-gradient(#92400e,#831843,#78350f,#92400e)]' : 'bg-[conic-gradient(#bae6fd,#c4b5fd,#dbeafe,#bae6fd)] in-[.dark]:bg-[conic-gradient(#0c4a6e,#4c1d95,#172554,#0c4a6e)]'}`} />
    <span className={`px-3 py-2 text-xs font-medium ${tile}`}>{warm ? 'Warm spectrum' : 'Cool spectrum'}</span>
  </button></Stage>
}

export function MagicPulsingRings() {
  const [live, setLive] = useState(true)
  return <Stage><div className="relative grid size-32 place-items-center">
    {live && [0, 0.65, 1.3].map((delay) => <span key={delay} aria-hidden="true" style={{ animationDelay: `${delay}s` }}
      className="pointer-events-none absolute size-16 rounded-full border border-violet-500/60 motion-safe:animate-[ping_2s_ease-out_infinite] in-[.dark]:border-violet-300/55" />)}
    <button className={action} aria-pressed={live} onClick={() => setLive(!live)}><Activity size={15} className={violet} />{live ? 'Live' : 'Offline'}</button>
  </div></Stage>
}

export function MagicAvatarStack() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const avatars = [{ label: 'ML', color: 'bg-violet-200 text-violet-950 in-[.dark]:bg-violet-800 in-[.dark]:text-violet-100' }, { label: 'JO', color: 'bg-sky-200 text-sky-950 in-[.dark]:bg-sky-800 in-[.dark]:text-sky-100' }, { label: 'SK', color: 'bg-emerald-200 text-emerald-950 in-[.dark]:bg-emerald-800 in-[.dark]:text-emerald-100' }]
  return <Stage><button aria-expanded={open} aria-label={open ? 'Collapse contributors' : 'Expand contributors'} onClick={() => setOpen(!open)} className="grid justify-items-center gap-3 rounded-xl p-3 focus-visible:outline-2 focus-visible:outline-violet-500">
    <div className={`flex pl-2 ${open ? 'gap-3' : 'gap-0'}`}>
      {avatars.map(({ label, color }) => <motion.span layout={reduce ? false : 'position'} key={label} className={`relative -ml-2 grid size-10 place-items-center rounded-full border-2 border-zinc-50 text-xs font-semibold in-[.dark]:border-zinc-950 ${color}`}>{label}</motion.span>)}
    </div>
    <span className="text-xs font-medium">{open ? 'Mira · Jonah · Sam' : '3 contributors'}</span>
  </button></Stage>
}

export function MagicAnimatedList() {
  const items = [{ label: 'Design synced', Icon: Layers }, { label: 'Build passed', Icon: Check }, { label: 'Preview deployed', Icon: Cloud }]
  const [count, setCount] = useState(1)
  const reduce = useReducedMotion()
  return <Stage><div className="w-full max-w-[210px]">
    <ul aria-live="polite" className="grid min-h-28 content-end gap-1">
      {items.slice(0, count).map(({ label, Icon }) => <motion.li key={label} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className={`flex h-8 items-center gap-2 px-2.5 text-xs ${tile}`}><Icon size={14} className={violet} />{label}</motion.li>)}
    </ul>
    <button className={`${action} mt-2`} onClick={() => setCount(count === items.length ? 1 : count + 1)}>{count === items.length ? 'Reset activity' : 'Add event'}</button>
  </div></Stage>
}

export function MagicIconCloud() {
  const icons = [Code2, Compass, Files, Image, Cloud, Link]
  const [top, setTop] = useState(0)
  const reduce = useReducedMotion()
  return <Stage><button onClick={() => setTop(top + 1)} aria-label="Rotate icon cloud" className="relative grid size-36 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-violet-500">
    <span className="absolute inset-2 rounded-full border border-zinc-200 in-[.dark]:border-zinc-700" />
    <Command size={24} className={violet} />
    {icons.map((Icon, index) => {
      const angle = (index + top) * Math.PI / 3 - Math.PI / 2
      return <motion.span key={index} initial={false} animate={{ x: Math.cos(angle) * 55, y: Math.sin(angle) * 55 }} transition={{ duration: reduce ? 0 : 0.4 }}
        className={`absolute grid size-7 place-items-center ${tile}`}><Icon size={13} /></motion.span>
    })}
  </button></Stage>
}

export function MagicProgressRing() {
  const [progress, setProgress] = useState(25)
  return <Stage><button aria-label={`Progress ${progress}%. Click to update`} onClick={() => setProgress(progress === 100 ? 0 : progress + 25)}
    className="relative grid size-28 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-violet-500">
    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90 fill-none" strokeWidth="6">
      <circle cx="50" cy="50" r="43" className="stroke-zinc-200 in-[.dark]:stroke-zinc-800" />
      <circle cx="50" cy="50" r="43" pathLength="100" strokeLinecap="round" strokeDasharray={`${progress} 100`}
        className="stroke-violet-600 transition-[stroke-dasharray] duration-500 motion-reduce:transition-none in-[.dark]:stroke-violet-300" />
    </svg>
    <span className="font-mono text-2xl font-semibold">{progress}%</span>
  </button></Stage>
}

export function MagicTerminalReveal() {
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion()
  return <Stage><div className={`w-full max-w-[248px] overflow-hidden ${tile}`}>
    <div className="flex items-center justify-between gap-2 border-b border-zinc-200 px-2.5 py-1.5 in-[.dark]:border-zinc-700"><span className="font-mono text-xs">Build log</span>
      <button className={action} onClick={() => setRun(run + 1)}><Play size={12} />{run ? 'Run again' : 'Run'}</button></div>
    <div className="h-20 px-3 py-2 font-mono text-[11px] leading-5">
      <div>$ build --preview</div>
      {run > 0 && <div key={run} role="status">{['✓ Assets bundled', '✓ Preview ready'].map((line, index) => <motion.div key={line}
        initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 0.25 + index * 0.26 }} className={violet}>{line}</motion.div>)}</div>}
    </div>
  </div></Stage>
}

export function MagicDockedWaveform() {
  const [playing, setPlaying] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><div className={`flex items-center gap-3 p-3 ${tile}`}>
    <button aria-label={playing ? 'Pause waveform' : 'Play waveform'} onClick={() => setPlaying(!playing)} className={action}>{playing ? <Pause size={14} /> : <Play size={14} />}</button>
    <div aria-hidden="true" className="flex h-9 items-center gap-1">
      {[13, 24, 16, 35, 22, 31, 12, 26, 18, 32, 14, 23].map((height, index) => <motion.span key={index} style={{ height }}
        initial={false} animate={{ scaleY: playing && !reduce ? [0.4, 1, 0.4] : playing ? 1 : 0.5 }}
        transition={playing && !reduce ? { duration: 0.65, delay: index * 0.05, repeat: Infinity } : { duration: 0 }}
        className="w-1 origin-center rounded-full bg-violet-600 in-[.dark]:bg-violet-300" />)}
    </div>
    <AudioLines size={16} className={violet} aria-hidden="true" />
  </div></Stage>
}

export function MagicDockedParticles() {
  const [attract, setAttract] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><div className="relative grid h-32 w-full max-w-[250px] place-items-center">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
      {Array.from({ length: 20 }, (_, index) => {
        const angle = index * 2.4
        return <motion.span key={index} initial={false} animate={{ x: Math.cos(angle) * (attract ? 45 : 87), y: Math.sin(angle) * (attract ? 32 : 60), scale: attract ? 1.5 : 1 }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 130, damping: 14, delay: index * 0.012 }}
          className="absolute size-1 rounded-full bg-violet-500 in-[.dark]:bg-violet-300" />
      })}
    </div>
    <button className={`${action} z-10`} aria-pressed={attract} onClick={() => setAttract(!attract)}><Magnet size={15} className={violet} />{attract ? 'Release' : 'Attract'}</button>
  </div></Stage>
}

export function MagicLensReveal() {
  const [position, setPosition] = useState(50)
  return <Stage><div className="w-full max-w-[250px]">
    <div className="relative h-24 overflow-hidden rounded-xl border border-zinc-200 bg-violet-100 in-[.dark]:border-zinc-700 in-[.dark]:bg-violet-950">
      <img src="/images/macro-watch.jpg" alt="Watch dial" className="size-full object-cover grayscale" />
      <img src="/images/macro-watch.jpg" alt="" className="absolute inset-0 size-full object-cover" style={{ clipPath: `circle(35px at ${position}% 50%)` }} />
      <span aria-hidden="true" className="absolute top-1/2 size-[70px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm" style={{ left: `${position}%` }} />
    </div>
    <input className="mt-2 w-full accent-violet-700 in-[.dark]:accent-violet-300" aria-label="Lens position" type="range" value={position} min={15} max={85} onChange={(event) => setPosition(event.target.valueAsNumber)} />
  </div></Stage>
}

export function MagicFlipCounter() {
  const [number, setNumber] = useState(8)
  const reduce = useReducedMotion()
  return <Stage><div className="text-center">
    <output aria-live="polite" className={`relative mx-auto grid h-16 w-20 place-items-center overflow-hidden font-mono text-4xl font-semibold [perspective:220px] ${tile}`}>
      <motion.span key={number} initial={reduce ? false : { rotateX: -80, y: -8, opacity: 0 }} animate={{ rotateX: 0, y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>{String(number).padStart(2, '0')}</motion.span>
      <span aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t border-zinc-200/80 in-[.dark]:border-zinc-700/80" />
    </output>
    <button className={`${action} mt-3`} onClick={() => setNumber((number + 1) % 100)}>{number === 99 ? <RotateCcw size={14} /> : <ArrowRight size={14} />}{number === 99 ? 'Reset' : 'Advance'}</button>
  </div></Stage>
}
