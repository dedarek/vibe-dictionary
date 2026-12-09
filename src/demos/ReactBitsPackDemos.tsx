import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownUp, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Crosshair, Fingerprint, Maximize2, RotateCcw, ScanLine, Shuffle, SlidersHorizontal, Sun, Waves } from 'lucide-react'

const control = 'inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900 in-[.dark]:hover:bg-zinc-800'
const panel = 'rounded-xl border border-zinc-200 bg-white shadow-sm in-[.dark]:border-zinc-800 in-[.dark]:bg-zinc-900'
const accent = 'text-rose-700 in-[.dark]:text-rose-300'

function Stage({ children }: { children: ReactNode }) {
  return <div className="relative isolate grid h-full min-h-0 w-full place-items-center overflow-hidden bg-zinc-100 p-3 text-zinc-900 in-[.dark]:bg-zinc-950 in-[.dark]:text-zinc-100">{children}</div>
}

function Replay({ children }: { children: (run: number, reduce: boolean) => ReactNode }) {
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion() ?? false
  return <Stage><div className="w-full max-w-xs text-center">
    <div key={run} className="grid min-h-16 place-items-center">{children(run, reduce)}</div>
    <button className={`${control} mt-2`} onClick={() => setRun(run + 1)}><RotateCcw size={13} />Replay</button>
  </div></Stage>
}

function pointerPosition(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  return { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height }
}

const center = { x: 0.5, y: 0.5 }

export function BitsSplitText() {
  const phrase = 'Make it move'
  return <Replay>{(_, reduce) => <p aria-label={phrase} className="text-[clamp(20px,6vw,30px)] font-black tracking-tight">
    {Array.from(phrase).map((letter, index) => <motion.span key={index} aria-hidden="true" className="inline-block"
      initial={reduce ? false : { y: 18, opacity: 0, rotate: -9 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ delay: reduce ? 0 : index * 0.045, type: 'spring', stiffness: 250, damping: 18 }}>{letter === ' ' ? '\u00a0' : letter}</motion.span>)}
  </p>}</Replay>
}

export function BitsBlurText() {
  return <Replay>{(_, reduce) => <p aria-label="Into focus" className="flex gap-2 text-3xl font-bold tracking-tight">
    {['Into', 'focus'].map((word, index) => <motion.span aria-hidden="true" key={word} initial={reduce ? false : { filter: 'blur(14px)', opacity: 0 }}
      animate={{ filter: 'blur(0px)', opacity: 1 }} transition={{ duration: 0.65, delay: reduce ? 0 : index * 0.2 }}>{word}</motion.span>)}
  </p>}</Replay>
}

export function BitsShinyText() {
  const [shine, setShine] = useState(true)
  const reduce = useReducedMotion()
  return <Stage><button aria-pressed={shine} aria-label="Toggle text shine" onClick={() => setShine(!shine)}
    className="relative isolate overflow-hidden rounded-xl px-4 py-3 text-3xl font-black tracking-tight focus-visible:outline-2 focus-visible:outline-rose-500">
    <motion.span
      className={shine ? 'inline-block bg-[linear-gradient(108deg,#27272a_28%,#9f1239_43%,#be123c_50%,#9f1239_57%,#27272a_72%)] bg-[length:240%_100%] bg-clip-text text-transparent in-[.dark]:bg-[linear-gradient(108deg,#f4f4f5_28%,#fda4af_43%,#fff_50%,#fda4af_57%,#f4f4f5_72%)]' : ''}
      animate={{ backgroundPositionX: shine && !reduce ? ['180%', '-80%'] : '50%' }}
      transition={shine && !reduce ? { duration: 2.8, repeat: Infinity, ease: 'linear' } : { duration: 0 }}>
      Silver lining
    </motion.span>
  </button></Stage>
}

export function BitsTiltCard() {
  const [point, setPoint] = useState(center)
  const [turned, setTurned] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><div className="w-full max-w-[220px] [perspective:480px]">
    <motion.button onPointerMove={(event) => setPoint(pointerPosition(event))} onPointerLeave={() => setPoint(center)} onClick={() => setTurned(!turned)}
      aria-pressed={turned} className="relative h-32 w-full overflow-hidden rounded-2xl border border-zinc-200 text-left shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 in-[.dark]:border-zinc-700"
      animate={{ rotateX: reduce ? 0 : (0.5 - point.y) * 23, rotateY: reduce ? 0 : (point.x - 0.5) * 23 }} transition={{ type: 'spring', stiffness: 240, damping: 21 }}>
      <img src="/images/abstract-art.jpg" alt="" className={`absolute inset-0 size-full object-cover ${turned ? 'grayscale' : ''}`} />
      <span className="absolute right-2 bottom-2 left-2 flex items-center justify-between rounded-lg bg-zinc-950/85 px-3 py-2 text-xs font-semibold text-white">{turned ? 'Monochrome' : 'Original colour'}<ArrowDownUp size={14} /></span>
    </motion.button>
  </div></Stage>
}

