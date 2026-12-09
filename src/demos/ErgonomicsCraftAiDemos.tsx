import React, { useState, useEffect, useRef } from 'react'
import { Play, Sparkles, Sun, Smartphone } from 'lucide-react'

// 136. Fitts's Law · 菲茨定律
export const FittsLawDemo = React.memo(() => {
  const [start, setStart] = useState<number>(Date.now())
  const [ms, setMs] = useState<number | null>(null)
  const [easy, setEasy] = useState(true)

  const hit = () => {
    setMs(Date.now() - start)
    setStart(Date.now())
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        <span>{easy ? 'Large & Close Target' : 'Tiny & Distant Target'}</span>
        <span className="text-emerald-700 in-[html.dark]:text-emerald-400">{ms ? `${ms}ms` : 'Click target'}</span>
      </div>
      <div className={`flex-1 flex ${easy ? 'items-center justify-center' : 'items-start justify-end p-1'}`}>
        <button
          onClick={hit}
          className={`rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold cursor-pointer transition-all ${
            easy ? 'px-6 py-4 text-sm' : 'w-5 h-5 text-[9px]'
          }`}
        >
          {easy ? 'HIT ME' : '×'}
        </button>
      </div>
      <button
        onClick={() => {
          setEasy((e) => !e)
          setStart(Date.now())
        }}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Toggle Target Size
      </button>
    </div>
  )
})

// 137. Steering Law · 导引定律
export const SteeringLawDemo = React.memo(() => {
  const [wide, setWide] = useState(true)
  const [hits, setHits] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <span className="text-[10px] font-mono text-rose-700 in-[html.dark]:text-rose-300">Wall Hits: {hits}</span>
      <div
        onMouseLeave={() => setHits((h) => h + 1)}
        style={{ height: wide ? 44 : 14 }}
        className="w-full rounded-lg bg-indigo-500/20 border border-indigo-400/50 flex items-center justify-between px-3 text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300 transition-all"
      >
        <span>START</span>
        <span>STEER THROUGH →</span>
        <span>END</span>
      </div>
      <button
        onClick={() => {
          setWide((w) => !w)
          setHits(0)
        }}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Corridor: {wide ? 'Wide (44px)' : 'Narrow (14px)'}
      </button>
    </div>
  )
})

// 138. Optical Alignment · 光学对齐
export const OpticalAlignmentDemo = React.memo(() => {
  const [optical, setOptical] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between">
      <div className="my-auto border-l border-rose-500/70 pl-3 space-y-1">
        <div
          className="text-lg font-bold text-zinc-900 in-[html.dark]:text-zinc-100 leading-none transition-transform"
          style={{ transform: optical ? 'translateX(-6px)' : 'translateX(0)' }}
        >
          “Craft matters.”
        </div>
        <div className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">Hanging quote aligns body edge</div>
      </div>
      <button
        onClick={() => setOptical((o) => !o)}
        className="self-center px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {optical ? 'Optical (-6px quote)' : 'Geometric (0px)'}
      </button>
    </div>
  )
})

// 139. Optical Centering · 光学居中
export const OpticalCenteringDemo = React.memo(() => {
  const [optical, setOptical] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between">
      <div className="my-auto w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg">
        <Play
          className="w-7 h-7 fill-zinc-950 text-zinc-950 transition-transform"
          style={{ transform: optical ? 'translateX(2.5px)' : 'translateX(0)' }}
        />
      </div>
      <button
        onClick={() => setOptical((o) => !o)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {optical ? 'Optical Center (+2.5px)' : 'Geometric Center (0px)'}
      </button>
    </div>
  )
})

