import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Crosshair, Fingerprint, Maximize2, RotateCcw, ScanLine, Shuffle, Sun, Volume1, Volume2, Waves } from 'lucide-react'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-500'
const control = `inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-900 shadow-xs transition hover:bg-zinc-100 active:scale-[.97] motion-reduce:transform-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 ${focus}`
const panel = 'rounded-2xl border border-zinc-200 bg-white shadow-xs dark:border-white/12 dark:bg-zinc-900'
const accent = 'text-rose-700 dark:text-rose-300'
const display = 'text-[clamp(1.55rem,6vw,3rem)] font-extrabold leading-[.95] tracking-[-.07em] text-zinc-950 dark:text-zinc-50'

function Replay({ children }: { children: (run: number, reduce: boolean) => ReactNode }) {
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion() ?? false
  return <div className="w-full text-center">
    <div key={run} className="grid min-h-20 place-items-center px-1 py-3">{children(run, reduce)}</div>
    <button className={`${control} mt-2`} onClick={() => setRun(run + 1)}><RotateCcw size={13} />Replay</button>
  </div>
}

function pointerPosition(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  return { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height }
}

const center = { x: 0.5, y: 0.5 }

export function BitsSplitText() {
  const phrase = 'Make it move'
  return <Replay>{(_, reduce) => <p aria-label={phrase} className={display}>
    {Array.from(phrase).map((letter, index) => <motion.span key={index} aria-hidden="true" className="inline-block"
      initial={reduce ? false : { y: 18, opacity: 0, rotate: -9 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ delay: reduce ? 0 : index * 0.045, type: 'spring', stiffness: 250, damping: 18 }}>{letter === ' ' ? '\u00a0' : letter}</motion.span>)}
  </p>}</Replay>
}

export function BitsBlurText() {
  return <Replay>{(_, reduce) => <p aria-label="Into focus" className={`flex flex-wrap justify-center gap-x-2 ${display}`}>
    {['Into', 'focus'].map((word, index) => <motion.span aria-hidden="true" key={word} initial={reduce ? false : { filter: 'blur(12px)', opacity: 0, y: 9 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: reduce ? 0 : index * 0.2 }}>{word}</motion.span>)}
  </p>}</Replay>
}

export function BitsShinyText() {
  const [shine, setShine] = useState(true)
  const reduce = useReducedMotion()
  return <button aria-pressed={shine} aria-label="Toggle text shine" onClick={() => setShine(!shine)}
    className={`relative isolate mx-auto block min-h-20 overflow-hidden rounded-xl px-2 py-3 ${display} ${focus}`}>
    <motion.span
      className={shine ? 'inline-block bg-[linear-gradient(108deg,#3f3f46_30%,#71717a_45%,#a1a1aa_50%,#71717a_55%,#3f3f46_70%)] bg-[length:240%_100%] bg-clip-text text-transparent dark:bg-[linear-gradient(108deg,#a1a1aa_30%,#d4d4d8_44%,#fff_50%,#d4d4d8_56%,#a1a1aa_70%)]' : ''}
      animate={{ backgroundPositionX: shine && !reduce ? ['180%', '-80%'] : '50%' }}
      transition={shine && !reduce ? { duration: 2.8, repeat: Infinity, ease: 'linear' } : { duration: 0 }}>
      Silver lining
    </motion.span>
  </button>
}

