import { portraitPhoto } from '../data/studioImages'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, X, Check, ChevronRight, Folder, File, ArrowUpDown, Plus, Minus, Info
} from 'lucide-react'

// 175. Meter · 用量仪表条
export const MeterDemo = React.memo(() => {
  const [val, setVal] = useState(72)
  const color = val > 85 ? 'bg-rose-500' : val > 60 ? 'bg-amber-400' : 'bg-emerald-400'
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between">
      <div className="flex justify-between text-xs">
        <span className="text-zinc-700 in-[html.dark]:text-zinc-300">Token Quota</span>
        <span className="font-mono text-zinc-900 in-[html.dark]:text-zinc-100">{val}%</span>
      </div>
      <div className="h-3 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 overflow-hidden">
        <div className={`h-full transition-all ${color}`} style={{ width: `${val}%` }} />
      </div>
      <input
        type="range"
        min={5}
        max={100}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-full accent-indigo-400 cursor-pointer"
      />
    </div>
  )
})

// 176. Modal · 模态对话框
export const ModalDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center overflow-hidden">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
      >
        Open Modal
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-10"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-3.5 space-y-2 shadow-2xl"
            >
              <div className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Confirm Deployment?</div>
              <p className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">This will publish 244 assets to production.</p>
              <div className="flex justify-end gap-2 pt-1">
                <button onClick={() => setOpen(false)} className="px-2.5 py-1 rounded bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer">
                  Cancel
                </button>
                <button onClick={() => setOpen(false)} className="px-2.5 py-1 rounded bg-indigo-600 text-[11px] text-white font-semibold cursor-pointer">
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})

// 177. Notification · 状态通知卡片
export const NotificationDemo = React.memo(() => {
  const [tone, setTone] = useState<'success' | 'info'>('success')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="my-auto p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 flex items-start gap-2.5">
        <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${tone === 'success' ? 'bg-emerald-400' : 'bg-sky-400'}`} />
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100">
            {tone === 'success' ? 'Build Succeeded' : 'New Model Available'}
          </div>
          <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-0.5">All checks passed in 4.1s</div>
        </div>
      </div>
      <button
        onClick={() => setTone((t) => (t === 'success' ? 'info' : 'success'))}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Toggle Tone
      </button>
    </div>
  )
})

// 178. Number Field · 步进数字框
export const NumberFieldDemo = React.memo(() => {
  const [num, setNum] = useState(4)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="inline-flex items-center rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 overflow-hidden">
        <button
          onClick={() => setNum((n) => Math.max(1, n - 1))}
          className="px-3 py-2 hover:bg-zinc-100 in-[html.dark]:hover:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300 cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="px-4 text-sm font-mono font-bold text-zinc-900 in-[html.dark]:text-zinc-100 tabular-nums">{num} GPUs</span>
        <button
          onClick={() => setNum((n) => Math.min(16, n + 1))}
          className="px-3 py-2 hover:bg-zinc-100 in-[html.dark]:hover:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
})

// 179. Pagination · 分页器
export const PaginationDemo = React.memo(() => {
  const [page, setPage] = useState(2)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, '...', 12].map((p, i) => (
          <button
            key={i}
            disabled={p === '...'}
            onClick={() => typeof p === 'number' && setPage(p)}
            className={`w-7 h-7 rounded-lg text-xs font-mono cursor-pointer ${
              page === p
                ? 'bg-indigo-600 text-white font-bold'
                : p === '...'
                  ? 'text-zinc-600 in-[html.dark]:text-zinc-400 cursor-default'
                  : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-700 in-[html.dark]:text-zinc-300 hover:bg-zinc-100 in-[html.dark]:hover:bg-zinc-800'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">Page {page} of 12</span>
    </div>
  )
})

// 180. Popover · 锚点气泡浮层
export const PopoverDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-3.5 py-1.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Model Info ▾
      </button>
      {open && (
        <div className="mt-2 w-48 p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-indigo-400/40 shadow-2xl text-[11px] text-zinc-700 in-[html.dark]:text-zinc-300">
          <div className="font-bold text-zinc-900 in-[html.dark]:text-zinc-100 mb-0.5">Context: 2M Tokens</div>
          Anchored rich popover with arrow &amp; actions.
        </div>
      )}
    </div>
  )
})