export function BitsSpotlightCard() {
  const [point, setPoint] = useState(center)
  const [active, setActive] = useState(false)
  return <Stage><button onPointerMove={(event) => setPoint(pointerPosition(event))} onPointerLeave={() => setPoint(center)} onClick={() => setActive(!active)} aria-pressed={active}
    className={`relative isolate flex h-28 w-full max-w-[230px] flex-col items-start justify-end overflow-hidden p-4 text-left focus-visible:outline-2 focus-visible:outline-rose-500 ${panel}`}>
    <span aria-hidden="true" className={`absolute inset-0 -z-10 ${active ? 'text-amber-500/35 in-[.dark]:text-amber-400/25' : 'text-rose-500/30 in-[.dark]:text-rose-400/25'}`}
      style={{ background: `radial-gradient(115px at ${point.x * 100}% ${point.y * 100}%,currentColor,transparent)` }} />
    <Sun size={23} className="mb-2" /><span className="text-sm font-semibold">{active ? 'Warm light' : 'Rose light'}</span>
  </button></Stage>
}

export function BitsElasticSlider() {
  const [value, setValue] = useState(55)
  const [active, setActive] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><div className={`w-full max-w-[235px] p-4 ${panel}`}>
    <div className="flex items-center justify-between text-xs font-semibold"><SlidersHorizontal size={15} /><output className="font-mono">{value}%</output></div>
    <motion.div animate={{ scaleY: active && !reduce ? 1.55 : 1 }} transition={{ type: 'spring', stiffness: 330, damping: 14 }} className="relative mt-3 grid h-7 items-center">
      <span className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-zinc-200 in-[.dark]:bg-zinc-700"><span className="block h-full bg-rose-600 in-[.dark]:bg-rose-300" style={{ width: `${value}%` }} /></span>
      <input aria-label="Intensity" type="range" value={value} onChange={(event) => setValue(event.target.valueAsNumber)}
        onPointerDown={() => setActive(true)} onPointerUp={() => setActive(false)} onPointerCancel={() => setActive(false)}
        onKeyDown={() => setActive(true)} onKeyUp={() => setActive(false)} onBlur={() => setActive(false)}
        className="relative w-full appearance-none bg-transparent focus-visible:outline-2 focus-visible:outline-rose-500 [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-rose-600 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-rose-600 in-[.dark]:[&::-moz-range-thumb]:bg-rose-300 in-[.dark]:[&::-webkit-slider-thumb]:bg-rose-300" />
    </motion.div>
  </div></Stage>
}

export function BitsFlowingMenu() {
  const [chosen, setChosen] = useState('Work')
  const id = useId()
  const reduce = useReducedMotion()
  return <Stage><div className={`w-full max-w-[245px] overflow-hidden p-1 ${panel}`}>
    {['Work', 'Journal', 'Contact'].map((item) => <button key={item} aria-pressed={chosen === item} onClick={() => setChosen(item)}
      className="relative isolate flex min-h-10 w-full items-center justify-between rounded-lg px-3 text-sm font-semibold hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-rose-500 in-[.dark]:hover:text-rose-300">
      {chosen === item && <motion.span layoutId={id} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 350, damping: 30 }}
        className="absolute inset-0 -z-10 rounded-lg bg-rose-100 in-[.dark]:bg-rose-950" />}{item}<ArrowUpRight size={15} />
    </button>)}
  </div></Stage>
}

