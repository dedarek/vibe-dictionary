import React, { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, Rocket } from 'lucide-react'

// 43. Parallax Scrolling
export const ParallaxScrollingDemo = React.memo(() => {
  const [scrollTop, setScrollTop] = useState(0)
  return (
    <div
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      className="h-full w-full bg-zinc-50 in-[html.dark]:bg-zinc-950 overflow-y-auto mini-scroll relative"
    >
      <div className="h-[460px] relative overflow-hidden p-4">
        {/* Background slow photo layer (0.25x) */}
        <div
          className="absolute inset-x-0 -top-6 h-56 overflow-hidden opacity-85"
          style={{ transform: `translateY(${scrollTop * 0.65}px)` }}
        >
          <img src="/images/mountain-aurora.jpg" alt="Alpine parallax" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-50 in-[html.dark]:to-zinc-950" />
        </div>

        {/* Midground (0.5x) */}
        <div
          className="relative z-10 mt-20 mx-6 h-16 rounded-xl bg-black/45 border border-cyan-300/35 backdrop-blur-md flex items-center justify-center text-xs font-semibold text-cyan-100"
          style={{ transform: `translateY(${scrollTop * 0.35}px)` }}
        >
          Midground (0.5x speed)
        </div>

        {/* Foreground normal (1.0x) */}
        <div className="relative z-20 mt-16 p-3 rounded-xl bg-white/90 in-[html.dark]:bg-zinc-900/90 border border-zinc-200 in-[html.dark]:border-zinc-800 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 text-center shadow-sm">
          Foreground (1.0x speed) — 框内上下滚动
        </div>
        <div className="relative z-20 mt-20 p-3 rounded-xl bg-white/90 in-[html.dark]:bg-zinc-900/90 border border-zinc-200 in-[html.dark]:border-zinc-800 text-xs text-zinc-800 in-[html.dark]:text-zinc-200 text-center">
          Depth Achieved!
        </div>
      </div>
    </div>
  )
})

// 44. Scroll Reveal
export const ScrollRevealDemo = React.memo(() => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<Record<number, boolean>>({ 0: true })
  const [resetKey, setResetKey] = useState(0)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-idx'))
          if (entry.isIntersecting) {
            setVisible((v) => ({ ...v, [idx]: true }))
          }
        })
      },
      { root, threshold: 0.35 }
    )
    root.querySelectorAll('[data-idx]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [resetKey])

  const reset = () => {
    setVisible({ 0: true })
    if (containerRef.current) containerRef.current.scrollTop = 0
    setResetKey((k) => k + 1)
  }

  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100">
      <div ref={containerRef} className="h-full w-full overflow-y-auto mini-scroll p-3 space-y-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={`${resetKey}-${i}`}
            data-idx={i}
            className={`p-3 rounded-xl border transition-all duration-500 ${
              visible[i]
                ? 'opacity-100 translate-y-0 bg-emerald-500/15 border-emerald-400/35'
                : 'opacity-0 translate-y-5 bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/5'
            }`}
          >
            <div className="text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100">Reveal Block #{i + 1}</div>
            <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">
              {i === 0 ? '向下滚动触发后续元素入场' : 'Entered viewport via IntersectionObserver'}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={reset}
        className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/70 border border-white/15 text-[10px] text-zinc-200 flex items-center gap-1 cursor-pointer"
      >
        <RotateCcw className="w-2.5 h-2.5" /> Reset
      </button>
    </div>
  )
})

// 45. Scroll Snap
export const ScrollSnapDemo = React.memo(() => {
  const [active, setActive] = useState(0)
  const slides = [
    { title: '01 · Alpine Night', img: '/images/mountain-aurora.jpg' },
    { title: '02 · Shinjuku Neon', img: '/images/city-neon.jpg' },
    { title: '03 · Brutal Concrete', img: '/images/architecture.jpg' },
    { title: '04 · Prism Glass', img: '/images/abstract-art.jpg' },
  ]
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100">
      <div
        onScroll={(e) => {
          const idx = Math.round(e.currentTarget.scrollTop / e.currentTarget.clientHeight)
          setActive(idx)
        }}
        className="h-full w-full overflow-y-auto snap-y snap-mandatory mini-scroll"
      >
        {slides.map((s, i) => (
          <div
            key={s.title}
            className="relative h-full w-full snap-start flex flex-col items-start justify-end p-4 overflow-hidden"
          >
            <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="relative z-10 text-sm font-bold text-white">{s.title}</div>
            <div className="relative z-10 text-[11px] text-zinc-200 mt-0.5">
              {i < slides.length - 1 ? '滚动自动吸附下一屏 ↓' : '已到最后一屏 ↑'}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 pointer-events-none">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`w-1.5 rounded-full transition-all ${active === i ? 'h-4 bg-white' : 'h-1.5 bg-zinc-200/80 in-[html.dark]:bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  )
})

// 46. Scroll-driven Animation
export const ScrollDrivenDemo = React.memo(() => {
  const [progress, setProgress] = useState(0)
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget
        const max = el.scrollHeight - el.clientHeight
        setProgress(max > 0 ? el.scrollTop / max : 0)
      }}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-y-auto mini-scroll relative"
    >
      <div className="h-[460px] relative">
        <div className="sticky top-0 h-[224px] flex flex-col items-center justify-center pointer-events-none">
          <div
            className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center font-mono font-bold text-xs text-zinc-950 shadow-lg"
            style={{
              transform: `rotate(${progress * 360}deg) scale(${0.75 + progress * 0.55})`,
            }}
          >
            {Math.round(progress * 100)}%
          </div>
          <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-3">框内滚动实时驱动旋转与缩放</span>
        </div>
      </div>
    </div>
  )
})