export function BitsTiltCard() {
  const [monochrome, setMonochrome] = useState(false)
  const reduce = useReducedMotion()
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(y, [0, 1], [14, -14]), { stiffness: 240, damping: 25 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-15, 15]), { stiffness: 240, damping: 25 })
  const glare = useTransform(() =>
    `radial-gradient(ellipse at ${x.get() * 100}% ${y.get() * 100}%, #fff8, transparent 60%)`
  )

  return (
    <div className="w-full px-1 py-1 [perspective:850px]" onPointerMove={event => {
      if (reduce || event.pointerType === 'touch') return
      const point = pointerPosition(event)
      x.set(point.x)
      y.set(point.y)
    }} onPointerLeave={() => { x.set(0.5); y.set(0.5) }}>
      <motion.button type="button" aria-pressed={monochrome} aria-label="Toggle monochrome artwork" onClick={() => setMonochrome(!monochrome)}
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY }}
        className={`relative isolate grid aspect-[4/3] max-h-64 min-h-36 w-full items-end rounded-2xl border border-white/20 text-left text-white shadow-[0_8px_18px_#18181b35] [transform-style:preserve-3d] dark:shadow-[0_8px_28px_#0009] ${focus}`}>
        <span className="absolute inset-0 isolate overflow-hidden rounded-[inherit] bg-zinc-900">
          <img src="/images/abstract-art.jpg" alt="" className={`size-full object-cover transition-[filter] duration-300 motion-reduce:transition-none ${monochrome ? 'grayscale' : ''}`} />
          <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
          <motion.span className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ backgroundImage: glare }} />
        </span>
        <span className="relative flex items-end justify-between gap-2 p-4 [transform:translateZ(22px)]">
          <span className="grid gap-1"><span className="text-lg font-semibold leading-none tracking-tight">Chromatic study</span>
            <span className="text-xs text-white/90">{monochrome ? 'Monochrome' : 'Original colour'}</span></span>
          <ArrowUpRight size={18} className="shrink-0" />
        </span>
      </motion.button>
    </div>
  )
}

export function BitsSpotlightCard() {
  const [active, setActive] = useState(false)
  const x = useMotionValue(50)
  const y = useMotionValue(50)
  const light = useTransform(() =>
    `radial-gradient(9rem circle at ${x.get()}% ${y.get()}%, var(--spotlight), transparent)`
  )
  return (
    <button type="button" onPointerMove={event => {
      const point = pointerPosition(event)
      x.set(point.x * 100)
      y.set(point.y * 100)
    }} onPointerLeave={() => { x.set(50); y.set(50) }} onClick={() => setActive(!active)}
      aria-pressed={active} aria-label="Toggle warm spotlight"
      className={`relative isolate flex min-h-38 w-full flex-col items-start justify-between gap-6 overflow-hidden p-4 text-left sm:p-5 ${panel} ${focus} ${active ? '[--spotlight:#fbbf2470] dark:[--spotlight:#fbbf2445]' : '[--spotlight:#fb71855c] dark:[--spotlight:#fb71854d]'}`}>
      <motion.span aria-hidden="true" className="absolute inset-0 -z-10" style={{ backgroundImage: light }} />
      <span aria-hidden="true" className="absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent dark:via-white/60" />
      <span className={`grid size-10 place-items-center rounded-xl ${panel}`}><Sun size={18} /></span>
      <span className="text-xl font-semibold tracking-tight">{active ? 'Warm light' : 'Rose light'}</span>
    </button>
  )
}

export function BitsElasticSlider() {
  const [value, setValue] = useState(55)
  const [active, setActive] = useState(false)
  const reduce = useReducedMotion()
  const overflow = useMotionValue(0)
  const pull = useSpring(overflow, { stiffness: 310, damping: 16 })
  const scaleX = useTransform(pull, [-50, 0, 50], [1.12, 1, 1.12])
  const shift = useTransform(pull, [-50, 0, 50], [-7, 0, 7])
  const originX = useTransform(pull, [-1, 1], [1, 0])
  function release() {
    setActive(false)
    overflow.set(0)
  }

  return (
    <div className="grid w-full gap-3 px-1 py-2">
      <div className="flex items-center justify-between text-sm font-medium"><span>Volume</span><output className="tabular-nums">{value}%</output></div>
      <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
        <Volume1 aria-hidden="true" size={17} className="shrink-0" />
        <div className="relative grid min-w-0 flex-1 items-center">
          <motion.div aria-hidden="true" animate={{ scaleY: active && !reduce ? 1.55 : 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            style={reduce ? undefined : { scaleX, x: shift, originX }}
            className="pointer-events-none absolute inset-x-0 h-3 overflow-hidden rounded-full bg-zinc-200 shadow-inner dark:bg-zinc-800">
            <span className="block h-full rounded-full bg-zinc-900 dark:bg-zinc-100" style={{ width: `${value}%` }} />
          </motion.div>
          <input aria-label="Volume" type="range" value={value} onChange={event => setValue(event.target.valueAsNumber)}
            onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); setActive(true) }}
            onPointerMove={event => {
              if (!active || reduce) return
              const bounds = event.currentTarget.getBoundingClientRect()
              const overshoot = event.clientX - Math.min(bounds.right, Math.max(bounds.left, event.clientX))
              overflow.set(50 * Math.tanh(overshoot / 65))
            }}
            onLostPointerCapture={release} onPointerUp={release} onPointerCancel={release}
            onKeyDown={() => setActive(true)} onKeyUp={release} onBlur={release}
            className={`relative h-8 w-full cursor-ew-resize touch-pan-y appearance-none rounded-lg bg-transparent [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-sm [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_#0002,0_2px_4px_#0003] ${focus}`} />
        </div>
        <Volume2 aria-hidden="true" size={17} className="shrink-0" />
      </div>
    </div>
  )
}

