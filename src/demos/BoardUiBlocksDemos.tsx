import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles, Send, Globe, CheckCircle2, Circle, Paperclip, ChevronDown,
  Bell, Settings, TrendingUp, PanelLeft
} from 'lucide-react'

// 199. Agent Thinking · 智能体思考指示器
export const AgentThinkingDemo = React.memo(() => {
  const [idx, setIdx] = useState(0)
  const states = ['Reasoning about layout tokens...', 'Searching BoardUI registry...', 'Verifying contrast ratios...']
  return (
    <div
      onClick={() => setIdx((i) => (i + 1) % states.length)}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-center gap-3 cursor-pointer"
    >
      <div className="w-full px-3 py-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-indigo-400/30 flex items-center gap-2.5">
        <Sparkles className="w-4 h-4 text-indigo-700 in-[html.dark]:text-indigo-400 animate-pulse shrink-0" />
        <span className="text-xs text-indigo-700 in-[html.dark]:text-indigo-300 truncate">{states[idx]}</span>
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">点击切换思考阶段 ({idx + 1}/3)</span>
    </div>
  )
})

// 200. Composer Loader · 输入框轨道流光加载
export const ComposerLoaderDemo = React.memo(() => {
  const [active, setActive] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-between">
      <div
        className={`my-auto w-full p-[1.5px] rounded-2xl ${active ? 'animate-rotate-border' : 'bg-zinc-200/80 in-[html.dark]:bg-white/15'}`}
        style={
          active
            ? { background: 'conic-gradient(from var(--angle), #6366f1, #06b6d4, transparent 40%, #6366f1)' }
            : undefined
        }
      >
        <div className="rounded-[14px] bg-zinc-50 in-[html.dark]:bg-zinc-950 px-3 py-2.5 flex items-center justify-between text-xs text-zinc-700 in-[html.dark]:text-zinc-300">
          <span>{active ? 'Generating UI blocks...' : 'Composer ready'}</span>
          <Send className="w-3.5 h-3.5 text-indigo-700 in-[html.dark]:text-indigo-400" />
        </div>
      </div>
      <button
        onClick={() => setActive((a) => !a)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {active ? 'Pause Orbit' : 'Start Orbit'}
      </button>
    </div>
  )
})

// 201. Composer Panel · 双行 AI 对话输入面板
export const ComposerPanelDemo = React.memo(() => {
  const [mode, setMode] = useState<'Ask' | 'Auto'>('Ask')
  const [val, setVal] = useState('Build a revenue dashboard')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="w-full rounded-2xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-2.5 space-y-2">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="w-full bg-transparent text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none"
        />
        <div className="flex items-center justify-between pt-1 border-t border-zinc-200 in-[html.dark]:border-white/10">
          <div className="flex gap-1.5">
            <button
              onClick={() => setMode((m) => (m === 'Ask' ? 'Auto' : 'Ask'))}
              className="px-2 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-400/40 text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300 cursor-pointer"
            >
              Mode: {mode}
            </button>
            <span className="px-2 py-0.5 rounded-md bg-zinc-100/80 in-[html.dark]:bg-white/5 text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">Neon 4</span>
          </div>
          <button className="p-1.5 rounded-lg bg-indigo-600 text-white cursor-pointer">
            <Send className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  )
})

// 202. Composer Attachments · 提示词附件磁贴
export const ComposerAttachmentsDemo = React.memo(() => {
  const [files, setFiles] = useState(['mockup.png', 'tokens.json'])
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex flex-wrap gap-1.5 my-auto">
        {files.map((f) => (
          <motion.div
            key={f}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="px-2.5 py-1.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-[11px] text-zinc-800 in-[html.dark]:text-zinc-200 flex items-center gap-1.5"
          >
            <Paperclip className="w-3 h-3 text-indigo-700 in-[html.dark]:text-indigo-400" />
            <span>{f}</span>
          </motion.div>
        ))}
      </div>
      <button
        onClick={() => setFiles((p) => (p.length < 4 ? [...p, `spec-${p.length + 1}.md`] : ['mockup.png']))}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        + Attach Tile
      </button>
    </div>
  )
})

