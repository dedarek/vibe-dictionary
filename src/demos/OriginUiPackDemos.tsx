import { useId, useRef, useState, type CSSProperties } from 'react'
import { Bell, CalendarDays, Clock3, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, Eye, EyeOff, File, Folder, Info, Minus, Pencil, Plus, Search, UploadCloud, X } from 'lucide-react'

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/65 dark:focus-visible:ring-zinc-500'
const border = 'border-zinc-200 dark:border-zinc-700'
const surface = 'bg-white dark:bg-zinc-900'
const field = `min-h-10 min-w-0 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 shadow-[inset_0_1px_2px_#18181b0b,0_1px_1px_#18181b08] transition-[border-color,box-shadow] outline-none placeholder:text-zinc-500 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-400/35 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500 dark:focus:ring-zinc-500/35`
const buttonBase = `inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition active:translate-y-px motion-reduce:transform-none disabled:pointer-events-none disabled:opacity-40 ${focus}`
const button = `${buttonBase} ${border} ${surface} shadow-xs hover:bg-zinc-100 dark:hover:bg-zinc-800`
const primary = `${buttonBase} border-zinc-950 bg-zinc-900 text-white shadow-[inset_0_1px_0_#ffffff20,0_1px_2px_#18181b24] hover:bg-zinc-800 dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white`
const muted = 'text-zinc-600 dark:text-zinc-400'
const accent = `size-4 shrink-0 rounded accent-zinc-900 dark:accent-zinc-100 ${focus}`
const selected = 'border-zinc-300 bg-zinc-100 text-zinc-950 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-50'
const layout = 'w-full min-w-0 py-1 text-sm leading-relaxed text-zinc-950 dark:text-zinc-100'
const label = 'font-medium leading-tight'
const divider = 'border-zinc-200/80 dark:border-zinc-800'

export function OriginOtpInput() {
  const [code, setCode] = useState('')
  const [focused, setFocused] = useState(false)
  const id = useId()
  return <div className={layout}>
    <label htmlFor={id} className="font-semibold">Verification code</label>
    <div className="relative mt-2 grid grid-cols-6 gap-1.5">
      <input id={id} inputMode="numeric" autoComplete="one-time-code" value={code}
        onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        className="absolute inset-0 size-full cursor-text opacity-0" />
      {Array.from({ length: 6 }, (_, index) => <span key={index} aria-hidden="true"
        className={`grid min-h-11 place-items-center rounded-lg border font-mono text-lg tabular-nums shadow-[inset_0_1px_2px_#18181b0d] ${surface} ${focused && index === Math.min(code.length, 5) ? 'border-zinc-400 ring-2 ring-zinc-400/40 dark:border-zinc-500' : border}`}>
        {code[index] ?? <span className="size-1 rounded-full bg-zinc-300 dark:bg-zinc-600" />}
      </span>)}
    </div>
    <div role="status" className={`mt-2 text-xs tabular-nums ${muted}`}>{code.length === 6 ? 'Code ready' : `${code.length} / 6 digits`}</div>
  </div>
}

export function OriginTagsInput() {
  const [tags, setTags] = useState(['Design systems', 'Accessibility'])
  const [draft, setDraft] = useState('')
  const next = draft.trim().slice(0, 24)
  return <div className={layout}>
    <form onSubmit={(event) => {
      event.preventDefault()
      if (!next || tags.length >= 5 || tags.some((tag) => tag.toLowerCase() === next.toLowerCase())) return
      setTags([...tags, next])
      setDraft('')
    }}>
      <div className="mb-2 font-medium">Project tags</div>
      <div className="flex flex-wrap gap-1.5" aria-label="Tags">
        {tags.map((tag) => <button key={tag} type="button" className={`inline-flex min-h-7 max-w-full items-center gap-1 rounded-md border px-2 text-xs font-medium ${selected} ${focus}`}
          aria-label={`Remove ${tag}`} onClick={() => setTags(tags.filter((item) => item !== tag))}><span className="truncate">{tag}</span><X size={12} className="shrink-0" /></button>)}
      </div>
      <div className="mt-2 flex gap-1.5">
        <input value={draft} onChange={(event) => setDraft(event.target.value)} aria-label="New tag" placeholder="Add a tag" maxLength={24} className={`${field} w-full`} />
        <button className={button} aria-label="Add tag" disabled={!next || tags.length >= 5 || tags.some((tag) => tag.toLowerCase() === next.toLowerCase())}><Plus size={14} /></button>
      </div>
    </form>
  </div>
}