const menuItems = [
  { label: 'Work', image: '/images/abstract-art.jpg' },
  { label: 'Journal', image: '/images/macro-watch.jpg' },
  { label: 'Contact', image: '/images/portrait.jpg' },
]

export function BitsFlowingMenu() {
  const [chosen, setChosen] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const id = useId()
  const reduce = useReducedMotion()
  const active = focused ?? hover ?? chosen
  return (
    <div role="group" aria-label="Sections" onPointerLeave={() => setHover(null)}
      className="w-full divide-y divide-zinc-300 border-y border-zinc-300 dark:divide-zinc-700 dark:border-zinc-700">
      {menuItems.map(({ label, image }, index) => (
        <button key={label} type="button" aria-pressed={chosen === index} onClick={() => setChosen(index)}
          onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(index) }}
          onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setFocused(index) }} onBlur={() => setFocused(null)}
          className={`relative isolate flex min-h-14 w-full items-center justify-between gap-2 px-3 text-left text-2xl font-bold tracking-[-.055em] ${focus}`}>
          <span className={active === index ? 'opacity-0' : ''}>{label}</span>
          <ArrowUpRight aria-hidden="true" size={17} className={active === index ? 'opacity-0' : 'shrink-0'} />
          {active === index && <motion.span aria-hidden="true" layoutId={id}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 29 }}
            className="pointer-events-none absolute inset-0 flex items-center overflow-hidden bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950">
            <span className="flex w-max motion-safe:animate-[marquee-scroll_9s_linear_infinite]">
              {[0, 1].map(copy => <span className="flex items-center gap-4 pr-4" key={copy}>
                {[0, 1, 2, 3].map(repeat => <span key={repeat} className="flex items-center gap-4">
                  {label}<img src={image} alt="" className="h-7 w-14 rounded-full object-cover" />
                </span>)}
              </span>)}
            </span>
          </motion.span>}
        </button>
      ))}
    </div>
  )
}

const stackCards = [
  { label: 'Field notes', image: '/images/portrait.jpg' },
  { label: 'Colour studies', image: '/images/abstract-art.jpg' },
  { label: 'Watchmaking', image: '/images/macro-watch.jpg' },
]

export function BitsStackCards() {
  const [first, setFirst] = useState(0)
  const reduce = useReducedMotion()
  return (
    <button type="button" aria-label={`${stackCards[first].label}. Bring next card forward`}
      className={`relative isolate block aspect-[16/10] max-h-64 min-h-40 w-full rounded-2xl text-left [perspective:650px] ${focus}`}
      onClick={() => setFirst((first + 1) % stackCards.length)}>
      {stackCards.map((card, index) => {
        const depth = (index - first + stackCards.length) % stackCards.length
        return <motion.span key={card.label} aria-hidden="true" initial={false}
          animate={{ y: depth * 12, scale: 1 - depth * 0.085, rotate: depth === 1 ? -4 : depth === 2 ? 4 : 0 }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 290, damping: 23 }}
          style={{ zIndex: 3 - depth }}
          className="absolute inset-x-2 top-1 bottom-8 flex items-end overflow-hidden rounded-2xl border border-white/20 bg-zinc-900 text-white shadow-[0_6px_14px_#0004]">
          <img src={card.image} alt="" className="absolute inset-0 size-full object-cover" />
          <span className="absolute inset-0 bg-linear-to-t from-black/85 to-transparent" />
          <span className="relative flex w-full items-center justify-between gap-2 p-3 text-lg font-semibold tracking-tight">{card.label}<ArrowRight size={18} /></span>
        </motion.span>
      })}
    </button>
  )
}

