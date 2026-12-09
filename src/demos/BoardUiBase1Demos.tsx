import { portraitPhoto, watchPhoto, neonStreet, alpineNight } from '../data/studioImages'
import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, ChevronLeft, ChevronRight, X, Check, Upload, Search,
  Calendar as CalendarIcon, Plus, Sparkles, Copy, Trash2, Edit3
} from 'lucide-react'

// 150. Color Tokens · 语义色板
export const ColorTokensDemo = React.memo(() => {
  const [copied, setCopied] = useState<string | null>(null)
  const tokens = [
    { name: 'bg-canvas', hex: '#09090b' },
    { name: 'accent', hex: '#6366f1' },
    { name: 'success', hex: '#10b981' },
    { name: 'warning', hex: '#f59e0b' },
    { name: 'danger', hex: '#f43f5e' },
    { name: 'info', hex: '#06b6d4' },
  ]
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="grid grid-cols-3 gap-2 my-auto">
        {tokens.map((t) => (
          <button
            key={t.name}
            onClick={() => {
              setCopied(t.name)
              setTimeout(() => setCopied(null), 900)
            }}
            className="p-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 hover:border-zinc-300 in-[html.dark]:hover:border-white/25 text-left cursor-pointer"
          >
            <div className="w-full h-6 rounded-md mb-1.5 border border-zinc-200 in-[html.dark]:border-white/10" style={{ backgroundColor: t.hex }} />
            <div className="text-[10px] font-mono text-zinc-800 in-[html.dark]:text-zinc-200 truncate">{t.name}</div>
          </button>
        ))}
      </div>
      <div className="text-[10px] font-mono text-center text-emerald-700 in-[html.dark]:text-emerald-300 h-3.5">
        {copied ? `Copied --${copied} ✓` : '点击色块复制 Token'}
      </div>
    </div>
  )
})

// 151. Typography Scale · 字体层级
export const TypographyScaleDemo = React.memo(() => {
  const [compact, setCompact] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="space-y-1 my-auto">
        <div className={`${compact ? 'text-lg' : 'text-2xl'} font-black tracking-tight text-zinc-900 in-[html.dark]:text-zinc-100`}>Display 24px</div>
        <div className={`${compact ? 'text-xs' : 'text-sm'} font-semibold text-zinc-800 in-[html.dark]:text-zinc-200`}>Heading 14px · Semibold</div>
        <div className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">Body 12px · Regular line-height 1.5</div>
        <div className="text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">Mono 10px · tabular-nums</div>
      </div>
      <button
        onClick={() => setCompact((c) => !c)}
        className="self-end px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[10px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Scale: {compact ? 'Compact' : 'Default'}
      </button>
    </div>
  )
})