export function BitsStackCards() {
  const cards = [{ name: 'Field notes', color: 'bg-rose-100 in-[.dark]:bg-rose-950' }, { name: 'Colour studies', color: 'bg-amber-100 in-[.dark]:bg-amber-950' }, { name: 'Type specimens', color: 'bg-cyan-100 in-[.dark]:bg-cyan-950' }]
  const [first, setFirst] = useState(0)
  const reduce = useReducedMotion()
  return <Stage><button aria-label="Bring next card forward" className="relative h-32 w-full max-w-[206px] rounded-xl text-left focus-visible:outline-2 focus-visible:outline-rose-500"
    onClick={() => setFirst((first + 1) % cards.length)}>
    {cards.map((card, index) => {
      const depth = (index - first + cards.length) % cards.length
      return <motion.span key={card.name} aria-hidden={depth !== 0} initial={false} animate={{ y: depth * 10, scale: 1 - depth * 0.07 }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 310, damping: 22 }}
        style={{ zIndex: 3 - depth }} className={`absolute inset-x-0 top-1 flex h-24 flex-col justify-between rounded-xl border border-zinc-200 p-3 shadow-sm in-[.dark]:border-zinc-700 ${card.color}`}>
        <span className="font-mono text-xs">0{index + 1}</span><span className="flex justify-between gap-1 text-sm font-semibold">{card.name}<ArrowRight size={16} /></span>
      </motion.span>
    })}
  </button></Stage>
}

export function BitsMagnetLines() {
  const [point, setPoint] = useState(center)
  const [reverse, setReverse] = useState(false)
  return <Stage><button aria-label="Reverse magnetic field" aria-pressed={reverse} onClick={() => setReverse(!reverse)}
    onPointerMove={(event) => setPoint(pointerPosition(event))} onPointerLeave={() => setPoint(center)}
    className={`grid h-32 w-full max-w-[230px] grid-cols-10 grid-rows-6 place-items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-rose-500 ${panel}`}>
    {Array.from({ length: 60 }, (_, index) => {
      const x = index % 10 / 10 + 0.05
      const y = Math.floor(index / 10) / 6 + 1 / 12
      const angle = Math.atan2(point.y - y, point.x - x) + (reverse ? Math.PI / 2 : 0)
      return <span key={index} aria-hidden="true" className="h-0.5 w-3 rounded-full bg-rose-600 in-[.dark]:bg-rose-300" style={{ transform: `rotate(${angle}rad)`, opacity: 0.95 - Math.hypot(point.y - y, point.x - x) * 0.48 }} />
    })}
  </button></Stage>
}

export function BitsPixelatedHover() {
  const [pinned, setPinned] = useState(false)
  const [hover, setHover] = useState(false)
  const revealed = pinned || hover
  const reduce = useReducedMotion()
  return <Stage><button onClick={() => setPinned(!pinned)} onPointerEnter={(event) => setHover(event.pointerType !== 'touch')}
    onPointerLeave={() => setHover(false)} aria-label="Pin the image reveal" aria-pressed={pinned}
    className={`relative h-32 w-full max-w-[220px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 ${panel}`}>
    <img alt="" src="/images/portrait.jpg" className="absolute inset-0 size-full object-cover object-[center_38%]" />
    <span className="absolute inset-0 grid grid-cols-8 grid-rows-5" aria-hidden="true">{Array.from({ length: 40 }, (_, index) => <motion.span key={index}
      className={index % 3 === 0 ? 'bg-rose-200 in-[.dark]:bg-rose-900' : 'bg-rose-100 in-[.dark]:bg-rose-950'}
      animate={{ opacity: revealed ? 0 : 1 }} transition={{ duration: 0.12, delay: reduce ? 0 : (index * 7 % 19) * 0.015 }} />)}</span>
    <span className="absolute right-2 bottom-2 rounded-md bg-zinc-950/85 px-2 py-1.5 text-xs font-semibold text-white">{pinned ? 'Unpin image' : 'Reveal image'}</span>
  </button></Stage>
}

export function BitsMagneticButton() {
  const [point, setPoint] = useState(center)
  const [active, setActive] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><div onPointerMove={(event) => setPoint(pointerPosition(event))} onPointerLeave={() => setPoint(center)}
    className="grid h-28 w-full max-w-[225px] place-items-center">
    <motion.button className={`${control} px-4`} aria-pressed={active} onClick={() => setActive(!active)}
      animate={{ x: reduce ? 0 : (point.x - 0.5) * 45, y: reduce ? 0 : (point.y - 0.5) * 26 }} transition={{ type: 'spring', stiffness: 260, damping: 19 }}>
      {active ? <Check size={15} /> : <Crosshair size={15} className={accent} />}{active ? 'Captured' : 'Capture'}
    </motion.button>
  </div></Stage>
}

export function BitsDecryptedText() {
  return <Replay>{(run, reduce) => <Decryption key={run} reduce={reduce} />}</Replay>
}