export function BitsMagnetLines() {
  const [point, setPoint] = useState(center)
  const [reverse, setReverse] = useState(false)
  return <button aria-label="Reverse magnetic field" aria-pressed={reverse} onClick={() => setReverse(!reverse)}
    onPointerMove={(event) => setPoint(pointerPosition(event))} onPointerLeave={() => setPoint(center)}
    className={`grid min-h-40 w-full grid-cols-10 grid-rows-6 place-items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-rose-500 ${panel}`}>
    {Array.from({ length: 60 }, (_, index) => {
      const x = index % 10 / 10 + 0.05
      const y = Math.floor(index / 10) / 6 + 1 / 12
      const angle = Math.atan2(point.y - y, point.x - x) + (reverse ? Math.PI / 2 : 0)
      return <span key={index} aria-hidden="true" className="h-0.5 w-[58%] rounded-full bg-linear-to-r from-rose-400 to-rose-800 dark:from-rose-600 dark:to-rose-100" style={{ transform: `rotate(${angle}rad)`, opacity: 0.95 - Math.hypot(point.y - y, point.x - x) * 0.48 }} />
    })}
  </button>
}

export function BitsPixelatedHover() {
  const [pinned, setPinned] = useState(false)
  const [hover, setHover] = useState(false)
  const revealed = pinned || hover
  const reduce = useReducedMotion()
  return <button onClick={() => setPinned(!pinned)} onPointerEnter={(event) => setHover(event.pointerType !== 'touch')}
    onPointerLeave={() => setHover(false)} aria-label="Pin the image reveal" aria-pressed={pinned}
    className={`relative aspect-[4/3] max-h-64 min-h-36 w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 ${panel}`}>
    <img alt="" src="/images/portrait.jpg" className="absolute inset-0 size-full object-cover object-[center_38%]" />
    <span className="absolute inset-0 grid grid-cols-8 grid-rows-5" aria-hidden="true">{Array.from({ length: 40 }, (_, index) => <motion.span key={index}
      className={['bg-zinc-200 dark:bg-zinc-800', 'bg-zinc-100 dark:bg-zinc-900', 'bg-rose-100 dark:bg-rose-950'][index * 7 % 13 % 3]}
      animate={{ opacity: revealed ? 0 : 1 }} transition={{ duration: 0.12, delay: reduce ? 0 : (index * 7 % 19) * 0.015 }} />)}</span>
    <span className="absolute right-2 bottom-2 rounded-md bg-zinc-950/85 px-2 py-1.5 text-xs font-semibold text-white">{pinned ? 'Unpin image' : 'Reveal image'}</span>
  </button>
}

export function BitsMagneticButton() {
  const [point, setPoint] = useState(center)
  const [active, setActive] = useState(false)
  const reduce = useReducedMotion()
  return <div onPointerMove={(event) => setPoint(pointerPosition(event))} onPointerLeave={() => setPoint(center)}
    className="relative grid min-h-32 w-full place-items-center">
    <motion.button className={`${control} min-h-11 px-5 shadow-[0_4px_10px_#18181b22] dark:shadow-[0_0_22px_#fb718530]`} aria-pressed={active} onClick={() => setActive(!active)}
      animate={{ x: reduce ? 0 : (point.x - 0.5) * 45, y: reduce ? 0 : (point.y - 0.5) * 26 }} transition={{ type: 'spring', stiffness: 260, damping: 19 }}>
      {active ? <Check size={15} /> : <Crosshair size={15} className={accent} />}{active ? 'Captured' : 'Capture'}
    </motion.button>
  </div>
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
  return <p aria-label={decoded} className="font-mono text-[clamp(1.35rem,6vw,2.65rem)] font-bold tracking-[0.1em] text-zinc-950 dark:text-zinc-100">{Array.from(decoded).map((letter, index) => {
    const ready = reduce || tick >= (index + 1) * 2
    return <span key={index} aria-hidden="true" className={ready ? '' : accent}>{ready ? letter : cipher[(index + tick) % cipher.length]}</span>
  })}</p>
}

