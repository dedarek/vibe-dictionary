import React, { useState, useRef, useEffect } from 'react'
import { Wifi, WifiOff, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react'

// 101. Scroll Anchoring · 滚动锚定
export const ScrollAnchoringDemo = React.memo(() => {
  const [items, setItems] = useState(['Msg #1', 'Msg #2', 'Msg #3 (Reading)', 'Msg #4', 'Msg #5', 'Msg #6'])
  const listRef = useRef<HTMLDivElement>(null)

  const prependItem = () => {
    const el = listRef.current
    const prevHeight = el ? el.scrollHeight : 0
    setItems((prev) => [`New Top #${prev.length + 1}`, ...prev])
    requestAnimationFrame(() => {
      if (el) el.scrollTop += el.scrollHeight - prevHeight
    })
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between gap-2">
      <div ref={listRef} className="flex-1 overflow-y-auto mini-scroll space-y-1.5 pr-1">
        {items.map((item) => (
          <div
            key={item}
            className={`px-2.5 py-1.5 rounded-lg text-xs border ${
              item.includes('Reading')
                ? 'bg-indigo-500/20 border-indigo-400/40 text-indigo-700 in-[html.dark]:text-indigo-300 font-semibold'
                : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
            }`}
          >
            {item}
          </div>
        ))}
      </div>
      <button
        onClick={prependItem}
        className="self-end px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-[11px] font-semibold text-white cursor-pointer"
      >
        + Prepend Top (Anchored)
      </button>
    </div>
  )
})

// 102. Scroll Restoration · 滚动位置恢复
export const ScrollRestorationDemo = React.memo(() => {
  const [detail, setDetail] = useState<number | null>(null)
  const savedScroll = useRef(0)
  const listRef = useRef<HTMLDivElement>(null)

  const openItem = (n: number) => {
    if (listRef.current) savedScroll.current = listRef.current.scrollTop
    setDetail(n)
  }

  const goBack = () => {
    setDetail(null)
    requestAnimationFrame(() => {
      if (listRef.current) listRef.current.scrollTop = savedScroll.current
    })
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3">
      {detail === null ? (
        <div ref={listRef} className="h-full overflow-y-auto mini-scroll space-y-1.5 pr-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <button
              key={i}
              onClick={() => openItem(i + 1)}
              className="w-full text-left px-3 py-2 rounded-lg bg-white in-[html.dark]:bg-zinc-900 hover:bg-zinc-100 in-[html.dark]:hover:bg-zinc-800 border border-zinc-200 in-[html.dark]:border-white/10 text-xs text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
            >
              Row #{i + 1} · 滚动后点进详情
            </button>
          ))}
        </div>
      ) : (
        <div className="h-full flex flex-col justify-between p-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10">
          <div className="text-sm font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Item #{detail} Detail</div>
          <p className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">Saved scrollTop: {Math.round(savedScroll.current)}px</p>
          <button
            onClick={goBack}
            className="self-start px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            ← Back (Restore Scroll)
          </button>
        </div>
      )}
    </div>
  )
})

// 103. State Persistence · 状态持久化
export const StatePersistenceDemo = React.memo(() => {
  const [note, setNote] = useState('Draft auto-saved')
  const [reloading, setReloading] = useState(false)

  const simulateReload = () => {
    setReloading(true)
    setTimeout(() => setReloading(false), 350)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="text-[10px] font-mono text-emerald-700 in-[html.dark]:text-emerald-400">
        {reloading ? 'Reloading page...' : 'Persisted in Memory/Storage ✓'}
      </div>
      {reloading ? (
        <div className="my-auto text-center text-xs text-zinc-600 in-[html.dark]:text-zinc-400">Refreshing...</div>
      ) : (
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="my-auto w-full px-3 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none focus:border-indigo-400"
        />
      )}
      <button
        onClick={simulateReload}
        className="self-end flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        <RefreshCw className="w-3 h-3" /> Simulate Reload
      </button>
    </div>
  )
})