// 47. Sticky Scroll
export const StickyScrollDemo = React.memo(() => {
  const sections = [
    { title: 'Chapter 1 · Design', color: 'bg-indigo-50 in-[html.dark]:bg-indigo-950/90 text-indigo-700 in-[html.dark]:text-indigo-300' },
    { title: 'Chapter 2 · Motion', color: 'bg-emerald-50 in-[html.dark]:bg-emerald-950/90 text-emerald-700 in-[html.dark]:text-emerald-300' },
    { title: 'Chapter 3 · Polish', color: 'bg-rose-50 in-[html.dark]:bg-rose-950/90 text-rose-700 in-[html.dark]:text-rose-300' },
  ]
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-y-auto mini-scroll">
      {sections.map((s) => (
        <div key={s.title}>
          <div
            className={`sticky top-0 z-10 px-3 py-2 text-xs font-bold border-b border-zinc-200 in-[html.dark]:border-white/10 backdrop-blur ${s.color}`}
          >
            {s.title}
          </div>
          <div className="p-3 space-y-2 text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">
            <p>Sticky header remains pinned at top: 0 while content scrolls beneath.</p>
            <p>Scroll down to see the next chapter replace the sticky header.</p>
            <div className="h-14 rounded-lg bg-zinc-100/80 in-[html.dark]:bg-white/5 border border-zinc-200 in-[html.dark]:border-white/5" />
          </div>
        </div>
      ))}
    </div>
  )
})

// 48. Horizontal Scroll
export const HorizontalScrollDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const scrollBy = (dx: number) => ref.current?.scrollBy({ left: dx, behavior: 'smooth' })
  const items = [
    { label: '01 Neon', img: '/images/city-neon.jpg' },
    { label: '02 Alpine', img: '/images/mountain-aurora.jpg' },
    { label: '03 Facade', img: '/images/architecture.jpg' },
    { label: '04 Watch', img: '/images/macro-watch.jpg' },
    { label: '05 Prism', img: '/images/abstract-art.jpg' },
  ]

  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col justify-center p-3 gap-2">
      <div ref={ref} className="flex gap-2.5 overflow-x-auto mini-scroll pb-2 snap-x">
        {items.map((item) => (
          <div
            key={item.label}
            className="relative shrink-0 w-32 h-28 rounded-xl overflow-hidden border border-zinc-200 in-[html.dark]:border-white/15 p-2.5 flex items-end snap-start"
          >
            <img src={item.img} alt={item.label} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="relative z-10 text-xs font-bold text-white">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-1.5">
        <button
          onClick={() => scrollBy(-140)}
          className="p-1 rounded bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/20 text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => scrollBy(140)}
          className="p-1 rounded bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/20 text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
})

// 49. Scroll Progress
export const ScrollProgressDemo = React.memo(() => {
  const [pct, setPct] = useState(0)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col">
      <div className="h-1 w-full bg-zinc-100 in-[html.dark]:bg-zinc-800 shrink-0">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-400 transition-[width] duration-75"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="px-3 py-1.5 border-b border-zinc-200 in-[html.dark]:border-white/10 flex justify-between items-center text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        <span>READING PROGRESS</span>
        <span className="text-indigo-700 in-[html.dark]:text-indigo-300 font-bold">{Math.round(pct)}%</span>
      </div>
      <div
        onScroll={(e) => {
          const el = e.currentTarget
          const max = el.scrollHeight - el.clientHeight
          setPct(max > 0 ? (el.scrollTop / max) * 100 : 0)
        }}
        className="flex-1 overflow-y-auto mini-scroll p-3 space-y-3 text-xs text-zinc-600 in-[html.dark]:text-zinc-400 leading-relaxed"
      >
        <p className="text-zinc-800 in-[html.dark]:text-zinc-200 font-semibold">Scroll this mini article ↓</p>
        <p>Progress bars give readers immediate spatial orientation inside long-form content.</p>
        <p>As you scroll down, the top bar fills proportionally from 0% to 100%.</p>
        <p>Great for documentation, tutorials, and editorial essays.</p>
        <p className="text-emerald-700 in-[html.dark]:text-emerald-400 font-medium">You reached the end (100%)!</p>
      </div>
    </div>
  )
})