// 181. Progress · 线性与环形进度
export const ProgressDemo = React.memo(() => {
  const [pct, setPct] = useState(65)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between items-center">
      <div className="flex items-center gap-4 my-auto w-full">
        <svg className="w-12 h-12 -rotate-90 shrink-0">
          <circle cx="24" cy="24" r="19" fill="none" className="stroke-zinc-200 in-[html.dark]:stroke-zinc-800" strokeWidth="4" />
          <circle
            cx="24"
            cy="24"
            r="19"
            fill="none"
            stroke="#6366f1"
            strokeWidth="4"
            strokeDasharray={119}
            strokeDashoffset={119 * (1 - pct / 100)}
          />
        </svg>
        <div className="flex-1 space-y-1.5">
          <div className="h-2 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 overflow-hidden">
            <div className="h-full bg-indigo-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">{pct}% Complete</div>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        className="w-full accent-indigo-400 cursor-pointer"
      />
    </div>
  )
})

// 182. Radio · 单选与卡片单选
export const RadioDemo = React.memo(() => {
  const [plan, setPlan] = useState<'Pro' | 'Team'>('Pro')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-2">
      {(['Pro', 'Team'] as const).map((p) => (
        <button
          key={p}
          onClick={() => setPlan(p)}
          className={`px-3 py-2 rounded-xl border flex items-center justify-between text-xs cursor-pointer ${
            plan === p ? 'bg-indigo-500/15 border-indigo-400 text-zinc-900 in-[html.dark]:text-zinc-100' : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
          }`}
        >
          <span className="font-semibold">{p} Plan</span>
          <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${plan === p ? 'border-indigo-400' : 'border-zinc-300 in-[html.dark]:border-zinc-600'}`}>
            {plan === p && <span className="w-2 h-2 rounded-full bg-indigo-400" />}
          </span>
        </button>
      ))}
    </div>
  )
})

// 183. Segmented Control · 分段滑块切换
export const SegmentedControlDemo = React.memo(() => {
  const [tab, setTab] = useState<'Preview' | 'Code' | 'Tokens'>('Preview')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="relative flex p-1 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10">
        {(['Preview', 'Code', 'Tokens'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`relative z-10 px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
              tab === t ? 'text-zinc-900 in-[html.dark]:text-zinc-100' : 'text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            {tab === t && (
              <motion.span
                layoutId="seg-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="absolute inset-0 rounded-lg bg-indigo-500 -z-10"
              />
            )}
            {t}
          </button>
        ))}
      </div>
    </div>
  )
})

