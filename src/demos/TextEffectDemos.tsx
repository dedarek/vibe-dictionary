import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

// 53. Kinetic Typography
export const KineticTypographyDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center overflow-hidden select-none gap-1">
      <motion.div
        animate={{ x: [-14, 14, -14], skewX: [-8, 8, -8] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="text-2xl font-black tracking-tighter text-zinc-900 in-[html.dark]:text-zinc-100"
      >
        MOTION IS
      </motion.div>
      <motion.div
        animate={{ scaleX: [1, 1.25, 1], letterSpacing: ['0.02em', '0.18em', '0.02em'] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="text-xl font-black text-indigo-700 in-[html.dark]:text-indigo-400"
      >
        MEANING
      </motion.div>
    </div>
  )
})

// 54. Typewriter Effect
export const TypewriterDemo = React.memo(() => {
  const words = ['Vibe Coding...', 'React Motion...', 'Pure Craft.']
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const delay = deleting ? 45 : charIdx === current.length ? 1100 : 85
    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1)
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true)
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1)
      } else {
        setDeleting(false)
        setWordIdx((w) => (w + 1) % words.length)
      }
    }, delay)
    return () => clearTimeout(t)
  }, [charIdx, deleting, wordIdx])

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center p-4">
      <div className="font-mono text-lg font-bold text-emerald-700 in-[html.dark]:text-emerald-400">
        {words[wordIdx].slice(0, charIdx)}
        <span className="inline-block w-2 h-5 bg-emerald-400 ml-1 align-middle animate-pulse" />
      </div>
    </div>
  )
})

// 55. Text Scramble
export const TextScrambleDemo = React.memo(() => {
  const target = 'SYSTEM_READY'
  const chars = '!<>-_\\/[]{}—=+*^?#'
  const [display, setDisplay] = useState(target)

  const scramble = () => {
    let frame = 0
    const interval = setInterval(() => {
      frame++
      setDisplay(
        target
          .split('')
          .map((ch, i) => (i < frame / 2 ? ch : chars[Math.floor(Math.random() * chars.length)]))
          .join('')
      )
      if (frame >= target.length * 2) {
        clearInterval(interval)
        setDisplay(target)
      }
    }, 35)
  }

  return (
    <div
      onMouseEnter={scramble}
      onClick={scramble}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center gap-2 cursor-pointer"
    >
      <div className="font-mono text-xl font-bold tracking-wider text-cyan-700 in-[html.dark]:text-cyan-300">{display}</div>
      <span className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">悬停或点击解密</span>
    </div>
  )
})

// 56. Gradient Text
export const GradientTextDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center p-4">
      <motion.div
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        className="text-3xl font-black tracking-tight bg-clip-text text-transparent [--g1:var(--color-indigo-700)] [--g2:var(--color-pink-700)] [--g3:var(--color-amber-700)] [--g4:var(--color-emerald-700)] in-[html.dark]:[--g1:var(--color-indigo-400)] in-[html.dark]:[--g2:var(--color-pink-400)] in-[html.dark]:[--g3:var(--color-amber-400)] in-[html.dark]:[--g4:var(--color-emerald-400)]"
        style={{
          backgroundImage: 'linear-gradient(90deg, var(--g1), var(--g2), var(--g3), var(--g4), var(--g1))',
          backgroundSize: '200% 200%',
        }}
      >
        Liquid Color
      </motion.div>
    </div>
  )
})

