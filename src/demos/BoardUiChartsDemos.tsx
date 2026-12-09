import React, { useState } from 'react'

// 217. Revenue Chart · 同比面积虚线折线图
export const RevenueChartDemo = React.memo(() => {
  const [q, setQ] = useState<'Q1' | 'Q2'>('Q2')
  const path = q === 'Q2' ? 'M 0 65 Q 50 55 95 40 T 190 22 T 260 12' : 'M 0 70 Q 60 45 120 50 T 260 25'
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="flex justify-between text-[11px]">
        <span className="font-bold text-white">Revenue {q}</span>
        <button onClick={() => setQ((v) => (v === 'Q2' ? 'Q1' : 'Q2'))} className="text-indigo-400 font-mono cursor-pointer">
          Switch {q === 'Q2' ? 'Q1' : 'Q2'}
        </button>
      </div>
      <svg viewBox="0 0 260 80" className="w-full h-24 overflow-visible">
        <path d="M 0 72 Q 70 60 140 55 T 260 35" fill="none" stroke="#52525b" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={`${path} L 260 80 L 0 80 Z`} fill="rgba(99,102,241,0.22)" />
        <path d={path} fill="none" stroke="#818cf8" strokeWidth="2.5" />
      </svg>
    </div>
  )
})

// 218. Activity Rings · 苹果风同心圆环图
export const ActivityRingsDemo = React.memo(() => {
  const [week, setWeek] = useState(false)
  const vals = week ? [0.92, 0.78, 0.65] : [0.82, 0.68, 0.54]
  const rings = [
    { r: 34, color: '#f43f5e', v: vals[0] },
    { r: 25, color: '#10b981', v: vals[1] },
    { r: 16, color: '#06b6d4', v: vals[2] },
  ]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col items-center justify-between">
      <svg viewBox="0 0 90 90" className="w-24 h-24 -rotate-90 my-auto">
        {rings.map((ring) => {
          const c = 2 * Math.PI * ring.r
          return (
            <g key={ring.r}>
              <circle cx="45" cy="45" r={ring.r} fill="none" stroke={ring.color} strokeOpacity="0.18" strokeWidth="6" />
              <circle
                cx="45"
                cy="45"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - ring.v)}
              />
            </g>
          )
        })}
      </svg>
      <button onClick={() => setWeek((w) => !w)} className="px-2.5 py-0.5 rounded bg-white/10 text-[10px] text-white cursor-pointer">
        {week ? 'Weekly Rings' : 'Today Rings'}
      </button>
    </div>
  )
})

// 219. Area Chart · 堆叠面积图
export const AreaChartDemo = React.memo(() => {
  const [stacked, setStacked] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <svg viewBox="0 0 240 80" className="w-full h-24 my-auto">
        <path d="M 0 65 L 60 50 L 120 55 L 180 32 L 240 24 L 240 80 L 0 80 Z" fill="rgba(16,185,129,0.35)" />
        <path
          d={stacked ? 'M 0 42 L 60 28 L 120 34 L 180 14 L 240 10 L 240 80 L 0 80 Z' : 'M 0 58 L 60 44 L 120 48 L 180 38 L 240 30 L 240 80 L 0 80 Z'}
          fill="rgba(99,102,241,0.35)"
        />
      </svg>
      <button onClick={() => setStacked((s) => !s)} className="self-end px-2.5 py-0.5 rounded bg-white/10 text-[10px] text-white cursor-pointer">
        Mode: {stacked ? 'Stacked' : 'Overlapping'}
      </button>
    </div>
  )
})

