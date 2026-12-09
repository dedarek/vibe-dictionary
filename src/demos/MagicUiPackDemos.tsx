import { portraitPhoto, watchPhoto } from '../data/studioImages'
import { useEffect, useId, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { Activity, ArrowRight, AudioLines, Box, CalendarDays, Camera, Check, Cloud, Code2, Command, Compass, Cpu, Database, Files, Folder, Globe2, Image, Layers, Link, LockKeyhole, Magnet, Music2, Pause, Play, RotateCcw, Sparkles, Star, Zap } from 'lucide-react'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-violet-500'
const action = `inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-900 shadow-xs transition hover:bg-zinc-100 active:scale-[.97] motion-reduce:transform-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 ${focus}`
const tile = 'rounded-2xl border border-zinc-200 bg-white shadow-[inset_0_1px_0_#fff,0_2px_4px_#18181b0d] dark:border-white/12 dark:bg-zinc-900 dark:shadow-[inset_0_1px_0_#ffffff13,0_3px_7px_#0004]'
const violet = 'text-violet-700 dark:text-violet-300'
const grid = 'bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:18px_18px] text-violet-400/60 dark:text-violet-400/45'

export function MagicShimmerButton() {
  const [ready, setReady] = useState(false)
  return (
    <button type="button" aria-pressed={ready} onClick={() => setReady(!ready)}
      className={`relative isolate mx-auto flex w-fit min-h-12 items-center gap-2 overflow-hidden rounded-full border border-zinc-700 bg-zinc-950 px-6 text-sm font-medium text-white shadow-[inset_0_1px_1px_#ffffff3d,0_5px_12px_#18181b38] transition hover:border-violet-400 active:scale-[.97] motion-reduce:transform-none dark:border-violet-300/40 dark:shadow-[inset_0_1px_1px_#ffffff4d,0_5px_20px_#a78bfa38] ${focus}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,#6d28d980,transparent_75%)]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(110deg,transparent_28%,#c4b5fd33_42%,#ffffff73_50%,#a78bfa44_54%,transparent_67%)] motion-safe:animate-[shimmer-slide_3s_ease-in-out_infinite]" />
      {ready ? <Check size={16} /> : <Sparkles size={16} />}{ready ? 'Preview enabled' : 'Enable preview'}
    </button>
  )
}

export function MagicBorderBeam() {
  const [running, setRunning] = useState(true)
  return (
    <button type="button" onClick={() => setRunning(!running)} aria-label={running ? 'Pause border beam' : 'Play border beam'}
      className={`relative isolate grid min-h-32 w-full place-content-center justify-items-center gap-2 overflow-hidden rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white ${focus}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] border border-transparent [mask:linear-gradient(#fff,#fff)_padding-box,linear-gradient(#fff,#fff)] [mask-composite:exclude]">
        <span className="absolute inset-0 [offset-path:rect(0_100%_100%_0_round_14px)] [offset-anchor:50%_50%] [offset-distance:35%] motion-safe:animate-[magic-border-travel_4s_linear_infinite]"
          style={{ animationPlayState: running ? 'running' : 'paused' }}>
          <span className="absolute top-1/2 left-1/2 h-7 w-28 -translate-1/2 bg-[radial-gradient(ellipse,#fff_2%,#c084fc_21%,#7c3aed_41%,transparent_70%)]" />
        </span>
      </span>
      <style>{'@keyframes magic-border-travel { to { offset-distance: 135%; } }'}</style>
      <span className={`grid size-9 place-items-center rounded-xl ${tile} ${violet}`}><Sparkles size={17} /></span>
      <span className="text-sm font-medium">Border beam</span>
      {running ? <Pause aria-hidden="true" size={13} className="absolute right-3 bottom-3 text-zinc-500" /> : <Play aria-hidden="true" size={13} className="absolute right-3 bottom-3 text-zinc-500" />}
    </button>
  )
}

export function MagicOrbitingCircles() {
  const [paused, setPaused] = useState(false)
  const orbits = [
    { size: 88, duration: '13s', direction: 'normal', icons: [Cloud, Database] },
    { size: 150, duration: '23s', direction: 'reverse', icons: [Box, Code2, Zap] },
  ] as const
  return (
    <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume orbits' : 'Pause orbits'}
      className={`relative isolate grid min-h-48 w-full place-items-center rounded-2xl ${focus}`}>
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse,#ede9fe,transparent_63%)] dark:bg-[radial-gradient(ellipse,#4c1d9560,transparent_63%)]" />
      {orbits.map(({ size, duration, direction, icons }) => {
        const animation = { animationDuration: duration, animationPlayState: paused ? 'paused' : 'running' }
        return <span aria-hidden="true" key={size} className="absolute rounded-full border border-zinc-300/75 motion-safe:animate-spin dark:border-violet-300/25"
          style={{ width: size, height: size, ...animation, animationDirection: direction }}>
          {icons.map((Icon, index) => {
            const angle = (index / icons.length) * Math.PI * 2 - Math.PI / 2
            return <span key={index} className="absolute -translate-1/2"
              style={{ top: `${50 + 50 * Math.sin(angle)}%`, left: `${50 + 50 * Math.cos(angle)}%` }}>
              <span className={`grid size-8 place-items-center rounded-full motion-safe:animate-spin ${tile} ${violet}`}
                style={{ ...animation, animationDirection: direction === 'normal' ? 'reverse' : 'normal' }}><Icon size={15} /></span>
            </span>
          })}
        </span>
      })}
      <span className={`grid size-11 place-items-center rounded-full ${tile} ${violet}`}><Globe2 size={21} /></span>
      {paused ? <Play aria-hidden="true" size={13} className="absolute right-3 bottom-2 text-zinc-500" /> : <Pause aria-hidden="true" size={13} className="absolute right-3 bottom-2 text-zinc-500" />}
    </button>
  )
}

export function MagicAnimatedBeam() {
  const [reverse, setReverse] = useState(false)
  const reduce = useReducedMotion()
  const id = useId()
  const paths = ['M30 34 C100 34 98 86 170 86', 'M30 138 C100 138 98 86 170 86', 'M170 86 C223 86 230 86 310 86']
  return (
    <div className="grid w-full justify-items-center gap-1">
      <svg role="img" aria-label="Cloud and database connected to a processor and protected endpoint" viewBox="0 0 340 172" className="w-full max-h-48 overflow-visible">
        <defs>
          <radialGradient id={id}>
            <stop stopColor="#fff" />
            <stop offset=".42" stopColor="#e9d5ff" />
            <stop offset=".7" stopColor="#a78bfa" stopOpacity=".9" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>
          <mask id={`${id}-tracks`} maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="172">
            {paths.map(path => <path key={path} d={path} fill="none" stroke="white" strokeWidth="3" />)}
          </mask>
        </defs>
        {paths.map((path, index) => <g key={path}>
          <path id={`${id}-path-${index}`} d={path} fill="none" strokeWidth="1.5" className="stroke-zinc-300 dark:stroke-zinc-700" />
          {!reduce && <g mask={`url(#${id}-tracks)`}><circle r="36" fill={`url(#${id})`}>
            <animateMotion key={String(reverse)} dur="2.6s" begin={(reverse ? index !== 2 : index === 2) ? '1.3s' : '0s'} repeatCount="indefinite"
              keyPoints={reverse ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear">
              <mpath href={`#${id}-path-${index}`} />
            </animateMotion>
          </circle></g>}
        </g>)}
        {([{ x: 30, y: 34, Icon: Cloud }, { x: 30, y: 138, Icon: Database }, { x: 170, y: 86, Icon: Cpu }, { x: 310, y: 86, Icon: LockKeyhole }]).map(({ x, y, Icon }) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="22" className="fill-white stroke-zinc-200 dark:fill-zinc-900 dark:stroke-zinc-700" />
            <Icon x={-10} y={-10} size={20} className={violet} />
          </g>
        ))}
      </svg>
      <button type="button" className={action} onClick={() => setReverse(!reverse)}><ArrowRight size={14} className={reverse ? 'rotate-180' : ''} />{reverse ? 'Inbound' : 'Outbound'}</button>
    </div>
  )
}

const dockApps = [
  { label: 'Files', Icon: Folder, color: 'from-sky-300 to-blue-600' },
  { label: 'Calendar', Icon: CalendarDays, color: 'from-rose-400 to-red-600' },
  { label: 'Camera', Icon: Camera, color: 'from-zinc-400 to-zinc-700' },
  { label: 'Music', Icon: Music2, color: 'from-pink-400 to-fuchsia-700' },
]

function DockApp({ app, pointer, active, onSelect }: {
  app: typeof dockApps[number]
  pointer: MotionValue<number>
  active: boolean
  onSelect: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()
  const size = useTransform(pointer, (x) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || reduce) return 40
    return 40 + 16 * Math.max(0, 1 - Math.abs(x - (rect.left + rect.width / 2)) / 76)
  })
  const width = useSpring(size, { stiffness: 300, damping: 25 })
  const { label, Icon, color } = app
  return (
    <motion.button ref={ref} type="button" aria-label={label} title={label} aria-pressed={active}
      onClick={onSelect} onFocus={event => {
        const rect = event.currentTarget.getBoundingClientRect()
        pointer.set(rect.left + rect.width / 2)
      }} onBlur={() => pointer.set(-1000)}
      style={{ width, height: width }}
      className={`relative grid shrink-0 place-items-center rounded-[27%] bg-linear-to-b text-white shadow-[inset_0_1px_0_#ffffff80,inset_0_0_0_1px_#0002,0_3px_6px_#0003] ${color} ${focus}`}>
      <Icon size={21} strokeWidth={1.7} />
      {active && <span aria-hidden="true" className="absolute -bottom-2 size-1 rounded-full bg-zinc-700 dark:bg-zinc-200" />}
    </motion.button>
  )
}

export function MagicMagnifyingDock() {
  const pointer = useMotionValue(-1000)
  const [active, setActive] = useState('Files')
  return (
    <div className="grid w-full justify-items-center">
      <output className="min-h-5 text-xs font-medium text-zinc-600 dark:text-zinc-300">{active}</output>
      <div role="group" aria-label="Applications" onPointerMove={event => pointer.set(event.clientX)} onPointerLeave={() => pointer.set(-1000)}
        className="mt-1 flex h-[74px] max-w-full items-end gap-1.5 rounded-[22px] border border-white/80 bg-zinc-100/85 px-2 pb-3 shadow-[inset_0_1px_1px_#fff,0_0_0_1px_#18181b17,0_5px_12px_#18181b18] backdrop-blur-md dark:border-white/15 dark:bg-zinc-800/75 dark:shadow-[inset_0_1px_0_#ffffff20,0_6px_12px_#0005]">
        {dockApps.map(app => <DockApp key={app.label} app={app} active={app.label === active} pointer={pointer} onSelect={() => setActive(app.label)} />)}
      </div>
    </div>
  )
}

export function MagicMarqueeCards() {
  const [paused, setPaused] = useState(false)
  const cards = [{ name: 'Synthesis', Icon: Layers }, { name: 'Beacon', Icon: Zap }, { name: 'Atlas', Icon: Compass }]
  return <div className="w-full overflow-hidden text-center">
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]">
      <div className="flex w-max motion-safe:animate-[marquee-scroll_9s_linear_infinite]" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        {[0, 1].map((group) => <div key={group} aria-hidden={group === 1} className="flex gap-2 pr-2">{cards.map(({ name, Icon }) => <div key={name}
          className={`flex min-h-16 w-32 items-center justify-center gap-2 text-sm font-medium ${tile}`}><Icon size={15} className={violet} />{name}</div>)}</div>)}
      </div>
    </div>
    <button className={`${action} mt-4`} onClick={() => setPaused(!paused)}>{paused ? <Play size={14} /> : <Pause size={14} />}{paused ? 'Resume' : 'Pause'}</button>
  </div>
}

const confettiColors = ['#a78bfa', '#f59e0b', '#f472b6', '#34d399', '#60a5fa']

export function MagicConfettiBurst() {
  const [bursts, setBursts] = useState(0)
  const reduce = useReducedMotion()
  return <div className="relative isolate grid min-h-32 w-full place-items-center overflow-hidden">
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
  </div>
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
  return <div className="grid w-full justify-items-center text-center">
    <span className="mb-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">Preview renders</span>
    <div className="flex justify-center gap-0.5 text-[clamp(1.5rem,7vw,2.25rem)] font-semibold tracking-tight tabular-nums" aria-hidden="true">
      {Math.round(reduce ? target : value).toLocaleString('en-US').split('').map((digit, index) => digit === ',' ?
        <span key={index} className="self-end leading-tight text-zinc-400">,</span> :
        <span key={index} className="grid h-[1.32em] w-[.74em] place-items-center rounded-md border border-zinc-200 bg-linear-to-b from-white to-zinc-100 shadow-xs dark:border-zinc-700 dark:from-zinc-800 dark:to-zinc-950">{digit}</span>)}
    </div>
    <output className="sr-only">{target.toLocaleString('en-US')}</output>
    <button className={`${action} mt-4`} onClick={() => setTarget(target + 325)}>Add 325</button>
  </div>
}

export function MagicGlobe() {
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const globe = useRef<SVGSVGElement>(null)
  useEffect(() => {
    if (paused || reduce) globe.current?.pauseAnimations()
    else globe.current?.unpauseAnimations()
  }, [paused, reduce])
  return <button className="relative mx-auto grid size-40 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
    aria-label={paused ? 'Resume globe' : 'Pause globe'} onClick={() => setPaused(!paused)}>
    <svg ref={globe} aria-hidden="true" viewBox="0 0 128 128" className="absolute inset-0 size-full fill-indigo-50 stroke-indigo-500/65 drop-shadow-[0_10px_12px_#6366f133] dark:fill-indigo-950 dark:stroke-indigo-300/65">
      <circle cx="64" cy="64" r="54" />
      {[40, 64, 88].map((y) => <ellipse key={y} cx="64" cy={y} rx={y === 64 ? 54 : 47} ry="0.9" opacity=".45" />)}
      {[12, 27, 42].map((width, index) => <ellipse key={width} cx="64" cy="64" rx={width} ry="54" fill="none" opacity=".45">
        {!reduce && <animate attributeName="rx" values={`${width};53;1;${width}`} begin={`-${index}s`} dur="6s" repeatCount="indefinite" />}
      </ellipse>)}
      <circle cx="88" cy="40" r="4" className="fill-violet-600 dark:fill-violet-300" />
    </svg>
    <span className={`z-10 grid size-8 place-items-center rounded-full ${tile}`}>{paused ? <Play size={14} /> : <Pause size={14} />}</span>
  </button>
}

export function MagicGridSpotlight() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  const [pinned, setPinned] = useState(false)
  return <button aria-label="Pin grid spotlight" aria-pressed={pinned} onClick={() => setPinned(!pinned)}
    onPointerMove={(event) => {
      if (pinned) return
      const bounds = event.currentTarget.getBoundingClientRect()
      setPoint({ x: (event.clientX - bounds.left) / bounds.width * 100, y: (event.clientY - bounds.top) / bounds.height * 100 })
    }} onPointerLeave={() => { if (!pinned) setPoint({ x: 50, y: 50 }) }}
    className="relative grid min-h-36 w-full place-items-center overflow-hidden rounded-xl border border-zinc-200 focus-visible:outline-2 focus-visible:outline-violet-500 dark:border-zinc-700">
    <span aria-hidden="true" className={`absolute inset-0 ${grid}`} style={{ maskImage: `radial-gradient(circle at ${point.x}% ${point.y}%, black, transparent 62%)` }} />
    <span className={`z-10 rounded-lg px-3 py-2 text-xs font-medium ${tile}`}><span className="flex items-center gap-2"><Sparkles size={14} className={violet} />{pinned ? 'Spotlight pinned' : 'Pin spotlight'}</span></span>
  </button>
}

