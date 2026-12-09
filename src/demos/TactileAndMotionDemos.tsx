import { watchPhoto } from '../data/studioImages'
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, ArrowUpDown, Sparkles } from 'lucide-react'

// 86. Touch Slop · 触摸容差
export const TouchSlopDemo = React.memo(() => {
  const [status, setStatus] = useState<'idle' | 'tap' | 'drag'>('idle')
  const [dist, setDist] = useState(0)
  const startRef = useRef<{ x: number; y: number } | null>(null)
  const SLOP = 12

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-between select-none">
      <div className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        Deadzone: {SLOP}px · Dist: {dist.toFixed(0)}px
      </div>
      <div className="relative w-24 h-24 rounded-full border border-dashed border-amber-400/50 flex items-center justify-center">
        <div
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            startRef.current = { x: e.clientX, y: e.clientY }
            setDist(0)
            setStatus('idle')
          }}
          onPointerMove={(e) => {
            if (!startRef.current) return
            const d = Math.hypot(e.clientX - startRef.current.x, e.clientY - startRef.current.y)
            setDist(d)
            if (d > SLOP) setStatus('drag')
          }}
          onPointerUp={() => {
            if (startRef.current && dist <= SLOP) setStatus('tap')
            startRef.current = null
          }}
          className={`w-12 h-12 rounded-xl flex items-center justify-center text-[11px] font-bold cursor-grab active:cursor-grabbing transition-colors ${
            status === 'drag'
              ? 'bg-emerald-500 text-zinc-950'
              : status === 'tap'
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-100 in-[html.dark]:bg-zinc-800 text-zinc-800 in-[html.dark]:text-zinc-200 border border-zinc-200 in-[html.dark]:border-white/15'
          }`}
        >
          {status === 'drag' ? 'DRAG' : status === 'tap' ? 'TAP!' : 'HOLD'}
        </div>
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">
        {status === 'drag' ? '超出 12px 容差 → 判定拖拽' : '12px 内微抖松手 → 仍判定轻点'}
      </span>
    </div>
  )
})

