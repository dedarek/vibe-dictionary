import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Activity, Archive, ArrowDown, ArrowRight, ArrowUp, AudioLines, Bell, BellOff, BookOpen, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Cloud, Code2, Command, Copy, FileText, Filter, Folder, Gauge, Headphones, Image, Layers, ListFilter, Mail, Mic, Minus, Music2, PanelRight, Pause, Plus, Search, Share2, Sparkles, Timer, Volume2, X } from 'lucide-react'

const surface = 'rounded-xl border border-zinc-200 bg-white in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900'
const button = 'inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-45 in-[.dark]:hover:bg-zinc-800'
const field = 'w-full min-w-0 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-950'
const strong = 'inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-indigo-700 px-3 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-45 in-[.dark]:bg-indigo-300 in-[.dark]:text-indigo-950'
const muted = 'text-zinc-600 in-[.dark]:text-zinc-400'
const indigo = 'text-indigo-700 in-[.dark]:text-indigo-300'
const green = 'bg-emerald-50 text-emerald-800 in-[.dark]:bg-emerald-950 in-[.dark]:text-emerald-200'

function Stage({ children }: { children: ReactNode }) {
  return <div className="relative isolate grid h-full min-h-0 w-full place-items-center overflow-hidden bg-zinc-50 p-2.5 text-zinc-900 in-[.dark]:bg-zinc-950 in-[.dark]:text-zinc-100">
    <div className="min-w-0 w-full max-w-[280px] text-xs">{children}</div>
  </div>
}

export function TechDynamicIsland() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(true)
  const reduce = useReducedMotion()
  const id = useId()
  return <Stage><div className="mx-auto flex h-36 w-full max-w-[248px] flex-col items-center rounded-2xl border border-sky-200 bg-sky-100 pt-3 in-[.dark]:border-indigo-900 in-[.dark]:bg-indigo-950">
    <motion.div initial={false} animate={{ width: open ? '86%' : '47%' }} transition={{ duration: reduce ? 0 : 0.28 }}
      className="overflow-hidden rounded-[22px] bg-zinc-950 text-white ring-1 ring-white/20">
      <button aria-label={open ? 'Collapse audio activity' : 'Expand audio activity'} aria-controls={id} aria-expanded={open}
        onClick={() => setOpen(!open)} className="flex min-h-9 w-full justify-between gap-2 rounded-[22px] px-3 py-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-300">
        <Headphones size={15} /><AudioLines size={15} className={playing ? 'text-sky-300' : 'text-zinc-500'} />
      </button>
      <div id={id} hidden={!open} className="px-3 pb-2">
        <div className="flex items-center justify-between gap-2"><span className="truncate font-semibold">Night Transit</span>
          <button className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 focus-visible:outline-2 focus-visible:outline-sky-300" aria-label={playing ? 'Pause track' : 'Play track'}
            onClick={() => setPlaying(!playing)}>{playing ? <Pause size={14} /> : <Music2 size={14} />}</button>
        </div>
      </div>
    </motion.div>
  </div></Stage>
}

export function TechMacDock() {
  const items = [{ name: 'Files', Icon: Folder, color: 'bg-cyan-700 in-[.dark]:bg-cyan-800' }, { name: 'Calendar', Icon: CalendarDays, color: 'bg-rose-700 in-[.dark]:bg-rose-800' }, { name: 'Audio', Icon: Music2, color: 'bg-indigo-700 in-[.dark]:bg-indigo-800' }, { name: 'Notes', Icon: FileText, color: 'bg-emerald-700 in-[.dark]:bg-emerald-800' }]
  const [current, setCurrent] = useState('Files')
  const [hover, setHover] = useState('')
  return <Stage><div className="mx-auto grid h-36 max-w-[248px] content-end justify-items-center gap-3 rounded-2xl bg-sky-100 p-2 in-[.dark]:bg-indigo-950">
    <output className="rounded-md bg-white/85 px-2.5 py-1 font-medium shadow-sm in-[.dark]:bg-zinc-900/90">{hover || current}</output>
    <div className="flex items-end gap-1.5 rounded-2xl border border-white/80 bg-white/60 px-2 pt-2 pb-0.5 backdrop-blur in-[.dark]:border-white/15 in-[.dark]:bg-zinc-800/75">
      {items.map(({ name, Icon, color }) => <button key={name} aria-label={name} aria-pressed={current === name} onClick={() => setCurrent(name)}
        onPointerEnter={() => setHover(name)} onPointerLeave={() => setHover('')} onFocus={() => setHover(name)} onBlur={() => setHover('')}
        className="grid w-9 justify-items-center gap-1 rounded-lg focus-visible:outline-2 focus-visible:outline-indigo-500">
        <span className={`grid size-8 origin-bottom place-items-center rounded-[10px] text-white shadow-sm transition-transform motion-reduce:transition-none ${color} ${hover === name ? 'motion-safe:-translate-y-1 motion-safe:scale-110' : ''}`}><Icon size={17} /></span>
        <span className={`size-1 rounded-full ${current === name ? 'bg-zinc-900 in-[.dark]:bg-white' : 'bg-transparent'}`} />
      </button>)}
    </div>
  </div></Stage>
}