const decoded = 'UNLOCKED'
const cipher = '09@#%XZA'

function Decryption({ reduce }: { reduce: boolean }) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => setTick((current) => current + 1), 55)
    const end = window.setTimeout(() => {
      window.clearInterval(timer)
      setTick(decoded.length * 2)
    }, 900)
    return () => { window.clearInterval(timer); window.clearTimeout(end) }
  }, [reduce])
  return <p aria-label={decoded} className="font-mono text-2xl font-bold tracking-[0.13em]">{Array.from(decoded).map((letter, index) => {
    const ready = reduce || tick >= (index + 1) * 2
    return <span key={index} aria-hidden="true" className={ready ? '' : accent}>{ready ? letter : cipher[(index + tick) % cipher.length]}</span>
  })}</p>
}

export function BitsRollingText() {
  const words = ['Motion', 'Depth', 'Tempo']
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  return <Stage><div className="text-center">
    <output className="relative grid h-12 w-40 place-items-center overflow-hidden text-3xl font-bold tracking-tight">
      <AnimatePresence initial={false} mode="popLayout"><motion.span key={active} initial={reduce ? false : { y: 32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }} exit={{ y: reduce ? 0 : -28, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.27 }}>{words[active]}</motion.span></AnimatePresence>
    </output>
    <button className={`${control} mt-3`} onClick={() => setActive((active + 1) % words.length)}>Next word <ArrowRight size={14} /></button>
  </div></Stage>
}

export function BitsCircularText() {
  const id = useId()
  const [reverse, setReverse] = useState(false)
  return <Stage><button aria-label="Reverse circular lettering" aria-pressed={reverse} onClick={() => setReverse(!reverse)}
    className="relative grid size-36 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-rose-500">
    <svg viewBox="0 0 144 144" aria-hidden="true" className="absolute inset-0 size-full fill-current motion-safe:animate-[spin_14s_linear_infinite]" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
      <path id={id} d="M72,72 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" fill="none" />
      <text fontSize="11" fontWeight="650" letterSpacing="1.7"><textPath href={`#${id}`} textLength="307" lengthAdjust="spacing">TYPE IN ORBIT · TYPE IN ORBIT ·</textPath></text>
    </svg>
    <RotateCcw size={22} className={accent} />
  </button></Stage>
}

export function BitsTextPressure() {
  const [pressure, setPressure] = useState(48)
  return <Stage><div className="w-full max-w-[235px] text-center">
    <p className="origin-center text-[clamp(22px,7vw,40px)] leading-none tracking-tight" style={{ fontWeight: 320 + pressure * 5.5, transform: `scaleX(${0.72 + pressure / 245})` }}>PRESSURE</p>
    <input aria-label="Type pressure" className="mt-5 w-full accent-rose-700 in-[.dark]:accent-rose-300" type="range" value={pressure} onChange={(event) => setPressure(event.target.valueAsNumber)} />
  </div></Stage>
}

