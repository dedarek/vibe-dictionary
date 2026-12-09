import React, { useState, useEffect, useRef } from 'react'
import { motion, Reorder, AnimatePresence } from 'framer-motion'
import { Search, GripVertical, Trash2, RotateCcw, Heart, ChevronDown, Pin, Archive } from 'lucide-react'

// 73. Command Palette
export const CommandPaletteDemo = React.memo(() => {
  const [query, setQuery] = useState('')
  const [ran, setRan] = useState<string | null>(null)
  const cmds = ['New Project', 'Toggle Theme', 'Export Tokens', 'Open Settings']
  const filtered = cmds.filter((c) => c.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center">
      <div className="rounded-xl bg-zinc-900 border border-white/15 overflow-hidden shadow-xl">
        <div className="flex items-center gap-2 px-2.5 py-1.5 border-b border-white/10">
          <Search className="w-3.5 h-3.5 text-zinc-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command..."
            className="w-full bg-transparent text-xs text-white outline-none placeholder:text-zinc-500"
          />
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-400">⌘K</span>
        </div>
        <div className="p-1 max-h-28 overflow-y-auto mini-scroll">
          {filtered.map((c) => (
            <button
              key={c}
              onClick={() => setRan(c)}
              className="w-full text-left px-2 py-1 rounded-lg text-[11px] text-zinc-200 hover:bg-indigo-500/25 cursor-pointer flex justify-between"
            >
              <span>{c}</span>
              {ran === c && <span className="text-[10px] text-emerald-400">Executed ✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
})

// 74. Drag and Drop
export const DragAndDropDemo = React.memo(() => {
  const [items, setItems] = useState(['Design Tokens', 'Motion Curve', 'Micro-Interactions'])
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center">
      <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-1.5">
        {items.map((item) => (
          <Reorder.Item
            key={item}
            value={item}
            className="px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 flex items-center gap-2 text-xs text-zinc-100 cursor-grab active:cursor-grabbing active:bg-zinc-800"
          >
            <GripVertical className="w-3.5 h-3.5 text-zinc-500" />
            <span>{item}</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  )
})

// 75. Autocomplete
export const AutocompleteDemo = React.memo(() => {
  const [val, setVal] = useState('')
  const [open, setOpen] = useState(false)
  const options = ['Glassmorphism', 'Gradient Border', 'Glow Effect', 'Glitch Effect', 'Grid Layout']
  const matches = options.filter((o) => o.toLowerCase().includes(val.toLowerCase()))

  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-start pt-5">
      <div className="relative">
        <input
          value={val}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setVal(e.target.value)
            setOpen(true)
          }}
          placeholder="输入 G..."
          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/15 text-xs text-white outline-none focus:border-indigo-400"
        />
        {open && matches.length > 0 && (
          <div className="mt-1 rounded-lg bg-zinc-900 border border-white/15 p-1 shadow-xl">
            {matches.slice(0, 3).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setVal(m)
                  setOpen(false)
                }}
                className="w-full text-left px-2 py-1 rounded text-[11px] text-zinc-200 hover:bg-indigo-500/25 cursor-pointer"
              >
                {m}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
})

// 76. Debounce
export const DebounceDemo = React.memo(() => {
  const [text, setText] = useState('')
  const [rawCount, setRawCount] = useState(0)
  const [debouncedCount, setDebouncedCount] = useState(0)
  const [debouncedVal, setDebouncedVal] = useState('')

  useEffect(() => {
    if (!text) return
    const t = setTimeout(() => {
      setDebouncedCount((c) => c + 1)
      setDebouncedVal(text)
    }, 500)
    return () => clearTimeout(t)
  }, [text])

  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          setRawCount((c) => c + 1)
        }}
        placeholder="快速打字测试 500ms 防抖..."
        className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/15 text-xs text-white outline-none focus:border-indigo-400"
      />
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-400/20">
          <div className="text-[10px] text-rose-300">Raw Keystrokes</div>
          <div className="text-lg font-mono font-bold text-white">{rawCount}</div>
        </div>
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-400/20">
          <div className="text-[10px] text-emerald-300">Debounced API</div>
          <div className="text-lg font-mono font-bold text-white">{debouncedCount}</div>
        </div>
      </div>
      <div className="text-[10px] font-mono text-zinc-400 truncate">
        Last Query: {debouncedVal || '—'}
      </div>
    </div>
  )
})

// 77. Inline Editing
export const InlineEditingDemo = React.memo(() => {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState('Click me to edit inline')
  const [draft, setDraft] = useState(title)

  const commit = () => {
    setTitle(draft.trim() || 'Untitled')
    setEditing(false)
  }

  return (
    <div className="h-full w-full bg-zinc-950 p-4 flex flex-col items-center justify-center gap-2">
      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit()
            if (e.key === 'Escape') {
              setDraft(title)
              setEditing(false)
            }
          }}
          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-indigo-400 text-sm font-semibold text-white text-center outline-none"
        />
      ) : (
        <button
          onClick={() => {
            setDraft(title)
            setEditing(true)
          }}
          className="px-3 py-1.5 rounded-lg hover:bg-white/10 border border-transparent hover:border-white/15 text-sm font-semibold text-white cursor-text transition-colors"
        >
          {title}
        </button>
      )}
      <span className="text-[10px] text-zinc-500">Enter 保存 · Esc 取消</span>
    </div>
  )
})