export function TechVisionGlassSheet() {
  const [tint, setTint] = useState(60)
  const fieldId = useId()
  return <Stage><div className="relative isolate flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-sky-100 in-[.dark]:bg-indigo-950">
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(126deg,transparent_0_14px,currentColor_14px_15px)] text-sky-600/30 in-[.dark]:text-sky-300/25" />
    <div className="w-4/5 rounded-2xl border border-white/90 p-3 shadow-lg in-[.dark]:border-white/25" style={{ backdropFilter: `blur(${tint / 4}px)` }}>
      <div className="rounded-xl bg-white/85 px-3 py-2.5 in-[.dark]:bg-zinc-900/85">
        <label htmlFor={fieldId} className="flex items-center justify-between gap-2 font-semibold"><span className="flex items-center gap-1.5"><Layers size={15} />Glass blur</span><output className="font-mono">{tint}%</output></label>
        <input id={fieldId} type="range" value={tint} onChange={(event) => setTint(event.target.valueAsNumber)} className="mt-2 w-full accent-indigo-700 in-[.dark]:accent-indigo-300" />
      </div>
    </div>
  </div></Stage>
}

export function TechFocusModes() {
  const [mode, setMode] = useState('Available')
  const items = [{ name: 'Available', Icon: Bell }, { name: 'Focus', Icon: BellOff }, { name: 'Reading', Icon: BookOpen }]
  return <Stage><div className={`p-2 ${surface}`}>
    <div className="px-2 py-1.5 font-semibold">Focus mode</div>
    {items.map(({ name, Icon }) => <button key={name} aria-pressed={mode === name} onClick={() => setMode(name)} className={`${button} w-full justify-start`}>
      <Icon size={15} className={indigo} /><span className="flex-1 text-left">{name}</span>{mode === name && <Check size={14} />}
    </button>)}
  </div></Stage>
}

export function TechControlCenter() {
  const [audio, setAudio] = useState(58)
  const [silent, setSilent] = useState(false)
  const [focus, setFocus] = useState(false)
  return <Stage><div className={`grid grid-cols-2 gap-2 p-2 ${surface}`}>
    <button aria-pressed={silent} className={`${button} ${silent ? green : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`} onClick={() => setSilent(!silent)}><BellOff size={14} />Silent</button>
    <button aria-pressed={focus} className={`${button} ${focus ? green : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`} onClick={() => setFocus(!focus)}><Timer size={14} />Focus</button>
    <label className="col-span-2 flex items-center gap-2 rounded-lg bg-zinc-100 px-2 py-2 in-[.dark]:bg-zinc-800">
      <Volume2 size={15} aria-hidden="true" /><span className="sr-only">Volume</span><input type="range" className="min-w-0 flex-1 accent-indigo-700 in-[.dark]:accent-indigo-300" value={audio} onChange={(event) => setAudio(event.target.valueAsNumber)} /><output className="w-8 text-right font-mono">{audio}%</output>
    </label>
  </div></Stage>
}