export function BitsRollingText() {
  const words = ['Motion', 'Depth', 'Tempo']
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  return <div className="w-full text-center">
    <output className={`relative grid min-h-16 place-items-center overflow-hidden ${display}`}>
      <AnimatePresence initial={false} mode="popLayout"><motion.span key={active} initial={reduce ? false : { y: 32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }} exit={{ y: reduce ? 0 : -28, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.27 }}>{words[active]}</motion.span></AnimatePresence>
    </output>
    <button className={`${control} mt-3`} onClick={() => setActive((active + 1) % words.length)}>Next word <ArrowRight size={14} /></button>
  </div>
}

export function BitsCircularText() {
  const id = useId()
  const [reverse, setReverse] = useState(false)
  return <button aria-label="Reverse circular lettering" aria-pressed={reverse} onClick={() => setReverse(!reverse)}
    className="relative mx-auto grid size-40 place-items-center rounded-full border border-zinc-200 dark:border-zinc-800 focus-visible:outline-2 focus-visible:outline-rose-500">
    <svg viewBox="0 0 144 144" aria-hidden="true" className="absolute inset-0 size-full fill-current motion-safe:animate-[spin_14s_linear_infinite]" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
      <path id={id} d="M72,72 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" fill="none" />
      <text fontSize="11" fontWeight="650" letterSpacing="1.7"><textPath href={`#${id}`} textLength="307" lengthAdjust="spacing">TYPE IN ORBIT · TYPE IN ORBIT ·</textPath></text>
    </svg>
    <span className={`grid size-11 place-items-center rounded-full bg-rose-100 dark:bg-rose-950 ${accent}`}><RotateCcw size={19} /></span>
  </button>
}

export function BitsTextPressure() {
  const [pressure, setPressure] = useState(48)
  return <div className="w-full text-center">
    <p className={`origin-center pt-2 ${display}`} style={{ fontWeight: 320 + pressure * 5.5, transform: `scaleX(${0.72 + pressure / 245})` }}>PRESSURE</p>
    <input aria-label="Type pressure" className="mt-5 w-full accent-rose-700 dark:accent-rose-300" type="range" value={pressure} onChange={(event) => setPressure(event.target.valueAsNumber)} />
  </div>
}

