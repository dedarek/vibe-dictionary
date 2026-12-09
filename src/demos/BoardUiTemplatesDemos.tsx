import { portraitPhoto, abstractArtwork, neonStreet } from '../data/studioImages'
import React, { useState } from 'react'
import { ArrowRight, Check, ChevronRight, ImagePlus, Send, Sparkles } from 'lucide-react'

const panel = 'rounded-lg border border-zinc-200 bg-white in-[html.dark]:border-zinc-800 in-[html.dark]:bg-zinc-900'
const muted = 'text-zinc-600 in-[html.dark]:text-zinc-400'
const accent = 'text-indigo-700 in-[html.dark]:text-indigo-300'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
const action = `inline-flex min-h-7 cursor-pointer items-center justify-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-700 ${focus}`

function Preview({ title, controls, children }: {
  title: string
  controls?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section aria-label={title} className="flex h-full w-full min-w-0 flex-col bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 px-3 pb-3 pt-9 text-zinc-900 in-[html.dark]:text-zinc-100">
      <header className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-zinc-200 px-0.5 pb-2 in-[html.dark]:border-zinc-800">
        <h3 className="text-xs font-semibold tracking-tight">{title}</h3>
        {controls}
      </header>
      <div className="mini-scroll flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto py-2 [scrollbar-color:var(--color-zinc-300)_transparent] in-[html.dark]:[scrollbar-color:var(--color-zinc-700)_transparent]">
        {children}
      </div>
    </section>
  )
}