export function TechMaterialFab() {
  const [open, setOpen] = useState(false)
  const [created, setCreated] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  function close() { setOpen(false); trigger.current?.focus() }
  return <Stage><div className={`relative flex h-36 items-start justify-between bg-indigo-50 p-3 in-[.dark]:bg-indigo-950 ${surface}`}>
    <output className="max-w-32 font-semibold">{created || 'Workspace'}</output>
    <div className="absolute right-2 bottom-2 flex flex-col-reverse items-end gap-1.5" onKeyDown={(event) => { if (open && event.key === 'Escape') close() }}>
      <button ref={trigger} aria-label={open ? 'Close create actions' : 'Create item'} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center rounded-2xl bg-indigo-700 text-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 in-[.dark]:bg-indigo-300 in-[.dark]:text-indigo-950">{open ? <X size={19} /> : <Plus size={19} />}</button>
      <div id={id} hidden={!open} className="space-y-1">
        {[{ label: 'Note', Icon: FileText }, { label: 'Folder', Icon: Folder }].map(({ label, Icon }) =>
          <button key={label} className={`${button} ml-auto flex bg-white in-[.dark]:bg-zinc-900`}
            onClick={() => { setCreated(`New ${label.toLowerCase()}`); close() }}><Icon size={14} />{label}</button>)}
      </div>
    </div>
  </div></Stage>
}

export function TechExpressiveChips() {
  const [filters, setFilters] = useState(['Photos'])
  const items = [{ name: 'Photos', Icon: Image }, { name: 'Docs', Icon: FileText }, { name: 'Audio', Icon: Music2 }]
  return <Stage><div className={`p-3 ${surface}`}>
    <div role="group" aria-label="File types" className="flex flex-wrap gap-1.5">{items.map(({ name, Icon }) => {
      const active = filters.includes(name)
      return <button key={name} aria-pressed={active} onClick={() => setFilters(active ? filters.filter((item) => item !== name) : [...filters, name])}
        className={`${button} border ${active ? 'rounded-2xl border-indigo-200 bg-indigo-100 text-indigo-950 in-[.dark]:border-indigo-800 in-[.dark]:bg-indigo-900 in-[.dark]:text-indigo-100' : 'border-zinc-200 in-[.dark]:border-zinc-700'}`}>
        {active ? <Check size={13} /> : <Icon size={13} />}{name}
      </button>
    })}</div>
    <output className={`mt-3 block ${muted}`}>{filters.length ? `Showing ${filters.join(' + ')}` : 'Showing all files'}</output>
  </div></Stage>
}

export function TechMaterialNavigation() {
  const [active, setActive] = useState('Inbox')
  const panels = [{ label: 'Inbox', text: 'Weekly digest', Icon: Mail }, { label: 'Saved', text: 'Design checklist', Icon: Archive }, { label: 'Updates', text: 'Release notes', Icon: Bell }]
  return <Stage><div className={`overflow-hidden ${surface}`}>
    <output className="flex h-16 items-center px-3 font-semibold">{panels.find(({ label }) => label === active)?.text}</output>
    <nav aria-label="Workspace sections" className="grid grid-cols-3 bg-indigo-50 p-1 in-[.dark]:bg-indigo-950">
      {panels.map(({ label, Icon }) => <button key={label} aria-current={label === active ? 'page' : undefined} onClick={() => setActive(label)} className="grid justify-items-center gap-1 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-indigo-500">
        <span className={`grid h-6 w-11 place-items-center rounded-full ${label === active ? 'bg-indigo-200 in-[.dark]:bg-indigo-800' : ''}`}><Icon size={14} /></span>{label}
      </button>)}
    </nav>
  </div></Stage>
}

export function TechMaterialSlider() {
  const [value, setValue] = useState(50)
  return <Stage><div className={`p-3 ${surface}`}>
    <div className="flex items-center justify-between"><span className="font-semibold">Display brightness</span><output className={`rounded-full bg-indigo-100 px-2 py-1 font-mono in-[.dark]:bg-indigo-950 ${indigo}`}>{value}%</output></div>
    <input aria-label="Display brightness" type="range" value={value} step={10} onChange={(event) => setValue(event.target.valueAsNumber)} className="mt-3 w-full accent-indigo-700 in-[.dark]:accent-indigo-300" />
    <div className="mt-1 flex justify-between"><button className={button} onClick={() => setValue(Math.max(0, value - 10))} aria-label="Dim display" disabled={value === 0}><Minus size={14} /></button>
      <button className={button} onClick={() => setValue(Math.min(100, value + 10))} aria-label="Brighten display" disabled={value === 100}><Plus size={14} /></button></div>
  </div></Stage>
}