export function MagicAurora() {
  const [shift, setShift] = useState(false)
  return <button type="button" aria-pressed={shift} onClick={() => setShift(!shift)}
    className={`relative isolate grid min-h-40 w-full place-items-center overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950 ${focus} ${shift ? '[--aurora:#38bdf8] [--fringe:#2dd4bf]' : '[--aurora:#a78bfa] [--fringe:#f472b6]'}`}>
    <span aria-hidden="true" className="absolute -inset-x-8 top-2 -z-10 h-24 rounded-[48%] bg-[radial-gradient(ellipse,var(--aurora),transparent_68%)] blur-lg motion-safe:animate-[aurora-flow_7s_ease-in-out_infinite]" />
    <span aria-hidden="true" className="absolute -inset-x-4 bottom-0 -z-10 h-23 rounded-[52%] bg-[radial-gradient(ellipse,var(--fringe),transparent_70%)] opacity-65 blur-xl motion-safe:animate-[aurora-flow_9s_ease-in-out_infinite_reverse]" />
    <span className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">{shift ? 'Blue aurora' : 'Violet aurora'}</span>
  </button>
}

export function MagicDotRipple() {
  const [ripple, setRipple] = useState({ x: 4, y: 2, run: 0 })
  const reduce = useReducedMotion()
  return <button aria-label="Send dot ripple" onClick={(event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.detail ? Math.min(8, Math.max(0, Math.floor((event.clientX - rect.left) / rect.width * 9))) : 4
    const y = event.detail ? Math.min(4, Math.max(0, Math.floor((event.clientY - rect.top) / rect.height * 5))) : 2
    setRipple({ x, y, run: ripple.run + 1 })
  }} className="grid min-h-36 w-full grid-cols-9 grid-rows-5 place-items-center rounded-xl border border-zinc-200 focus-visible:outline-2 dark:border-zinc-700">
    {Array.from({ length: 45 }, (_, index) => {
      const distance = Math.hypot(index % 9 - ripple.x, Math.floor(index / 9) - ripple.y)
      return <motion.span key={`${ripple.run}-${index}`} aria-hidden="true" className={`size-1.5 rounded-full ${distance === 0 ? 'bg-violet-600 dark:bg-violet-300' : 'bg-zinc-300 dark:bg-zinc-700'}`}
        animate={ripple.run && !reduce ? { scale: [1, 2.3, 1], opacity: [0.7, 1, 0.7] } : { scale: 1 }} transition={{ delay: distance * 0.055, duration: 0.42 }} />
    })}
  </button>
}