// 152. Accordion · 手风琴折叠
export const AccordionDemo = React.memo(() => {
  const [open, setOpen] = useState<number | null>(0)
  const faqs = [
    { q: 'What is BoardUI?', a: 'Source-owned React + Tailwind v4 components.' },
    { q: 'Supports AI Agents?', a: 'Yes, via MCP & CLI token specs.' },
  ]
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-2">
      {faqs.map((f, i) => (
        <div key={f.q} className="rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full px-3 py-2 flex items-center justify-between text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
          >
            <span>{f.q}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-3 pb-2 text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 overflow-hidden"
              >
                {f.a}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
})

// 153. Announcement · 顶部公告条
export const AnnouncementDemo = React.memo(() => {
  const [visible, setVisible] = useState(true)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center items-center gap-3">
      {visible ? (
        <div className="w-full px-3 py-2 rounded-full bg-indigo-500/15 border border-indigo-400/35 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] text-indigo-700 in-[html.dark]:text-indigo-300 truncate">
            <Sparkles className="w-3.5 h-3.5 text-indigo-700 in-[html.dark]:text-indigo-400 shrink-0" />
            v2.4 Shipped: 19 Charts &amp; Agent Blocks
          </span>
          <button onClick={() => setVisible(false)} className="text-indigo-700 in-[html.dark]:text-indigo-300 hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setVisible(true)}
          className="px-3 py-1.5 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-xs text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
        >
          Restore Announcement
        </button>
      )}
    </div>
  )
})

// 154. Avatar · 头像与首字母回退
export const AvatarDemo = React.memo(() => {
  const [fallback, setFallback] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-3">
      <div className="flex items-center -space-x-2">
        <div className="relative w-11 h-11 rounded-full border-2 border-zinc-50 in-[html.dark]:border-zinc-950 overflow-hidden bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
          {fallback ? 'AL' : <img src={portraitPhoto} alt="User" className="w-full h-full object-cover object-top" />}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-zinc-50 in-[html.dark]:border-zinc-950" />
        </div>
        <div className="w-11 h-11 rounded-full border-2 border-zinc-50 in-[html.dark]:border-zinc-950 bg-rose-600 flex items-center justify-center text-xs font-bold text-white">
          YC
        </div>
        <div className="w-11 h-11 rounded-full border-2 border-zinc-50 in-[html.dark]:border-zinc-950 bg-zinc-100 in-[html.dark]:bg-zinc-800 flex items-center justify-center text-[10px] font-mono text-zinc-700 in-[html.dark]:text-zinc-300">
          +8
        </div>
      </div>
      <button
        onClick={() => setFallback((f) => !f)}
        className="px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        {fallback ? 'Show Photo' : 'Test Initials Fallback'}
      </button>
    </div>
  )
})

// 155. Breadcrumb · 面包屑导航
export const BreadcrumbDemo = React.memo(() => {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-3">
      <nav className="flex items-center gap-1.5 text-xs text-zinc-600 in-[html.dark]:text-zinc-400 flex-wrap justify-center">
        <span className="hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer">Workspace</span>
        <span>/</span>
        {expanded ? (
          <>
            <span className="hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer">Design</span>
            <span>/</span>
            <span className="hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer">Tokens</span>
            <span>/</span>
          </>
        ) : (
          <>
            <button
              onClick={() => setExpanded(true)}
              className="px-1.5 py-0.5 rounded bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-800 in-[html.dark]:text-zinc-200 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/20 cursor-pointer"
            >
              •••
            </button>
            <span>/</span>
          </>
        )}
        <span className="text-zinc-900 in-[html.dark]:text-zinc-100 font-semibold">BoardUI</span>
      </nav>
      {expanded && (
        <button onClick={() => setExpanded(false)} className="text-[10px] text-indigo-700 in-[html.dark]:text-indigo-300 cursor-pointer">
          Collapse Middle
        </button>
      )}
    </div>
  )
})

// 156. Button · 多态按钮
export const ButtonVariantsDemo = React.memo(() => {
  const [loading, setLoading] = useState(false)
  const trigger = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 900)
  }
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-wrap items-center justify-center gap-2 content-center">
      <button
        onClick={trigger}
        className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer flex items-center gap-1.5"
      >
        {loading && <span className="w-3 h-3 rounded-full border-2 border-zinc-300 in-[html.dark]:border-white/30 border-t-white animate-spin" />}
        {loading ? 'Saving...' : 'Primary'}
      </button>
      <button className="px-3 py-1.5 rounded-xl bg-zinc-100 in-[html.dark]:bg-zinc-800 hover:bg-zinc-200 in-[html.dark]:hover:bg-zinc-700 border border-zinc-200 in-[html.dark]:border-white/10 text-zinc-800 in-[html.dark]:text-zinc-200 text-xs font-medium cursor-pointer">
        Secondary
      </button>
      <button className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-700 in-[html.dark]:text-rose-300 text-xs font-semibold cursor-pointer">
        Danger
      </button>
    </div>
  )
})

// 157. Button Group · 组合按钮组
export const ButtonGroupDemo = React.memo(() => {
  const [active, setActive] = useState<'Day' | 'Week' | 'Month'>('Week')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="inline-flex rounded-xl border border-zinc-200 in-[html.dark]:border-white/15 overflow-hidden bg-white in-[html.dark]:bg-zinc-900">
        {(['Day', 'Week', 'Month'] as const).map((item, idx) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
              idx > 0 ? 'border-l border-zinc-200 in-[html.dark]:border-white/10' : ''
            } ${active === item ? 'bg-indigo-600 text-white font-semibold' : 'text-zinc-700 in-[html.dark]:text-zinc-300 hover:bg-zinc-100/80 in-[html.dark]:hover:bg-white/5'}`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
})

// 158. Carousel · 卡片轮播
export const CarouselDemo = React.memo(() => {
  const [idx, setIdx] = useState(0)
  const slides = [
    { title: 'Neon Street', img: neonStreet },
    { title: 'Alpine Peaks', img: alpineNight },
    { title: 'Macro Watch', img: watchPhoto },
  ]
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="relative flex-1 rounded-xl overflow-hidden border border-zinc-200 in-[html.dark]:border-white/10">
        <img src={slides[idx].img} alt={slides[idx].title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-2.5">
          <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">{slides[idx].title}</span>
        </div>
        <button
          onClick={() => setIdx((idx + slides.length - 1) % slides.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/60 text-white cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => setIdx((idx + 1) % slides.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/60 text-white cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex justify-center gap-1.5 pt-2">
        {slides.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-4 bg-white' : 'w-1.5 bg-zinc-600'}`} />
        ))}
      </div>
    </div>
  )
})