// 220. Bar List · 排行占比条形列表
export const BarListDemo = React.memo(() => {
  const [tab, setTab] = useState<'traffic' | 'conv'>('traffic')
  const rows = tab === 'traffic' ? [['Direct', 82], ['Search', 64], ['Social', 38]] : [['Direct', 48], ['Search', 76], ['Social', 29]]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="space-y-1.5 my-auto">
        {rows.map(([label, pct]) => (
          <div key={String(label)} className="relative h-6 rounded-md bg-zinc-900 overflow-hidden flex items-center justify-between px-2.5 text-[11px]">
            <div className="absolute inset-y-0 left-0 bg-indigo-500/25" style={{ width: `${pct}%` }} />
            <span className="relative z-10 text-zinc-200">{label}</span>
            <span className="relative z-10 font-mono text-indigo-300">{pct}%</span>
          </div>
        ))}
      </div>
      <button onClick={() => setTab((t) => (t === 'traffic' ? 'conv' : 'traffic'))} className="self-end text-[10px] text-indigo-300 cursor-pointer">
        Switch: {tab}
      </button>
    </div>
  )
})

// 221. Combo Chart · 柱线双轴组合图
export const ComboChartDemo = React.memo(() => {
  const bars = [35, 52, 44, 68, 58]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center">
      <svg viewBox="0 0 220 90" className="w-full h-28">
        {bars.map((h, i) => (
          <rect key={i} x={18 + i * 40} y={85 - h} width="20" height={h} rx="4" fill="rgba(99,102,241,0.45)" />
        ))}
        <polyline
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.5"
          points="28,45 68,30 108,38 148,18 188,22"
        />
      </svg>
    </div>
  )
})

// 222. Contributions Heatmap · GitHub 活跃热力图
export const ContributionsHeatmapDemo = React.memo(() => {
  const shades = ['bg-zinc-900', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-400']
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center gap-2">
      <div className="grid grid-cols-12 gap-1">
        {Array.from({ length: 48 }).map((_, i) => (
          <div key={i} className={`h-3.5 rounded-sm ${shades[(i * 7 + 3) % shades.length]}`} />
        ))}
      </div>
      <span className="text-[10px] font-mono text-zinc-400 text-right">1,428 contributions</span>
    </div>
  )
})

// 223. Earnings Chart · 周期对比柱状图
export const EarningsChartDemo = React.memo(() => {
  const [q, setQ] = useState(true)
  const pairs = q ? [[55, 42], [72, 58], [64, 50], [82, 66]] : [[48, 40], [60, 52], [75, 62], [68, 55]]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="flex items-end justify-around h-24 px-2">
        {pairs.map(([a, b], i) => (
          <div key={i} className="flex items-end gap-1">
            <div className="w-3.5 rounded-t bg-indigo-500" style={{ height: a }} />
            <div className="w-3.5 rounded-t bg-zinc-700" style={{ height: b }} />
          </div>
        ))}
      </div>
      <button onClick={() => setQ((v) => !v)} className="self-end text-[10px] text-indigo-300 cursor-pointer">
        Toggle Period
      </button>
    </div>
  )
})

// 224. Funnel Chart · 漏斗转化率图
export const FunnelChartDemo = React.memo(() => {
  const stages = [
    { label: 'Visit', w: '100%', pct: '100%' },
    { label: 'Signup', w: '72%', pct: '72%' },
    { label: 'Active', w: '46%', pct: '46%' },
    { label: 'Paid', w: '24%', pct: '24%' },
  ]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center gap-1.5">
      {stages.map((s) => (
        <div key={s.label} className="flex items-center gap-2">
          <div
            style={{ width: s.w }}
            className="h-6 rounded-md bg-gradient-to-r from-indigo-500 to-cyan-500 px-2 flex items-center justify-between text-[10px] font-bold text-white"
          >
            <span>{s.label}</span>
            <span>{s.pct}</span>
          </div>
        </div>
      ))}
    </div>
  )
})