export function OriginDateRangePills() {
  const ranges = [{ label: '7 days', dates: 'Dec 3–9' }, { label: '14 days', dates: 'Nov 26–Dec 9' }, { label: '30 days', dates: 'Nov 10–Dec 9' }]
  const [active, setActive] = useState(0)
  return <div className={layout}>
    <output className="mb-3 flex items-center gap-2 font-medium tabular-nums"><CalendarDays size={15} />{ranges[active].dates}</output>
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Date range">
      {ranges.map((range, index) => <button key={range.label} type="button" aria-pressed={active === index}
        className={active === index ? primary : button} onClick={() => setActive(index)}>{range.label}</button>)}
    </div>
  </div>
}

export function OriginTreeView() {
  const [open, setOpen] = useState(true)
  const [file, setFile] = useState('index.ts')
  const folder = useId()
  return <div className={layout}>
    <ul aria-label="Workspace files" className={`space-y-0.5 rounded-xl border p-1.5 ${border} ${surface}`}>
      <li>
        <button type="button" aria-expanded={open} aria-controls={folder} onClick={() => setOpen(!open)}
          className={`flex min-h-9 w-full items-center gap-2 rounded-md px-2 text-left font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 ${focus}`}><ChevronRight size={13} className={open ? 'rotate-90' : ''} /><Folder size={14} />src</button>
        <ul id={folder} hidden={!open} className="ml-4 space-y-0.5 border-l border-zinc-200 pl-2 dark:border-zinc-700">
          {['index.ts', 'theme.css'].map((name) => <li key={name}><button type="button" aria-pressed={file === name}
            onClick={() => setFile(name)} className={`flex min-h-8 w-full items-center gap-2 rounded-md px-2 text-left font-mono text-xs ${focus} ${file === name ? selected : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}><File size={13} />{name}</button></li>)}
        </ul>
      </li>
      <li><button type="button" aria-pressed={file === 'README.md'} onClick={() => setFile('README.md')}
        className={`flex min-h-8 w-full items-center gap-2 rounded-md px-2 text-left font-mono text-xs ${focus} ${file === 'README.md' ? selected : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}><File size={13} />README.md</button></li>
    </ul>
  </div>
}

export function OriginStepper() {
  const steps = ['Account', 'Profile', 'Review']
  const [step, setStep] = useState(0)
  return <div className={layout}>
    <ol className="grid grid-cols-3 gap-1">
      {steps.map((name, index) => <li key={name} aria-current={index === step ? 'step' : undefined} className="relative grid justify-items-center gap-2 text-xs font-medium">
        {index > 0 && <span aria-hidden="true" className={`absolute top-4 right-[calc(50%+21px)] left-[calc(-50%+17px)] border-t ${index <= step ? 'border-zinc-500 dark:border-zinc-400' : border}`} />}
        <span className={`grid size-8 place-items-center rounded-full border tabular-nums ${index <= step ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900' : `${border} ${surface} ${muted}`}`}>{index < step ? <Check size={14} /> : index + 1}</span>{name}
      </li>)}
    </ol>
    <div className={`mt-4 flex justify-between border-t pt-3 ${divider}`}>
      <button className={button} disabled={!step} onClick={() => setStep(step - 1)}>Back</button>
      <button className={primary} onClick={() => setStep(step === 2 ? 0 : step + 1)}>{step === 2 ? 'Restart' : 'Continue'}</button>
    </div>
  </div>
}

export function OriginPasswordStrength() {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const score = [password.length >= 8, password.length >= 12, /[A-Z]/.test(password) && /[a-z]/.test(password), /[^a-zA-Z]/.test(password)].filter(Boolean).length
  return <div className={layout}>
    <div className="mb-2 font-medium">New password</div>
    <div className="relative">
      <input className={`${field} w-full pr-12`} type={visible ? 'text' : 'password'} aria-label="New password" placeholder="At least 8 characters" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <button type="button" className={`absolute inset-y-1 right-1 grid w-9 place-items-center rounded-md ${muted} ${focus} hover:bg-zinc-100 dark:hover:bg-zinc-800`} aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={15} /> : <Eye size={15} />}</button>
    </div>
    <div aria-hidden="true" className="my-2 grid grid-cols-4 gap-1">{Array.from({ length: 4 }, (_, index) => <span key={index} className={`h-1.5 rounded-full ${index < score ? 'bg-teal-600 dark:bg-teal-300' : 'bg-zinc-100 dark:bg-zinc-800'}`} />)}</div>
    <output className={muted}>{password ? ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][score] : 'Password strength'}</output>
  </div>
}

export function OriginSegmentedControl() {
  const [view, setView] = useState('Week')
  const views = ['Day', 'Week', 'Month']
  return <div className={layout}>
    <div role="group" aria-label="Calendar grouping" className={`grid grid-cols-3 gap-0.5 rounded-xl border bg-zinc-100 p-1 shadow-inner dark:bg-zinc-950 ${border}`}>
      {views.map((name) => <button key={name} className={`min-h-9 rounded-lg ${focus} ${view === name ? 'bg-white font-medium shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:ring-white/10' : muted}`}
        aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
    </div>
    <output className="mt-3 block text-center font-medium">{({ Day: 'December 9', Week: 'December 7–13', Month: 'December 2026' })[view]}</output>
  </div>
}

export function OriginFileDropzone() {
  const [files, setFiles] = useState<string[]>([])
  const [over, setOver] = useState(false)
  const id = useId()
  const readFiles = (list: FileList | null) => setFiles(Array.from(list ?? [], (file) => file.name))
  return <div className={layout}>
    <label htmlFor={id} onDragOver={(event) => { event.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)} onDrop={(event) => { event.preventDefault(); setOver(false); readFiles(event.dataTransfer.files) }}
      className={`relative grid min-h-34 cursor-pointer place-content-center justify-items-center gap-2 rounded-xl border border-dashed p-4 shadow-inner transition-colors text-center focus-within:ring-2 focus-within:ring-teal-500 ${over ? 'border-teal-700 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/45' : 'border-zinc-300 bg-zinc-100/50 hover:bg-white dark:border-zinc-700 dark:bg-zinc-950/40 dark:hover:bg-zinc-900'}`}>
      <input id={id} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" type="file" multiple
        onChange={(event) => { readFiles(event.target.files); event.target.value = '' }} />
      <span className={`grid size-10 place-items-center rounded-lg border shadow-xs ${border} ${surface}`}><UploadCloud size={18} /></span><span>Drop files or <strong className="font-medium underline underline-offset-4">browse</strong></span>
    </label>
    {files.length > 0 && <div className="mt-2 flex min-w-0 items-center justify-between gap-1"><output className="truncate" title={files.join(', ')}>{files[0]}{files.length > 1 && ` +${files.length - 1}`}</output><button className={button} onClick={() => setFiles([])} aria-label="Clear files"><X size={13} /></button></div>}
  </div>
}

export function OriginCurrencyField() {
  const [amount, setAmount] = useState('148.50')
  const [currency, setCurrency] = useState('USD')
  const amountNumber = Number(amount)
  return <div className={layout}>
    <div className="mb-2 font-medium">Invoice amount</div>
    <div className="flex gap-2">
      <input type="number" aria-label="Invoice amount" min="0" step=".01" className={`${field} w-full`} value={amount} onChange={(event) => setAmount(event.target.value)} />
      <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value)} className={field}>{['USD', 'EUR', 'JPY'].map((item) => <option key={item}>{item}</option>)}</select>
    </div>
    <output className="mt-3 block text-lg font-semibold tabular-nums">{amount !== '' && amountNumber >= 0 ? new Intl.NumberFormat('en', { style: 'currency', currency }).format(amountNumber) : '—'}</output>
  </div>
}

export function OriginSearchCombobox() {
  const [search, setSearch] = useState('')
  const [chosen, setChosen] = useState('')
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const id = useId()
  const options = ['Amsterdam', 'Berlin', 'Oslo', 'Paris'].filter((city) => city.toLowerCase().includes(search.toLowerCase()))
  function choose(city: string) { setChosen(city); setSearch(city); setOpen(false) }
  return <div className={layout}>
    <div className="relative">
      <Search size={14} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500" />
      <input role="combobox" aria-label="Search cities" aria-controls={id} aria-autocomplete="list" aria-expanded={open}
        aria-activedescendant={open && options[active] ? `${id}-${active}` : undefined}
        className={`${field} w-full pl-8`} placeholder="Search cities" value={search} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        onChange={(event) => { setSearch(event.target.value); setActive(0); setOpen(true); setChosen('') }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
            setActive(Math.max(0, Math.min(options.length - 1, active + (event.key === 'ArrowDown' ? 1 : -1))))
          }
          if (event.key === 'Enter' && open && options[active]) { event.preventDefault(); choose(options[active]) }
        }} />
    </div>
    <ul role="listbox" aria-label="Cities" id={id} hidden={!open} className={`mt-1 rounded-lg border p-1 shadow-sm ${border} ${surface}`}>
      {options.map((city, index) => <li key={city} role="option" id={`${id}-${index}`} aria-selected={index === active}
        className={`cursor-pointer rounded-md px-2.5 py-2 ${index === active ? selected : ''}`}
        onPointerMove={() => setActive(index)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(city)}>{city}</li>)}
    </ul>
    {open && !options.length && <p role="status" className="mt-2">No matching cities</p>}
    {!open && chosen && <output className="mt-2 flex items-center gap-1.5 text-xs"><Check size={13} className="text-teal-700 dark:text-teal-300" />{chosen} selected</output>}
  </div>
}

