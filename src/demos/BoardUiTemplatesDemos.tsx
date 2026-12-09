import React, { useState } from 'react'
import { Sparkles, Send, Code2, Eye, CheckCircle2 } from 'lucide-react'

// 235. Chat Starter · 极简 AI 对话启动模板
export const ChatStarterDemo = React.memo(() => {
  const [reply, setReply] = useState<string | null>(null)
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="my-auto text-center space-y-2">
        <div className="text-xs font-bold text-white">What shall we build?</div>
        {reply ? (
          <div className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-400/30 text-[11px] text-indigo-100">
            {reply}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1 justify-center">
            {['Audit UI', 'Build Chart'].map((p) => (
              <button
                key={p}
                onClick={() => setReply(`Drafting ${p} with BoardUI tokens...`)}
                className="px-2 py-1 rounded-lg bg-zinc-900 border border-white/10 text-[10px] text-zinc-300 cursor-pointer hover:border-indigo-400/50"
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="h-7 rounded-xl bg-zinc-900 border border-white/10 px-2.5 flex items-center justify-between text-[10px] text-zinc-500">
        <span>Ask anything...</span>
        <Send className="w-3 h-3 text-indigo-400" />
      </div>
    </div>
  )
})

// 236. Multi-agent Chat · 多智能体群聊工作台
export const MultiAgentChatDemo = React.memo(() => {
  const [mode, setMode] = useState<'group' | 'dm'>('group')
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          <span className="w-5 h-5 rounded-full bg-indigo-500 border border-zinc-950 text-[9px] flex items-center justify-center font-bold">A</span>
          <span className="w-5 h-5 rounded-full bg-emerald-500 border border-zinc-950 text-[9px] flex items-center justify-center font-bold text-zinc-950">R</span>
          <span className="w-5 h-5 rounded-full bg-amber-400 border border-zinc-950 text-[9px] flex items-center justify-center font-bold text-zinc-950">D</span>
        </div>
        <button onClick={() => setMode((m) => (m === 'group' ? 'dm' : 'group'))} className="text-[10px] text-indigo-300 cursor-pointer">
          {mode === 'group' ? 'Group (3)' : '1:1 Agent'}
        </button>
      </div>
      <div className="space-y-1 text-[10px] my-auto">
        <div className="px-2 py-1 rounded bg-zinc-900 text-zinc-200">
          <strong className="text-indigo-300">Architect:</strong> Split charts module
        </div>
        {mode === 'group' && (
          <div className="px-2 py-1 rounded bg-zinc-900 text-zinc-200">
            <strong className="text-emerald-300">Reviewer:</strong> Contrast PASS ✓
          </div>
        )}
      </div>
    </div>
  )
})

// 237. AI Chat Studio · 对话+代码分屏工作台
export const AiChatStudioDemo = React.memo(() => {
  const [view, setView] = useState<'preview' | 'code'>('preview')
  return (
    <div className="h-full w-full bg-zinc-950 p-3 grid grid-cols-2 gap-2">
      <div className="rounded-xl bg-zinc-900 border border-white/10 p-2 flex flex-col justify-between text-[10px]">
        <span className="text-zinc-400">Prompt: Card</span>
        <span className="px-1.5 py-1 rounded bg-indigo-500/20 text-indigo-200">Generated ✓</span>
      </div>
      <div className="rounded-xl bg-zinc-900 border border-white/10 p-2 flex flex-col justify-between">
        <div className="flex justify-end gap-1">
          <button onClick={() => setView('preview')} className={`p-1 rounded cursor-pointer ${view === 'preview' ? 'bg-indigo-500 text-white' : 'text-zinc-400'}`}>
            <Eye className="w-3 h-3" />
          </button>
          <button onClick={() => setView('code')} className={`p-1 rounded cursor-pointer ${view === 'code' ? 'bg-indigo-500 text-white' : 'text-zinc-400'}`}>
            <Code2 className="w-3 h-3" />
          </button>
        </div>
        <div className="my-auto text-center text-[10px] font-mono text-zinc-300">
          {view === 'preview' ? '[Live UI Card]' : '<Card />'}
        </div>
      </div>
    </div>
  )
})

// 238. AI Image Generation · 提示词生图画廊
export const AiImageGenDemo = React.memo(() => {
  const [idx, setIdx] = useState(0)
  const imgs = ['/images/abstract-art.jpg', '/images/city-neon.jpg']
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between gap-2">
      <div className="relative flex-1 rounded-xl overflow-hidden border border-white/15">
        <img src={imgs[idx]} alt="AI Generated" className="w-full h-full object-cover" />
        <span className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] text-white flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5 text-cyan-300" /> Gen #{idx + 1}
        </span>
      </div>
      <button onClick={() => setIdx((i) => (i + 1) % imgs.length)} className="self-end text-[10px] text-indigo-300 cursor-pointer">
        Regenerate Variant
      </button>
    </div>
  )
})

// 239. AI Profile · AI 贡献热力个人主页
export const AiProfileDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="flex items-center gap-2.5">
        <img src="/images/portrait.jpg" alt="AI Profile" className="w-9 h-9 rounded-full object-cover object-top" />
        <div>
          <div className="text-xs font-bold text-white">@yuchen.ai</div>
          <div className="text-[10px] text-zinc-400">1.4M Tokens · 94 Prompts</div>
        </div>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={`h-3 rounded-sm ${i % 3 === 0 ? 'bg-indigo-500' : i % 2 === 0 ? 'bg-indigo-500/40' : 'bg-zinc-900'}`} />
        ))}
      </div>
    </div>
  )
})