export function TechChatCanvasSplit() {
  const [open, setOpen] = useState(true)
  const [draft, setDraft] = useState('A quieter screen makes room for better work.')
  const id = useId()
  return <Stage><div className={`overflow-hidden ${surface}`}>
    <div className="flex items-center justify-between border-b border-zinc-200 px-2 in-[.dark]:border-zinc-700">
      <span className="font-semibold">Draft review</span><button aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={button}><PanelRight size={14} />Canvas</button>
    </div>
    <div className={`grid min-h-24 ${open ? 'grid-cols-[2fr_3fr]' : ''}`}>
      <div className="p-2 leading-5"><span className="rounded-md bg-zinc-100 px-1 py-0.5 in-[.dark]:bg-zinc-800">Edit opening</span></div>
      <div id={id} hidden={!open} className="min-w-0 border-l border-zinc-200 bg-zinc-50 p-2 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-950">
        <textarea rows={3} value={draft} aria-label="Canvas draft" onChange={(event) => setDraft(event.target.value)} className={`${field} resize-none`} />
      </div>
    </div>
  </div></Stage>
}

export function TechModelPicker() {
  const modes = [{ title: 'Quick', hint: 'Short answers', Icon: Sparkles }, { title: 'Reasoning', hint: 'Multi-step work', Icon: Layers }, { title: 'Code', hint: 'Code review', Icon: Code2 }]
  const [model, setModel] = useState('Quick')
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  function close() { setOpen(false); trigger.current?.focus() }
  return <Stage><div className={`p-2 ${surface}`} onKeyDown={(event) => { if (open && event.key === 'Escape') close() }}>
    <button ref={trigger} aria-expanded={open} aria-controls={id} className={`${button} w-full justify-between`} onClick={() => setOpen(!open)}><span>Model · <b>{model}</b></span><ChevronDown size={14} /></button>
    <div id={id} hidden={!open} className="border-t border-zinc-200 pt-1 in-[.dark]:border-zinc-700">
      {modes.map(({ title, hint, Icon }) => <button key={title} aria-pressed={model === title}
        onClick={() => { setModel(title); close() }} className={`${button} w-full justify-start`}>
        <Icon size={14} /><span>{title}</span><span className={`ml-auto text-[11px] ${muted}`}>{hint}</span>{title === model && <Check size={12} />}
      </button>)}
    </div>
  </div></Stage>
}

export function TechChatComposer() {
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState('')
  const [attached, setAttached] = useState(false)
  return <Stage><div className={`p-2 ${surface}`}>
    {sent && <output className="mb-2 block max-h-12 overflow-auto rounded-lg bg-zinc-100 p-2 break-words in-[.dark]:bg-zinc-800">{sent}</output>}
    <form onSubmit={(event) => { event.preventDefault(); if (message.trim()) { setSent(`${message.trim()}${attached ? ' · outline.md' : ''}`); setMessage(''); setAttached(false) } }}>
      <input className={field} placeholder="Message" aria-label="Message" value={message} maxLength={120} onChange={(event) => setMessage(event.target.value)} />
      <div className="mt-1.5 flex items-center justify-between gap-1">
        <button type="button" className={button} aria-pressed={attached} onClick={() => setAttached(!attached)}>{attached ? <Check size={14} /> : <Plus size={14} />}{attached ? 'outline.md' : 'Attach sample'}</button>
        <button aria-label="Send message" className={strong} disabled={!message.trim()}><ArrowUp size={14} /></button>
      </div>
    </form>
  </div></Stage>
}

export function TechVoiceControls() {
  const [running, setRunning] = useState(false)
  const [mutedMic, setMutedMic] = useState(false)
  return <Stage><div className={`grid justify-items-center gap-2 p-4 ${surface}`}>
    <div className={`grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-800 in-[.dark]:bg-emerald-950 in-[.dark]:text-emerald-200 ${running && !mutedMic ? 'motion-safe:animate-pulse' : ''}`}><AudioLines size={21} /></div>
    <div className="flex gap-1">
      <button className={button} aria-pressed={mutedMic} disabled={!running} onClick={() => setMutedMic(!mutedMic)}><Mic size={14} />{mutedMic ? 'Unmute' : 'Mute'}</button>
      <button className={strong} onClick={() => { setRunning(!running); setMutedMic(false) }}>{running ? 'End preview' : 'Start preview'}</button>
    </div>
  </div></Stage>
}