// 78. Progressive Disclosure
export const ProgressiveDisclosureDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center">
      <div className="rounded-xl bg-zinc-900 border border-white/10 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-white">Export Image (PNG)</span>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 text-[11px] text-indigo-400 cursor-pointer"
          >
            Advanced
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 pt-2 space-y-1 text-[11px] text-zinc-400"
            >
              <div className="flex justify-between">
                <span>Scale</span>
                <span className="font-mono text-zinc-200">2x Retina</span>
              </div>
              <div className="flex justify-between">
                <span>Color Profile</span>
                <span className="font-mono text-zinc-200">Display P3</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
})

// 79. Undo Pattern
export const UndoPatternDemo = React.memo(() => {
  const [deleted, setDeleted] = useState(false)
  return (
    <div className="relative h-full w-full bg-zinc-950 p-3 flex flex-col items-center justify-center">
      {!deleted ? (
        <div className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between">
          <span className="text-xs text-zinc-200 font-medium">Important Draft.md</span>
          <button
            onClick={() => setDeleted(true)}
            className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 cursor-pointer"
            aria-label="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="text-xs text-zinc-500">Item moved to trash</div>
      )}

      <AnimatePresence>
        {deleted && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="absolute bottom-3 inset-x-3 px-3 py-2 rounded-xl bg-zinc-800 border border-white/15 flex items-center justify-between shadow-xl"
          >
            <span className="text-[11px] text-zinc-200">Deleted Draft.md</span>
            <button
              onClick={() => setDeleted(false)}
              className="flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Undo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})

// 80. Long Press
export const LongPressDemo = React.memo(() => {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number>(0)

  const startPress = () => {
    setDone(false)
    startRef.current = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / 800)
      setProgress(p)
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        setDone(true)
      }
    }
    rafRef.current = requestAnimationFrame(step)
  }

  const cancelPress = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    setProgress(0)
  }

  const r = 24
  const c = 2 * Math.PI * r

  return (
    <div className="h-full w-full bg-zinc-950 flex flex-col items-center justify-center gap-2 select-none">
      <button
        onPointerDown={startPress}
        onPointerUp={cancelPress}
        onPointerLeave={cancelPress}
        className="relative w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center cursor-pointer"
      >
        <svg className="absolute inset-0 -rotate-90 w-16 h-16">
          <circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            stroke={done ? '#34d399' : '#6366f1'}
            strokeWidth="4"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - progress)}
          />
        </svg>
        <span className="text-[11px] font-bold text-white">{done ? 'OK!' : 'HOLD'}</span>
      </button>
      <span className="text-[10px] text-zinc-400">按住 0.8s 触发确认</span>
    </div>
  )
})