// 159. Checkbox · 复选框与卡片多选
export const CheckboxDemo = React.memo(() => {
  const [checked, setChecked] = useState<Record<string, boolean>>({ Streaming: true, MCP: false })
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-center gap-2">
      {['Streaming', 'MCP'].map((label) => {
        const on = checked[label]
        return (
          <button
            key={label}
            onClick={() => setChecked((c) => ({ ...c, [label]: !c[label] }))}
            className={`px-3 py-2 rounded-xl border flex items-center justify-between text-xs cursor-pointer transition-colors ${
              on ? 'bg-indigo-500/15 border-indigo-400/50 text-zinc-900 in-[html.dark]:text-zinc-100' : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            <span>Enable {label}</span>
            <span
              className={`w-4 h-4 rounded flex items-center justify-center ${
                on ? 'bg-indigo-600 text-white' : 'border border-zinc-300 in-[html.dark]:border-zinc-600'
              }`}
            >
              {on && <Check className="w-3 h-3" />}
            </span>
          </button>
        )
      })}
    </div>
  )
})

// 160. Chip · 可移除筛选芯片
export const ChipDemo = React.memo(() => {
  const [chips, setChips] = useState(['React 19', 'Tailwind v4', 'AI Agent', 'Dark'])
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-3">
      <div className="flex flex-wrap gap-1.5 justify-center">
        {chips.map((c) => (
          <span
            key={c}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 border border-zinc-200 in-[html.dark]:border-white/15 text-[11px] text-zinc-800 in-[html.dark]:text-zinc-200"
          >
            {c}
            <button
              onClick={() => setChips((prev) => prev.filter((x) => x !== c))}
              className="text-zinc-600 in-[html.dark]:text-zinc-400 hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
      {chips.length < 4 && (
        <button
          onClick={() => setChips(['React 19', 'Tailwind v4', 'AI Agent', 'Dark'])}
          className="text-[11px] text-indigo-700 in-[html.dark]:text-indigo-300 cursor-pointer"
        >
          Reset Chips
        </button>
      )}
    </div>
  )
})

// 161. Close Button · 关闭按钮
export const CloseButtonDemo = React.memo(() => {
  const [count, setCount] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCount((c) => c + 1)}
          className="w-7 h-7 rounded-lg bg-zinc-100/80 in-[html.dark]:bg-white/5 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 border border-zinc-200 in-[html.dark]:border-white/10 flex items-center justify-center text-zinc-600 in-[html.dark]:text-zinc-400 hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="w-9 h-9 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 hover:bg-rose-500/20 border border-zinc-200 in-[html.dark]:border-white/15 hover:border-rose-400/50 flex items-center justify-center text-zinc-700 in-[html.dark]:text-zinc-300 hover:text-rose-700 in-[html.dark]:hover:text-rose-300 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">Dismissed {count}×</span>
    </div>
  )
})

// 162. Token Input · @提及与/命令输入
export const TokenInputDemo = React.memo(() => {
  const [tokens, setTokens] = useState<string[]>(['@Reviewer', '/audit'])
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="p-2.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 flex flex-wrap items-center gap-1.5 min-h-[68px]">
        {tokens.map((t) => (
          <span
            key={t}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono ${
              t.startsWith('@') ? 'bg-indigo-500/25 text-indigo-700 in-[html.dark]:text-indigo-300' : 'bg-emerald-500/25 text-emerald-700 in-[html.dark]:text-emerald-300'
            }`}
          >
            {t}
            <button onClick={() => setTokens((p) => p.filter((x) => x !== t))} className="cursor-pointer">
              <X className="w-2.5 h-2.5" />
            </button>
          </span>
        ))}
        <span className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">check UI...</span>
      </div>
      <div className="flex gap-1.5 justify-center">
        <button
          onClick={() => !tokens.includes('@Architect') && setTokens((t) => [...t, '@Architect'])}
          className="px-2 py-1 rounded bg-zinc-100 in-[html.dark]:bg-white/10 text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300 cursor-pointer"
        >
          + @Architect
        </button>
        <button
          onClick={() => !tokens.includes('/deploy') && setTokens((t) => [...t, '/deploy'])}
          className="px-2 py-1 rounded bg-zinc-100 in-[html.dark]:bg-white/10 text-[10px] font-mono text-emerald-700 in-[html.dark]:text-emerald-300 cursor-pointer"
        >
          + /deploy
        </button>
      </div>
    </div>
  )
})