// 57. Text Reveal
export const TextRevealDemo = React.memo(() => {
  const [key, setKey] = useState(0)
  const lines = ['Crafted With', 'Masked Motion']
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between">
      <div key={key} className="my-auto space-y-1 text-center">
        {lines.map((line, i) => (
          <div key={line} className="overflow-hidden">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.65, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl font-black text-zinc-900 in-[html.dark]:text-zinc-100 tracking-tight"
            >
              {line}
            </motion.div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setKey((k) => k + 1)}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Replay
      </button>
    </div>
  )
})

// 58. Text Marquee
export const TextMarqueeDemo = React.memo(() => {
  const [paused, setPaused] = useState(false)
  const text = 'DESIGN SYSTEMS • MICRO-INTERACTIONS • REACT MOTION • VIBE CODING • '
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center gap-3 overflow-hidden"
    >
      <div className="w-full overflow-hidden border-y border-zinc-200 in-[html.dark]:border-white/10 py-3 bg-zinc-100/80 in-[html.dark]:bg-white/[0.02]">
        <div
          className="flex whitespace-nowrap animate-marquee text-sm font-black tracking-widest text-indigo-700 in-[html.dark]:text-indigo-300"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
      <span className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">{paused ? '已暂停 (Hovered)' : '悬停可暂停滚动'}</span>
    </div>
  )
})

// 59. Count-up Animation
export const CountUpDemo = React.memo(() => {
  const [val, setVal] = useState(0)
  const [run, setRun] = useState(0)
  const target = 98420

  useEffect(() => {
    const start = performance.now()
    const duration = 1100
    let raf: number
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setVal(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run])

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between items-center">
      <div className="my-auto text-center">
        <div className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400 uppercase tracking-widest">Active Users</div>
        <div className="text-3xl font-black font-mono tabular-nums text-zinc-900 in-[html.dark]:text-zinc-100 mt-1">
          {val.toLocaleString()}
        </div>
      </div>
      <button
        onClick={() => setRun((r) => r + 1)}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Count Again
      </button>
    </div>
  )
})

// 60. Variable Font Animation
export const VariableFontDemo = React.memo(() => {
  const [wght, setWght] = useState(700)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="my-auto text-center">
        <div
          className="text-3xl text-zinc-900 in-[html.dark]:text-zinc-100 transition-all duration-150"
          style={{
            fontFamily: "'Roboto Flex', 'Inter', sans-serif",
            fontVariationSettings: `"wght" ${wght}`,
            fontWeight: wght,
          }}
        >
          Variable
        </div>
        <div className="text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300 mt-1">wght: {wght}</div>
      </div>
      <input
        type="range"
        min={100}
        max={900}
        step={10}
        value={wght}
        onChange={(e) => setWght(Number(e.target.value))}
        className="w-full accent-indigo-400 h-1 cursor-pointer"
      />
    </div>
  )
})

// 61. Text Stroke
export const TextStrokeDemo = React.memo(() => {
  const [filled, setFilled] = useState(false)
  return (
    <div
      onMouseEnter={() => setFilled(true)}
      onMouseLeave={() => setFilled(false)}
      onClick={() => setFilled((f) => !f)}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center gap-2 cursor-pointer select-none"
    >
      <div
        className="text-4xl font-black tracking-tight transition-all duration-300 [--outline-ink:var(--color-pink-700)] in-[html.dark]:[--outline-ink:var(--color-pink-400)]"
        style={{
          WebkitTextStroke: '2px var(--outline-ink)',
          color: filled ? 'var(--outline-ink)' : 'transparent',
        }}
      >
        OUTLINE
      </div>
      <span className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">悬停或点击填充描边</span>
    </div>
  )
})

// 62. Glitch Effect
export const GlitchEffectDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 flex items-center justify-center overflow-hidden select-none">
      <div className="relative text-2xl font-black font-mono tracking-widest text-zinc-900 in-[html.dark]:text-zinc-100">
        <span className="relative z-10">CYBER_ERR</span>
        <span
          className="absolute inset-0 text-cyan-700 in-[html.dark]:text-cyan-400 animate-glitch-top pointer-events-none"
          style={{ clipPath: 'inset(0 0 52% 0)' }}
        >
          CYBER_ERR
        </span>
        <span
          className="absolute inset-0 text-rose-500 animate-glitch-bottom pointer-events-none"
          style={{ clipPath: 'inset(48% 0 0 0)' }}
        >
          CYBER_ERR
        </span>
      </div>
    </div>
  )
})