// 203. Web Search Trail · AI 联网溯源轨迹
export const WebSearchTrailDemo = React.memo(() => {
  const [open, setOpen] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center">
      <div className="rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 p-2.5 space-y-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between text-xs text-cyan-700 in-[html.dark]:text-cyan-300 font-medium cursor-pointer"
        >
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" /> Searched 3 sources
          </span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="flex flex-wrap gap-1.5 text-[10px]">
            {['boardui.com', 'react-aria.adobe.com', 'tailwindcss.com'].map((s) => (
              <span key={s} className="px-2 py-0.5 rounded-full bg-zinc-100/80 in-[html.dark]:bg-white/5 border border-zinc-200 in-[html.dark]:border-white/10 text-zinc-700 in-[html.dark]:text-zinc-300">
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
})

// 204. Agent Task List · 流式执行步骤日志
export const AgentTaskListDemo = React.memo(() => {
  const [step, setStep] = useState(2)
  const tasks = ['Parse prompt', 'Generate 18 charts', 'Verify build']
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-1.5 my-auto">
        {tasks.map((t, i) => (
          <div key={t} className="flex items-center gap-2 text-xs">
            {i < step ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 in-[html.dark]:text-emerald-400 shrink-0" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-zinc-600 in-[html.dark]:text-zinc-400 shrink-0" />
            )}
            <span className={i < step ? 'text-zinc-800 in-[html.dark]:text-zinc-200' : 'text-zinc-600 in-[html.dark]:text-zinc-400'}>{t}</span>
          </div>
        ))}
      </div>
      <button
        onClick={() => setStep((s) => (s % 3) + 1)}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Advance Step ({step}/3)
      </button>
    </div>
  )
})

// 205. Agent Limits · 上下文窗口与额度卡
export const AgentLimitsDemo = React.memo(() => {
  const [used, setUsed] = useState(42)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="p-3 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 space-y-2 my-auto">
        <div className="flex justify-between text-xs">
          <span className="text-zinc-700 in-[html.dark]:text-zinc-300">Context Window</span>
          <span className="font-mono text-indigo-700 in-[html.dark]:text-indigo-300">{used}k / 128k</span>
        </div>
        <div className="h-2 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{ width: `${(used / 128) * 100}%` }} />
        </div>
      </div>
      <button
        onClick={() => setUsed((u) => (u >= 110 ? 24 : u + 28))}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Simulate Usage
      </button>
    </div>
  )
})

// 206. Questionnaire · 计划模式分步问卷
export const QuestionnaireDemo = React.memo(() => {
  const [step, setStep] = useState(0)
  const qs = ['Target Theme: Dark or Light?', 'Chart Density: Compact or Rich?']
  const opts = [
    ['Dark Obsidian', 'Clean Light'],
    ['Compact KPI', 'Rich Analytics'],
  ]
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">PLAN QUESTION {step + 1}/2</div>
      <div className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">{qs[step]}</div>
      <div className="grid grid-cols-2 gap-2">
        {opts[step].map((o) => (
          <button
            key={o}
            onClick={() => setStep((s) => (s + 1) % 2)}
            className="p-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 hover:bg-indigo-500/20 border border-zinc-200 in-[html.dark]:border-white/10 hover:border-indigo-400/50 text-[11px] text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  )
})

// 207. Agent Creator · 智能体角色与声线创建器
export const AgentCreatorDemo = React.memo(() => {
  const colors = ['from-indigo-500 to-cyan-400', 'from-rose-500 to-amber-400', 'from-emerald-500 to-teal-400']
  const [cIdx, setCIdx] = useState(0)
  const [voice, setVoice] = useState('Airy')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colors[cIdx]} shadow-lg mt-2`} />
      <div className="flex gap-1.5">
        {['Airy', 'Warm', 'Crisp'].map((v) => (
          <button
            key={v}
            onClick={() => {
              setVoice(v)
              setCIdx((i) => (i + 1) % colors.length)
            }}
            className={`px-2.5 py-1 rounded-lg text-[10px] cursor-pointer ${
              voice === v ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  )
})

// 208. Agent Progress · 可折叠多步任务进度
export const AgentProgressDemo = React.memo(() => {
  const [open, setOpen] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center">
      <div className="rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 p-2.5 space-y-2">
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
        >
          <span>Deploying Pipeline (3/4)</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 space-y-1 pl-2 border-l border-indigo-400/40">
            <div>✓ Build bundle</div>
            <div>✓ Run browser QA</div>
            <div className="text-indigo-700 in-[html.dark]:text-indigo-300">→ Publishing assets...</div>
          </div>
        )}
      </div>
    </div>
  )
})

