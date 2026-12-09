import React, { useState, useRef } from 'react'
import { Check, GripHorizontal } from 'lucide-react'

// 115. Direct Manipulation · 直接操纵
export const DirectManipulationDemo = React.memo(() => {
  const [size, setSize] = useState({ w: 130, h: 72 })
  const dragRef = useRef<{ x: number; y: number; w: number; h: number } | null>(null)

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center select-none">
      <div
        style={{ width: size.w, height: size.h }}
        className="relative rounded-xl bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-xs font-mono text-indigo-700 in-[html.dark]:text-indigo-300"
      >
        {size.w}×{size.h}
        <div
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            dragRef.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h }
          }}
          onPointerMove={(e) => {
            if (!dragRef.current) return
            setSize({
              w: Math.max(84, Math.min(220, Math.round(dragRef.current.w + (e.clientX - dragRef.current.x)))),
              h: Math.max(48, Math.min(130, Math.round(dragRef.current.h + (e.clientY - dragRef.current.y)))),
            })
          }}
          onPointerUp={() => {
            dragRef.current = null
          }}
          className="absolute -right-2 -bottom-2 w-4 h-4 rounded-full bg-white border-2 border-indigo-500 cursor-nwse-resize"
        />
      </div>
    </div>
  )
})

// 116. Natural Mapping · 自然映射
export const NaturalMappingDemo = React.memo(() => {
  const [natural, setNatural] = useState(true)
  const [active, setActive] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-around my-auto">
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-7 h-7 rounded-full border-2 transition-colors ${
                active === i ? 'border-orange-400 bg-orange-500/30' : 'border-zinc-300 in-[html.dark]:border-zinc-700 bg-white in-[html.dark]:bg-zinc-900'
              }`}
            />
          ))}
        </div>
        <div className={natural ? 'grid grid-cols-2 gap-1.5' : 'flex gap-1'}>
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-6 h-6 rounded text-[10px] font-mono cursor-pointer ${
                active === i ? 'bg-orange-400 text-zinc-950 font-bold' : 'bg-zinc-100 in-[html.dark]:bg-zinc-800 text-zinc-700 in-[html.dark]:text-zinc-300'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={() => setNatural((n) => !n)}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {natural ? 'Natural 2×2 Mapping' : 'Confusing 1×4 Row'}
      </button>
    </div>
  )
})

// 117. Affordance · 可供性
export const AffordanceDemo = React.memo(() => {
  const [clear, setClear] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between">
      <div className="my-auto">
        {clear ? (
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-b from-zinc-200 in-[html.dark]:from-zinc-700 to-zinc-200 in-[html.dark]:to-zinc-800 border border-zinc-300 in-[html.dark]:border-white/20 shadow-[0_4px_0_#18181b] active:translate-y-0.5 text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer">
            <GripHorizontal className="w-3.5 h-3.5 text-zinc-700 in-[html.dark]:text-zinc-300" />
            Save &amp; Drag
          </button>
        ) : (
          <span className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">save_and_drag (无点击/拖拽线索)</span>
        )}
      </div>
      <button
        onClick={() => setClear((c) => !c)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Affordance: {clear ? 'Strong Signifiers' : 'Flat Ambiguous'}
      </button>
    </div>
  )
})

// 118. Gulf of Execution · 执行鸿沟
export const GulfOfExecutionDemo = React.memo(() => {
  const [direct, setDirect] = useState(true)
  const [done, setDone] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="my-auto text-center">
        {direct ? (
          <button
            onClick={() => setDone((d) => !d)}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs cursor-pointer"
          >
            {done ? 'Exported PDF ✓' : '1-Click Export PDF'}
          </button>
        ) : (
          <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 font-mono">
            File → Preferences → Output → Format → Export (5 steps)
          </div>
        )}
      </div>
      <button
        onClick={() => setDirect((d) => !d)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {direct ? 'Narrow Gulf (1-Click)' : 'Wide Gulf (Buried Menu)'}
      </button>
    </div>
  )
})

// 119. Gulf of Evaluation · 评估鸿沟
export const GulfOfEvaluationDemo = React.memo(() => {
  const [feedback, setFeedback] = useState(true)
  const [saved, setSaved] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="my-auto flex flex-col items-center gap-2">
        <button
          onClick={() => {
            setSaved(true)
            setTimeout(() => setSaved(false), 1200)
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
        >
          Apply Changes
        </button>
        <span className="text-[11px] font-mono text-emerald-700 in-[html.dark]:text-emerald-300 h-4">
          {saved ? (feedback ? '✓ 3 files updated & deployed' : '') : ''}
        </span>
      </div>
      <button
        onClick={() => setFeedback((f) => !f)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Feedback: {feedback ? 'Clear Evaluation' : 'Silent (Ambiguous)'}
      </button>
    </div>
  )
})

// 120. Mode Error · 模式错误
export const ModeErrorDemo = React.memo(() => {
  const [mode, setMode] = useState<'select' | 'erase'>('select')
  return (
    <div
      className={`h-full w-full p-3 flex flex-col justify-between transition-colors ${
        mode === 'erase' ? 'bg-rose-50 in-[html.dark]:bg-rose-950/35' : 'bg-zinc-50 in-[html.dark]:bg-zinc-950'
      }`}
    >
      <div
        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold text-center border ${
          mode === 'erase'
            ? 'bg-rose-500/20 border-rose-400 text-rose-700 in-[html.dark]:text-rose-300'
            : 'bg-sky-500/15 border-sky-400/30 text-sky-700 in-[html.dark]:text-sky-300'
        }`}
      >
        {mode === 'erase' ? '⚠ ERASE MODE ACTIVE (Click deletes!)' : 'SELECT MODE (Safe)'}
      </div>
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => setMode('select')}
          className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
            mode === 'select' ? 'bg-sky-500 text-zinc-950 font-bold' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          Select
        </button>
        <button
          onClick={() => setMode('erase')}
          className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
            mode === 'erase' ? 'bg-rose-600 text-white font-bold' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          Erase
        </button>
      </div>
    </div>
  )
})