// 184. Search Field · 搜索输入框
export const SearchFieldDemo = React.memo(() => {
  const [q, setQ] = useState('BoardUI')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex items-center justify-center">
      <div className="relative w-full">
        <Search className="w-3.5 h-3.5 text-zinc-600 in-[html.dark]:text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search components..."
          className="w-full pl-8 pr-8 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none focus:border-indigo-400"
        />
        {q && (
          <button
            onClick={() => setQ('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-600 in-[html.dark]:text-zinc-400 hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  )
})

// 185. Select · 单选列表框
export const SelectDemo = React.memo(() => {
  const [val, setVal] = useState('Tailwind v4')
  const opts = ['Tailwind v4', 'React Aria', 'Framer Motion']
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-1">
      {opts.map((o) => (
        <button
          key={o}
          onClick={() => setVal(o)}
          className={`px-3 py-1.5 rounded-lg text-xs flex justify-between items-center cursor-pointer ${
            val === o ? 'bg-indigo-500/20 text-indigo-700 in-[html.dark]:text-indigo-300 border border-indigo-400/40' : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          <span>{o}</span>
          {val === o && <Check className="w-3.5 h-3.5" />}
        </button>
      ))}
    </div>
  )
})

// 186. Skeleton · 骨架屏占位
export const SkeletonDemo = React.memo(() => {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="my-auto p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 flex items-center gap-3">
        {loaded ? (
          <>
            <img src={portraitPhoto} alt="Profile" className="w-10 h-10 rounded-full object-cover object-top" />
            <div>
              <div className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Lauren Chen</div>
              <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">Staff Product Designer</div>
            </div>
          </>
        ) : (
          <>
            <div className="w-10 h-10 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 animate-pulse" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-24 rounded bg-zinc-100 in-[html.dark]:bg-zinc-800 animate-pulse" />
              <div className="h-2.5 w-32 rounded bg-zinc-100 in-[html.dark]:bg-zinc-800 animate-pulse" />
            </div>
          </>
        )}
      </div>
      <button
        onClick={() => setLoaded((l) => !l)}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {loaded ? 'Show Skeleton' : 'Load Content'}
      </button>
    </div>
  )
})

// 187. Slider · 单值与区间滑块
export const SliderDemo = React.memo(() => {
  const [min, setMin] = useState(25)
  const [max, setMax] = useState(75)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between">
      <div className="text-xs font-mono text-indigo-700 in-[html.dark]:text-indigo-300 text-center">
        Range: {min}% — {max}%
      </div>
      <div className="space-y-2">
        <input
          type="range"
          min={0}
          max={max - 5}
          value={min}
          onChange={(e) => setMin(Number(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <input
          type="range"
          min={min + 5}
          max={100}
          value={max}
          onChange={(e) => setMax(Number(e.target.value))}
          className="w-full accent-indigo-400 cursor-pointer"
        />
      </div>
    </div>
  )
})

// 188. Social Button · 第三方登录按钮
export const SocialButtonDemo = React.memo(() => {
  const [provider, setProvider] = useState<string | null>(null)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-2">
      {['Continue with Google', 'Continue with GitHub'].map((label) => (
        <button
          key={label}
          onClick={() => setProvider(label)}
          className="w-full py-1.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 hover:bg-zinc-100 in-[html.dark]:hover:bg-zinc-800 border border-zinc-200 in-[html.dark]:border-white/15 text-xs font-medium text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
        >
          {provider === label ? `Redirecting (${label})...` : label}
        </button>
      ))}
    </div>
  )
})

// 189. Spinner · 轨道光环加载器
export const SpinnerDemo = React.memo(() => {
  const [fast, setFast] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-between">
      <div className="my-auto relative w-12 h-12 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border-2 border-indigo-500/20 border-t-indigo-400 animate-spin"
          style={{ animationDuration: fast ? '0.45s' : '1s' }}
        />
        <div
          className="w-6 h-6 rounded-full border-2 border-cyan-400/20 border-b-cyan-300 animate-spin"
          style={{ animationDuration: fast ? '0.6s' : '1.4s', animationDirection: 'reverse' }}
        />
      </div>
      <button
        onClick={() => setFast((f) => !f)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Speed: {fast ? 'Fast' : 'Normal'}
      </button>
    </div>
  )
})

// 190. Switch · 弹性开关
export const SwitchDemo = React.memo(() => {
  const [on, setOn] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex items-center justify-center">
      <button
        onClick={() => setOn((v) => !v)}
        className="w-full px-3 py-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 flex items-center justify-between cursor-pointer"
      >
        <span className="text-xs font-medium text-zinc-900 in-[html.dark]:text-zinc-100">Auto-Sync Tokens</span>
        <div className={`w-11 h-6 rounded-full p-0.5 transition-colors ${on ? 'bg-indigo-500' : 'bg-zinc-200 in-[html.dark]:bg-zinc-700'}`}>
          <motion.div
            animate={{ x: on ? 20 : 0 }}
            transition={{ type: 'spring', stiffness: 450, damping: 25 }}
            className="w-5 h-5 rounded-full bg-white shadow"
          />
        </div>
      </button>
    </div>
  )
})

// 191. Table · 可排序吸顶表格
export const TableDemo = React.memo(() => {
  const [desc, setDesc] = useState(true)
  const rows = [
    { name: 'Button', ms: 12 },
    { name: 'Chart', ms: 48 },
    { name: 'Grid', ms: 26 },
  ].sort((a, b) => (desc ? b.ms - a.ms : a.ms - b.ms))

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center">
      <div className="rounded-xl border border-zinc-200 in-[html.dark]:border-white/10 overflow-hidden text-xs">
        <div className="grid grid-cols-2 bg-white in-[html.dark]:bg-zinc-900 px-3 py-1.5 text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
          <span>COMPONENT</span>
          <button onClick={() => setDesc((d) => !d)} className="flex items-center justify-end gap-1 text-indigo-700 in-[html.dark]:text-indigo-300 cursor-pointer">
            RENDER <ArrowUpDown className="w-3 h-3" />
          </button>
        </div>
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-2 px-3 py-1.5 border-t border-zinc-200 in-[html.dark]:border-white/5 text-zinc-800 in-[html.dark]:text-zinc-200">
            <span>{r.name}</span>
            <span className="text-right font-mono text-emerald-700 in-[html.dark]:text-emerald-300">{r.ms}ms</span>
          </div>
        ))}
      </div>
    </div>
  )
})

// 192. Tabs · 下划线与胶囊标签页
export const TabsDemo = React.memo(() => {
  const [tab, setTab] = useState(0)
  const names = ['Overview', 'API', 'Tokens']
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex border-b border-zinc-200 in-[html.dark]:border-white/10">
        {names.map((n, i) => (
          <button
            key={n}
            onClick={() => setTab(i)}
            className={`relative px-3 py-2 text-xs font-medium cursor-pointer ${tab === i ? 'text-zinc-900 in-[html.dark]:text-zinc-100' : 'text-zinc-600 in-[html.dark]:text-zinc-400'}`}
          >
            {n}
            {tab === i && (
              <motion.div layoutId="tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-indigo-400" />
            )}
          </button>
        ))}
      </div>
      <div className="my-auto p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 text-xs text-zinc-700 in-[html.dark]:text-zinc-300">
        Viewing <strong className="text-zinc-900 in-[html.dark]:text-zinc-100">{names[tab]}</strong> panel
      </div>
    </div>
  )
})

// 193. Tag Group · 标签组
export const TagGroupDemo = React.memo(() => {
  const [selected, setSelected] = useState<string[]>(['AI'])
  const tags = ['AI', 'Charts', 'Forms', 'Layout']
  const toggle = (t: string) =>
    setSelected((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-wrap items-center justify-center gap-2 content-center">
      {tags.map((t) => {
        const active = selected.includes(t)
        return (
          <button
            key={t}
            onClick={() => toggle(t)}
            className={`px-3 py-1 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
              active ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            #{t}
          </button>
        )
      })}
    </div>
  )
})

// 194. Textarea · 自适应多行文本
export const TextareaDemo = React.memo(() => {
  const [text, setText] = useState('Prompting a clean dashboard...')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 120))}
        rows={3}
        className="w-full rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-2.5 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none resize-none focus:border-indigo-400"
      />
      <div className="text-right text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">{text.length} / 120 chars</div>
    </div>
  )
})