// 209. Auth Card · 登录注册与社媒认证卡
export const AuthCardDemo = React.memo(() => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="w-full rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-3 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
          <button
            onClick={() => setMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
            className="text-[10px] text-indigo-700 in-[html.dark]:text-indigo-400 cursor-pointer"
          >
            {mode === 'signin' ? 'Need account?' : 'Have account?'}
          </button>
        </div>
        <div className="h-7 rounded-lg bg-black/40 border border-white/10 px-2 flex items-center text-[11px] text-zinc-400">
          you@company.com
        </div>
        <button className="w-full py-1.5 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold cursor-pointer">
          {mode === 'signin' ? 'Continue' : 'Sign Up'}
        </button>
      </div>
    </div>
  )
})

// 210. Calendar Board · 月视图日程事件板
export const CalendarBoardDemo = React.memo(() => {
  const [sel, setSel] = useState(8)
  const events: Record<number, string> = { 8: 'Design Review', 10: 'Release v2.4', 12: 'Team Sync' }
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-5 gap-1.5">
        {[8, 9, 10, 11, 12].map((d) => (
          <button
            key={d}
            onClick={() => setSel(d)}
            className={`h-14 rounded-lg border p-1 text-left flex flex-col justify-between cursor-pointer ${
              sel === d ? 'bg-indigo-500/20 border-indigo-400' : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10'
            }`}
          >
            <span className="text-[10px] font-mono text-zinc-700 in-[html.dark]:text-zinc-300">{d}</span>
            {events[d] && <span className="h-1.5 w-full rounded-full bg-emerald-400" />}
          </button>
        ))}
      </div>
      <div className="text-[11px] text-zinc-700 in-[html.dark]:text-zinc-300 text-center">
        Dec {sel}: <strong className="text-zinc-900 in-[html.dark]:text-zinc-100">{events[sel] || 'No events'}</strong>
      </div>
    </div>
  )
})

// 211. Data Grid · 可编辑电子表格
export const DataGridDemo = React.memo(() => {
  const [val, setVal] = useState('$4,200')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center">
      <div className="rounded-xl border border-zinc-200 in-[html.dark]:border-white/10 overflow-hidden text-xs">
        <div className="grid grid-cols-2 bg-white in-[html.dark]:bg-zinc-900 px-2.5 py-1 text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
          <span>ITEM</span>
          <span>BUDGET (EDIT)</span>
        </div>
        <div className="grid grid-cols-2 px-2.5 py-1.5 border-t border-zinc-200 in-[html.dark]:border-white/10 items-center">
          <span className="text-zinc-800 in-[html.dark]:text-zinc-200">GPU Cluster</span>
          <input
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="bg-indigo-500/15 border border-indigo-400/40 rounded px-1.5 py-0.5 text-zinc-900 in-[html.dark]:text-zinc-100 font-mono text-[11px] outline-none"
          />
        </div>
      </div>
    </div>
  )
})

// 212. Data Table · 筛选分页数据表
export const DataTableDemo = React.memo(() => {
  const [q, setQ] = useState('')
  const rows = ['Stripe API', 'OpenAI SDK', 'Postgres'].filter((r) => r.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Filter rows..."
        className="px-2.5 py-1 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 outline-none"
      />
      <div className="space-y-1 my-auto">
        {rows.map((r) => (
          <div key={r} className="px-2.5 py-1 rounded bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/5 text-[11px] text-zinc-800 in-[html.dark]:text-zinc-200 flex justify-between">
            <span>{r}</span>
            <span className="text-emerald-700 in-[html.dark]:text-emerald-400 font-mono">Active</span>
          </div>
        ))}
      </div>
    </div>
  )
})