// 87. Hysteresis · 滞回机制
export const HysteresisDemo = React.memo(() => {
  const [val, setVal] = useState(50)
  const [active, setActive] = useState(false)

  const handleChange = (next: number) => {
    setVal(next)
    if (!active && next >= 65) setActive(true)
    else if (active && next <= 35) setActive(false)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-zinc-600 in-[html.dark]:text-zinc-400">Value: {val}%</span>
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
            active ? 'bg-emerald-500/20 text-emerald-700 in-[html.dark]:text-emerald-300 border border-emerald-400/40' : 'bg-zinc-100 in-[html.dark]:bg-zinc-800 text-zinc-600 in-[html.dark]:text-zinc-400'
          }`}
        >
          {active ? 'ON (≤35% 才关)' : 'OFF (≥65% 才开)'}
        </span>
      </div>
      <div className="space-y-2">
        <div className="relative h-2 bg-zinc-100 in-[html.dark]:bg-zinc-800 rounded-full overflow-hidden">
          <div className="absolute left-[35%] right-[35%] inset-y-0 bg-amber-400/25" />
          <div className="h-full bg-indigo-500" style={{ width: `${val}%` }} />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => handleChange(Number(e.target.value))}
          className="w-full accent-indigo-400 cursor-pointer"
        />
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 text-center">35%–65% 为滞回死区，防止边界抖动闪烁</span>
    </div>
  )
})

// 88. Input Buffering · 输入缓冲
export const InputBufferingDemo = React.memo(() => {
  const [phase, setPhase] = useState<'falling' | 'grounded' | 'jumped'>('falling')
  const [buffered, setBuffered] = useState(false)
  const timerRef = useRef<number | null>(null)

  const startDrop = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setPhase('falling')
    setBuffered(false)
  }

  useEffect(() => {
    if (phase !== 'falling') return
    timerRef.current = window.setTimeout(() => {
      if (buffered) {
        setPhase('jumped')
      } else {
        setPhase('grounded')
      }
    }, 1100)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [phase, buffered])

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] font-mono">
        <span className={buffered ? 'text-amber-700 in-[html.dark]:text-amber-300' : 'text-zinc-600 in-[html.dark]:text-zinc-400'}>
          {phase === 'jumped'
            ? 'Buffered Jump Executed! ✨'
            : buffered
              ? 'INPUT BUFFERED (Queued!)'
              : phase === 'grounded'
                ? 'Landed without buffer'
                : 'Falling... press Jump early!'}
        </span>
      </div>
      <div className="relative h-24 border-b-2 border-emerald-500/60 overflow-hidden flex justify-center">
        <motion.div
          animate={{
            y: phase === 'falling' ? [10, 68] : phase === 'jumped' ? 12 : 70,
          }}
          transition={{ duration: phase === 'falling' ? 1.1 : 0.25, ease: 'easeIn' }}
          className={`w-7 h-7 rounded-lg ${buffered ? 'bg-amber-400' : 'bg-cyan-400'}`}
        />
      </div>
      <div className="flex gap-2 justify-center">
        <button onClick={startDrop} className="px-3 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer">
          Drop
        </button>
        <button
          onClick={() => {
            if (phase === 'falling') setBuffered(true)
            else if (phase === 'grounded') setPhase('jumped')
          }}
          className="px-3 py-1 rounded-lg bg-amber-400 text-zinc-950 font-bold text-[11px] cursor-pointer"
        >
          Buffer Jump
        </button>
      </div>
    </div>
  )
})

// 89. Gesture Disambiguation · 手势消歧
export const GestureDisambiguationDemo = React.memo(() => {
  const [axis, setAxis] = useState<'none' | 'x' | 'y'>('none')
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const startRef = useRef<{ x: number; y: number } | null>(null)

  return (
    <div
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        startRef.current = { x: e.clientX, y: e.clientY }
        setAxis('none')
        setOffset({ x: 0, y: 0 })
      }}
      onPointerMove={(e) => {
        if (!startRef.current) return
        const dx = e.clientX - startRef.current.x
        const dy = e.clientY - startRef.current.y
        let locked = axis
        if (locked === 'none' && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
          locked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y'
          setAxis(locked)
        }
        if (locked === 'x') setOffset({ x: Math.max(-55, Math.min(55, dx)), y: 0 })
        if (locked === 'y') setOffset({ x: 0, y: Math.max(-35, Math.min(35, dy)) })
      }}
      onPointerUp={() => {
        startRef.current = null
        setOffset({ x: 0, y: 0 })
      }}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-between select-none touch-none"
    >
      <span className="text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">
        Locked Axis: {axis === 'none' ? 'AUTO' : axis.toUpperCase()}
      </span>
      <div
        className="px-4 py-2.5 rounded-xl bg-indigo-500/25 border border-indigo-400/50 text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-grab transition-transform duration-75"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      >
        斜向拖动测试锁定
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">单次手势只锁水平或垂直轴</span>
    </div>
  )
})

// 90. Pointer Capture · 指针捕获
export const PointerCaptureDemo = React.memo(() => {
  const [val, setVal] = useState(50)
  const [captured, setCaptured] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect) return
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    setVal(Math.round(pct))
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between select-none">
      <div className="flex justify-between text-[10px] font-mono">
        <span className={captured ? 'text-emerald-700 in-[html.dark]:text-emerald-400' : 'text-zinc-600 in-[html.dark]:text-zinc-400'}>
          {captured ? 'POINTER CAPTURED ✓' : 'Hold knob & drag outside'}
        </span>
        <span className="text-zinc-900 in-[html.dark]:text-zinc-100 font-bold">{val}%</span>
      </div>
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setCaptured(true)
          updateFromClientX(e.clientX)
        }}
        onPointerMove={(e) => {
          if (captured) updateFromClientX(e.clientX)
        }}
        onPointerUp={() => setCaptured(false)}
        className="relative h-6 flex items-center cursor-ew-resize touch-none"
      >
        <div className="w-full h-2 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 overflow-hidden">
          <div className="h-full bg-cyan-400" style={{ width: `${val}%` }} />
        </div>
        <div
          className="absolute w-5 h-5 -ml-2.5 rounded-full bg-white shadow-lg border-2 border-cyan-400"
          style={{ left: `${val}%` }}
        />
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 text-center">拖出卡片边界外仍保持连续控制</span>
    </div>
  )
})

// 91. Pointer Cancellation · 指针取消
export const PointerCancellationDemo = React.memo(() => {
  const [pressed, setPressed] = useState(false)
  const [inside, setInside] = useState(true)
  const [log, setLog] = useState('按下后移出按钮再松手可取消')

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-center gap-3 select-none">
      <button
        onPointerDown={() => {
          setPressed(true)
          setInside(true)
          setLog('Holding... move out to cancel')
        }}
        onPointerLeave={() => {
          if (pressed) {
            setInside(false)
            setLog('Outside target → Release to Cancel')
          }
        }}
        onPointerEnter={() => {
          if (pressed) {
            setInside(true)
            setLog('Back inside → Release to Confirm')
          }
        }}
        onPointerUp={() => {
          if (pressed && inside) setLog('Confirmed Action! ✓')
          else if (pressed) setLog('Safely Cancelled ✕')
          setPressed(false)
        }}
        className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
          pressed && !inside
            ? 'bg-zinc-100 in-[html.dark]:bg-zinc-800 text-zinc-600 in-[html.dark]:text-zinc-400 border border-dashed border-zinc-500'
            : pressed
              ? 'bg-rose-600 text-white scale-95'
              : 'bg-rose-600 text-white hover:bg-rose-400'
        }`}
      >
        Delete Account
      </button>
      <span className="text-[11px] font-mono text-zinc-700 in-[html.dark]:text-zinc-300 text-center">{log}</span>
    </div>
  )
})