// 81. Swipe Actions
export const SwipeActionsDemo = React.memo(() => {
  const [status, setStatus] = useState<'idle' | 'pinned' | 'archived'>('idle')
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center gap-2 overflow-hidden">
      <div className="relative h-14 rounded-xl overflow-hidden bg-zinc-900 border border-white/10">
        <div className="absolute inset-0 flex justify-between items-center px-3 text-xs font-bold">
          <span className="flex items-center gap-1 text-amber-400">
            <Pin className="w-3.5 h-3.5" /> Pin
          </span>
          <span className="flex items-center gap-1 text-rose-400">
            Archive <Archive className="w-3.5 h-3.5" />
          </span>
        </div>
        <motion.div
          drag="x"
          dragConstraints={{ left: -85, right: 85 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x > 55) setStatus('pinned')
            else if (info.offset.x < -55) setStatus('archived')
            else setStatus('idle')
          }}
          className="relative z-10 h-full bg-zinc-800 px-3 flex items-center justify-between cursor-grab active:cursor-grabbing"
        >
          <span className="text-xs font-medium text-white">← 左右拖动列表项 →</span>
          <span className="text-[10px] font-mono text-indigo-300 uppercase">{status}</span>
        </motion.div>
      </div>
    </div>
  )
})

// 82. Rubber Banding
export const RubberBandingDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col items-center justify-center gap-2 overflow-hidden">
      <div className="w-full h-24 rounded-xl border border-dashed border-white/15 flex items-center justify-center relative">
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.45}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xs cursor-grab active:cursor-grabbing shadow-lg"
        >
          Drag Past Edge ↔
        </motion.div>
      </div>
      <span className="text-[10px] text-zinc-400">松手后橡皮筋弹性回弹</span>
    </div>
  )
})

// 83. Coyote Time
export const CoyoteTimeDemo = React.memo(() => {
  const [x, setX] = useState(15) // % across stage
  const [y, setY] = useState(0) // jump height px
  const [msg, setMsg] = useState('Run off the cliff & Jump!')
  const runningRef = useRef(false)

  const startRun = () => {
    if (runningRef.current) return
    runningRef.current = true
    setX(10)
    setY(0)
    setMsg('Running...')
    let cur = 10
    const id = setInterval(() => {
      cur += 3.5
      setX(cur)
      if (cur > 52 && cur < 68) {
        setMsg('COYOTE WINDOW! Jump Now!')
      }
      if (cur >= 92) {
        clearInterval(id)
        runningRef.current = false
        setMsg('Resetting...')
        setTimeout(() => {
          setX(15)
          setY(0)
          setMsg('Run off the cliff & Jump!')
        }, 400)
      }
    }, 45)
  }

  const jump = () => {
    if (x <= 68) {
      setY(44)
      setMsg(x > 52 ? 'Coyote Jump Success! ✨' : 'Normal Jump!')
      setTimeout(() => setY(0), 320)
    } else {
      setMsg('Too late! Fell past window')
    }
  }

  const inCoyote = x > 52 && x <= 68

  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="flex justify-between items-center text-[10px] font-mono">
        <span className={inCoyote ? 'text-amber-300 font-bold' : 'text-zinc-400'}>{msg}</span>
      </div>
      <div className="relative h-24 border-b border-white/10 overflow-hidden">
        {/* Cliff ledge up to 52% */}
        <div className="absolute left-0 bottom-0 w-[52%] h-6 bg-zinc-800 border-t-2 border-emerald-400" />
        {/* Coyote grace zone 52%-68% */}
        <div
          className={`absolute left-[52%] bottom-6 w-[16%] h-1 transition-colors ${
            inCoyote ? 'bg-amber-400' : 'bg-amber-400/25'
          }`}
        />
        {/* Character */}
        <div
          className="absolute bottom-6 w-5 h-5 rounded bg-cyan-400 transition-transform duration-150"
          style={{ left: `${x}%`, transform: `translateY(${-y}px)` }}
        />
      </div>
      <div className="flex gap-2 justify-center">
        <button
          onClick={startRun}
          className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] text-white cursor-pointer"
        >
          Run
        </button>
        <button
          onClick={jump}
          className="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-[11px] cursor-pointer"
        >
          Jump!
        </button>
      </div>
    </div>
  )
})