export function MagicMeteorShower() {
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  return <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume meteors' : 'Pause meteors'}
    className="relative grid min-h-36 w-full place-items-center overflow-hidden rounded-xl border border-zinc-200 bg-white focus-visible:outline-2 dark:border-zinc-700 dark:bg-zinc-900">
    {[17, 31, 48, 65, 83].map((left, index) => <motion.span key={left} aria-hidden="true" style={{ left: `${left}%` }}
      className="absolute top-0 h-14 w-px origin-top rotate-[31deg] bg-linear-to-b from-violet-600 via-violet-400/55 to-transparent shadow-[0_-2px_7px_#a78bfa90] dark:from-violet-100"
      animate={paused || reduce ? { x: -12, y: 32, opacity: 0.55 } : { x: [60, -100], y: [-55, 125], opacity: [0, 1, 0] }}
      transition={paused || reduce ? { duration: 0 } : { duration: 1.7, delay: index * 0.25, repeat: Infinity, repeatDelay: 0.65 }} />)}
    <span className={`z-10 flex items-center gap-2 px-3 py-2 text-xs ${tile}`}>{paused ? <Play size={14} /> : <Pause size={14} />} Meteors</span>
  </button>
}

export function MagicSparkleBadge() {
  const [saved, setSaved] = useState(false)
  return <button aria-pressed={saved} onClick={() => setSaved(!saved)} className={`${action} relative mx-auto flex w-fit`}>
    <Star size={15} className={saved ? 'fill-violet-500 text-violet-600 dark:fill-violet-300 dark:text-violet-300' : violet} />{saved ? 'Starred' : 'Star collection'}
    {saved && [-12, 12].map((offset) => <Sparkles key={offset} aria-hidden="true" size={13}
      style={{ top: offset, right: -9 }} className={`absolute ${violet} motion-safe:animate-pulse`} />)}
  </button>
}