export function BitsImageComparison() {
  const [position, setPosition] = useState(48)
  return <Stage><div className="w-full max-w-[248px]">
    <div className="relative h-28 overflow-hidden rounded-xl border border-zinc-200 in-[.dark]:border-zinc-700">
      <img src="/images/abstract-art.jpg" alt="Abstract artwork" className="size-full object-cover" />
      <img src="/images/abstract-art.jpg" alt="" className="absolute inset-0 size-full object-cover grayscale" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />
      <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${position}%` }}><span className="absolute top-1/2 left-1/2 grid size-6 -translate-1/2 place-items-center rounded-full bg-white text-zinc-900"><ScanLine size={13} /></span></span>
    </div>
    <input aria-label="Black and white comparison position" className="mt-2 w-full accent-rose-700 in-[.dark]:accent-rose-300" type="range" value={position} onChange={(event) => setPosition(event.target.valueAsNumber)} />
  </div></Stage>
}

export function BitsSwipeGallery() {
  const images = [{ file: 'abstract-art.jpg', label: 'Abstract art' }, { file: 'macro-watch.jpg', label: 'Watch dial' }, { file: 'portrait.jpg', label: 'Portrait' }]
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const advance = (direction: number) => setIndex((current) => (current + direction + images.length) % images.length)
  return <Stage><div className="w-full max-w-[236px]">
    <div className="overflow-hidden rounded-xl border border-zinc-200 in-[.dark]:border-zinc-700">
      <motion.img key={index} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={reduce ? 0 : 0.38} draggable={false}
        onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 28) advance(info.offset.x > 0 ? -1 : 1) }}
        src={`/images/${images[index].file}`} alt={images[index].label} className="h-24 w-full touch-pan-y cursor-grab object-cover active:cursor-grabbing" />
    </div>
    <div className="mt-2 flex items-center justify-between">
      <button className={control} aria-label="Previous image" onClick={() => advance(-1)}><ChevronLeft size={15} /></button>
      <output className="font-mono text-xs">{index + 1} / {images.length}</output>
      <button className={control} aria-label="Next image" onClick={() => advance(1)}><ChevronRight size={15} /></button>
    </div>
  </div></Stage>
}

export function BitsCardFlip() {
  const [flipped, setFlipped] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><button aria-pressed={flipped} aria-label="Flip specimen card" className="h-28 w-full max-w-[194px] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 [perspective:450px]" onClick={() => setFlipped(!flipped)}>
    <motion.span animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: reduce ? 0 : 0.48 }}
      className="relative block size-full [transform-style:preserve-3d]">
      <span aria-hidden={flipped} className={`absolute inset-0 grid place-content-center justify-items-center gap-1 [backface-visibility:hidden] ${panel}`}>
        <Fingerprint size={22} className={accent} /><span className="text-xs font-semibold">Specimen 08</span>
      </span>
      <span aria-hidden={!flipped} className={`absolute inset-0 grid place-content-center gap-1 bg-rose-50 text-xs font-semibold [backface-visibility:hidden] [transform:rotateY(180deg)] in-[.dark]:bg-rose-950 ${panel}`}>
        <span>Letterpress</span><span className="font-mono font-normal">Cotton · 300 gsm</span>
      </span>
    </motion.span>
  </button></Stage>
}

export function BitsBubbleTabs() {
  const tabs = ['Lines', 'Dots', 'Waves']
  const [active, setActive] = useState(0)
  const id = useId()
  const reduce = useReducedMotion()
  return <Stage><div className="w-full max-w-[235px]">
    <div className="mb-2 grid h-16 place-items-center overflow-hidden rounded-xl bg-rose-100 text-rose-800 in-[.dark]:bg-rose-950 in-[.dark]:text-rose-200">
      {active === 2 ? <Waves size={35} /> : <div aria-hidden="true" className={`size-full ${active ? 'bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:9px_9px]' : 'bg-[repeating-linear-gradient(125deg,transparent_0_6px,currentColor_6px_7px)]'} opacity-45`} />}
    </div>
    <div className={`grid grid-cols-3 gap-0.5 p-1 ${panel}`}>
      {tabs.map((tab, index) => <button key={tab} aria-pressed={index === active} onClick={() => setActive(index)}
        className="relative isolate min-h-8 rounded-lg text-xs font-semibold focus-visible:outline-2 focus-visible:outline-rose-500">
        {index === active && <motion.span layoutId={id} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 430, damping: 26 }}
          className="absolute inset-0 -z-10 rounded-lg bg-rose-100 in-[.dark]:bg-rose-950" />}{tab}
      </button>)}
    </div>
  </div></Stage>
}

export function BitsScrollVelocity() {
  const [speed, setSpeed] = useState(2)
  return <Stage><div className="w-full max-w-[245px] overflow-hidden">
    <div className="overflow-hidden rounded-lg border-y border-zinc-300 py-2 in-[.dark]:border-zinc-700">
      <div aria-label="Motion studies" className="flex w-max whitespace-nowrap bg-rose-100 text-xl font-black uppercase tracking-tight motion-safe:animate-[marquee-scroll_linear_infinite] in-[.dark]:bg-rose-950"
        style={{ animationDuration: `${12 / Math.max(1, speed)}s`, animationPlayState: speed ? 'running' : 'paused' }}>
        {[0, 1].map((copy) => <span key={copy} aria-hidden="true" className="pr-3">Motion studies ↗ Motion studies ↗</span>)}
      </div>
    </div>
    <label className="mt-3 flex items-center gap-2 text-xs font-semibold">Speed<input className="min-w-0 flex-1 accent-rose-700 in-[.dark]:accent-rose-300"
      type="range" min={0} max={6} value={speed} onChange={(event) => setSpeed(event.target.valueAsNumber)} /></label>
  </div></Stage>
}

export function BitsCursorTrail() {
  const [points, setPoints] = useState<{ x: number; y: number; id: number }[]>([])
  const nextId = useRef(0)
  const reduce = useReducedMotion()
  return <Stage><button className={`relative grid h-32 w-full max-w-[230px] place-items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-rose-500 ${panel}`}
    aria-label="Draw or clear the cursor trail" onClick={() => setPoints(points.length ? [] : [{ ...center, id: nextId.current++ }])}
    onPointerMove={(event) => {
      if (reduce || event.pointerType === 'touch') return
      const point = { ...pointerPosition(event), id: nextId.current++ }
      setPoints((previous) => [...previous.slice(-11), point])
    }} onPointerLeave={() => setPoints([])}>
    <span className="font-mono text-xs">Cursor trail</span>
    {points.map((point, index) => <span aria-hidden="true" key={point.id} className="pointer-events-none absolute size-3 -translate-1/2 rounded-full bg-rose-500 in-[.dark]:bg-rose-300"
      style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%`, opacity: (index + 1) / 14 }} />)}
  </button></Stage>
}