export function OriginCheckboxGroup() {
  const options = ['Email', 'Push', 'SMS']
  const [checked, setChecked] = useState(['Email'])
  const all = checked.length === options.length
  return <div className={layout}>
    <fieldset className="space-y-2.5">
      <legend className="mb-2 font-medium">Notifications</legend>
      <label className="flex items-center gap-2.5 border-b border-zinc-200 pb-2.5 font-medium dark:border-zinc-700"><input type="checkbox" className={accent}
        ref={(element) => { if (element) element.indeterminate = checked.length > 0 && !all }}
        checked={all} onChange={() => setChecked(all ? [] : options)} />All channels</label>
      {options.map((option) => <label key={option} className="flex min-h-6 items-center gap-2.5"><input type="checkbox" className={accent} checked={checked.includes(option)}
        onChange={() => setChecked(checked.includes(option) ? checked.filter((item) => item !== option) : [...checked, option])} />{option}</label>)}
    </fieldset>
  </div>
}

export function OriginRadioCards() {
  const [plan, setPlan] = useState('Solo')
  const name = useId()
  return <div className={layout}>
    <fieldset className="grid grid-cols-2 gap-2">
      <legend className="mb-2 font-medium">Workspace plan</legend>
      {[['Solo', '$0'], ['Team', '$12']].map(([label, price]) => <label key={label} className={`cursor-pointer rounded-xl border p-3 transition-colors focus-within:ring-2 focus-within:ring-zinc-400/40 ${plan === label ? selected : `${border} ${surface}`}`}>
        <span className="flex items-center gap-1.5"><input type="radio" name={name} className={accent} checked={plan === label} onChange={() => setPlan(label)} />{label}</span>
        <span className="mt-2 block text-lg font-semibold tracking-tight">{price}<span className={`ml-1 text-xs font-normal ${muted}`}>/ mo</span></span>
      </label>)}
    </fieldset>
  </div>
}