// 140. Optical Sizing · 光学尺寸
export const OpticalSizingDemo = React.memo(() => {
  const [display, setDisplay] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between text-center">
      <div className="my-auto">
        {display ? (
          <div className="text-3xl font-black tracking-[-0.04em] text-zinc-900 in-[html.dark]:text-zinc-100">Display Tight</div>
        ) : (
          <div className="text-xs font-medium tracking-[0.06em] text-zinc-700 in-[html.dark]:text-zinc-300 uppercase">
            Micro Caption · Wide Tracking
          </div>
        )}
      </div>
      <button
        onClick={() => setDisplay((d) => !d)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Mode: {display ? 'Display (30px / -0.04em)' : 'Caption (12px / +0.06em)'}
      </button>
    </div>
  )
})

// 141. Glyph Overshoot · 字形超调
export const GlyphOvershootDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-center gap-2">
      <div className="relative px-4 py-1 border-y border-rose-500/70">
        <div className="text-5xl font-black leading-none tracking-tight text-zinc-900 in-[html.dark]:text-zinc-100 select-none">HO</div>
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400 text-center">
        圆形 O 略微超出红色顶线/基线，视觉上才与方形 H 等高
      </span>
    </div>
  )
})

// 142. Baseline Alignment · 基线对齐
export const BaselineAlignmentDemo = React.memo(() => {
  const [baseline, setBaseline] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between">
      <div
        className={`my-auto flex gap-2 border-b border-rose-500/60 pb-0.5 ${
          baseline ? 'items-baseline' : 'items-center'
        }`}
      >
        <span className="text-xs font-mono text-zinc-600 in-[html.dark]:text-zinc-400">USD</span>
        <span className="text-3xl font-black text-zinc-900 in-[html.dark]:text-zinc-100">128</span>
        <span className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">/ month</span>
      </div>
      <button
        onClick={() => setBaseline((b) => !b)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {baseline ? 'items-baseline ✓' : 'items-center (错位)'}
      </button>
    </div>
  )
})

// 143. Tabular Numerals · 等宽数字
export const TabularNumeralsDemo = React.memo(() => {
  const [ms, setMs] = useState(1234)
  const [tab, setTab] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setMs((m) => (m + 73) % 9999), 80)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between">
      <div
        className={`my-auto text-3xl font-bold text-zinc-900 in-[html.dark]:text-zinc-100 border border-zinc-200 in-[html.dark]:border-white/10 px-3 py-1 rounded-lg ${
          tab ? 'tabular-nums' : ''
        }`}
      >
        {(ms / 100).toFixed(2)}s
      </div>
      <button
        onClick={() => setTab((t) => !t)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {tab ? 'tabular-nums (稳如磐石)' : 'proportional (左右抖动)'}
      </button>
    </div>
  )
})

// 144. Kerning · 字偶间距
export const KerningDemo = React.memo(() => {
  const [kern, setKern] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between">
      <div
        className="my-auto text-3xl font-black text-zinc-900 in-[html.dark]:text-zinc-100"
        style={{
          fontKerning: kern ? 'normal' : 'none',
          letterSpacing: kern ? '-0.02em' : '0.06em',
        }}
      >
        AVATAR
      </div>
      <button
        onClick={() => setKern((k) => !k)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Kerning: {kern ? 'Optical Normal' : 'Unkerned Gaps'}
      </button>
    </div>
  )
})

// 145. Dynamic Type · 动态字号
export const DynamicTypeDemo = React.memo(() => {
  const [scale, setScale] = useState(14)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="my-auto rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 p-2.5 overflow-hidden">
        <div style={{ fontSize: `${scale}px` }} className="font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 leading-snug break-words">
          Adaptive Title
        </div>
        <div style={{ fontSize: `${Math.max(10, scale - 3)}px` }} className="text-zinc-600 in-[html.dark]:text-zinc-400 mt-0.5 leading-snug">
          Wraps cleanly without clipping
        </div>
      </div>
      <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        <span>XS</span>
        <input
          type="range"
          min={12}
          max={22}
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
          className="flex-1 accent-indigo-400 cursor-pointer"
        />
        <span>XXL</span>
      </div>
    </div>
  )
})