// 240. Finance Dashboard · 财务现金流看板
export const FinanceDashboardDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between gap-2">
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg bg-zinc-900 border border-white/10">
          <div className="text-[9px] text-zinc-400">Cash Flow</div>
          <div className="text-sm font-black text-emerald-400">+$24,800</div>
        </div>
        <div className="p-2 rounded-lg bg-zinc-900 border border-white/10">
          <div className="text-[9px] text-zinc-400">Burn</div>
          <div className="text-sm font-black text-white">$6,120</div>
        </div>
      </div>
      <div className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-[10px] text-zinc-300 flex justify-between">
        <span>Cloud GPU</span>
        <span className="font-mono text-rose-300">-$1,840</span>
      </div>
    </div>
  )
})

// 241. Home Dashboard · 业务营收与客户总览
export const HomeDashboardDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between gap-2">
      <div className="grid grid-cols-3 gap-1.5 text-center">
        {[['ARR', '$182k'], ['Users', '4.2k'], ['NPS', '74']].map(([k, v]) => (
          <div key={k} className="p-1.5 rounded-lg bg-zinc-900 border border-white/10">
            <div className="text-[9px] text-zinc-400">{k}</div>
            <div className="text-xs font-bold text-white">{v}</div>
          </div>
        ))}
      </div>
      <div className="h-12 rounded-lg bg-gradient-to-r from-indigo-500/20 to-cyan-500/10 border border-white/10 flex items-center justify-center text-[10px] font-mono text-indigo-200">
        Revenue Trend +18% YoY
      </div>
    </div>
  )
})

// 242. Marketing Dashboard · 增长漏斗营销看板
export const MarketingDashboardDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-center gap-1.5">
      <div className="text-[10px] font-mono text-zinc-400">ACQUISITION FUNNEL</div>
      <div className="h-4 rounded bg-indigo-500 w-full px-2 text-[9px] font-bold text-white flex items-center">Organic 100%</div>
      <div className="h-4 rounded bg-cyan-500 w-3/4 px-2 text-[9px] font-bold text-zinc-950 flex items-center">Trial 62%</div>
      <div className="h-4 rounded bg-emerald-400 w-1/2 px-2 text-[9px] font-bold text-zinc-950 flex items-center">Paid 28%</div>
    </div>
  )
})

// 243. Medical Profile · 医疗健康体征档案
export const MedicalProfileDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold text-white">Patient #084</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px]">Vitals Normal</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2 rounded-lg bg-zinc-900 border border-white/10">
          <div className="text-[10px] text-zinc-400">Heart Rate</div>
          <div className="font-mono font-bold text-rose-300">68 bpm</div>
        </div>
        <div className="p-2 rounded-lg bg-zinc-900 border border-white/10">
          <div className="text-[10px] text-zinc-400">SpO2</div>
          <div className="font-mono font-bold text-cyan-300">99%</div>
        </div>
      </div>
    </div>
  )
})

// 244. Project Board · AI 项目看板与任务面板
export const ProjectBoardDemo = React.memo(() => {
  const [col, setCol] = useState<'Todo' | 'Doing' | 'Done'>('Doing')
  return (
    <div className="h-full w-full bg-zinc-950 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-3 gap-1.5 flex-1">
        {(['Todo', 'Doing', 'Done'] as const).map((c) => (
          <div key={c} className="rounded-lg bg-zinc-900/70 border border-white/10 p-1.5 flex flex-col gap-1">
            <span className="text-[9px] font-mono text-zinc-400">{c}</span>
            {col === c && (
              <button
                onClick={() => setCol(c === 'Todo' ? 'Doing' : c === 'Doing' ? 'Done' : 'Todo')}
                className="p-1.5 rounded bg-indigo-500/25 border border-indigo-400/50 text-left text-[9px] text-white cursor-pointer flex items-center gap-1"
              >
                <CheckCircle2 className="w-2.5 h-2.5 text-indigo-300 shrink-0" />
                <span>UI Audit</span>
              </button>
            )}
          </div>
        ))}
      </div>
      <span className="text-[10px] text-zinc-500 text-center mt-1.5">点击任务卡推进看板列</span>
    </div>
  )
})
