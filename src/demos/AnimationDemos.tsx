import { abstractArtwork, concreteFacade, alpineNight } from '../data/studioImages'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Shuffle, Swords, Zap } from 'lucide-react'

// 21. Staggered Animation
export const StaggeredAnimationDemo = React.memo(() => {
  const [key, setKey] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <motion.div
        key={key}
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
        className="grid grid-cols-3 gap-2 my-auto"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <motion.div
            key={n}
            variants={{
              hidden: { opacity: 0, y: 14, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="h-12 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-xs font-mono text-indigo-700 in-[html.dark]:text-indigo-300"
          >
            #{n}
          </motion.div>
        ))}
      </motion.div>
      <button
        onClick={() => setKey((k) => k + 1)}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Replay
      </button>
    </div>
  )
})

// 22. Spring Animation
export const SpringAnimationDemo = React.memo(() => {
  const [pos, setPos] = useState<'left' | 'right'>('left')
  const [bouncy, setBouncy] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex-1 flex items-center justify-center px-6">
        <motion.button
          onClick={() => setPos((p) => (p === 'left' ? 'right' : 'left'))}
          animate={{ x: pos === 'left' ? -55 : 55 }}
          transition={
            bouncy
              ? { type: 'spring', stiffness: 260, damping: 10, mass: 1 }
              : { type: 'spring', stiffness: 450, damping: 32 }
          }
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-zinc-950 font-bold text-xs shadow-lg shadow-emerald-500/30 cursor-pointer"
        >
          Spring
        </motion.button>
      </div>
      <div className="flex items-center justify-between">
        <button
          onClick={() => setBouncy((b) => !b)}
          className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
        >
          Mode: {bouncy ? 'Bouncy (damping:10)' : 'Snappy (damping:32)'}
        </button>
        <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">点击球体弹跳</span>
      </div>
    </div>
  )
})

// 23. Easing
export const EasingDemo = React.memo(() => {
  const [run, setRun] = useState(0)
  const curves = [
    { label: 'linear', ease: 'linear' as const, color: 'bg-zinc-400' },
    { label: 'easeIn', ease: [0.42, 0, 1, 1] as const, color: 'bg-rose-400' },
    { label: 'easeOut', ease: [0, 0, 0.2, 1] as const, color: 'bg-emerald-400' },
    { label: 'expoOut', ease: [0.16, 1, 0.3, 1] as const, color: 'bg-indigo-400' },
  ]
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-2.5 my-auto">
        {curves.map((c) => (
          <div key={c.label} className="flex items-center gap-2">
            <span className="w-14 text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">{c.label}</span>
            <div className="flex-1 h-4 rounded-full bg-zinc-100/80 in-[html.dark]:bg-white/5 relative overflow-hidden p-0.5">
              <motion.div
                key={`${c.label}-${run}`}
                initial={{ x: 0 }}
                animate={{ x: 135 }}
                transition={{ duration: 1.2, ease: c.ease }}
                className={`w-3 h-3 rounded-full ${c.color}`}
              />
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setRun((r) => r + 1)}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Race Again
      </button>
    </div>
  )
})

// 24. Fade In
export const FadeInDemo = React.memo(() => {
  const [key, setKey] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <motion.div
        key={key}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="m-auto px-5 py-4 rounded-2xl bg-gradient-to-br from-zinc-200 in-[html.dark]:from-zinc-800 to-zinc-50 in-[html.dark]:to-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-center"
      >
        <div className="text-sm font-semibold text-zinc-900 in-[html.dark]:text-zinc-100">Opacity 0 → 1</div>
        <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-0.5">Smooth 900ms Fade</div>
      </motion.div>
      <button
        onClick={() => setKey((k) => k + 1)}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Replay
      </button>
    </div>
  )
})