export function OriginToggleSettings() {
  const [enabled, setEnabled] = useState(false)
  return <div className={layout}>
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-3 font-medium"><span className={`grid size-9 place-items-center rounded-lg border ${border} ${surface}`}><Bell size={16} /></span>Reminders</span>
      <button type="button" role="switch" aria-label="Reminders" aria-checked={enabled} onClick={() => setEnabled(!enabled)}
        className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 shadow-inner ${focus} ${enabled ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-zinc-300 dark:bg-zinc-600'}`}>
        <span className={`size-4 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${enabled ? 'translate-x-5 dark:bg-zinc-900' : ''}`} />
      </button>
    </div>
  </div>
}

export function OriginCharacterCounter() {
  const [text, setText] = useState('Product designer at Studio North.')
  return <div className={layout}>
    <label className="block font-medium">Profile bio
      <textarea maxLength={80} rows={2} value={text} onChange={(event) => setText(event.target.value)} className={`${field} mt-2 w-full resize-none font-normal`} />
    </label>
    <output className={`mt-1 block text-right text-xs tabular-nums ${text.length === 80 ? 'font-semibold text-teal-700 dark:text-teal-300' : muted}`}>{text.length}/80</output>
  </div>
}

const quantityButton = `grid size-9 place-items-center rounded-md hover:bg-zinc-100 disabled:opacity-30 dark:hover:bg-zinc-800 ${focus}`
const rangeField = `h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[linear-gradient(to_right,var(--range-ink)_var(--range-fill),var(--range-track)_var(--range-fill))] [--range-ink:#27272a] [--range-track:#e4e4e7] dark:[--range-ink:#d4d4d8] dark:[--range-track:#3f3f46] [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-zinc-300 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-zinc-300 [&::-moz-range-thumb]:bg-white ${focus}`

export function OriginQuantityStepper() {
  const [quantity, setQuantity] = useState(1)
  return <div className={layout}>
    <div className="flex items-center justify-between gap-2">
      <span className="font-semibold">Prints</span>
      <div className={`flex items-center rounded-lg border ${border} ${surface} shadow-xs`}>
        <button className={quantityButton} disabled={quantity <= 1} aria-label="Decrease quantity" onClick={() => setQuantity(quantity - 1)}><Minus size={14} /></button>
        <output aria-label="Quantity" className="min-w-9 text-center tabular-nums">{quantity}</output>
        <button className={quantityButton} disabled={quantity >= 9} aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={14} /></button>
      </div>
    </div>
    <output className="mt-2 block text-right font-semibold tabular-nums">${(quantity * 8).toFixed(2)}</output>
  </div>
}

export function OriginDualRange() {
  const [range, setRange] = useState([20, 75])
  return <div className={layout}>
    <div className="mb-3 flex items-center justify-between gap-2"><span className={label}>Price range</span><output className="font-medium tabular-nums">${range[0]}–${range[1]}</output></div>
    <div className="grid grid-cols-[2rem_1fr] items-center gap-2">
      <span className={muted}>Min</span><input aria-label="Minimum price" type="range" min={0} max={100} value={range[0]} className={rangeField} style={{ '--range-fill': `${range[0]}%` } as CSSProperties}
        onChange={(event) => setRange([Math.min(event.target.valueAsNumber, range[1]), range[1]])} />
      <span className={muted}>Max</span><input aria-label="Maximum price" type="range" min={0} max={100} value={range[1]} className={rangeField} style={{ '--range-fill': `${range[1]}%` } as CSSProperties}
        onChange={(event) => setRange([range[0], Math.max(event.target.valueAsNumber, range[0])])} />
    </div>
  </div>
}

export function OriginInlineEdit() {
  const [name, setName] = useState('Studio North')
  const [draft, setDraft] = useState(name)
  const [editing, setEditing] = useState(false)
  const edit = useRef<HTMLButtonElement>(null)
  function stop() { setEditing(false); requestAnimationFrame(() => edit.current?.focus()) }
  return <div className={layout}>
    {editing ? <form className="flex gap-1.5" onSubmit={(event) => { event.preventDefault(); if (draft.trim()) { setName(draft.trim()); stop() } }}>
      <input autoFocus aria-label="Workspace name" className={`${field} w-full`} value={draft} maxLength={36} onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') stop() }} />
      <button className={primary} disabled={!draft.trim()}>Save</button>
      <button type="button" className={button} aria-label="Cancel editing" onClick={stop}><X size={13} /></button>
    </form> : <div className="flex items-center justify-between gap-2"><span className="truncate font-semibold">{name}</span><button ref={edit} className={button}
      onClick={() => { setDraft(name); setEditing(true) }}><Pencil size={13} />Rename</button></div>}
  </div>
}

export function OriginColorSwatches() {
  const colors = [{ name: 'Cobalt', hex: '#3158CB' }, { name: 'Jade', hex: '#087F6A' }, { name: 'Lilac', hex: '#7957B8' }, { name: 'Brick', hex: '#B44638' }]
  const [chosen, setChosen] = useState(colors[0])
  return <div className={layout}>
    <div className="mb-3 flex items-center justify-between gap-2"><output className="font-semibold">{chosen.name}</output><code>{chosen.hex}</code></div>
    <div className="grid grid-cols-4 gap-2">
      {colors.map((color) => <button key={color.hex} aria-label={color.name} aria-pressed={chosen.hex === color.hex} onClick={() => setChosen(color)}
        style={{ backgroundColor: color.hex }} className={`grid min-h-11 place-items-center rounded-lg text-white shadow-[inset_0_0_0_1px_#0002,inset_0_1px_0_#fff4] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 ${focus} ${chosen.hex === color.hex ? 'ring-1 ring-zinc-500 dark:ring-zinc-400' : ''}`}>{chosen.hex === color.hex && <Check size={16} />}</button>)}
    </div>
  </div>
}

export function OriginSortableTable() {
  const [sort, setSort] = useState<'ascending' | 'descending'>('descending')
  const rows = [{ name: 'Design', count: 12 }, { name: 'Research', count: 5 }, { name: 'Build', count: 8 }]
  rows.sort((a, b) => sort === 'ascending' ? a.count - b.count : b.count - a.count)
  return <div className={layout}>
    <div className={`overflow-hidden rounded-xl border ${border} ${surface}`}>
    <table className="w-full border-collapse text-left">
      <thead className="bg-zinc-100/75 dark:bg-zinc-800/65"><tr><th scope="col" className="px-3 py-2 font-medium">Team</th><th scope="col" aria-sort={sort} className="px-2 text-right">
        <button className={`inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 font-medium ${focus}`} onClick={() => setSort(sort === 'ascending' ? 'descending' : 'ascending')}>Tickets <ChevronDown size={13} className={sort === 'ascending' ? 'rotate-180' : ''} /></button>
      </th></tr></thead>
      <tbody>{rows.map((row) => <tr key={row.name} className={`border-t ${divider}`}><td className="px-3 py-2">{row.name}</td><td className="px-3 text-right font-mono text-xs tabular-nums">{row.count}</td></tr>)}</tbody>
    </table></div>
  </div>
}

export function OriginPagination() {
  const [page, setPage] = useState(1)
  return <div className={layout}>
    <output className="mb-3 block text-center font-semibold">Entries {(page - 1) * 5 + 1}–{page * 5}</output>
    <nav aria-label="Entries pages" className="flex justify-center gap-1">
      <button className={button} aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={14} /></button>
      {[1, 2, 3].map((item) => <button key={item} aria-label={`Page ${item}`} aria-current={item === page ? 'page' : undefined} className={item === page ? primary : button} onClick={() => setPage(item)}>{item}</button>)}
      <button className={button} aria-label="Next page" disabled={page === 3} onClick={() => setPage(page + 1)}><ChevronRight size={14} /></button>
    </nav>
  </div>
}

export function OriginTimeInput() {
  const [time, setTime] = useState('09:30')
  const [hours, minutes] = time.split(':').map(Number)
  return <div className={layout}>
    <label className="flex flex-wrap items-center justify-between gap-2 font-medium"><span className="flex items-center gap-2"><Clock3 size={16} />Starts at</span>
      <input type="time" className={`${field} font-normal dark:[color-scheme:dark]`} value={time} onChange={(event) => setTime(event.target.value)} />
    </label>
    <output className={`mt-2 block ${muted}`}>{time ? `Ends at ${String((hours + Math.floor((minutes + 45) / 60)) % 24).padStart(2, '0')}:${String((minutes + 45) % 60).padStart(2, '0')}` : 'Select a start time'}</output>
  </div>
}

export function OriginCalendarPicker() {
  const [day, setDay] = useState(9)
  return <div className={layout}>
    <div className={`rounded-xl border p-3 ${border} ${surface}`}>
      <output className="mb-3 flex items-center gap-2 font-medium"><CalendarDays size={15} />December {day}, 2026</output>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((name, index) => <span key={index} aria-hidden="true" className={muted}>{name}</span>)}
        <span aria-hidden="true" />
        {Array.from({ length: 31 }, (_, index) => index + 1).map((date) => <button key={date}
          aria-pressed={date === day} aria-label={`December ${date}`} onClick={() => setDay(date)}
          className={`grid min-h-8 place-items-center rounded-md tabular-nums ${focus} ${day === date ? 'bg-zinc-900 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900' : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>{date}</button>)}
      </div>
    </div>
  </div>
}

export function OriginAccordion() {
  const entries = [{ label: 'Shipping', detail: 'Delivered in 3–5 business days.' }, { label: 'Returns', detail: 'Return unused items within 30 days.' }, { label: 'Pickup', detail: 'Available weekdays, 10–18.' }]
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return <div className={layout}>{entries.map((entry, index) => <div key={entry.label} className="border-b border-zinc-100 last:border-none dark:border-zinc-800">
    <button type="button" className={`flex min-h-11 w-full items-center justify-between rounded-sm text-left font-medium ${focus}`}
      aria-expanded={open === index} aria-controls={`${id}-${index}`} onClick={() => setOpen(open === index ? null : index)}>{entry.label}<ChevronDown size={14} className={`transition-transform motion-reduce:transition-none ${open === index ? 'rotate-180' : ''}`} /></button>
    <p id={`${id}-${index}`} hidden={open !== index} className={`pb-2 ${muted}`}>{entry.detail}</p>
  </div>)}</div>
}

export function OriginTooltip() {
  const id = useId()
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const visible = !dismissed && (hover || focus || pinned)
  return <div className={layout}>
    <div className="relative flex min-h-20 items-end justify-between gap-2">
      <span className="pb-1.5 font-medium">Workspace visibility</span>
      <button className={button} aria-label="About workspace visibility" aria-describedby={visible ? id : undefined} aria-pressed={pinned}
        onPointerEnter={(event) => { if (event.pointerType !== 'touch') { setHover(true); setDismissed(false) } }} onPointerLeave={() => setHover(false)}
        onFocus={() => { setFocus(true); setDismissed(false) }} onBlur={() => { setFocus(false); setPinned(false) }}
        onClick={() => { setPinned(!pinned); setDismissed(pinned) }}
        onKeyDown={(event) => { if (event.key === 'Escape') { setPinned(false); setDismissed(true) } }}><Info size={15} /></button>
      <span id={id} role="tooltip" hidden={!visible} className="absolute right-0 bottom-11 z-10 max-w-full rounded-lg bg-zinc-900 px-2.5 py-2 text-white shadow-md dark:bg-zinc-100 dark:text-zinc-900">Invited members can find this workspace.</span>
    </div>
  </div>
}

export function OriginCopyField() {
  const [status, setStatus] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  return <div className={layout}>
    <label className="mb-2 block font-semibold" htmlFor={id}>Workspace identifier</label>
    <div className="flex gap-1.5">
      <input id={id} ref={input} className={`${field} w-full font-mono`} value="studio-north" readOnly />
      <button className={button} aria-label="Copy identifier" onClick={async () => {
        try { await navigator.clipboard.writeText('studio-north'); setStatus('Copied') }
        catch { input.current?.select(); setStatus('Press your copy shortcut') }
      }}>{status === 'Copied' ? <Check size={14} /> : <Copy size={14} />}</button>
    </div>
    <p role="status" className={`mt-1 text-xs ${muted}`}>{status}</p>
  </div>
}