export function MagicAnimatedGradient() {
  const [warm, setWarm] = useState(false)
  return <button aria-pressed={warm} onClick={() => setWarm(!warm)} className="relative isolate grid min-h-36 w-full place-items-center overflow-hidden rounded-2xl border border-zinc-200 focus-visible:outline-2 focus-visible:outline-violet-500 dark:border-zinc-700">
    <span aria-hidden="true" className={`absolute -inset-16 -z-10 motion-safe:animate-[spin_9s_linear_infinite] ${warm ? 'bg-[conic-gradient(#fde68a,#f9a8d4,#fef3c7,#fde68a)] dark:bg-[conic-gradient(#92400e,#831843,#78350f,#92400e)]' : 'bg-[conic-gradient(#bae6fd,#c4b5fd,#dbeafe,#bae6fd)] dark:bg-[conic-gradient(#0c4a6e,#4c1d95,#172554,#0c4a6e)]'}`} />
    <span className={`px-3 py-2 text-xs font-medium ${tile}`}>{warm ? 'Warm spectrum' : 'Cool spectrum'}</span>
  </button>
}

export function MagicPulsingRings() {
  const [live, setLive] = useState(true)
  return <div className="relative grid min-h-40 w-full place-items-center overflow-hidden">
    {live && [0, 0.65, 1.3].map((delay) => <span key={delay} aria-hidden="true" style={{ animationDelay: `${delay}s` }}
      className="pointer-events-none absolute size-18 rounded-full border border-violet-500/60 shadow-[0_0_14px_#a78bfa4d] motion-safe:animate-[ping_2s_ease-out_infinite] dark:border-violet-300/55" />)}
    <button className={action} aria-pressed={live} onClick={() => setLive(!live)}><Activity size={15} className={violet} />{live ? 'Live' : 'Offline'}</button>
  </div>
}