// 92. Haptic Feedback · 触觉反馈
export const HapticFeedbackDemo = React.memo(() => {
  const [pulse, setPulse] = useState<string | null>(null)
  const patterns = [
    { label: 'Light', ms: [12], color: 'bg-sky-500/20 border-sky-400/40 text-sky-700 in-[html.dark]:text-sky-300' },
    { label: 'Rigid', ms: [30], color: 'bg-indigo-500/20 border-indigo-400/40 text-indigo-700 in-[html.dark]:text-indigo-300' },
    { label: 'Error', ms: [25, 40, 25], color: 'bg-rose-500/20 border-rose-400/40 text-rose-700 in-[html.dark]:text-rose-300' },
  ]

  const fire = (label: string, ms: number[]) => {
    setPulse(label)
    navigator.vibrate?.(ms)
    setTimeout(() => setPulse(null), 220)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-3">
      <div className="flex gap-2">
        {patterns.map((p) => (
          <motion.button
            key={p.label}
            animate={
              pulse === p.label
                ? p.label === 'Error'
                  ? { x: [-4, 4, -3, 3, 0] }
                  : { scale: [1, 0.9, 1.06, 1] }
                : {}
            }
            transition={{ duration: 0.2 }}
            onClick={() => fire(p.label, p.ms)}
            className={`px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${p.color}`}
          >
            {p.label}
          </motion.button>
        ))}
      </div>
      <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        {pulse ? `Haptic: ${pulse} waveform` : '点击触发波形脉冲与振动 API'}
      </span>
    </div>
  )
})