// 121. Cognitive Offloading · 认知卸载
export const CognitiveOffloadingDemo = React.memo(() => {
  const [pw, setPw] = useState('Vibe2026')
  const rules = [
    { label: '8+ chars', ok: pw.length >= 8 },
    { label: 'Number', ok: /\d/.test(pw) },
    { label: 'Uppercase', ok: /[A-Z]/.test(pw) },
  ]
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-2">
      <input
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        placeholder="输入密码..."
        className="w-full px-3 py-1.5 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none"
      />
      <div className="flex gap-1.5">
        {rules.map((r) => (
          <span
            key={r.label}
            className={`flex-1 py-1 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 border ${
              r.ok
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-700 in-[html.dark]:text-emerald-300'
                : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            <Check className="w-2.5 h-2.5" /> {r.label}
          </span>
        ))}
      </div>
    </div>
  )
})

// 122. Viscosity · 认知黏滞性
export const ViscosityDemo = React.memo(() => {
  const [tags, setTags] = useState(['Draft', 'Draft', 'Draft'])
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-1.5 my-auto">
        {tags.map((t, i) => (
          <div key={i} className="px-3 py-1 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 flex justify-between text-xs">
            <span className="text-zinc-700 in-[html.dark]:text-zinc-300">Item #{i + 1}</span>
            <span className={t === 'Published' ? 'text-emerald-700 in-[html.dark]:text-emerald-400 font-semibold' : 'text-zinc-600 in-[html.dark]:text-zinc-400'}>{t}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-2 justify-end">
        <button
          onClick={() => setTags(['Draft', 'Draft', 'Draft'])}
          className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-700 in-[html.dark]:text-zinc-300 cursor-pointer"
        >
          Reset
        </button>
        <button
          onClick={() => setTags(['Published', 'Published', 'Published'])}
          className="px-2.5 py-1 rounded-lg bg-indigo-600 text-[11px] text-white font-semibold cursor-pointer"
        >
          Bulk Publish All
        </button>
      </div>
    </div>
  )
})

// 123. Premature Commitment · 过早承诺
export const PrematureCommitmentDemo = React.memo(() => {
  const [saved, setSaved] = useState(false)
  const [tag, setTag] = useState('Untagged')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-2">
      <div className="p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 flex items-center justify-between">
        <span className="text-xs text-zinc-900 in-[html.dark]:text-zinc-100">Quick Idea Note</span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 in-[html.dark]:bg-white/10 text-indigo-700 in-[html.dark]:text-indigo-300">{tag}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setSaved(true)}
          className="flex-1 py-1.5 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-xs cursor-pointer"
        >
          {saved ? 'Saved Immediately ✓' : '1. Save First'}
        </button>
        <button
          onClick={() => setTag(tag === 'Untagged' ? '#Design' : 'Untagged')}
          className="px-3 py-1.5 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
        >
          2. Tag Later
        </button>
      </div>
    </div>
  )
})

// 124. Information Scent · 信息气味
export const InformationScentDemo = React.memo(() => {
  const [strong, setStrong] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="my-auto p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15">
        {strong ? (
          <>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Motion &amp; Spring Tokens</span>
              <span className="text-[10px] font-mono text-emerald-700 in-[html.dark]:text-emerald-300">12 demos · 2m read</span>
            </div>
            <p className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-1">Includes Framer spring presets &amp; easing curves</p>
          </>
        ) : (
          <div className="text-xs text-indigo-700 in-[html.dark]:text-indigo-400 underline">Click here for more info →</div>
        )}
      </div>
      <button
        onClick={() => setStrong((s) => !s)}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Scent: {strong ? 'Strong (Rich Preview)' : 'Weak ("More info")'}
      </button>
    </div>
  )
})

// 125. Information Foraging · 信息觅食
export const InformationForagingDemo = React.memo(() => {
  const [tag, setTag] = useState<'all' | 'perf' | 'a11y'>('all')
  const items = [
    { t: 'Frame Pacing 16ms', k: 'perf' },
    { t: 'Focus Trap & ARIA', k: 'a11y' },
    { t: 'Dynamic Type Scaling', k: 'a11y' },
  ].filter((i) => tag === 'all' || i.k === tag)

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex gap-1.5">
        {(['all', 'perf', 'a11y'] as const).map((k) => (
          <button
            key={k}
            onClick={() => setTag(k)}
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase cursor-pointer ${
              tag === k ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="space-y-1.5 my-auto">
        {items.map((i) => (
          <div key={i.t} className="px-2.5 py-1.5 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-xs text-zinc-800 in-[html.dark]:text-zinc-200">
            {i.t}
          </div>
        ))}
      </div>
    </div>
  )
})

// 126. Faceted Navigation · 分面导航
export const FacetedNavigationDemo = React.memo(() => {
  const [hue, setHue] = useState<'all' | 'dark' | 'light'>('all')
  const [size, setSize] = useState<'all' | 'sm' | 'lg'>('all')
  const catalog = [
    { h: 'dark', s: 'sm' },
    { h: 'dark', s: 'lg' },
    { h: 'light', s: 'sm' },
    { h: 'dark', s: 'sm' },
  ]
  const count = catalog.filter((x) => (hue === 'all' || x.h === hue) && (size === 'all' || x.s === size)).length

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-2 my-auto">
        <div className="flex gap-1.5 items-center text-[10px]">
          <span className="text-zinc-600 in-[html.dark]:text-zinc-400 w-10">Theme:</span>
          {(['all', 'dark', 'light'] as const).map((h) => (
            <button
              key={h}
              onClick={() => setHue(h)}
              className={`px-2 py-0.5 rounded cursor-pointer ${hue === h ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'}`}
            >
              {h}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 items-center text-[10px]">
          <span className="text-zinc-600 in-[html.dark]:text-zinc-400 w-10">Size:</span>
          {(['all', 'sm', 'lg'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-2 py-0.5 rounded cursor-pointer ${size === s ? 'bg-cyan-500 text-zinc-950 font-bold' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="text-xs font-mono text-emerald-700 in-[html.dark]:text-emerald-300 text-center">Matches: {count} / 4 items</div>
    </div>
  )
})

// 127. Semantic Distance · 语义距离
export const SemanticDistanceDemo = React.memo(() => {
  const [human, setHuman] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="my-auto p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-center w-full">
        {human ? (
          <div className="text-xs text-amber-700 in-[html.dark]:text-amber-300 font-medium">网络暂时断开，已为你保留草稿并将在联网后重连</div>
        ) : (
          <div className="text-xs font-mono text-rose-700 in-[html.dark]:text-rose-400">ERR_502_UPSTREAM_TIMEOUT (0x8004)</div>
        )}
      </div>
      <button
        onClick={() => setHuman((h) => !h)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {human ? 'Close Semantic Distance' : 'Raw System Code'}
      </button>
    </div>
  )
})

// 128. Change Blindness · 变化盲视
export const ChangeBlindnessDemo = React.memo(() => {
  const [swapped, setSwapped] = useState(false)
  const [blank, setBlank] = useState(false)

  const flickerSwap = () => {
    setBlank(true)
    setTimeout(() => {
      setSwapped((s) => !s)
      setBlank(false)
    }, 180)
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="w-full h-24 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 flex items-center justify-around">
        {blank ? (
          <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">[BLANK MASK]</span>
        ) : (
          <>
            <div className="w-8 h-8 rounded-lg bg-indigo-500" />
            <div className={`w-8 h-8 rounded-lg ${swapped ? 'bg-amber-400' : 'bg-emerald-400'}`} />
            <div className="w-8 h-8 rounded-lg bg-rose-500" />
          </>
        )}
      </div>
      <button onClick={flickerSwap} className="px-3 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer">
        Flicker Swap (Notice Middle?)
      </button>
    </div>
  )
})

// 129. Inattentional Blindness · 无意视盲
export const InattentionalBlindnessDemo = React.memo(() => {
  const [reveal, setReveal] = useState(false)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center overflow-hidden">
      <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">Task: Count the blue circles</div>
      <div className="flex gap-3 items-center my-auto">
        <span className="w-5 h-5 rounded-full bg-sky-400 animate-bounce" />
        <span className="w-5 h-5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
        <span className="w-5 h-5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
      </div>
      <span
        className={`absolute top-3 right-3 text-[10px] font-mono transition-all ${
          reveal ? 'text-amber-700 in-[html.dark]:text-amber-300 scale-110 font-bold' : 'text-zinc-700 in-[html.dark]:text-zinc-400'
        }`}
      >
        ★ HIDDEN CUE
      </span>
      <button
        onClick={() => setReveal((r) => !r)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {reveal ? 'Hide Corner Cue' : 'Reveal Missed Cue'}
      </button>
    </div>
  )
})

// 130. Attentional Capture · 注意力捕获
export const AttentionalCaptureDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 grid grid-cols-3 gap-2">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`rounded-xl border flex items-center justify-center text-xs font-mono ${
            i === 4
              ? 'bg-rose-500/20 border-rose-400 text-rose-700 in-[html.dark]:text-rose-300 font-bold animate-pulse'
              : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/5 text-zinc-600 in-[html.dark]:text-zinc-400'
          }`}
        >
          {i === 4 ? 'ALERT!' : 'calm'}
        </div>
      ))}
    </div>
  )
})

// 131. Pop-out Effect · 凸显效应
export const PopOutEffectDemo = React.memo(() => {
  const [pop, setPop] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-5 gap-2 my-auto place-items-center">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className={`w-4 h-4 rounded-full ${
              i === 7
                ? 'bg-amber-400'
                : pop
                  ? 'bg-zinc-200 in-[html.dark]:bg-zinc-700'
                  : i % 2 === 0
                    ? 'bg-indigo-400'
                    : 'bg-emerald-400'
            }`}
          />
        ))}
      </div>
      <button
        onClick={() => setPop((p) => !p)}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {pop ? 'Pre-attentive Pop-out' : 'Noisy Conjunction'}
      </button>
    </div>
  )
})

// 132. Figure-Ground · 图底关系
export const FigureGroundDemo = React.memo(() => {
  const [separated, setSeparated] = useState(true)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center overflow-hidden">
      <div className="grid grid-cols-3 gap-1.5 w-full opacity-80">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-12 rounded bg-zinc-100 in-[html.dark]:bg-zinc-800 border border-zinc-200 in-[html.dark]:border-white/10" />
        ))}
      </div>
      {separated && <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />}
      <button
        onClick={() => setSeparated((s) => !s)}
        className={`relative z-10 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
          separated
            ? 'bg-white text-zinc-950 shadow-2xl scale-105'
            : 'bg-zinc-100 in-[html.dark]:bg-zinc-800 text-zinc-700 in-[html.dark]:text-zinc-300 border border-zinc-200 in-[html.dark]:border-white/10'
        }`}
      >
        {separated ? 'Clear Figure-Ground' : 'Flat Overlap'}
      </button>
    </div>
  )
})

// 133. Visual Weight · 视觉重量
export const VisualWeightDemo = React.memo(() => {
  const [balanced, setBalanced] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-around my-auto">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
          Heavy
        </div>
        <div
          className={
            balanced
              ? 'flex gap-1.5'
              : 'w-4 h-4 rounded-full bg-zinc-200 in-[html.dark]:bg-zinc-700'
          }
        >
          {balanced && (
            <>
              <div className="w-8 h-8 rounded-xl bg-zinc-100 in-[html.dark]:bg-zinc-800 border border-zinc-300 in-[html.dark]:border-white/20" />
              <div className="w-8 h-8 rounded-xl bg-zinc-100 in-[html.dark]:bg-zinc-800 border border-zinc-300 in-[html.dark]:border-white/20" />
            </>
          )}
        </div>
      </div>
      <button
        onClick={() => setBalanced((b) => !b)}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {balanced ? 'Balanced Weight' : 'Unbalanced'}
      </button>
    </div>
  )
})

// 134. Visual Rhythm · 视觉节奏
export const VisualRhythmDemo = React.memo(() => {
  const [rhythmic, setRhythmic] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className={rhythmic ? 'flex gap-2 items-center my-auto' : 'flex gap-0.5 items-end my-auto'}>
        {[1, 2, 3, 4].map((n, i) => (
          <div
            key={n}
            style={{ height: rhythmic ? 56 : [28, 72, 36, 62][i] }}
            className="flex-1 rounded-lg bg-indigo-500/25 border border-indigo-400/35 flex items-center justify-center text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300"
          >
            8px
          </div>
        ))}
      </div>
      <button
        onClick={() => setRhythmic((r) => !r)}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {rhythmic ? '8px Modular Rhythm' : 'Erratic Spacing'}
      </button>
    </div>
  )
})

// 135. Perceptual Uniformity · 感知均匀性
export const PerceptualUniformityDemo = React.memo(() => {
  const [oklch, setOklch] = useState(true)
  const hslColors = ['hsl(0,90%,50%)', 'hsl(60,90%,50%)', 'hsl(120,90%,50%)', 'hsl(240,90%,50%)']
  const oklchColors = ['oklch(0.68 0.16 25)', 'oklch(0.68 0.16 95)', 'oklch(0.68 0.16 145)', 'oklch(0.68 0.16 260)']
  const list = oklch ? oklchColors : hslColors

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-4 gap-2 my-auto">
        {list.map((bg, i) => (
          <div
            key={i}
            style={{ background: bg }}
            className="h-16 rounded-xl flex items-end p-1.5 text-[9px] font-mono text-black font-bold"
          >
            {oklch ? 'L=0.68' : 'L=50%'}
          </div>
        ))}
      </div>
      <button
        onClick={() => setOklch((o) => !o)}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Space: {oklch ? 'OKLCH (Uniform)' : 'HSL (Uneven)'}
      </button>
    </div>
  )
})