export function MagicAvatarStack() {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const avatars = [{ label: 'ML', color: 'bg-violet-200 text-violet-950 dark:bg-violet-800 dark:text-violet-100' }, { label: 'JO', color: 'bg-sky-200 text-sky-950 dark:bg-sky-800 dark:text-sky-100' }, { label: 'SK', color: 'bg-emerald-200 text-emerald-950 dark:bg-emerald-800 dark:text-emerald-100' }]
  return <button aria-expanded={open} aria-label={open ? 'Collapse contributors' : 'Expand contributors'} onClick={() => setOpen(!open)} className="grid w-full justify-items-center gap-3 rounded-xl py-3 focus-visible:outline-2 focus-visible:outline-violet-500">
    <div className={`flex pl-2 ${open ? 'gap-3' : 'gap-0'}`}>
      {avatars.map(({ label, color }) => <motion.span layout={reduce ? false : 'position'} key={label} className={`relative -ml-2 grid size-12 place-items-center overflow-hidden rounded-full border-2 border-white text-xs font-semibold shadow-sm dark:border-zinc-900 ${color}`}>{label === 'ML' ? <img src={portraitPhoto} alt="" className="size-full object-cover" /> : label}</motion.span>)}
    </div>
    <span className="text-xs font-medium">{open ? 'Mira · Jonah · Sam' : '3 contributors'}</span>
  </button>
}