// 146. Situational Disability · 情境性能力受限
export const SituationalDisabilityDemo = React.memo(() => {
  const [mode, setMode] = useState<'normal' | 'sunlight' | 'onehand'>('sunlight')
  return (
    <div
      className={`h-full w-full p-3 flex flex-col justify-between transition-colors ${
        mode === 'sunlight' ? 'bg-white text-black' : 'bg-zinc-50 in-[html.dark]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100'
      }`}
    >
      <div className="flex gap-1.5">
        <button
          onClick={() => setMode('sunlight')}
          className={`flex-1 py-1 rounded text-[10px] font-semibold flex items-center justify-center gap-1 cursor-pointer ${
            mode === 'sunlight' ? 'bg-black text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          <Sun className="w-3 h-3" /> 强光高对比
        </button>
        <button
          onClick={() => setMode('onehand')}
          className={`flex-1 py-1 rounded text-[10px] font-semibold flex items-center justify-center gap-1 cursor-pointer ${
            mode === 'onehand' ? 'bg-indigo-600 text-white' : 'bg-black/10 text-zinc-500'
          }`}
        >
          <Smartphone className="w-3 h-3" /> 单手大热区
        </button>
      </div>
      <button
        className={`w-full rounded-xl font-black transition-all ${
          mode === 'sunlight'
            ? 'py-3 bg-black text-yellow-300 border-2 border-black text-sm'
            : 'py-4 bg-indigo-600 text-white text-base'
        }`}
      >
        Primary Action
      </button>
    </div>
  )
})

// 147. Mixed-Initiative Interaction · 混合主动性交互
export const MixedInitiativeDemo = React.memo(() => {
  const [text, setText] = useState('Build a pricing page')
  const [applied, setApplied] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-xs text-zinc-900 in-[html.dark]:text-zinc-100">{text}</div>
      <div className="p-2.5 rounded-xl bg-indigo-500/15 border border-indigo-400/35 flex items-center justify-between gap-2">
        <div className="text-[11px] text-indigo-700 in-[html.dark]:text-indigo-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>{applied ? 'Added Annual Toggle ✓' : 'AI Suggestion: Add Annual/Monthly toggle?'}</span>
        </div>
        {!applied && (
          <button
            onClick={() => {
              setText((t) => `${t} + Annual Toggle`)
              setApplied(true)
            }}
            className="shrink-0 px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-bold cursor-pointer"
          >
            Accept
          </button>
        )}
      </div>
    </div>
  )
})

// 148. Adjustable Autonomy · 可调节自主性
export const AdjustableAutonomyDemo = React.memo(() => {
  const [level, setLevel] = useState<0 | 1 | 2>(1)
  const labels = ['Suggest Only (仅建议)', 'Ask Before Acting (确认执行)', 'Auto + Undo (自动可撤销)']
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="my-auto p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-center">
        <div className="text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">AUTONOMY LEVEL {level + 1}/3</div>
        <div className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100 mt-1">{labels[level]}</div>
      </div>
      <input
        type="range"
        min={0}
        max={2}
        value={level}
        onChange={(e) => setLevel(Number(e.target.value) as 0 | 1 | 2)}
        className="w-full accent-indigo-400 cursor-pointer"
      />
    </div>
  )
})

// 149. Trust Calibration · 信任校准
export const TrustCalibrationDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">AI Summary</span>
        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[10px] font-mono text-amber-700 in-[html.dark]:text-amber-300">
          Confidence: 76% (Medium)
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 overflow-hidden">
        <div className="h-full w-[76%] bg-amber-400" />
      </div>
      <div className="flex gap-1.5 text-[10px] font-mono">
        <span className="px-2 py-0.5 rounded bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300">Source: Q3.pdf p.4</span>
        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 in-[html.dark]:text-amber-300">Verify 2026 forecast</span>
      </div>
    </div>
  )
})