// 163. Context Menu · 右键上下文菜单
export const ContextMenuDemo = React.memo(() => {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [picked, setPicked] = useState('右键或点击区域呼出菜单')
  const boxRef = useRef<HTMLDivElement>(null)

  const openMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    const r = boxRef.current?.getBoundingClientRect()
    if (!r) return
    setMenu({
      x: Math.min(r.width - 115, Math.max(8, e.clientX - r.left)),
      y: Math.min(r.height - 96, Math.max(8, e.clientY - r.top)),
    })
  }

  return (
    <div
      ref={boxRef}
      onContextMenu={openMenu}
      onClick={(e) => (menu ? setMenu(null) : openMenu(e))}
      className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center cursor-context-menu select-none"
    >
      <span className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">{picked}</span>
      {menu && (
        <div
          style={{ left: menu.x, top: menu.y }}
          onClick={(e) => e.stopPropagation()}
          className="absolute z-20 w-28 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-1 shadow-2xl text-[11px]"
        >
          {[
            { icon: Copy, label: 'Copy' },
            { icon: Edit3, label: 'Rename' },
            { icon: Trash2, label: 'Delete' },
          ].map((a) => (
            <button
              key={a.label}
              onClick={() => {
                setPicked(`Action: ${a.label}`)
                setMenu(null)
              }}
              className="w-full px-2 py-1 rounded-lg hover:bg-indigo-500/25 text-zinc-800 in-[html.dark]:text-zinc-200 flex items-center gap-1.5 cursor-pointer"
            >
              <a.icon className="w-3 h-3" /> {a.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
})

// 164. Color Picker · 取色器
export const ColorPickerDemo = React.memo(() => {
  const [color, setColor] = useState('#6366f1')
  const presets = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#06b6d4']
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between items-center">
      <div className="w-full h-14 rounded-xl border border-zinc-200 in-[html.dark]:border-white/15 transition-colors" style={{ backgroundColor: color }} />
      <div className="flex items-center gap-2">
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => setColor(p)}
            className={`w-5 h-5 rounded-full border-2 cursor-pointer ${color === p ? 'border-white scale-110' : 'border-transparent'}`}
            style={{ backgroundColor: p }}
          />
        ))}
        <span className="text-[11px] font-mono text-zinc-700 in-[html.dark]:text-zinc-300 ml-1">{color}</span>
      </div>
    </div>
  )
})

// 165. Combobox · 可搜索下拉选择
export const ComboboxDemo = React.memo(() => {
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState('Gemini 4 Neon')
  const models = ['Gemini 4 Neon', 'Claude Opus', 'GPT-5.2', 'DeepSeek V4']
  const filtered = models.filter((m) => m.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={`Selected: ${picked} (type to filter)`}
        className="w-full px-2.5 py-1.5 rounded-lg bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none"
      />
      <div className="space-y-1 overflow-y-auto mini-scroll max-h-24 mt-1.5">
        {filtered.map((m) => (
          <button
            key={m}
            onClick={() => {
              setPicked(m)
              setQ('')
            }}
            className={`w-full text-left px-2.5 py-1 rounded-lg text-[11px] flex justify-between cursor-pointer ${
              picked === m ? 'bg-indigo-500/25 text-indigo-700 in-[html.dark]:text-indigo-300' : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-700 in-[html.dark]:text-zinc-300 hover:bg-zinc-100 in-[html.dark]:hover:bg-zinc-800'
            }`}
          >
            <span>{m}</span>
            {picked === m && <Check className="w-3 h-3" />}
          </button>
        ))}
      </div>
    </div>
  )
})

// 166. Date Calendar · 月历日期选择
export const DateCalendarDemo = React.memo(() => {
  const [day, setDay] = useState(8)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex justify-between text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">
        <span>DEC 2026</span>
        <span className="text-indigo-700 in-[html.dark]:text-indigo-300">Selected: Dec {day}</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
        {Array.from({ length: 21 }).map((_, i) => {
          const d = i + 1
          return (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={`py-1 rounded cursor-pointer ${
                day === d ? 'bg-indigo-600 text-white font-bold' : 'bg-white in-[html.dark]:bg-zinc-900 text-zinc-700 in-[html.dark]:text-zinc-300 hover:bg-zinc-100 in-[html.dark]:hover:bg-zinc-800'
              }`}
            >
              {d}
            </button>
          )
        })}
      </div>
    </div>
  )
})