export function TechCloudWatchMetric() {
  const readings = [{ span: '1h', value: '42.8', line: '0,40 18,41 35,32 52,35 70,21 88,24 105,12 124,17 141,8 160,12' }, { span: '6h', value: '38.4', line: '0,35 18,37 35,20 52,26 70,9 88,17 105,31 124,20 141,26 160,18' }, { span: '24h', value: '34.2', line: '0,24 18,20 35,28 52,14 70,32 88,35 105,28 124,31 141,27 160,22' }]
  const [active, setActive] = useState(0)
  return <Stage><div className={`p-3 ${surface}`}>
    <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-1.5 font-semibold"><Activity size={14} />CPU utilization</span><output className="font-mono font-semibold">{readings[active].value}%</output></div>
    <svg viewBox="0 0 160 49" aria-hidden="true" preserveAspectRatio="none" className="my-1 h-12 w-full bg-zinc-50 in-[.dark]:bg-zinc-950">
      <path d="M0 12 H160 M0 24 H160 M0 36 H160" className="stroke-zinc-200 in-[.dark]:stroke-zinc-800" fill="none" />
      <polyline points={readings[active].line} className="fill-none stroke-amber-700 in-[.dark]:stroke-amber-300" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
    <div className="flex gap-1">{readings.map(({ span }, index) => <button key={span} className={`${button} ${active === index ? 'bg-amber-100 text-amber-950 in-[.dark]:bg-amber-950 in-[.dark]:text-amber-200' : ''}`} aria-pressed={active === index} onClick={() => setActive(index)}>{span}</button>)}</div>
  </div></Stage>
}

export function TechResourceArn() {
  const arn = 'arn:aws:s3:::studio-assets'
  const [status, setStatus] = useState('')
  const input = useRef<HTMLInputElement>(null)
  return <Stage><div className={`p-3 ${surface}`}>
    <label className="font-semibold">Resource ARN<input ref={input} readOnly value={arn} className={`${field} mt-2 font-mono`} /></label>
    <div className="mt-2 flex items-center justify-between gap-1">
      <output className={muted}>{status}</output>
      <button className={`${button} border border-zinc-200 in-[.dark]:border-zinc-700`} onClick={async () => {
        try { await navigator.clipboard.writeText(arn); setStatus('Copied') }
        catch { input.current?.select(); setStatus('Use your copy shortcut') }
      }}><Copy size={13} />Copy ARN</button>
    </div>
  </div></Stage>
}

export function TechRegionSelector() {
  const regions = [{ code: 'us-east-1', name: 'N. Virginia', zones: 6 }, { code: 'eu-west-1', name: 'Ireland', zones: 3 }, { code: 'ap-northeast-1', name: 'Tokyo', zones: 4 }]
  const [index, setIndex] = useState(0)
  return <Stage><div className={`p-3 ${surface}`}>
    <label className="flex items-center gap-1.5 font-semibold"><Cloud size={15} />Region
      <select className={`${field} ml-auto max-w-36 font-normal`} value={index} onChange={(event) => setIndex(Number(event.target.value))}>
        {regions.map(({ name }, position) => <option key={name} value={position}>{name}</option>)}
      </select>
    </label>
    <output className="mt-3 flex flex-wrap items-center justify-between gap-1"><code>{regions[index].code}</code><span className={muted}>{regions[index].zones} availability zones</span></output>
  </div></Stage>
}

export function TechLogSeverityFilter() {
  const [errorsOnly, setErrorsOnly] = useState(false)
  const logs = [{ name: 'Cache warmed', time: '09:42', error: false }, { name: 'Sync timeout', time: '09:43', error: true }, { name: 'Retry succeeded', time: '09:44', error: false }]
  return <Stage><div className={`p-2.5 ${surface}`}>
    <label className="flex items-center justify-end gap-1.5 font-medium"><input type="checkbox" className="accent-amber-700 in-[.dark]:accent-amber-300" checked={errorsOnly} onChange={(event) => setErrorsOnly(event.target.checked)} />Errors only</label>
    <ul className="mt-2 space-y-1">{logs.filter(({ error }) => !errorsOnly || error).map(({ name, time, error }) => <li key={time}
      className={`flex gap-2 rounded-md px-2 py-1.5 font-mono text-[11px] ${error ? 'bg-rose-50 text-rose-800 in-[.dark]:bg-rose-950 in-[.dark]:text-rose-200' : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`}><time>{time}</time><span>{name}</span></li>)}</ul>
  </div></Stage>
}