export function MagicAnimatedList() {
  const items = [{ label: 'Design synced', Icon: Layers }, { label: 'Build passed', Icon: Check }, { label: 'Preview deployed', Icon: Cloud }]
  const [count, setCount] = useState(1)
  const reduce = useReducedMotion()
  return <div className="w-full">
    <ul aria-live="polite" className="grid gap-2">
      {items.slice(0, count).map(({ label, Icon }) => <motion.li key={label} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        className={`flex min-h-12 items-center gap-3 px-3 text-sm ${tile}`}><span className={`grid size-7 place-items-center rounded-lg bg-violet-100 dark:bg-violet-950 ${violet}`}><Icon size={14} /></span>{label}</motion.li>)}
    </ul>
    <button className={`${action} mt-2`} onClick={() => setCount(count === items.length ? 1 : count + 1)}>{count === items.length ? 'Reset activity' : 'Add event'}</button>
  </div>
}

export function MagicIconCloud() {
  const icons = [Code2, Compass, Files, Image, Cloud, Link]
  const [top, setTop] = useState(0)
  const reduce = useReducedMotion()
  return <button onClick={() => setTop(top + 1)} aria-label="Rotate icon cloud" className="relative mx-auto grid size-40 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-violet-500">
    <span className="absolute inset-1 rounded-full border border-zinc-200 bg-[radial-gradient(ellipse,#a78bfa29,transparent_70%)] dark:border-zinc-700" />
    <Command size={24} className={violet} />
    {icons.map((Icon, index) => {
      const angle = (index + top) * Math.PI / 3 - Math.PI / 2
      return <motion.span key={index} initial={false} animate={{ x: Math.cos(angle) * 55, y: Math.sin(angle) * 55 }} transition={{ duration: reduce ? 0 : 0.4 }}
        className={`absolute grid size-7 place-items-center ${tile}`}><Icon size={13} /></motion.span>
    })}
  </button>
}