export function BitsAccordionMotion() {
  const [active, setActive] = useState(0)
  const id = useId()
  const reduce = useReducedMotion()
  return <Stage><div className="flex h-28 w-full max-w-[248px] gap-1">
    {['Paper', 'Ink', 'Type'].map((name, index) => <motion.button key={name} layout={!reduce}
      aria-expanded={index === active} aria-controls={`${id}-${index}`} onClick={() => setActive(index)}
      className={`flex min-w-0 flex-col justify-between overflow-hidden p-2 text-left focus-visible:outline-2 focus-visible:outline-rose-500 ${panel} ${index === active ? 'flex-[2.2] text-rose-800 in-[.dark]:text-rose-200' : 'flex-1'}`}>
      <span className="font-mono text-xs">0{index + 1}</span>
      <span className="text-xs font-semibold">{name}</span>
      <span id={`${id}-${index}`} hidden={index !== active} className="text-[11px]">{['Cotton stock', 'Soy pigment', 'Grotesk'][index]}</span>
    </motion.button>)}
  </div></Stage>
}

export function BitsShuffleCards() {
  const [order, setOrder] = useState(['A', 'B', 'C'])
  const reduce = useReducedMotion()
  return <Stage><div className="text-center">
    <div className="flex justify-center gap-2">
      {order.map((letter) => <motion.span layout={!reduce} key={letter} className={`grid size-12 place-items-center font-mono text-lg font-bold ${panel} ${accent}`}>{letter}</motion.span>)}
    </div>
    <button className={`${control} mt-4`} onClick={() => setOrder(([first, ...rest]) => [...rest, first])}><Shuffle size={15} />Shuffle</button>
  </div></Stage>
}

export function BitsFocusFrame() {
  const [wide, setWide] = useState(false)
  const reduce = useReducedMotion()
  return <Stage><button aria-pressed={wide} aria-label="Toggle focus frame size" onClick={() => setWide(!wide)}
    className={`relative grid h-32 w-full max-w-[230px] place-items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-rose-500 ${panel}`}>
    <img alt="" src="/images/macro-watch.jpg" className="absolute inset-0 size-full object-cover" />
    <motion.span aria-hidden="true" className="absolute rounded-lg border-2 border-white shadow-[0_0_0_160px_rgb(0_0_0/0.55)]"
      initial={false} animate={{ width: wide ? '75%' : '38%', height: wide ? '72%' : '50%' }} transition={{ duration: reduce ? 0 : 0.35 }} />
    <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-md bg-white text-zinc-950"><Maximize2 size={15} /></span>
  </button></Stage>
}

export function BitsDirectionalReveal() {
  const [direction, setDirection] = useState(1)
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion()
  function replay(next: number) { setDirection(next); setRun(run + 1) }
  return <Stage><div className="w-full max-w-[220px]">
    <div className="relative h-24 overflow-hidden rounded-xl bg-rose-100 in-[.dark]:bg-rose-950">
      <motion.img key={run} src="/images/abstract-art.jpg" alt="Abstract artwork" className="size-full object-cover"
        initial={reduce ? false : { clipPath: direction === 1 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
        animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
    </div>
    <div className="mt-2 flex justify-between gap-1">
      <button className={control} onClick={() => replay(-1)}><ArrowLeft size={14} />From right</button>
      <button className={control} onClick={() => replay(1)}>From left<ArrowRight size={14} /></button>
    </div>
  </div></Stage>
}