export function TechWeuiActionSheet() {
  const [open, setOpen] = useState(false)
  const [action, setAction] = useState('')
  const trigger = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => { if (open) first.current?.focus() }, [open])
  function close(next?: string) { if (next) setAction(next); setOpen(false); trigger.current?.focus() }
  return <Stage><div className={`relative flex h-36 items-start justify-center p-2 ${surface}`}>
    <button ref={trigger} className={button} aria-expanded={open} aria-controls={id} onClick={() => { if (open) close(); else setOpen(true) }}><Share2 size={14} />{action || 'Share note'}</button>
    <div id={id} hidden={!open} role="group" aria-label="Share actions" onKeyDown={(event) => { if (event.key === 'Escape') close() }}
      className="absolute inset-x-1 bottom-1 rounded-xl border border-zinc-200 bg-white p-1 text-center shadow-lg in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900">
      <button ref={first} className={`${button} w-full`} onClick={() => close('Team share selected')}>Share to team</button>
      <button className={`${button} w-full border-y border-zinc-100 in-[.dark]:border-zinc-800`} onClick={() => close('Save selected')}>Save to workspace</button>
      <button className={`${button} w-full ${muted}`} onClick={() => close()}>Cancel</button>
    </div>
  </div></Stage>
}

export function TechTdesignStepFlow() {
  const [step, setStep] = useState(0)
  const labels = ['Details', 'Verify', 'Finish']
  return <Stage><div className={`p-3 ${surface}`}>
    <ol className="grid grid-cols-3 gap-1">{labels.map((label, index) => <li key={label} aria-current={index === step ? 'step' : undefined}
      className={`flex items-center gap-1 text-[11px] font-medium ${index === step ? indigo : muted}`}><span className={`grid size-5 shrink-0 place-items-center rounded-full ${index <= step ? 'bg-indigo-100 in-[.dark]:bg-indigo-950' : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`}>{index < step ? <Check size={12} /> : index + 1}</span>{label}</li>)}</ol>
    <output className="mt-3 block font-semibold">{['Check contact details', 'Verify contact details', 'Setup complete'][step]}</output>
    <div className="mt-2 flex justify-between">
      <button className={button} disabled={step === 0} onClick={() => setStep(step - 1)}><ChevronLeft size={14} />Back</button>
      <button className={strong} onClick={() => setStep(step === 2 ? 0 : step + 1)}>{step === 2 ? 'Start over' : 'Next'}<ChevronRight size={14} /></button>
    </div>
  </div></Stage>
}

export function TechWeuiCellSwitches() {
  const [settings, setSettings] = useState({ messages: true, mentions: false })
  return <Stage><div className={`divide-y divide-zinc-200 px-3 in-[.dark]:divide-zinc-700 ${surface}`}>
    {(Object.keys(settings) as (keyof typeof settings)[]).map((key) => <div key={key} className="flex min-h-11 items-center justify-between">
      <span className="capitalize">{key}</span><button role="switch" aria-label={key} aria-checked={settings[key]} onClick={() => setSettings({ ...settings, [key]: !settings[key] })}
        className={`flex h-6 w-11 items-center rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${settings[key] ? 'bg-emerald-700 in-[.dark]:bg-emerald-400' : 'bg-zinc-300 in-[.dark]:bg-zinc-600'}`}>
        <span className={`size-4 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${settings[key] ? 'translate-x-5' : ''}`} />
      </button>
    </div>)}
  </div></Stage>
}

export function TechTdesignNoticeBar() {
  const [show, setShow] = useState(true)
  const [details, setDetails] = useState(false)
  const id = useId()
  return <Stage><div className={`p-2 ${surface}`}>
    {show ? <div className="rounded-lg bg-amber-50 px-2 py-1 text-amber-950 in-[.dark]:bg-amber-950 in-[.dark]:text-amber-100">
      <div className="flex items-center justify-between gap-1">
        <button className="flex min-h-8 min-w-0 items-center gap-1.5 rounded text-left font-semibold focus-visible:outline-2" aria-expanded={details} aria-controls={id} onClick={() => setDetails(!details)}><Bell size={14} className="shrink-0" />Maintenance window<ChevronDown size={13} className="shrink-0" /></button>
        <button className={button} aria-label="Dismiss maintenance notice" onClick={() => setShow(false)}><X size={13} /></button>
      </div>
      <p id={id} hidden={!details} className="pb-2">Dec 12, 02:00–02:15 UTC</p>
    </div> : <button className={button} onClick={() => { setShow(true); setDetails(false) }}>Restore notice</button>}
  </div></Stage>
}