export function MagicProgressRing() {
  const [progress, setProgress] = useState(25)
  return <button aria-label={`Progress ${progress}%. Click to update`} onClick={() => setProgress(progress === 100 ? 0 : progress + 25)}
    className="relative mx-auto grid size-32 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-violet-500">
    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90 fill-none" strokeWidth="6">
      <circle cx="50" cy="50" r="43" className="stroke-zinc-200 dark:stroke-zinc-800" />
      <circle cx="50" cy="50" r="43" pathLength="100" strokeLinecap="round" strokeDasharray={`${progress} 100`}
        className="stroke-violet-600 drop-shadow-[0_0_3px_#a78bfa80] transition-[stroke-dasharray] duration-500 motion-reduce:transition-none dark:stroke-violet-300" />
    </svg>
    <span className="font-mono text-2xl font-semibold">{progress}%</span>
  </button>
}

export function MagicTerminalReveal() {
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion()
  return <div className={`w-full overflow-hidden ${tile}`}>
    <div className="flex items-center justify-between gap-2 border-b border-zinc-200 px-3 py-2 dark:border-zinc-700"><span className="flex items-center gap-2 font-mono text-xs"><Code2 size={14} className={violet} />Build log</span>
      <button className={action} onClick={() => setRun(run + 1)}><Play size={12} />{run ? 'Run again' : 'Run'}</button></div>
    <div className="min-h-24 bg-zinc-100/60 px-3 py-3 font-mono dark:bg-zinc-950/70 text-[11px] leading-5">
      <div>$ build --preview</div>
      {run > 0 && <div key={run} role="status">{['✓ Assets bundled', '✓ Preview ready'].map((line, index) => <motion.div key={line}
        initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 0.25 + index * 0.26 }} className={violet}>{line}</motion.div>)}</div>}
    </div>
  </div>
}