// 50. Scroll Scrubbing
export const ScrollScrubbingDemo = React.memo(() => {
  const [p, setP] = useState(0)
  const frame = Math.round(p * 60)
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget
        const max = el.scrollHeight - el.clientHeight
        setP(max > 0 ? el.scrollTop / max : 0)
      }}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-y-auto mini-scroll relative"
    >
      <div className="h-[460px] relative">
        <div className="sticky top-0 h-[224px] p-3 flex flex-col justify-between pointer-events-none">
          <div className="flex justify-between text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
            <span>TIMELINE SCRUB</span>
            <span className="text-cyan-700 in-[html.dark]:text-cyan-300">FRAME {String(frame).padStart(2, '0')} / 60</span>
          </div>
          <div className="relative h-24 flex items-center">
            <div className="w-full h-0.5 bg-zinc-100 in-[html.dark]:bg-zinc-800" />
            <div
              className="absolute left-4 flex items-center gap-1 text-cyan-700 in-[html.dark]:text-cyan-400"
              style={{
                transform: `translateX(${p * 185}px) translateY(${-Math.sin(p * Math.PI) * 32}px) rotate(${
                  p * 25
                }deg)`,
              }}
            >
              <Rocket className="w-6 h-6" />
            </div>
          </div>
          <div className="text-[10px] text-center text-zinc-600 in-[html.dark]:text-zinc-400">上下滚动搓擦火箭轨迹</div>
        </div>
      </div>
    </div>
  )
})

// 51. Scrollytelling
export const ScrollytellingDemo = React.memo(() => {
  const [step, setStep] = useState(0)
  const visuals = [
    { label: '01 · Spark', bg: 'bg-indigo-500/20 border-indigo-400/40 text-indigo-700 in-[html.dark]:text-indigo-300' },
    { label: '02 · Build', bg: 'bg-amber-500/20 border-amber-400/40 text-amber-700 in-[html.dark]:text-amber-300' },
    { label: '03 · Launch', bg: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-700 in-[html.dark]:text-emerald-300' },
  ]
  return (
    <div
      onScroll={(e) => {
        const el = e.currentTarget
        const ratio = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)
        setStep(ratio < 0.33 ? 0 : ratio < 0.66 ? 1 : 2)
      }}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-y-auto mini-scroll relative"
    >
      <div className="grid grid-cols-2 min-h-[420px]">
        <div className="sticky top-0 h-[224px] p-3 flex items-center justify-center">
          <div
            className={`w-full h-32 rounded-xl border flex items-center justify-center text-xs font-bold transition-all duration-300 ${visuals[step].bg}`}
          >
            {visuals[step].label}
          </div>
        </div>
        <div className="p-3 space-y-16 text-[11px] text-zinc-700 in-[html.dark]:text-zinc-300">
          <div className="pt-4">
            <div className="font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Act I</div>
            <p className="text-zinc-600 in-[html.dark]:text-zinc-400 mt-0.5">Idea ignites as you begin scrolling.</p>
          </div>
          <div>
            <div className="font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Act II</div>
            <p className="text-zinc-600 in-[html.dark]:text-zinc-400 mt-0.5">Sticky stage adapts to the story.</p>
          </div>
          <div className="pb-12">
            <div className="font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Act III</div>
            <p className="text-zinc-600 in-[html.dark]:text-zinc-400 mt-0.5">Climax & launch achieved.</p>
          </div>
        </div>
      </div>
    </div>
  )
})

// 52. Infinite Scroll
export const InfiniteScrollDemo = React.memo(() => {
  const [count, setCount] = useState(6)
  const [loading, setLoading] = useState(false)

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    if (!loading && el.scrollTop + el.clientHeight >= el.scrollHeight - 16 && count < 30) {
      setLoading(true)
      setTimeout(() => {
        setCount((c) => c + 4)
        setLoading(false)
      }, 450)
    }
  }

  return (
    <div onScroll={handleScroll} className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-y-auto mini-scroll p-3 space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="px-3 py-2 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 flex justify-between items-center text-xs"
        >
          <span className="text-zinc-800 in-[html.dark]:text-zinc-200 font-medium">Feed Item #{i + 1}</span>
          <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">AUTO</span>
        </div>
      ))}
      <div className="py-2 text-center text-[11px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">
        {loading ? 'Loading more...' : count >= 30 ? 'All 30 items loaded' : '↓ Scroll to load more'}
      </div>
    </div>
  )
})