const issues = [{ id: 'DES-41', name: 'Revise empty state', state: 'Open', priority: 'High' }, { id: 'DES-42', name: 'Audit colour tokens', state: 'Done', priority: 'Low' }, { id: 'DES-43', name: 'Fix mobile spacing', state: 'Open', priority: 'Low' }]

export function TechIssueFilterBar() {
  const [filter, setFilter] = useState('All')
  const rows = issues.filter((issue) => filter === 'All' || filter === issue.state)
  return <Stage><div className={`overflow-hidden ${surface}`}>
    <div className="flex items-center gap-1 border-b border-zinc-200 p-1 in-[.dark]:border-zinc-700"><Filter size={13} className={`mx-1 shrink-0 ${muted}`} />
      {['All', 'Open', 'Done'].map((name) => <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)} className={`${button} ${filter === name ? 'bg-indigo-100 in-[.dark]:bg-indigo-950' : ''}`}>{name}</button>)}
    </div>
    <ul>{rows.map(({ id, name }) => <li key={id} className="flex gap-2 px-2 py-1.5"><code className={`shrink-0 ${muted}`}>{id}</code><span className="truncate">{name}</span></li>)}</ul>
  </div></Stage>
}

export function TechShortcutLegend() {
  const actions = [{ key: 'S', name: 'Search', Icon: Search }, { key: 'N', name: 'New issue', Icon: Plus }, { key: 'F', name: 'Filter', Icon: ListFilter }]
  const [action, setAction] = useState('Ready')
  return <Stage><div role="group" aria-label="Shortcut legend, press S, N or F while focused" tabIndex={0}
    onKeyDown={(event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const command = actions.find((item) => item.key.toLowerCase() === event.key.toLowerCase())
      if (command) { event.preventDefault(); setAction(command.name) }
    }} className={`p-2 focus-visible:outline-2 focus-visible:outline-indigo-500 ${surface}`}>
    <output className="flex items-center gap-1.5 px-2 py-1 font-semibold"><Command size={13} />{action}</output>
    {actions.map(({ key, name, Icon }) => <button key={name} onClick={() => setAction(name)} className={`${button} w-full justify-start`}><Icon size={14} />{name}<kbd className="ml-auto rounded bg-zinc-100 px-1.5 py-0.5 font-mono in-[.dark]:bg-zinc-800">{key}</kbd></button>)}
  </div></Stage>
}

export function TechIssuePriority() {
  const [priority, setPriority] = useState('Medium')
  return <Stage><div className={`p-3 ${surface}`}>
    <div className="mb-2 flex items-center gap-1.5 font-semibold"><Gauge size={15} />Issue priority</div>
    <div className="flex flex-wrap gap-1">{['Low', 'Medium', 'High'].map((level) => <button key={level} aria-pressed={level === priority}
      onClick={() => setPriority(level)} className={`${button} border ${level === priority ? 'border-indigo-200 bg-indigo-50 text-indigo-900 in-[.dark]:border-indigo-800 in-[.dark]:bg-indigo-950 in-[.dark]:text-indigo-100' : 'border-zinc-200 in-[.dark]:border-zinc-700'}`}>
      {level === 'High' ? <ArrowUp size={13} /> : level === 'Low' ? <ArrowDown size={13} /> : <Minus size={13} />}{level}</button>)}</div>
    <output className={`mt-2 block ${muted}`}>{priority} priority assigned</output>
  </div></Stage>
}

export function TechIssueTriage() {
  const [reviewed, setReviewed] = useState<string[]>([])
  const issue = issues.find(({ id }) => !reviewed.includes(id))
  return <Stage><div className={`p-3 ${surface}`}>
    {issue ? <>
      <div className="flex items-center justify-between gap-2"><code className={muted}>{issue.id}</code><span className={indigo}>{issue.priority} priority</span></div>
      <output className="mt-2 block font-semibold">{issue.name}</output>
      <button className={`${strong} mt-3`} onClick={() => setReviewed([...reviewed, issue.id])}>Mark reviewed<ArrowRight size={14} /></button>
    </> : <>
      <output className="flex items-center gap-2 font-semibold"><Check size={15} className={indigo} />All issues reviewed</output>
      <button className={`${button} mt-2`} onClick={() => setReviewed([])}>Reset triage</button>
    </>}
  </div></Stage>
}