export function BitsImageComparison() {
  const [position, setPosition] = useState(48)
  return <div className="w-full">
    <div className="relative aspect-[16/9] max-h-64 min-h-32 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700">
      <img src="/images/abstract-art.jpg" alt="Abstract artwork" className="size-full object-cover" />
      <img src="/images/abstract-art.jpg" alt="" className="absolute inset-0 size-full object-cover grayscale" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />
      <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${position}%` }}><span className="absolute top-1/2 left-1/2 grid size-6 -translate-1/2 place-items-center rounded-full bg-white text-zinc-900"><ScanLine size={13} /></span></span>
    </div>
    <input aria-label="Black and white comparison position" className="mt-2 w-full accent-rose-700 dark:accent-rose-300" type="range" value={position} onChange={(event) => setPosition(event.target.valueAsNumber)} />
  </div>
}

export function BitsSwipeGallery() {
  const images = [
    { src: `${import.meta.env.BASE_URL}images/abstract-art.jpg`, label: 'Abstract art' },
    { src: `${import.meta.env.BASE_URL}images/macro-watch.jpg`, label: 'Watch dial' },
    { src: `${import.meta.env.BASE_URL}images/portrait.jpg`, label: 'Portrait' },
  ]
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const advance = (direction: number) => setIndex((current) => (current + direction + images.length) % images.length)
  return <div className="w-full">
    <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700">
      <motion.img key={index} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={reduce ? 0 : 0.38} draggable={false}
        onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 28) advance(info.offset.x > 0 ? -1 : 1) }}
        src={images[index].src} alt={images[index].label} className="aspect-[16/9] max-h-64 min-h-32 w-full touch-pan-y cursor-grab object-cover active:cursor-grabbing" />
    </div>
    <div className="mt-2 flex items-center justify-between">
      <button className={control} aria-label="Previous image" onClick={() => advance(-1)}><ChevronLeft size={15} /></button>
      <output className="font-mono text-xs">{index + 1} / {images.length}</output>
      <button className={control} aria-label="Next image" onClick={() => advance(1)}><ChevronRight size={15} /></button>
    </div>
  </div>
}

export function BitsCardFlip() {
  const [flipped, setFlipped] = useState(false)
  const reduce = useReducedMotion()
  return <button aria-pressed={flipped} aria-label="Flip specimen card" className={`aspect-[16/9] max-h-52 min-h-32 w-full rounded-2xl [perspective:650px] ${focus}`} onClick={() => setFlipped(!flipped)}>
    <motion.span animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: reduce ? 0 : 0.48 }}
      className="relative block size-full [transform-style:preserve-3d]">
      <span aria-hidden={flipped} className={`absolute inset-0 grid place-content-center justify-items-center gap-2 bg-[repeating-linear-gradient(125deg,transparent_0_8px,#71717a0a_8px_9px)] [backface-visibility:hidden] ${panel}`}>
        <Fingerprint size={22} className={accent} /><span className="text-sm font-semibold">Letterpress</span>
      </span>
      <span aria-hidden={!flipped} className={`absolute inset-0 grid place-content-center gap-2 text-sm font-semibold [backface-visibility:hidden] [transform:rotateY(180deg)] ${panel}`}>
        <span>Uncoated cotton</span><span className="font-mono text-xs font-normal">300 gsm</span>
      </span>
    </motion.span>
  </button>
}

export function BitsBubbleTabs() {
  const tabs = ['Lines', 'Dots', 'Waves']
  const [active, setActive] = useState(0)
  const id = useId()
  const reduce = useReducedMotion()
  return <div className="w-full">
    <div className="mb-2 grid min-h-24 place-items-center overflow-hidden rounded-2xl bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200">
      {active === 2 ? <Waves size={35} /> : <div aria-hidden="true" className={`size-full ${active ? 'bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:9px_9px]' : 'bg-[repeating-linear-gradient(125deg,transparent_0_6px,currentColor_6px_7px)]'} opacity-45`} />}
    </div>
    <div className={`grid grid-cols-3 gap-0.5 p-1 ${panel}`}>
      {tabs.map((tab, index) => <button key={tab} aria-pressed={index === active} onClick={() => setActive(index)}
        className="relative isolate min-h-8 rounded-lg text-xs font-semibold focus-visible:outline-2 focus-visible:outline-rose-500">
        {index === active && <motion.span layoutId={id} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 430, damping: 26 }}
          className="absolute inset-0 -z-10 rounded-lg bg-rose-100 dark:bg-rose-950" />}{tab}
      </button>)}
    </div>
  </div>
}

export function BitsScrollVelocity() {
  const [speed, setSpeed] = useState(2)
  return <div className="w-full overflow-hidden">
    <div className="overflow-hidden rounded-lg border-y border-zinc-300 py-2 dark:border-zinc-700">
      <div aria-label="Motion studies" className={`flex w-max whitespace-nowrap py-2 uppercase motion-safe:animate-[marquee-scroll_linear_infinite] ${display}`}
        style={{ animationDuration: `${12 / Math.max(1, speed)}s`, animationPlayState: speed ? 'running' : 'paused' }}>
        {[0, 1].map((copy) => <span key={copy} aria-hidden="true" className="pr-3">Motion studies ↗ Motion studies ↗</span>)}
      </div>
    </div>
    <label className="mt-3 flex items-center gap-2 text-xs font-semibold">Speed<input className="min-w-0 flex-1 accent-rose-700 dark:accent-rose-300"
      type="range" min={0} max={6} value={speed} onChange={(event) => setSpeed(event.target.valueAsNumber)} /></label>
  </div>
}