// 104. State Restoration · 状态恢复
export const StateRestorationDemo = React.memo(() => {
  const [tab, setTab] = useState<'Design' | 'Code' | 'Audit'>('Code')
  const [crashed, setCrashed] = useState(false)

  const crashAndRestore = () => {
    setCrashed(true)
    setTimeout(() => setCrashed(false), 550)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      {crashed ? (
        <div className="m-auto text-xs font-mono text-amber-700 in-[html.dark]:text-amber-300">Session crashed → Restoring "{tab}"...</div>
      ) : (
        <>
          <div className="flex gap-1.5">
            {(['Design', 'Code', 'Audit'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  tab === t ? 'bg-indigo-600 text-white' : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-600 in-[html.dark]:text-zinc-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-xs text-zinc-800 in-[html.dark]:text-zinc-200 text-center">
            Active Workspace: <strong className="text-indigo-700 in-[html.dark]:text-indigo-300">{tab}</strong>
          </div>
        </>
      )}
      <button
        onClick={crashAndRestore}
        className="self-end px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-[11px] text-amber-700 in-[html.dark]:text-amber-300 cursor-pointer"
      >
        Simulate Crash &amp; Restore
      </button>
    </div>
  )
})

// 105. Focus Management · 焦点管理
export const FocusManagementDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const closeModal = () => {
    setOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-2">
      <button
        ref={triggerRef}
        onClick={() => setOpen(true)}
        className="px-4 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 focus:ring-2 focus:ring-indigo-400 outline-none cursor-pointer"
      >
        Open Dialog (Focus Returns Here)
      </button>
      {open && (
        <div className="absolute inset-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-indigo-400/50 p-3 flex flex-col justify-between z-10 shadow-2xl">
          <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Auto-Focused Input</span>
          <input
            ref={inputRef}
            placeholder="Focused automatically..."
            className="px-2.5 py-1.5 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-indigo-400 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 focus-visible:outline-2 focus-visible:outline-indigo-500"
          />
          <button
            onClick={closeModal}
            className="self-end px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs cursor-pointer"
          >
            Close &amp; Return Focus
          </button>
        </div>
      )}
    </div>
  )
})

// 106. Resumption Lag · 任务恢复延迟
export const ResumptionLagDemo = React.memo(() => {
  const [cue, setCue] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-1.5 my-auto">
        {['Step 1 · Upload', 'Step 2 · Configure (Last Active)', 'Step 3 · Publish'].map((s, i) => (
          <div
            key={s}
            className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${
              i === 1 && cue
                ? 'bg-amber-500/20 border-amber-400 text-amber-700 in-[html.dark]:text-amber-300 font-semibold ring-1 ring-amber-400/50'
                : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            {s}
          </div>
        ))}
      </div>
      <button
        onClick={() => setCue((c) => !c)}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Last-Action Cue: {cue ? 'ON' : 'OFF'}
      </button>
    </div>
  )
})

// 107. Graceful Degradation · 优雅降级
export const GracefulDegradationDemo = React.memo(() => {
  const [highCap, setHighCap] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div
        className={`flex-1 rounded-xl p-3 flex flex-col items-center justify-center border ${
          highCap
            ? 'bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-cyan-500/20 backdrop-blur-xl border-indigo-400/40 shadow-lg shadow-indigo-500/20'
            : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-300 in-[html.dark]:border-zinc-700'
        }`}
      >
        <div className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">
          {highCap ? 'Full GPU Blur + Glow Mode' : 'Degraded Static High-Contrast Mode'}
        </div>
        <div className="text-[10px] text-zinc-700 in-[html.dark]:text-zinc-300 mt-1">Core content remains 100% usable</div>
      </div>
      <button
        onClick={() => setHighCap((h) => !h)}
        className="mt-2 self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {highCap ? 'Simulate Low-End GPU' : 'Restore Full Effects'}
      </button>
    </div>
  )
})