// 225. Heatmap Chart · 矩阵热力图
export const HeatmapChartDemo = React.memo(() => {
  const [warm, setWarm] = useState(false)
  const levels = [0.15, 0.4, 0.75, 0.95, 0.55, 0.25, 0.85, 0.6]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-6 gap-1 my-auto">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="h-6 rounded"
            style={{
              backgroundColor: warm ? `rgba(244,63,94,${levels[i % levels.length]})` : `rgba(99,102,241,${levels[i % levels.length]})`,
            }}
          />
        ))}
      </div>
      <button onClick={() => setWarm((w) => !w)} className="self-end text-[10px] text-zinc-300 cursor-pointer">
        Ramp: {warm ? 'Rose' : 'Indigo'}
      </button>
    </div>
  )
})

// 226. Most Active Days · 星期活跃柱状图
export const MostActiveDaysDemo = React.memo(() => {
  const days = [['M', 32], ['T', 48], ['W', 76], ['T', 54], ['F', 66], ['S', 28], ['S', 22]]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex items-end justify-around gap-1.5 pb-4">
      {days.map(([d, h], i) => (
        <div key={i} className="flex flex-col items-center gap-1 flex-1">
          <div
            className={`w-full rounded-t ${Number(h) === 76 ? 'bg-emerald-400' : 'bg-zinc-700'}`}
            style={{ height: `${h}px` }}
          />
          <span className="text-[10px] font-mono text-zinc-400">{d}</span>
        </div>
      ))}
    </div>
  )
})

// 227. Radar Chart · 多维能力雷达图
export const RadarChartDemo = React.memo(() => {
  const [alt, setAlt] = useState(false)
  const poly = alt ? '50,14 82,42 66,80 30,74 22,38' : '50,10 88,36 74,84 26,80 14,34'
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col items-center justify-between">
      <svg viewBox="0 0 100 100" className="w-28 h-28 my-auto">
        <polygon points="50,10 88,36 74,84 26,84 12,36" fill="none" stroke="#27272a" strokeWidth="1" />
        <polygon points="50,25 73,41 64,70 36,70 27,41" fill="none" stroke="#27272a" strokeWidth="1" />
        <polygon points={poly} fill="rgba(99,102,241,0.35)" stroke="#818cf8" strokeWidth="2" />
      </svg>
      <button onClick={() => setAlt((a) => !a)} className="text-[10px] text-indigo-300 cursor-pointer">
        Compare Model {alt ? 'B' : 'A'}
      </button>
    </div>
  )
})

// 228. Radial Gauge · 半圆与环形仪表盘
export const RadialGaugeDemo = React.memo(() => {
  const [pct, setPct] = useState(78)
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col items-center justify-between">
      <div className="relative flex flex-col items-center my-auto">
        <svg viewBox="0 0 120 70" className="w-32 h-20">
          <path d="M 15 60 A 45 45 0 0 1 105 60" fill="none" stroke="#27272a" strokeWidth="10" strokeLinecap="round" />
          <path
            d="M 15 60 A 45 45 0 0 1 105 60"
            fill="none"
            stroke="#10b981"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="141"
            strokeDashoffset={141 * (1 - pct / 100)}
          />
        </svg>
        <span className="-mt-6 text-lg font-black font-mono text-white">{pct}%</span>
      </div>
      <button onClick={() => setPct((p) => (p === 78 ? 92 : 78))} className="text-[10px] text-emerald-300 cursor-pointer">
        Toggle Threshold
      </button>
    </div>
  )
})

// 229. Line Chart · 平滑曲线面积图
export const LineChartDemo = React.memo(() => {
  const [smooth, setSmooth] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <svg viewBox="0 0 240 80" className="w-full h-24 my-auto">
        <path
          d={smooth ? 'M 0 60 C 50 20, 90 70, 140 30 C 180 5, 210 40, 240 15' : 'M 0 60 L 60 32 L 120 55 L 180 18 L 240 24'}
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2.5"
        />
      </svg>
      <button onClick={() => setSmooth((s) => !s)} className="self-end text-[10px] text-cyan-300 cursor-pointer">
        Curve: {smooth ? 'Smooth' : 'Sharp'}
      </button>
    </div>
  )
})