// 195. Time Field · 分段时钟输入
export const TimeFieldDemo = React.memo(() => {
  const [hr, setHr] = useState(9)
  const [min, setMin] = useState(30)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-2">
      <div className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 font-mono text-base text-zinc-900 in-[html.dark]:text-zinc-100">
        <button onClick={() => setHr((h) => (h % 12) + 1)} className="px-1.5 rounded hover:bg-indigo-500/30 cursor-pointer">
          {String(hr).padStart(2, '0')}
        </button>
        <span>:</span>
        <button onClick={() => setMin((m) => (m + 15) % 60)} className="px-1.5 rounded hover:bg-indigo-500/30 cursor-pointer">
          {String(min).padStart(2, '0')}
        </button>
        <span className="text-xs text-indigo-700 in-[html.dark]:text-indigo-300 ml-1">AM</span>
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">点击小时/分钟分段步进</span>
    </div>
  )
})

// 196. Toast · 全局堆叠轻提示
export const ToastDemo = React.memo(() => {
  const [toasts, setToasts] = useState<number[]>([1])
  const add = () => {
    const id = Date.now()
    setToasts((t) => [...t.slice(-1), id])
  }
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center">
      <button onClick={add} className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer">
        Trigger Toast
      </button>
      <div className="absolute bottom-2.5 inset-x-3 space-y-1">
        {toasts.map((id, idx) => (
          <div
            key={id}
            className="px-3 py-1.5 rounded-lg bg-zinc-100 in-[html.dark]:bg-zinc-800 border border-zinc-200 in-[html.dark]:border-white/15 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 flex justify-between items-center shadow-lg"
          >
            <span>Saved changes (#{idx + 1})</span>
            <button onClick={() => setToasts((t) => t.filter((x) => x !== id))} className="text-zinc-600 in-[html.dark]:text-zinc-400 cursor-pointer">
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
})

// 197. Tree View · 树形文件夹视图
export const TreeViewDemo = React.memo(() => {
  const [open, setOpen] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center text-xs">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-zinc-100/80 in-[html.dark]:hover:bg-white/5 text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-90' : ''}`} />
        <Folder className="w-3.5 h-3.5 text-amber-700 in-[html.dark]:text-amber-400" />
        <span>components/base</span>
      </button>
      {open && (
        <div className="pl-6 space-y-1 mt-1 text-zinc-700 in-[html.dark]:text-zinc-300">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-700 in-[html.dark]:text-indigo-300">
            <File className="w-3 h-3" /> button.tsx
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5">
            <File className="w-3 h-3 text-zinc-600 in-[html.dark]:text-zinc-400" /> token-input.tsx
          </div>
        </div>
      )}
    </div>
  )
})

// 198. Tooltip · 悬停提示框
export const TooltipDemo = React.memo(() => {
  const [hover, setHover] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="relative">
        {hover && (
          <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white text-zinc-950 text-[10px] font-bold shadow-xl">
            Shortcut: ⌘K
          </div>
        )}
        <button
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="px-3.5 py-1.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center gap-1.5 cursor-pointer"
        >
          <Info className="w-3.5 h-3.5 text-indigo-700 in-[html.dark]:text-indigo-400" /> Hover Me
        </button>
      </div>
    </div>
  )
})