// 213. Notification Center · 分组消息通知中心
export const NotificationCenterDemo = React.memo(() => {
  const [tab, setTab] = useState<'All' | 'Unread'>('All')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">
          <Bell className="w-3.5 h-3.5 text-indigo-700 in-[html.dark]:text-indigo-400" /> Inbox
        </span>
        <div className="flex gap-1 text-[10px]">
          {(['All', 'Unread'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-2 py-0.5 rounded cursor-pointer ${tab === t ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-1.5 my-auto text-[11px]">
        <div className="p-2 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-indigo-400/30 text-zinc-900 in-[html.dark]:text-zinc-100">● PR #42 approved</div>
        {tab === 'All' && <div className="p-2 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/5 text-zinc-600 in-[html.dark]:text-zinc-400">Build v2.1 archived</div>}
      </div>
    </div>
  )
})

// 214. Settings Modal · 多页签设置弹窗
export const SettingsModalDemo = React.memo(() => {
  const [sec, setSec] = useState<'General' | 'Storage'>('General')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="w-full h-28 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 grid grid-cols-3 overflow-hidden">
        <div className="border-r border-white/10 p-2 space-y-1 bg-black/20">
          {(['General', 'Storage'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSec(s)}
              className={`w-full text-left px-2 py-1 rounded text-[10px] flex items-center gap-1 cursor-pointer ${
                sec === s ? 'bg-indigo-500/25 text-zinc-900 in-[html.dark]:text-zinc-100' : 'text-zinc-600 in-[html.dark]:text-zinc-400'
              }`}
            >
              <Settings className="w-2.5 h-2.5" /> {s}
            </button>
          ))}
        </div>
        <div className="col-span-2 p-2.5 text-xs text-zinc-800 in-[html.dark]:text-zinc-200 flex items-center justify-center">
          {sec} Settings Panel
        </div>
      </div>
    </div>
  )
})

// 215. Floating Sidebar · 悬浮团队侧边栏
export const FloatingSidebarDemo = React.memo(() => {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center gap-2">
      <div
        className={`h-full rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-2 flex flex-col justify-between transition-all ${
          collapsed ? 'w-11 items-center' : 'w-32'
        }`}
      >
        <button onClick={() => setCollapsed((c) => !c)} className="text-zinc-700 in-[html.dark]:text-zinc-300 hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer flex items-center gap-1.5 text-xs">
          <PanelLeft className="w-3.5 h-3.5 text-indigo-700 in-[html.dark]:text-indigo-400" />
          {!collapsed && <span className="font-bold">Team</span>}
        </button>
        <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">{collapsed ? 'AI' : 'AI Workspace'}</div>
      </div>
      <div className="flex-1 h-full rounded-xl border border-dashed border-zinc-200 in-[html.dark]:border-white/10 flex items-center justify-center text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">
        Main Canvas
      </div>
    </div>
  )
})

// 216. Stat Cards · KPI 指标与环比卡
export const StatCardsDemo = React.memo(() => {
  const [period, setPeriod] = useState<'7D' | '30D'>('30D')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-2 gap-2 my-auto">
        <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10">
          <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">MRR</div>
          <div className="text-base font-black text-zinc-900 in-[html.dark]:text-zinc-100 mt-0.5">{period === '30D' ? '$48.2k' : '$12.4k'}</div>
          <span className="inline-flex items-center gap-0.5 text-[10px] text-emerald-700 in-[html.dark]:text-emerald-400 font-mono">
            <TrendingUp className="w-3 h-3" /> +14.2%
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10">
          <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">Active Agents</div>
          <div className="text-base font-black text-zinc-900 in-[html.dark]:text-zinc-100 mt-0.5">{period === '30D' ? '1,840' : '612'}</div>
          <span className="text-[10px] text-cyan-700 in-[html.dark]:text-cyan-400 font-mono">+8.6%</span>
        </div>
      </div>
      <button
        onClick={() => setPeriod((p) => (p === '30D' ? '7D' : '30D'))}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[10px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Period: {period}
      </button>
    </div>
  )
})