// 230. Sankey Chart · 桑基流向占比图
export const SankeyChartDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex items-center justify-center">
      <svg viewBox="0 0 240 100" className="w-full h-28">
        <rect x="10" y="15" width="12" height="70" rx="3" fill="#6366f1" />
        <rect x="218" y="10" width="12" height="40" rx="3" fill="#10b981" />
        <rect x="218" y="60" width="12" height="30" rx="3" fill="#f59e0b" />
        <path d="M 22 35 C 120 35, 120 30, 218 30" fill="none" stroke="rgba(16,185,129,0.45)" strokeWidth="26" />
        <path d="M 22 68 C 120 68, 120 75, 218 75" fill="none" stroke="rgba(245,158,11,0.4)" strokeWidth="18" />
      </svg>
    </div>
  )
})

// 231. Scatter & Bubble Chart · 散点气泡相关图
export const ScatterChartDemo = React.memo(() => {
  const [sized, setSized] = useState(true)
  const pts = [
    [30, 65, 6], [65, 52, 10], [105, 44, 7], [145, 28, 13], [190, 20, 9]
  ]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <svg viewBox="0 0 220 80" className="w-full h-24 my-auto">
        {pts.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={sized ? r : 4} fill="#ec4899" fillOpacity="0.65" stroke="#f9a8d4" strokeWidth="1" />
        ))}
      </svg>
      <button onClick={() => setSized((s) => !s)} className="self-end text-[10px] text-pink-300 cursor-pointer">
        {sized ? 'Bubble (Sized)' : 'Uniform Dots'}
      </button>
    </div>
  )
})

// 232. Sleep Score Card · 睡眠评分环形图
export const SleepScoreCardDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex items-center justify-between gap-3">
      <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#27272a" strokeWidth="7" />
          <circle cx="40" cy="40" r="32" fill="none" stroke="#8b5cf6" strokeWidth="7" strokeDasharray="201" strokeDashoffset="24" strokeLinecap="round" />
        </svg>
        <span className="absolute text-base font-black text-white">88</span>
      </div>
      <div className="flex-1 space-y-1 text-[11px]">
        <div className="flex justify-between text-zinc-300"><span>Deep</span><span className="font-mono text-violet-300">2h 10m</span></div>
        <div className="flex justify-between text-zinc-300"><span>REM</span><span className="font-mono text-cyan-300">1h 45m</span></div>
        <div className="flex justify-between text-zinc-300"><span>Light</span><span className="font-mono text-zinc-400">4h 05m</span></div>
      </div>
    </div>
  )
})

// 233. Stage Bars · 圆角胶囊阶段漏斗
export const StageBarsDemo = React.memo(() => {
  const bars = [['Impressions', 100, 'bg-sky-500'], ['Clicks', 64, 'bg-indigo-500'], ['Signups', 32, 'bg-emerald-500']]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center gap-2">
      {bars.map(([name, w, cls]) => (
        <div key={String(name)} className="space-y-0.5">
          <div className="flex justify-between text-[10px] text-zinc-400">
            <span>{name}</span>
            <span className="font-mono">{w}%</span>
          </div>
          <div className="h-3 rounded-full bg-zinc-900 overflow-hidden">
            <div className={`h-full rounded-full ${cls}`} style={{ width: `${w}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
})

// 234. Steps Chart · 每日步数目标线图
export const StepsChartDemo = React.memo(() => {
  const steps = [42, 68, 55, 76, 62, 70]
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center">
      <div className="relative h-24 flex items-end justify-around gap-2 border-b border-white/10 pb-1">
        <div className="absolute inset-x-0 bottom-14 border-t border-dashed border-amber-400/70">
          <span className="text-[9px] font-mono text-amber-300 bg-zinc-950 px-1">8k Goal</span>
        </div>
        {steps.map((h, i) => (
          <div
            key={i}
            className={`w-5 rounded-t ${h >= 56 ? 'bg-emerald-400' : 'bg-zinc-700'}`}
            style={{ height: `${h}px` }}
          />
        ))}
      </div>
    </div>
  )
})