export function MagicDockedWaveform() {
  const [playing, setPlaying] = useState(false)
  const reduce = useReducedMotion()
  return <div className={`flex w-full items-center gap-3 px-3 py-2.5 ${tile}`}>
    <button aria-label={playing ? 'Pause waveform' : 'Play waveform'} onClick={() => setPlaying(!playing)} className={action}>{playing ? <Pause size={14} /> : <Play size={14} />}</button>
    <div aria-hidden="true" className="flex h-10 min-w-0 flex-1 items-center justify-center gap-0.5">
      {[13, 24, 16, 35, 22, 31, 12, 26, 18, 32, 14, 23].map((height, index) => <motion.span key={index} style={{ height }}
        initial={false} animate={{ scaleY: playing && !reduce ? [0.4, 1, 0.4] : playing ? 1 : 0.5 }}
        transition={playing && !reduce ? { duration: 0.65, delay: index * 0.05, repeat: Infinity } : { duration: 0 }}
        className="w-1 min-w-0 origin-center rounded-full bg-linear-to-t from-violet-600 to-violet-400 dark:from-violet-400 dark:to-violet-200" />)}
    </div>
    <AudioLines size={16} className={violet} aria-hidden="true" />
  </div>
}

export function MagicDockedParticles() {
  const [attract, setAttract] = useState(false)
  const reduce = useReducedMotion()
  return <div className="relative grid min-h-36 w-full place-items-center">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
      {Array.from({ length: 20 }, (_, index) => {
        const angle = index * 2.4
        return <motion.span key={index} initial={false} animate={{ x: Math.cos(angle) * (attract ? 45 : 87), y: Math.sin(angle) * (attract ? 32 : 60), scale: attract ? 1.5 : 1 }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 130, damping: 14, delay: index * 0.012 }}
          className="absolute size-1.5 rounded-full bg-violet-500 shadow-[0_0_7px_#a78bfa] dark:bg-violet-300" />
      })}
    </div>
    <button className={`${action} z-10`} aria-pressed={attract} onClick={() => setAttract(!attract)}><Magnet size={15} className={violet} />{attract ? 'Release' : 'Attract'}</button>
  </div>
}

export function MagicLensReveal() {
  const [position, setPosition] = useState(50)
  return <div className="w-full">
    <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-zinc-200 bg-violet-100 dark:border-zinc-700 dark:bg-violet-950">
      <img src={watchPhoto} alt="Watch dial" className="size-full object-cover grayscale" />
      <img src={watchPhoto} alt="" className="absolute inset-0 size-full object-cover" style={{ clipPath: `circle(35px at ${position}% 50%)` }} />
      <span aria-hidden="true" className="absolute top-1/2 size-[70px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm" style={{ left: `${position}%` }} />
    </div>
    <input className="mt-2 w-full accent-violet-700 dark:accent-violet-300" aria-label="Lens position" type="range" value={position} min={15} max={85} onChange={(event) => setPosition(event.target.valueAsNumber)} />
  </div>
}

export function MagicFlipCounter() {
  const [number, setNumber] = useState(8)
  const reduce = useReducedMotion()
  return <div className="text-center">
    <output aria-live="polite" className={`relative mx-auto grid h-20 w-24 place-items-center overflow-hidden bg-linear-to-b from-white via-zinc-100 to-white font-mono text-5xl font-semibold [perspective:220px] dark:from-zinc-800 dark:via-zinc-950 dark:to-zinc-800 ${tile}`}>
      <motion.span key={number} initial={reduce ? false : { rotateX: -80, y: -8, opacity: 0 }} animate={{ rotateX: 0, y: 0, opacity: 1 }} transition={{ duration: 0.35 }}>{String(number).padStart(2, '0')}</motion.span>
      <span aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t border-zinc-200/80 dark:border-zinc-700/80" />
    </output>
    <button className={`${action} mt-3`} onClick={() => setNumber((number + 1) % 100)}>{number === 99 ? <RotateCcw size={14} /> : <ArrowRight size={14} />}{number === 99 ? 'Reset' : 'Advance'}</button>
  </div>
}