// 93. Momentum Scrolling · 惯性滚动
export const MomentumScrollingDemo = React.memo(() => {
  const [x, setX] = useState(0)
  const velRef = useRef(0)
  const lastXRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)

  const glide = () => {
    velRef.current *= 0.93
    if (Math.abs(velRef.current) > 0.25) {
      setX((prev) => Math.max(-180, Math.min(180, prev + velRef.current)))
      rafRef.current = requestAnimationFrame(glide)
    } else {
      rafRef.current = null
    }
  }

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }, [])

  return (
    <div
      onPointerDown={(e) => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
        e.currentTarget.setPointerCapture(e.pointerId)
        lastXRef.current = e.clientX
        velRef.current = 0
      }}
      onPointerMove={(e) => {
        if (lastXRef.current === null) return
        const dx = e.clientX - lastXRef.current
        lastXRef.current = e.clientX
        velRef.current = dx
        setX((prev) => Math.max(-180, Math.min(180, prev + dx)))
      }}
      onPointerUp={() => {
        lastXRef.current = null
        rafRef.current = requestAnimationFrame(glide)
      }}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex flex-col items-center justify-center gap-3 overflow-hidden select-none cursor-grab active:cursor-grabbing touch-none"
    >
      <div className="flex gap-2" style={{ transform: `translateX(${x}px)` }}>
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <div
            key={n}
            className="w-14 h-16 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 flex items-center justify-center text-xs font-mono text-indigo-700 in-[html.dark]:text-indigo-300 shrink-0"
          >
            0{n}
          </div>
        ))}
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">左右快速甩动体验惯性滑行衰减</span>
    </div>
  )
})

// 94. Hover Intent · 悬停意图
export const HoverIntentDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  const timerRef = useRef<number | null>(null)

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-center gap-2">
      <div
        onMouseEnter={() => {
          timerRef.current = window.setTimeout(() => setOpen(true), 240)
        }}
        onMouseLeave={() => {
          if (timerRef.current) clearTimeout(timerRef.current)
          setOpen(false)
        }}
        className="relative"
      >
        <div className="px-4 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer">
          Hover &amp; Dwell (240ms)
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="absolute left-0 right-0 mt-1.5 p-2 rounded-xl bg-indigo-600 text-white text-[11px] text-center shadow-xl"
            >
              Intent Confirmed!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-4">快速划过不闪现，停留 240ms 才展开</span>
    </div>
  )
})