// 108. Progressive Enhancement · 渐进增强
export const ProgressiveEnhancementDemo = React.memo(() => {
  const [layer, setLayer] = useState<1 | 2 | 3>(3)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div
        className={
          layer === 1
            ? 'p-2 text-xs text-zinc-800 in-[html.dark]:text-zinc-200 font-serif'
            : layer === 2
              ? 'p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100'
              : 'p-3 rounded-xl bg-gradient-to-r from-indigo-500/25 to-cyan-500/20 border border-indigo-400/50 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 shadow-lg'
        }
      >
        <div className="font-bold">Core Article Title</div>
        <div className={layer === 1 ? 'mt-1' : 'text-zinc-700 in-[html.dark]:text-zinc-300 mt-1'}>
          {layer === 1 ? 'Layer 1: Pure Semantic HTML' : layer === 2 ? 'Layer 2: + Visual CSS' : 'Layer 3: + Interactive Motion'}
        </div>
      </div>
      <div className="flex justify-center gap-1.5">
        {([1, 2, 3] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLayer(l)}
            className={`px-2.5 py-1 rounded text-[10px] font-mono cursor-pointer ${
              layer === l ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
            }`}
          >
            L{l}
          </button>
        ))}
      </div>
    </div>
  )
})

// 109. Local-First · 本地优先
export const LocalFirstDemo = React.memo(() => {
  const [likes, setLikes] = useState(42)
  const [syncing, setSyncing] = useState(false)

  const addLocal = () => {
    setLikes((l) => l + 1)
    setSyncing(true)
    setTimeout(() => setSyncing(false), 700)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-center gap-3">
      <button
        onClick={addLocal}
        className="px-5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-700 in-[html.dark]:text-emerald-300 font-bold text-sm cursor-pointer"
      >
        0ms Local Write ({likes})
      </button>
      <span className="text-[11px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        {syncing ? 'Background syncing to cloud...' : 'Synced ✓ (Zero spinner wait)'}
      </span>
    </div>
  )
})