// 167. Date Picker · 弹层日期选择器
export const DatePickerDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState('2026-12-08')
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-3.5 py-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center gap-2 cursor-pointer"
      >
        <CalendarIcon className="w-3.5 h-3.5 text-indigo-700 in-[html.dark]:text-indigo-400" />
        <span className="font-mono">{date}</span>
      </button>
      {open && (
        <div className="mt-2 p-2 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 grid grid-cols-4 gap-1 shadow-xl">
          {[8, 9, 10, 11].map((d) => (
            <button
              key={d}
              onClick={() => {
                setDate(`2026-12-${String(d).padStart(2, '0')}`)
                setOpen(false)
              }}
              className="px-2 py-1 rounded bg-zinc-100/80 in-[html.dark]:bg-white/5 hover:bg-indigo-500 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
            >
              12/{d}
            </button>
          ))}
        </div>
      )}
    </div>
  )
})

// 168. Divider · 分割线
export const DividerDemo = React.memo(() => {
  const [style, setStyle] = useState<'single' | 'double' | 'labeled'>('labeled')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-between">
      <div className="my-auto">
        {style === 'single' && <div className="h-px w-full bg-zinc-200/80 in-[html.dark]:bg-white/20" />}
        {style === 'double' && <div className="h-1.5 w-full border-y border-zinc-300 in-[html.dark]:border-white/25" />}
        {style === 'labeled' && (
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-zinc-200/80 in-[html.dark]:bg-white/15" />
            <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400 uppercase">OR CONTINUE</span>
            <div className="h-px flex-1 bg-zinc-200/80 in-[html.dark]:bg-white/15" />
          </div>
        )}
      </div>
      <div className="flex justify-center gap-1.5">
        {(['single', 'double', 'labeled'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStyle(s)}
            className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
              style === s ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-600 in-[html.dark]:text-zinc-400'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
})

// 169. Dropdown · 组合下拉菜单
export const DropdownDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  const [team, setTeam] = useState('Core AI')
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-3.5 py-1.5 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 text-xs text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center gap-2 cursor-pointer"
      >
        <span>Team: {team}</span>
        <ChevronDown className="w-3.5 h-3.5 text-zinc-600 in-[html.dark]:text-zinc-400" />
      </button>
      {open && (
        <div className="mt-1.5 w-36 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 p-1 shadow-xl">
          {['Core AI', 'Design Ops', 'Infra'].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTeam(t)
                setOpen(false)
              }}
              className="w-full text-left px-2.5 py-1 rounded-lg text-[11px] text-zinc-800 in-[html.dark]:text-zinc-200 hover:bg-indigo-500/25 cursor-pointer"
            >
              {t}
            </button>
          ))}
        </div>
      )}
    </div>
  )
})