export function BitsCursorTrail() {
  const [points, setPoints] = useState<{ x: number; y: number; id: number }[]>([])
  const nextId = useRef(0)
  const reduce = useReducedMotion()
  return <button className={`relative isolate grid min-h-36 w-full place-items-center overflow-hidden focus-visible:outline-2 focus-visible:outline-rose-500 ${panel}`}
    aria-label="Draw or clear the cursor trail" onClick={() => setPoints(points.length ? [] : [{ ...center, id: nextId.current++ }])}
    onPointerMove={(event) => {
      if (reduce || event.pointerType === 'touch') return
      const point = { ...pointerPosition(event), id: nextId.current++ }
      setPoints((previous) => [...previous.slice(-11), point])
    }} onPointerLeave={() => setPoints([])}>
    <span className="absolute inset-0 -z-10 bg-[radial-gradient(#71717a46_1px,transparent_1px)] bg-[size:12px_12px] [mask-image:radial-gradient(ellipse,#000,transparent_74%)]" aria-hidden="true" /><Crosshair aria-hidden="true" size={24} className={accent} />
    {points.map((point, index) => <span aria-hidden="true" key={point.id} className="pointer-events-none absolute size-3 -translate-1/2 rounded-full bg-rose-500 shadow-[0_0_13px_#fb7185] dark:bg-rose-300"
      style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%`, opacity: (index + 1) / 14 }} />)}
  </button>
}

export function BitsAccordionMotion() {
  const [active, setActive] = useState(0)
  const id = useId()
  const reduce = useReducedMotion()
  return <div className="flex min-h-36 w-full gap-1.5">
    {['Paper', 'Ink', 'Type'].map((name, index) => <motion.button key={name} layout={!reduce}
      aria-expanded={index === active} aria-controls={`${id}-${index}`} onClick={() => setActive(index)}
      className={`flex min-w-0 flex-col justify-end overflow-hidden p-2.5 text-left focus-visible:outline-2 focus-visible:outline-rose-500 ${panel} ${index === active ? 'flex-[2.2] text-rose-800 dark:text-rose-200' : 'flex-1'}`}>
      <span className="text-sm font-semibold tracking-tight">{name}</span>
      <span id={`${id}-${index}`} hidden={index !== active} className="mt-1 text-xs">{['Cotton stock', 'Soy pigment', 'Grotesk'][index]}</span>
    </motion.button>)}
  </div>
}

export function BitsShuffleCards() {
  const [order, setOrder] = useState(['A', 'B', 'C'])
  const reduce = useReducedMotion()
  return <div className="w-full text-center">
    <div className="grid grid-cols-3 gap-2">
      {order.map((letter) => <motion.span layout={!reduce} key={letter} transition={{ type: 'spring', stiffness: 330, damping: 23 }} className={`grid min-h-18 place-items-center bg-[linear-gradient(135deg,transparent_45%,#fb718522_150%)] text-3xl font-bold tracking-tight ${panel} ${accent}`}>{letter}</motion.span>)}
    </div>
    <button className={`${control} mt-4`} onClick={() => setOrder(([first, ...rest]) => [...rest, first])}><Shuffle size={15} />Shuffle</button>
  </div>
}

export function BitsFocusFrame() {
  const [wide, setWide] = useState(false)
  const reduce = useReducedMotion()
  return <button aria-pressed={wide} aria-label="Toggle focus frame size" onClick={() => setWide(!wide)}
    className={`relative isolate grid aspect-[16/9] max-h-64 min-h-36 w-full place-items-center overflow-hidden ${focus} ${panel}`}>
    <img alt="" src="/images/macro-watch.jpg" className="absolute inset-0 size-full object-cover" />
    <motion.span aria-hidden="true" className="absolute rounded-lg border-2 border-white shadow-[0_0_0_100vmax_rgb(0_0_0/0.55)]"
      initial={false} animate={{ width: wide ? '75%' : '38%', height: wide ? '72%' : '50%' }} transition={{ duration: reduce ? 0 : 0.35 }} />
    <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-md bg-white text-zinc-950"><Maximize2 size={15} /></span>
  </button>
}

export function BitsDirectionalReveal() {
  const [direction, setDirection] = useState(1)
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion()
  function replay(next: number) { setDirection(next); setRun(run + 1) }
  return <div className="w-full">
    <div className="relative aspect-[16/9] max-h-64 min-h-32 overflow-hidden rounded-2xl bg-rose-100 dark:bg-rose-950">
      <motion.img key={run} src="/images/abstract-art.jpg" alt="Abstract artwork" className="size-full object-cover"
        initial={reduce ? false : { clipPath: direction === 1 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
        animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
    </div>
    <div className="mt-2 flex justify-between gap-1">
      <button className={control} onClick={() => replay(-1)}><ArrowLeft size={14} />From right</button>
      <button className={control} onClick={() => replay(1)}>From left<ArrowRight size={14} /></button>
    </div>
  </div>
}