// 84. Optimistic UI
export const OptimisticUIDemo = React.memo(() => {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(128)
  const [failMode, setFailMode] = useState(false)
  const [note, setNote] = useState('Ready')

  const toggleLike = () => {
    const next = !liked
    setLiked(next)
    setCount((c) => c + (next ? 1 : -1))
    setNote('Syncing server...')
    setTimeout(() => {
      if (failMode) {
        setLiked(!next)
        setCount((c) => c + (next ? -1 : 1))
        setNote('Failed → Rolled back!')
      } else {
        setNote('Confirmed ✓')
      }
    }, 800)
  }

  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col items-center justify-between">
      <button
        onClick={toggleLike}
        className={`mt-6 flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold transition-all cursor-pointer ${
          liked
            ? 'bg-rose-500/20 border-rose-400 text-rose-300 scale-105'
            : 'bg-zinc-900 border-white/15 text-zinc-200'
        }`}
      >
        <Heart className={`w-4 h-4 ${liked ? 'fill-rose-400 text-rose-400' : ''}`} />
        <span className="tabular-nums">{count}</span>
      </button>
      <div className="w-full flex items-center justify-between text-[10px]">
        <span className="font-mono text-zinc-400">{note}</span>
        <label className="flex items-center gap-1 text-zinc-300 cursor-pointer">
          <input
            type="checkbox"
            checked={failMode}
            onChange={(e) => setFailMode(e.target.checked)}
            className="accent-rose-500"
          />
          Simulate Fail
        </label>
      </div>
    </div>
  )
})

// 85. Perceived Latency
export const PerceivedLatencyDemo = React.memo(() => {
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(0)

  const run = () => {
    if (loading) return
    setLoading(true)
    setStep(1)
    setTimeout(() => setStep(2), 500)
    setTimeout(() => setStep(3), 1000)
    setTimeout(() => {
      setLoading(false)
      setStep(0)
    }, 1500)
  }

  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-2 gap-2 my-auto">
        <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/10 h-24 flex flex-col items-center justify-center">
          <span className="text-[10px] text-zinc-500 mb-2">Bare Spinner</span>
          {loading ? (
            <div className="w-5 h-5 rounded-full border-2 border-zinc-600 border-t-white animate-spin" />
          ) : (
            <span className="text-xs text-zinc-300">Done</span>
          )}
        </div>
        <div className="p-2.5 rounded-xl bg-zinc-900 border border-indigo-400/25 h-24 flex flex-col justify-between">
          <span className="text-[10px] text-indigo-300">Skeleton + Steps</span>
          {loading ? (
            <div className="space-y-1.5">
              <div className="h-2.5 rounded bg-white/10 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
              </div>
              <div className="text-[10px] font-mono text-emerald-300">
                {step === 1 ? 'Connecting...' : step === 2 ? 'Fetching...' : 'Rendering...'}
              </div>
            </div>
          ) : (
            <span className="text-xs text-emerald-300 font-semibold">Feels 2x Faster</span>
          )}
        </div>
      </div>
      <button
        onClick={run}
        className="self-center px-3 py-1 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-[11px] font-semibold cursor-pointer"
      >
        Compare 1.5s Load
      </button>
    </div>
  )
})