// 25. Slide In
export const SlideInDemo = React.memo(() => {
  const [dir, setDir] = useState<'left' | 'right' | 'top' | 'bottom'>('left')
  const [key, setKey] = useState(0)
  const offsets = {
    left: { x: -70, y: 0 },
    right: { x: 70, y: 0 },
    top: { x: 0, y: -50 },
    bottom: { x: 0, y: 50 },
  }
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between overflow-hidden">
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          key={`${dir}-${key}`}
          initial={{ ...offsets[dir], opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="px-4 py-2.5 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-700 in-[html.dark]:text-sky-300 text-xs font-semibold"
        >
          Slide from {dir.toUpperCase()}
        </motion.div>
      </div>
      <div className="flex items-center justify-center gap-1.5">
        {(['left', 'right', 'top', 'bottom'] as const).map((d) => (
          <button
            key={d}
            onClick={() => {
              setDir(d)
              setKey((k) => k + 1)
            }}
            className={`px-2 py-1 rounded text-[10px] font-mono uppercase cursor-pointer ${
              dir === d ? 'bg-sky-500 text-zinc-950 font-bold' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
            }`}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  )
})

// 26. Scale Animation
export const ScaleAnimationDemo = React.memo(() => {
  const [big, setBig] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center gap-3 p-4">
      <motion.button
        onClick={() => setBig((b) => !b)}
        animate={{ scale: big ? 1.25 : 0.85 }}
        whileTap={{ scale: 0.78 }}
        transition={{ type: 'spring', stiffness: 360, damping: 16 }}
        className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-violet-700 to-fuchsia-700 text-white font-bold text-xs shadow-lg shadow-fuchsia-500/30 cursor-pointer"
      >
        {big ? '1.25x' : '0.85x'}
      </motion.button>
      <span className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">点击切换缩放</span>
    </div>
  )
})

// 27. Morphing (matching 8-point cubic/line paths for smooth interpolation)
export const MorphingDemo = React.memo(() => {
  const shapes = [
    {
      name: 'Diamond',
      color: '#38bdf8',
      d: 'M 50 10 L 90 50 L 50 90 L 10 50 Z',
    },
    {
      name: 'Square',
      color: '#a855f7',
      d: 'M 18 18 L 82 18 L 82 82 L 18 82 Z',
    },
    {
      name: 'Hourglass',
      color: '#34d399',
      d: 'M 15 15 L 85 15 L 15 85 L 85 85 Z',
    },
    {
      name: 'Shard',
      color: '#fb7185',
      d: 'M 50 6 L 92 65 L 50 92 L 16 40 Z',
    },
  ]
  const [idx, setIdx] = useState(0)
  const s = shapes[idx]

  return (
    <div
      onClick={() => setIdx((i) => (i + 1) % shapes.length)}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center gap-2 cursor-pointer"
    >
      <svg viewBox="0 0 100 100" className="w-28 h-28">
        <motion.path
          d={s.d}
          fill={s.color}
          animate={{ d: s.d, fill: s.color }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        />
      </svg>
      <span className="text-[11px] font-mono text-zinc-700 in-[html.dark]:text-zinc-300">
        Shape: {s.name} · 点击变形
      </span>
    </div>
  )
})

// 28. Shared Element Transition
export const SharedElementDemo = React.memo(() => {
  const [selected, setSelected] = useState<number | null>(null)
  const cards = [
    { id: 1, title: 'Alpine', img: alpineNight },
    { id: 2, title: 'Facade', img: concreteFacade },
    { id: 3, title: 'Prism', img: abstractArtwork },
  ]

  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="grid grid-cols-3 gap-2 w-full">
        {cards.map((c) => (
          <motion.button
            key={c.id}
            layoutId={`shared-card-${c.id}`}
            onClick={() => setSelected(c.id)}
            className="relative h-24 rounded-xl overflow-hidden p-2 text-left flex items-end text-white font-bold text-xs cursor-pointer border border-zinc-200 in-[html.dark]:border-white/15"
          >
            <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="relative z-10">{c.title}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm p-3 flex items-center justify-center z-20"
          >
            {cards
              .filter((c) => c.id === selected)
              .map((c) => (
                <motion.div
                  key={c.id}
                  layoutId={`shared-card-${c.id}`}
                  className="relative w-full h-full rounded-xl overflow-hidden p-4 flex flex-col justify-between text-white cursor-pointer border border-zinc-300 in-[html.dark]:border-white/20"
                >
                  <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />
                  <div className="relative z-10 flex justify-between items-center">
                    <span className="font-bold text-base">{c.title} Detail</span>
                    <span className="text-[10px] bg-black/50 px-2 py-0.5 rounded-full border border-white/20">
                      点击关闭
                    </span>
                  </div>
                  <p className="relative z-10 text-xs text-zinc-100">
                    Seamless layoutId transition from photo thumbnail to expanded detail view.
                  </p>
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})

// 29. FLIP Animation
export const FlipAnimationDemo = React.memo(() => {
  const [items, setItems] = useState([
    { id: 'A', color: 'bg-indigo-500' },
    { id: 'B', color: 'bg-pink-500' },
    { id: 'C', color: 'bg-emerald-500' },
    { id: 'D', color: 'bg-amber-500' },
    { id: 'E', color: 'bg-cyan-500' },
    { id: 'F', color: 'bg-violet-500' },
  ])

  const shuffle = () => {
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5))
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-3 gap-2 my-auto">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            transition={{ type: 'spring', stiffness: 350, damping: 24 }}
            className={`h-12 rounded-xl ${item.color} flex items-center justify-center font-bold text-zinc-900 in-[html.dark]:text-zinc-100 text-sm shadow`}
          >
            {item.id}
          </motion.div>
        ))}
      </div>
      <button
        onClick={shuffle}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <Shuffle className="w-3 h-3" /> Shuffle FLIP
      </button>
    </div>
  )
})

// 30. Overshoot
export const OvershootDemo = React.memo(() => {
  const [run, setRun] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex-1 flex items-center relative px-3">
        <div className="w-full h-1.5 bg-zinc-100 in-[html.dark]:bg-zinc-800 rounded-full relative">
          {/* Target marker at 75% */}
          <div className="absolute left-[75%] -top-3 bottom-[-12px] w-0.5 bg-emerald-400/70">
            <span className="absolute -top-4 -translate-x-1/2 text-[9px] font-mono text-emerald-700 in-[html.dark]:text-emerald-400">
              TARGET
            </span>
          </div>
          <motion.div
            key={run}
            initial={{ x: 0 }}
            animate={{ x: 165 }}
            transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-6 h-6 -mt-[9px] rounded-full bg-amber-400 shadow-lg shadow-amber-400/40"
          />
        </div>
      </div>
      <button
        onClick={() => setRun((r) => r + 1)}
        className="self-end flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Replay Overshoot
      </button>
    </div>
  )
})

// 31. Hitstop
export const HitstopDemo = React.memo(() => {
  const [phase, setPhase] = useState<'idle' | 'freeze' | 'launch'>('idle')

  const triggerHit = () => {
    if (phase !== 'idle') return
    setPhase('freeze')
    setTimeout(() => {
      setPhase('launch')
      setTimeout(() => setPhase('idle'), 550)
    }, 110) // 110ms dramatic freeze frame
  }

  return (
    <div
      className={`h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between transition-transform duration-75 ${
        phase === 'freeze' ? 'translate-x-1 -translate-y-0.5 bg-rose-50 in-[html.dark]:bg-rose-950/40' : ''
      }`}
    >
      <div className="flex-1 flex items-center justify-center gap-3 relative">
        {/* Striker */}
        <motion.div
          animate={
            phase === 'idle'
              ? { x: -30 }
              : phase === 'freeze'
                ? { x: 8, scale: 1.15 }
                : { x: 0, scale: 1 }
          }
          transition={{ duration: phase === 'freeze' ? 0.04 : 0.25 }}
          className="w-11 h-11 rounded-xl bg-cyan-400 text-zinc-950 font-black text-xs flex items-center justify-center"
        >
          ATK
        </motion.div>

        {/* Hitspark */}
        {phase === 'freeze' && (
          <div className="px-2 py-0.5 rounded bg-yellow-300 text-black font-black text-[10px] tracking-wider animate-pulse">
            HITSTOP!
          </div>
        )}

        {/* Target */}
        <motion.div
          animate={
            phase === 'idle'
              ? { x: 20, rotate: 0 }
              : phase === 'freeze'
                ? { x: 20, scale: 0.9 }
                : { x: 75, rotate: 24, opacity: 0.4 }
          }
          transition={{ duration: phase === 'freeze' ? 0 : 0.35 }}
          className="w-11 h-11 rounded-xl bg-rose-600 text-white font-black text-xs flex items-center justify-center"
        >
          HP
        </motion.div>
      </div>

      <button
        onClick={triggerHit}
        className="self-center flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs cursor-pointer"
      >
        <Swords className="w-3.5 h-3.5" /> Strike (110ms Freeze)
      </button>
    </div>
  )
})

// 32. Impact Frame
export const ImpactFrameDemo = React.memo(() => {
  const [flash, setFlash] = useState<0 | 1 | 2>(0)

  const triggerImpact = () => {
    if (flash !== 0) return
    setFlash(1) // High-contrast inverted manga frame
    setTimeout(() => {
      setFlash(2) // Secondary contrast frame
      setTimeout(() => setFlash(0), 90)
    }, 80)
  }

  return (
    <div
      className={`relative h-full w-full p-3 flex flex-col justify-between overflow-hidden ${
        flash === 1 ? 'bg-white text-black' : flash === 2 ? 'bg-zinc-50 in-[html.dark]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 invert' : 'bg-zinc-50 in-[html.dark]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100'
      }`}
    >
      {flash !== 0 && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, transparent 0deg 8deg, currentColor 8deg 11deg)',
            opacity: 0.25,
          }}
        />
      )}
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div
          className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-black text-sm ${
            flash !== 0 ? 'scale-125 border-current' : 'border-amber-400 text-amber-700 in-[html.dark]:text-amber-300'
          }`}
        >
          {flash !== 0 ? 'BAM!' : 'READY'}
        </div>
      </div>
      <button
        onClick={triggerImpact}
        className="relative z-10 self-center flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs cursor-pointer"
      >
        <Zap className="w-3.5 h-3.5" /> Trigger Impact Frame
      </button>
    </div>
  )
})