// 95. Frame Pacing · 帧间隔稳定性
export const FramePacingDemo = React.memo(() => {
  const [smooth, setSmooth] = useState(true)
  const bars = smooth ? [16, 17, 16, 16, 17, 16, 16, 17] : [10, 34, 9, 42, 11, 29, 12, 38]

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] font-mono">
        <span className={smooth ? 'text-emerald-700 in-[html.dark]:text-emerald-400' : 'text-rose-700 in-[html.dark]:text-rose-400'}>
          {smooth ? 'Steady 16.6ms (60fps)' : 'Jittery Spikes (Drops)'}
        </span>
      </div>
      <div className="flex items-end gap-1.5 h-20 px-2 border-b border-zinc-200 in-[html.dark]:border-white/10">
        {bars.map((ms, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full rounded-t transition-all duration-300 ${
                ms > 22 ? 'bg-rose-500' : 'bg-emerald-400'
              }`}
              style={{ height: `${Math.min(72, ms * 1.6)}px` }}
            />
          </div>
        ))}
      </div>
      <button
        onClick={() => setSmooth((s) => !s)}
        className="self-center px-3 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Toggle: {smooth ? 'Steady Pacing' : 'Frame Jitter'}
      </button>
    </div>
  )
})

// 96. Interruptible Animation · 可中断动画
export const InterruptibleAnimationDemo = React.memo(() => {
  const [target, setTarget] = useState<'left' | 'right'>('left')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          animate={{ x: target === 'left' ? -68 : 68 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 shadow-lg"
        />
      </div>
      <div className="flex justify-center gap-2">
        <button
          onClick={() => setTarget('left')}
          className="px-3 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/20 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
        >
          ← Left
        </button>
        <button
          onClick={() => setTarget('right')}
          className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-[11px] text-white cursor-pointer"
        >
          Right →
        </button>
      </div>
    </div>
  )
})

// 97. Velocity Continuity · 速度连续性
export const VelocityContinuityDemo = React.memo(() => {
  const [pos, setPos] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-2 overflow-hidden">
      <motion.div
        drag="x"
        dragConstraints={{ left: -80, right: 80 }}
        dragTransition={{ bounceStiffness: 220, bounceDamping: 18, power: 0.45 }}
        onDragEnd={(_, info) => setPos(Math.round(info.velocity.x))}
        className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs cursor-grab active:cursor-grabbing shadow-lg"
      >
        Fling Me ↔
      </motion.div>
      <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        Release Velocity: {pos} px/s (无缝接力)
      </span>
    </div>
  )
})

// 98. Object Constancy · 对象恒常性
export const ObjectConstancyDemo = React.memo(() => {
  const [desc, setDesc] = useState(true)
  const base = [
    { id: 'Design', val: 88, color: 'bg-indigo-500' },
    { id: 'Motion', val: 64, color: 'bg-cyan-400' },
    { id: 'Polish', val: 95, color: 'bg-emerald-400' },
  ]
  const sorted = [...base].sort((a, b) => (desc ? b.val - a.val : a.val - b.val))

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-2 my-auto">
        {sorted.map((item) => (
          <motion.div
            key={item.id}
            layout
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="flex items-center gap-2 text-xs"
          >
            <span className="w-12 text-zinc-700 in-[html.dark]:text-zinc-300 font-mono text-[10px]">{item.id}</span>
            <div className="flex-1 h-4 bg-white in-[html.dark]:bg-zinc-900 rounded overflow-hidden">
              <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }} />
            </div>
            <span className="w-6 text-right font-mono text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">{item.val}</span>
          </motion.div>
        ))}
      </div>
      <button
        onClick={() => setDesc((d) => !d)}
        className="self-end flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        <ArrowUpDown className="w-3 h-3" /> Sort ({desc ? 'Desc' : 'Asc'})
      </button>
    </div>
  )
})

// 99. Spatial Continuity · 空间连续性
export const SpatialContinuityDemo = React.memo(() => {
  const [openId, setOpenId] = useState<number | null>(null)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="grid grid-cols-2 gap-2 w-full">
        {[1, 2, 3, 4].map((id) => (
          <motion.button
            key={id}
            layoutId={`spatial-${id}`}
            onClick={() => setOpenId(id)}
            className="h-16 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 hover:border-indigo-400/50 text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
          >
            Slot #{id}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {openId !== null && (
          <motion.div
            layoutId={`spatial-${openId}`}
            onClick={() => setOpenId(null)}
            className="absolute inset-3 rounded-xl bg-indigo-600 p-4 flex flex-col justify-between text-white cursor-pointer z-10 shadow-2xl"
          >
            <div className="flex justify-between font-bold text-sm">
              <span>Slot #{openId} Expanded</span>
              <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded">原路收回</span>
            </div>
            <span className="text-xs text-zinc-900/85 in-[html.dark]:text-zinc-100/85">Expands from and collapses back to its exact origin slot.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})

// 100. Progressive Rendering · 渐进式渲染
export const ProgressiveRenderingDemo = React.memo(() => {
  const [stage, setStage] = useState(3)

  const replay = () => {
    setStage(0)
    setTimeout(() => setStage(1), 350)
    setTimeout(() => setStage(2), 750)
    setTimeout(() => setStage(3), 1200)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex-1 rounded-xl border border-zinc-200 in-[html.dark]:border-white/10 overflow-hidden relative bg-white in-[html.dark]:bg-zinc-900">
        {stage === 0 && <div className="w-full h-full bg-zinc-100 in-[html.dark]:bg-zinc-800 animate-pulse" />}
        {stage >= 1 && (
          <img
            src={watchPhoto}
            alt="Progressive"
            className={`w-full h-full object-cover transition-all duration-500 ${
              stage === 1 ? 'blur-lg scale-110 opacity-50' : stage === 2 ? 'blur-sm scale-105 opacity-80' : 'blur-0 scale-100 opacity-100'
            }`}
          />
        )}
        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-white flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-700 in-[html.dark]:text-cyan-300" />
          {stage === 0 ? '1. Shell' : stage === 1 ? '2. LQIP Blur' : stage === 2 ? '3. Mid-Res' : '4. Crisp Photo'}
        </div>
      </div>
      <button
        onClick={replay}
        className="mt-2 self-end flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Replay Stages
      </button>
    </div>
  )
})