// 170. File Upload · 拖拽文件上传
export const FileUploadDemo = React.memo(() => {
  const [pct, setPct] = useState<number | null>(null)
  const startUpload = () => {
    setPct(15)
    setTimeout(() => setPct(65), 250)
    setTimeout(() => setPct(100), 600)
  }
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <button
        onClick={startUpload}
        className="w-full h-28 rounded-xl border border-dashed border-zinc-300 in-[html.dark]:border-white/20 hover:border-indigo-400/60 bg-white/50 in-[html.dark]:bg-zinc-900/50 flex flex-col items-center justify-center gap-2 cursor-pointer"
      >
        <Upload className="w-5 h-5 text-indigo-700 in-[html.dark]:text-indigo-400" />
        <span className="text-xs text-zinc-700 in-[html.dark]:text-zinc-300">
          {pct === null ? '点击模拟上传 design-tokens.json' : pct === 100 ? 'Uploaded 100% ✓' : `Uploading ${pct}%`}
        </span>
        {pct !== null && (
          <div className="w-36 h-1.5 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 overflow-hidden">
            <div className="h-full bg-emerald-400 transition-all duration-200" style={{ width: `${pct}%` }} />
          </div>
        )}
      </button>
    </div>
  )
})

// 171. Icon Button · 图标按钮
export const IconButtonDemo = React.memo(() => {
  const [liked, setLiked] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center gap-3">
      <button
        onClick={() => setLiked((l) => !l)}
        className={`w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
          liked ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-white in-[html.dark]:bg-zinc-900 border-zinc-200 in-[html.dark]:border-white/15 text-zinc-700 in-[html.dark]:text-zinc-300'
        }`}
      >
        <Plus className="w-4 h-4" />
      </button>
      <button className="w-9 h-9 rounded-xl bg-zinc-100/80 in-[html.dark]:bg-white/5 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 border border-zinc-200 in-[html.dark]:border-white/10 flex items-center justify-center text-zinc-700 in-[html.dark]:text-zinc-300 cursor-pointer">
        <Search className="w-4 h-4" />
      </button>
      <button className="w-9 h-9 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 flex items-center justify-center text-rose-700 in-[html.dark]:text-rose-300 cursor-pointer">
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
})

// 172. Input · 增强文本输入框
export const InputDemo = React.memo(() => {
  const [val, setVal] = useState('vibe-dict')
  const valid = val.length >= 3
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col justify-center gap-1.5">
      <div className="flex items-center rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 focus-within:border-indigo-400 overflow-hidden">
        <span className="px-2.5 text-[11px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400 border-r border-zinc-200 in-[html.dark]:border-white/10">https://</span>
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="flex-1 px-2.5 py-1.5 bg-transparent text-xs text-zinc-900 in-[html.dark]:text-zinc-100 outline-none"
        />
        <span className="px-2.5 text-[11px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">.ai</span>
      </div>
      <span className={`text-[10px] ${valid ? 'text-emerald-700 in-[html.dark]:text-emerald-400' : 'text-rose-700 in-[html.dark]:text-rose-400'}`}>
        {valid ? 'Available domain ✓' : 'Must be at least 3 chars'}
      </span>
    </div>
  )
})

// 173. Input OTP · 验证码分段框
export const InputOtpDemo = React.memo(() => {
  const [digits, setDigits] = useState(['4', '8', '', ''])
  const refs = useRef<Array<HTMLInputElement | null>>([])

  const onInput = (i: number, val: string) => {
    const ch = val.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[i] = ch
    setDigits(next)
    if (ch && i < 3) refs.current[i + 1]?.focus()
  }

  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col items-center justify-center gap-2">
      <div className="flex gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el }}
            value={d}
            onChange={(e) => onInput(i, e.target.value)}
            maxLength={1}
            className="w-10 h-11 rounded-xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/15 focus:border-indigo-400 text-center text-base font-mono font-bold text-zinc-900 in-[html.dark]:text-zinc-100 outline-none"
          />
        ))}
      </div>
      <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">输入数字自动跳格</span>
    </div>
  )
})

// 174. Link Button · 链接样式按钮
export const LinkButtonDemo = React.memo(() => {
  const [clicked, setClicked] = useState(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-4 flex flex-col items-center justify-center gap-2">
      <button
        onClick={() => setClicked((c) => c + 1)}
        className="text-sm font-medium text-indigo-700 in-[html.dark]:text-indigo-400 hover:text-indigo-700 in-[html.dark]:hover:text-indigo-300 underline underline-offset-4 cursor-pointer"
      >
        View API Documentation →
      </button>
      <span className="text-[10px] font-mono text-zinc-600 in-[html.dark]:text-zinc-400">Inline link button ({clicked})</span>
    </div>
  )
})