function ViewSwitch<T extends string>({ label, options, value, onChange }: {
  label: string
  options: readonly T[]
  value: T
  onChange: (option: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-0.5 rounded-md border border-zinc-200 bg-zinc-100 p-0.5 in-[html.dark]:border-zinc-800 in-[html.dark]:bg-zinc-900">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`min-h-6 whitespace-nowrap rounded-sm px-1.5 text-[10px] font-medium transition-colors ${focus} ${
            value === option
              ? 'bg-white text-indigo-700 shadow-xs in-[html.dark]:bg-zinc-800 in-[html.dark]:text-indigo-300'
              : 'cursor-pointer text-zinc-600 hover:text-zinc-900 in-[html.dark]:text-zinc-400 in-[html.dark]:hover:text-zinc-100'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className={`${panel} min-w-0 px-2 py-2.5`}>
      <dt className={`${muted} text-[10px] leading-tight`}>{label}</dt>
      <dd className="mt-1 text-sm font-semibold tracking-tight tabular-nums">{value}</dd>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[11px]">
      <dt className={muted}>{label}</dt>
      <dd className="text-right font-medium tabular-nums">{value}</dd>
    </div>
  )
}

const divided = 'divide-y divide-zinc-100 in-[html.dark]:divide-zinc-800'
const starterReplies = {
  'Audit UI': 'Check keyboard focus, label contrast, and narrow-screen layout.',
  'Build Chart': 'Compare token usage by weekday with an interactive area chart.',
}

export const ChatStarterDemo = React.memo(() => {
  const [view, setView] = useState<'Prompts' | 'Draft'>('Prompts')
  const [draft, setDraft] = useState('')
  const [reply, setReply] = useState('')

  return (
    <Preview title="New chat" controls={<ViewSwitch label="Chat view" options={['Prompts', 'Draft']} value={view} onChange={setView} />}>
      <div className="my-auto flex flex-wrap gap-1.5">
        {view === 'Prompts'
          ? Object.entries(starterReplies).map(([prompt, response]) => (
            <button type="button" key={prompt} onClick={() => { setReply(response); setView('Draft') }}
              className={`${panel} ${focus} flex cursor-pointer items-center gap-1.5 px-2.5 py-2 text-[11px] font-medium hover:border-indigo-400`}>
              <Sparkles className={`size-3 ${accent}`} />{prompt}
            </button>
          ))
          : <p aria-live="polite" className={`${panel} w-full p-2.5 text-[11px]`}>{reply || 'Your draft appears here.'}</p>}
      </div>
      <form className="mt-auto flex gap-1.5" onSubmit={(event) => {
        event.preventDefault()
        const prompt = draft.trim()
        if (!prompt) return
        setReply(`Outline for “${prompt}” · Define the scope, draft an example, then review it.`)
        setDraft('')
        setView('Draft')
      }}>
        <input
          aria-label="Prompt" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a prompt"
          className={`${panel} ${focus} min-w-0 flex-1 px-2.5 text-[11px]`}
        />
        <button type="submit" className={action} aria-label="Send prompt"><Send className="size-3" /></button>
      </form>
    </Preview>
  )
})

const messages = [
  { initials: 'AR', name: 'Architect', text: 'Split the reporting and billing views.' },
  { initials: 'RV', name: 'Reviewer', text: 'The chart passes keyboard and contrast checks.' },
  { initials: 'DS', name: 'Designer', text: 'I’ll update the dashboard spacing.' },
]

export const MultiAgentChatDemo = React.memo(() => {
  const [view, setView] = useState<'Group' | 'Architect'>('Group')
  return (
    <Preview title="Release room" controls={<ViewSwitch label="Conversation" options={['Group', 'Architect']} value={view} onChange={setView} />}>
      {(view === 'Group' ? messages : [
        messages[0], { initials: 'AR', name: 'Architect', text: 'Billing can reuse the existing usage endpoint.' },
      ]).map(({ initials, name, text }) => (
        <article key={text} className={`${panel} flex items-start gap-2 px-2.5 py-2`}>
          <span aria-hidden="true" className={`flex size-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[9px] font-semibold in-[html.dark]:bg-indigo-950 ${accent}`}>{initials}</span>
          <div>
            <h4 className="text-[11px] font-semibold">{name}</h4>
            <p className={`${muted} mt-0.5 text-[11px] leading-snug`}>{text}</p>
          </div>
        </article>
      ))}
    </Preview>
  )
})

export const AiChatStudioDemo = React.memo(() => {
  const [view, setView] = useState<'Preview' | 'Code'>('Preview')
  return (
    <Preview title="Component studio" controls={<ViewSwitch label="Output view" options={['Preview', 'Code']} value={view} onChange={setView} />}>
      <div className="grid min-h-0 flex-1 grid-cols-[2fr_3fr] gap-2">
        <div className={`${panel} min-w-0 p-2`}>
          <p className="text-[11px] font-medium">Prompt</p>
          <p className={`${muted} mt-2 text-[11px] leading-snug`}>Make a card for daily token usage.</p>
        </div>
        <div className={`${panel} flex min-w-0 flex-col justify-center p-2`}>
          {view === 'Preview'
            ? <dl><Metric label="Tokens used today" value="2.4M" /></dl>
            : <pre className={`${accent} whitespace-pre-wrap break-words text-[10px] leading-relaxed`}><code>{'<UsageCard\n  tokens={2400000}\n/>'}</code></pre>}
        </div>
      </div>
    </Preview>
  )
})

const variants = [
  { src: abstractArtwork, alt: 'Layered abstract artwork' },
  { src: neonStreet, alt: 'Neon-lit city at night' },
] as const

export const AiImageGenDemo = React.memo(() => {
  const [view, setView] = useState<'Abstract' | 'City'>('Abstract')
  const image = variants[view === 'Abstract' ? 0 : 1]
  return (
    <Preview title="Image variations" controls={<ViewSwitch label="Image variant" options={['Abstract', 'City']} value={view} onChange={setView} />}>
      <figure className={`${panel} relative min-h-24 flex-1 overflow-hidden`}>
        <img src={image.src} alt={image.alt} className="absolute inset-0 size-full object-cover" />
      </figure>
      <button type="button" className={`${action} self-end`} onClick={() => setView(view === 'Abstract' ? 'City' : 'Abstract')}>
        <ImagePlus className="size-3" /> Next variant
      </button>
    </Preview>
  )
})

const profileActivity = [
  { name: 'Token explorer', value: '126 runs' },
  { name: 'Eval summary', value: '38 runs' },
]
const profilePrompts = [
  { name: 'Review model output', value: 'Shared' },
  { name: 'Analyze latency', value: 'Private' },
]

export const AiProfileDemo = React.memo(() => {
  const [view, setView] = useState<'Activity' | 'Prompts'>('Activity')
  return (
    <Preview title="AI profile" controls={<ViewSwitch label="Profile view" options={['Activity', 'Prompts']} value={view} onChange={setView} />}>
      <div className="flex items-center gap-2 p-1">
        <img src={portraitPhoto} alt="" className="size-8 rounded-full object-cover object-top" />
        <div>
          <p className="text-xs font-semibold">@yuchen.ai</p>
          <p className={`${muted} text-[11px]`}>1.4M tokens · 94 prompts</p>
        </div>
      </div>
      <dl className={`${panel} ${divided}`}>
        {(view === 'Activity' ? profileActivity : profilePrompts).map(({ name, value }) => <DetailRow key={name} label={name} value={value} />)}
      </dl>
    </Preview>
  )
})

export const FinanceDashboardDemo = React.memo(() => {
  const [range, setRange] = useState<'Month' | 'Quarter'>('Month')
  const month = range === 'Month'
  return (
    <Preview title="Cash flow" controls={<ViewSwitch label="Reporting period" options={['Month', 'Quarter']} value={range} onChange={setRange} />}>
      <dl className="grid grid-cols-2 gap-2">
        <Metric label="Net cash flow" value={month ? '+$24,800' : '+$68,400'} />
        <Metric label="Operating spend" value={month ? '$6,120' : '$17,650'} />
      </dl>
      <dl className={`${panel} ${divided}`}>
        <DetailRow label="Cloud GPU" value={month ? '−$1,840' : '−$5,320'} />
        <DetailRow label="Subscriptions" value={month ? '+$30,920' : '+$86,050'} />
      </dl>
    </Preview>
  )
})

export const HomeDashboardDemo = React.memo(() => {
  const [view, setView] = useState<'Overview' | 'Customers'>('Overview')
  const overview = view === 'Overview'
  return (
    <Preview title="Workspace overview" controls={<ViewSwitch label="Dashboard view" options={['Overview', 'Customers']} value={view} onChange={setView} />}>
      <dl className="grid grid-cols-3 gap-1.5">
        <Metric label={overview ? 'ARR' : 'Active'} value={overview ? '$182k' : '3.8k'} />
        <Metric label={overview ? 'Accounts' : 'New'} value={overview ? '4.2k' : '186'} />
        <Metric label={overview ? 'NPS' : 'Retention'} value={overview ? '74' : '96%'} />
      </dl>
      <dl className={`${panel} ${divided}`}>
        <DetailRow label={overview ? 'Revenue YoY' : 'Teams onboarded'} value={overview ? '+18%' : '24'} />
        <DetailRow label={overview ? 'Net expansion' : 'Support CSAT'} value={overview ? '+$9.4k' : '98%'} />
      </dl>
    </Preview>
  )
})

const funnels = { Organic: [100, 62, 28], Paid: [100, 47, 19] }
export const MarketingDashboardDemo = React.memo(() => {
  const [channel, setChannel] = useState<keyof typeof funnels>('Organic')
  return (
    <Preview title="Acquisition funnel" controls={<ViewSwitch label="Acquisition channel" options={['Organic', 'Paid']} value={channel} onChange={setChannel} />}>
      <dl className={`${panel} my-auto space-y-1.5 p-2.5`}>
        {['Visits', 'Trials', 'Paid'].map((stage, index) => {
          const share = funnels[channel][index]
          return (
            <div key={stage} className="grid grid-cols-[42px_1fr_34px] items-center gap-2 text-[11px]">
              <dt className={muted}>{stage}</dt>
              <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800">
                <div className="h-full rounded-full bg-indigo-600 transition-[width] in-[html.dark]:bg-indigo-400" style={{ width: `${share}%` }} />
              </div>
              <dd className="text-right font-medium tabular-nums">{share}%</dd>
            </div>
          )
        })}
      </dl>
    </Preview>
  )
})

export const MedicalProfileDemo = React.memo(() => {
  const [view, setView] = useState<'Vitals' | 'History'>('Vitals')
  return (
    <Preview title="Patient 084" controls={<ViewSwitch label="Patient record view" options={['Vitals', 'History']} value={view} onChange={setView} />}>
      {view === 'Vitals'
        ? <dl className="grid grid-cols-2 gap-2"><Metric label="Heart rate" value="68 bpm" /><Metric label="SpO₂" value="99%" /></dl>
        : <dl className={`${panel} ${divided}`}><DetailRow label="Jun 12 · Check-in" value="68 bpm" /><DetailRow label="Jun 5 · Check-in" value="71 bpm" /></dl>}
      <div className={`${muted} flex items-center gap-1.5 px-1 text-[11px]`}>
        <Check className="size-3 text-emerald-700 in-[html.dark]:text-emerald-400" /> Recorded at routine check-in
      </div>
    </Preview>
  )
})

const columns = ['To do', 'Doing', 'Done'] as const
const initialTasks = [
  { id: 'UI-12', title: 'UI audit', status: 'Doing' },
  { id: 'UI-13', title: 'Chart labels', status: 'To do' },
  { id: 'UI-14', title: 'Color tokens', status: 'Done' },
] satisfies { id: string; title: string; status: typeof columns[number] }[]
const projectViews = ['Board', 'List'] as const

export const ProjectBoardDemo = React.memo(() => {
  const [view, setView] = useState<typeof projectViews[number]>('Board')
  const [tasks, setTasks] = useState<typeof initialTasks>(initialTasks)
  const move = (id: string) => {
    setTasks((current) => current.map((task) => task.id === id ? {
      ...task, status: columns[(columns.indexOf(task.status) + 1) % columns.length],
    } : task))
  }

  return (
    <Preview title="Release board" controls={<ViewSwitch label="Project view" options={projectViews} value={view} onChange={setView} />}>
      {view === 'Board' ? (
        <div className="grid flex-1 grid-cols-3 gap-1.5">
          {columns.map((column) => (
            <div key={column} className="min-w-0 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1.5 in-[html.dark]:border-zinc-800 in-[html.dark]:bg-zinc-900">
              <h4 className={`${muted} mb-1.5 px-0.5 text-[10px] font-medium`}>{column}</h4>
              {tasks.filter((task) => task.status === column).map((task) => (
                <button
                  key={task.id} type="button" onClick={() => move(task.id)}
                  aria-label={`Move ${task.title} to ${columns[(columns.indexOf(task.status) + 1) % columns.length]}`}
                  className={`${panel} ${focus} mb-1 flex w-full cursor-pointer items-center justify-between gap-0.5 px-1.5 py-1.5 text-left text-[10px] font-medium leading-tight hover:border-indigo-400`}
                >
                  {task.title}<ChevronRight className={`size-3 shrink-0 ${accent}`} />
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <ul className={`${panel} ${divided}`}>
          {tasks.map((task) => (
            <li key={task.id}>
              <button type="button" onClick={() => move(task.id)} aria-label={`Move ${task.title} to ${columns[(columns.indexOf(task.status) + 1) % columns.length]}`}
                className={`${focus} flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-1.5 text-left text-[11px]`}>
                <span className="font-medium">{task.title}</span>
                <span className={`flex items-center gap-1 ${muted}`}>{task.status}<ArrowRight className="size-3" /></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Preview>
  )
})