// 110. Offline-First · 离线优先
export const OfflineFirstDemo = React.memo(() => {
  const [online, setOnline] = useState(false)
  const [queued, setQueued] = useState(1)

  const toggleNet = () => {
    const next = !online
    setOnline(next)
    if (next) setTimeout(() => setQueued(0), 650)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <button
          onClick={toggleNet}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
            online ? 'bg-emerald-500/20 text-emerald-700 in-[html.dark]:text-emerald-300' : 'bg-amber-500/20 text-amber-700 in-[html.dark]:text-amber-300'
          }`}
        >
          {online ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          {online ? 'Online' : 'Offline Mode'}
        </button>
        <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">Queue: {queued}</span>
      </div>
      <button
        onClick={() => !online && setQueued((q) => q + 1)}
        className="my-auto px-4 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 hover:bg-zinc-100 in-[html.dark]:hover:bg-zinc-800 cursor-pointer"
      >
        + Save Note Locally
      </button>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 text-center">
        {online ? '已联网，离线队列自动同步清零' : '断网照常写入本地队列，切回在线自动同步'}
      </span>
    </div>
  )
})

// 111. Idempotency · 幂等性
export const IdempotencyDemo = React.memo(() => {
  const [clicks, setClicks] = useState(0)
  const [charges, setCharges] = useState(0)

  const submitPay = () => {
    setClicks((c) => c + 1)
    if (charges === 0) setCharges(1)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="w-full flex justify-between text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        <span>Key: idem_9f2a</span>
        <span className="text-emerald-700 in-[html.dark]:text-emerald-400">Charges: {charges} (Clicks: {clicks})</span>
      </div>
      <button
        onClick={submitPay}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
      >
        <ShieldCheck className="w-4 h-4" /> Pay ¥99 (连点测试)
      </button>
      <button
        onClick={() => {
          setClicks(0)
          setCharges(0)
        }}
        className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 hover:text-zinc-700 in-[html.dark]:hover:text-zinc-300 cursor-pointer"
      >
        Reset Key
      </button>
    </div>
  )
})

// 112. Race Condition · 竞态条件
export const RaceConditionDemo = React.memo(() => {
  const [selected, setSelected] = useState<'A' | 'B'>('A')
  const [result, setResult] = useState('Showing A')
  const [guard, setGuard] = useState(true)
  const seqRef = useRef(0)

  const pick = (tab: 'A' | 'B') => {
    setSelected(tab)
    const seq = ++seqRef.current
    const delay = tab === 'A' ? 900 : 200
    setTimeout(() => {
      if (!guard || seq === seqRef.current) setResult(`Showing ${tab} (${delay}ms)`)
    }, delay)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex gap-2">
        <button
          onClick={() => pick('A')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            selected === 'A' ? 'bg-indigo-600 text-white' : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-600 in-[html.dark]:text-zinc-400'
          }`}
        >
          Tab A (Slow 900ms)
        </button>
        <button
          onClick={() => pick('B')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            selected === 'B' ? 'bg-indigo-600 text-white' : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-600 in-[html.dark]:text-zinc-400'
          }`}
        >
          Tab B (Fast 200ms)
        </button>
      </div>
      <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-center text-xs text-zinc-900 in-[html.dark]:text-zinc-100">
        {result}
      </div>
      <label className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-700 in-[html.dark]:text-zinc-300 cursor-pointer">
        <input type="checkbox" checked={guard} onChange={(e) => setGuard(e.target.checked)} className="accent-emerald-400" />
        Abort / Seq Guard ({guard ? 'Protected' : 'Vulnerable'})
      </label>
    </div>
  )
})

// 113. Eventual Consistency · 最终一致性
export const EventualConsistencyDemo = React.memo(() => {
  const [nodeA, setNodeA] = useState(1)
  const [nodeB, setNodeB] = useState(1)

  const updateA = () => {
    const next = nodeA + 1
    setNodeA(next)
    setTimeout(() => setNodeB(next), 750)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="grid grid-cols-2 gap-3 w-full my-auto">
        <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-indigo-400/30 text-center">
          <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">Node A (Primary)</div>
          <div className="text-lg font-mono font-bold text-zinc-900 in-[html.dark]:text-zinc-100">v{nodeA}</div>
        </div>
        <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-center">
          <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">Node B (Replica)</div>
          <div className={`text-lg font-mono font-bold ${nodeA === nodeB ? 'text-emerald-700 in-[html.dark]:text-emerald-400' : 'text-amber-700 in-[html.dark]:text-amber-300'}`}>
            v{nodeB}
          </div>
        </div>
      </div>
      <button
        onClick={updateA}
        className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
      >
        Write Node A (750ms Converge)
      </button>
    </div>
  )
})

// 114. Finite State Machine · 有限状态机
export const FiniteStateMachineDemo = React.memo(() => {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-4 gap-1.5 my-auto text-center">
        {(['idle', 'loading', 'success', 'error'] as const).map((s) => (
          <div
            key={s}
            className={`py-2 rounded-lg text-[10px] font-mono border ${
              state === s
                ? 'bg-indigo-500/25 border-indigo-400 text-zinc-900 in-[html.dark]:text-zinc-100 font-bold'
                : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            {s}
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 justify-center">
        <button
          disabled={state !== 'idle'}
          onClick={() => setState('loading')}
          className="px-2.5 py-1 rounded bg-indigo-600 disabled:opacity-30 text-[10px] text-white cursor-pointer"
        >
          FETCH
        </button>
        <button
          disabled={state !== 'loading'}
          onClick={() => setState('success')}
          className="px-2.5 py-1 rounded bg-emerald-500 disabled:opacity-30 text-[10px] text-zinc-950 font-bold cursor-pointer"
        >
          RESOLVE
        </button>
        <button
          disabled={state !== 'loading'}
          onClick={() => setState('error')}
          className="px-2.5 py-1 rounded bg-rose-600 disabled:opacity-30 text-[10px] text-white cursor-pointer"
        >
          FAIL
        </button>
        <button
          disabled={state === 'idle' || state === 'loading'}
          onClick={() => setState('idle')}
          className="px-2.5 py-1 rounded bg-zinc-200/80 in-[html.dark]:bg-white/15 disabled:opacity-30 text-[10px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
        >
          RESET
        </button>
      </div>
    </div>
  )
})
