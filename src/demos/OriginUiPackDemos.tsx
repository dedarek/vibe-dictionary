import { useId, useRef, useState, type ReactNode } from 'react'
import { Bell, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, Eye, EyeOff, File, Folder, Info, Minus, Plus, Search, UploadCloud, X } from 'lucide-react'

const field = 'min-w-0 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/30 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-950 in-[.dark]:text-zinc-100'
const button = 'inline-flex min-h-8 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-teal-500 disabled:opacity-40 in-[.dark]:border-zinc-700 in-[.dark]:bg-zinc-900 in-[.dark]:hover:bg-zinc-800'
const primary = 'inline-flex min-h-8 items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 text-xs font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 disabled:opacity-45 in-[.dark]:bg-teal-300 in-[.dark]:text-teal-950 in-[.dark]:hover:bg-teal-200'
const muted = 'text-zinc-600 in-[.dark]:text-zinc-400'
const accent = 'accent-teal-700 in-[.dark]:accent-teal-300'
const selected = 'bg-teal-50 text-teal-900 in-[.dark]:bg-teal-950 in-[.dark]:text-teal-200'

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="grid h-full min-h-0 w-full place-items-center overflow-auto bg-zinc-50 p-3 text-zinc-900 in-[.dark]:bg-zinc-950 in-[.dark]:text-zinc-100">
      <div className="w-full max-w-[280px] rounded-xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm in-[.dark]:border-zinc-800 in-[.dark]:bg-zinc-900">
        {children}
      </div>
    </div>
  )
}

export function OriginOtpInput() {
  const [code, setCode] = useState('')
  const [focused, setFocused] = useState(false)
  const id = useId()
  return <Stage>
    <label htmlFor={id} className="font-semibold">Verification code</label>
    <div className="relative mt-2 grid grid-cols-6 gap-1.5">
      <input id={id} inputMode="numeric" autoComplete="one-time-code" value={code}
        onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        className="absolute inset-0 h-full w-full cursor-text opacity-0" />
      {Array.from({ length: 6 }, (_, index) => <span key={index} aria-hidden="true"
        className={`grid h-9 place-items-center rounded-md border font-mono text-base in-[.dark]:border-zinc-700 ${focused && index === Math.min(code.length, 5) ? 'border-teal-600 ring-2 ring-teal-500/30' : 'border-zinc-200'}`}>{code[index] ?? '·'}</span>)}
    </div>
    <div role="status" className={`mt-2 h-4 ${muted}`}>{code.length === 6 ? 'Code ready' : `${code.length} of 6 digits`}</div>
  </Stage>
}

export function OriginTagsInput() {
  const [tags, setTags] = useState(['Design', 'Frontend'])
  const [draft, setDraft] = useState('')
  const next = draft.trim().slice(0, 24)
  return <Stage>
    <form onSubmit={(event) => {
      event.preventDefault()
      if (!next || tags.length >= 5 || tags.some((tag) => tag.toLowerCase() === next.toLowerCase())) return
      setTags([...tags, next])
      setDraft('')
    }}>
      <div className="flex flex-wrap gap-1.5" aria-label="Tags">
        {tags.map((tag) => <button key={tag} type="button" className={`inline-flex min-h-7 max-w-full items-center gap-1 rounded-md px-2 ${selected} focus-visible:outline-2`}
          aria-label={`Remove ${tag}`} onClick={() => setTags(tags.filter((item) => item !== tag))}><span className="truncate">{tag}</span><X size={12} className="shrink-0" /></button>)}
      </div>
      <div className="mt-2 flex gap-1.5">
        <input value={draft} onChange={(event) => setDraft(event.target.value)} aria-label="New tag" placeholder="Add a tag" maxLength={24} className={`${field} w-full`} />
        <button className={button} aria-label="Add tag" disabled={!next || tags.length >= 5 || tags.some((tag) => tag.toLowerCase() === next.toLowerCase())}><Plus size={14} /></button>
      </div>
    </form>
  </Stage>
}

export function OriginDateRangePills() {
  const ranges = [{ label: '7 days', dates: 'Dec 3–9' }, { label: '14 days', dates: 'Nov 26–Dec 9' }, { label: '30 days', dates: 'Nov 10–Dec 9' }]
  const [active, setActive] = useState(0)
  return <Stage>
    <output className="mb-3 flex items-center gap-2 font-semibold"><CalendarDays size={15} />{ranges[active].dates}</output>
    <div className="flex flex-wrap gap-1.5" aria-label="Date range">
      {ranges.map((range, index) => <button key={range.label} type="button" aria-pressed={active === index}
        className={active === index ? primary : button} onClick={() => setActive(index)}>{range.label}</button>)}
    </div>
  </Stage>
}

export function OriginTreeView() {
  const [open, setOpen] = useState(true)
  const [file, setFile] = useState('README.md')
  const folder = useId()
  return <Stage>
    <ul className="space-y-1">
      <li>
        <button type="button" aria-expanded={open} aria-controls={folder} onClick={() => setOpen(!open)}
          className={`${button} w-full justify-start border-transparent`}><ChevronRight size={13} className={open ? 'rotate-90' : ''} /><Folder size={14} />src</button>
        <ul id={folder} hidden={!open} className="ml-4 space-y-1 border-l border-zinc-200 pl-2 in-[.dark]:border-zinc-700">
          {['index.ts', 'theme.css'].map((name) => <li key={name}><button type="button" aria-pressed={file === name}
            onClick={() => setFile(name)} className={`${file === name ? primary : button} w-full justify-start`}><File size={13} />{name}</button></li>)}
        </ul>
      </li>
      <li><button type="button" aria-pressed={file === 'README.md'} onClick={() => setFile('README.md')}
        className={`${file === 'README.md' ? primary : button} w-full justify-start`}><File size={13} />README.md</button></li>
    </ul>
  </Stage>
}

export function OriginStepper() {
  const steps = ['Account', 'Profile', 'Review']
  const [step, setStep] = useState(0)
  return <Stage>
    <ol className="grid grid-cols-3 gap-1">
      {steps.map((name, index) => <li key={name} aria-current={index === step ? 'step' : undefined} className="text-center">
        <span className={`mx-auto mb-1 grid size-7 place-items-center rounded-full font-mono ${index <= step ? selected : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`}>{index < step ? <Check size={14} /> : index + 1}</span>{name}
      </li>)}
    </ol>
    <div className="mt-3 flex justify-between">
      <button className={button} disabled={!step} onClick={() => setStep(step - 1)}>Back</button>
      <button className={primary} onClick={() => setStep(step === 2 ? 0 : step + 1)}>{step === 2 ? 'Restart' : 'Continue'}</button>
    </div>
  </Stage>
}

export function OriginPasswordStrength() {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const score = [password.length >= 8, password.length >= 12, /[A-Z]/.test(password) && /[a-z]/.test(password), /[^a-zA-Z]/.test(password)].filter(Boolean).length
  return <Stage>
    <div className="flex gap-1.5">
      <input className={`${field} w-full`} type={visible ? 'text' : 'password'} aria-label="Sample password" placeholder="Sample password" value={password} onChange={(event) => setPassword(event.target.value)} />
      <button className={button} aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={15} /> : <Eye size={15} />}</button>
    </div>
    <div aria-hidden="true" className="my-2 grid grid-cols-4 gap-1">{Array.from({ length: 4 }, (_, index) => <span key={index} className={`h-1.5 rounded-full ${index < score ? 'bg-teal-600 in-[.dark]:bg-teal-300' : 'bg-zinc-100 in-[.dark]:bg-zinc-800'}`} />)}</div>
    <output className={muted}>{password ? ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'][score] : 'Password strength'}</output>
  </Stage>
}

export function OriginSegmentedControl() {
  const [view, setView] = useState('Week')
  const views = ['Day', 'Week', 'Month']
  return <Stage>
    <div role="group" aria-label="Calendar grouping" className="grid grid-cols-3 gap-0.5 rounded-lg bg-zinc-100 p-1 in-[.dark]:bg-zinc-800">
      {views.map((name) => <button key={name} className={`min-h-8 rounded-md focus-visible:outline-2 focus-visible:outline-teal-500 ${view === name ? 'bg-white font-semibold shadow-sm in-[.dark]:bg-zinc-700' : muted}`}
        aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
    </div>
    <output className="mt-3 block text-center font-medium">{({ Day: 'December 9', Week: 'December 7–13', Month: 'December 2026' })[view]}</output>
  </Stage>
}

export function OriginFileDropzone() {
  const [files, setFiles] = useState<string[]>([])
  const [over, setOver] = useState(false)
  const id = useId()
  const readFiles = (list: FileList | null) => setFiles(Array.from(list ?? [], (file) => file.name))
  return <Stage>
    <label htmlFor={id} onDragOver={(event) => { event.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)} onDrop={(event) => { event.preventDefault(); setOver(false); readFiles(event.dataTransfer.files) }}
      className={`relative grid min-h-24 cursor-pointer place-content-center justify-items-center gap-2 rounded-lg border border-dashed p-2 text-center focus-within:ring-2 focus-within:ring-teal-500 ${over ? selected : 'border-zinc-300 in-[.dark]:border-zinc-700'}`}>
      <input id={id} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" type="file" multiple
        onChange={(event) => { readFiles(event.target.files); event.target.value = '' }} />
      <UploadCloud size={21} /><span>Drop files or browse</span>
    </label>
    {files.length > 0 && <div className="mt-2 flex min-w-0 items-center justify-between gap-1"><output className="truncate" title={files.join(', ')}>{files[0]}{files.length > 1 && ` +${files.length - 1}`}</output><button className={button} onClick={() => setFiles([])} aria-label="Clear files"><X size={13} /></button></div>}
  </Stage>
}

export function OriginCurrencyField() {
  const [amount, setAmount] = useState('42')
  const [currency, setCurrency] = useState('USD')
  const amountNumber = Number(amount)
  return <Stage>
    <div className="flex gap-1.5">
      <input type="number" aria-label="Amount" min="0" step=".01" className={`${field} w-full`} value={amount} onChange={(event) => setAmount(event.target.value)} />
      <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value)} className={field}>{['USD', 'EUR', 'JPY'].map((item) => <option key={item}>{item}</option>)}</select>
    </div>
    <output className="mt-3 block text-lg font-semibold tabular-nums">{amount !== '' && amountNumber >= 0 ? new Intl.NumberFormat('en', { style: 'currency', currency }).format(amountNumber) : '—'}</output>
  </Stage>
}

export function OriginSearchCombobox() {
  const [search, setSearch] = useState('')
  const [chosen, setChosen] = useState('')
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const id = useId()
  const options = ['Amsterdam', 'Berlin', 'Oslo', 'Paris'].filter((city) => city.toLowerCase().includes(search.toLowerCase()))
  function choose(city: string) { setChosen(city); setSearch(city); setOpen(false) }
  return <Stage>
    <div className="relative">
      <Search size={14} className="pointer-events-none absolute top-2.5 left-2.5" />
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
    <ul role="listbox" aria-label="Cities" id={id} hidden={!open} className="mt-1">
      {options.map((city, index) => <li key={city} role="option" id={`${id}-${index}`} aria-selected={index === active}
        className={`cursor-pointer rounded-md px-2 py-1.5 ${index === active ? selected : ''}`}
        onPointerMove={() => setActive(index)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(city)}>{city}</li>)}
    </ul>
    {open && !options.length && <p role="status" className="mt-2">No matching cities</p>}
    {!open && chosen && <output className="mt-2 flex items-center gap-1"><Check size={13} />{chosen}</output>}
  </Stage>
}

export function OriginCheckboxGroup() {
  const options = ['Email', 'Push', 'SMS']
  const [checked, setChecked] = useState(['Email'])
  const all = checked.length === options.length
  return <Stage>
    <fieldset className="space-y-2">
      <legend className="mb-2 font-semibold">Notifications</legend>
      <label className="flex items-center gap-2 border-b border-zinc-200 pb-2 in-[.dark]:border-zinc-700"><input type="checkbox" className={accent}
        ref={(element) => { if (element) element.indeterminate = checked.length > 0 && !all }}
        checked={all} onChange={() => setChecked(all ? [] : options)} />All channels</label>
      {options.map((option) => <label key={option} className="flex items-center gap-2"><input type="checkbox" className={accent} checked={checked.includes(option)}
        onChange={() => setChecked(checked.includes(option) ? checked.filter((item) => item !== option) : [...checked, option])} />{option}</label>)}
    </fieldset>
  </Stage>
}

export function OriginRadioCards() {
  const [plan, setPlan] = useState('Solo')
  const name = useId()
  return <Stage>
    <fieldset className="grid grid-cols-2 gap-2">
      <legend className="mb-2 font-semibold">Workspace plan</legend>
      {[['Solo', '$0'], ['Team', '$12']].map(([label, price]) => <label key={label} className={`cursor-pointer rounded-lg border p-2.5 ${plan === label ? selected : 'border-zinc-200 in-[.dark]:border-zinc-700'}`}>
        <span className="flex items-center gap-1.5"><input type="radio" name={name} className={accent} checked={plan === label} onChange={() => setPlan(label)} />{label}</span>
        <span className="mt-2 block text-lg font-semibold">{price}</span>
      </label>)}
    </fieldset>
  </Stage>
}

export function OriginToggleSettings() {
  const [enabled, setEnabled] = useState(false)
  return <Stage>
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-2 font-semibold"><Bell size={16} />Reminders</span>
      <button type="button" role="switch" aria-label="Reminders" aria-checked={enabled} onClick={() => setEnabled(!enabled)}
        className={`flex h-6 w-11 shrink-0 items-center rounded-full p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${enabled ? 'bg-teal-700 in-[.dark]:bg-teal-400' : 'bg-zinc-300 in-[.dark]:bg-zinc-600'}`}>
        <span className={`size-4 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${enabled ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  </Stage>
}

export function OriginCharacterCounter() {
  const [text, setText] = useState('Make room for better work.')
  return <Stage>
    <label className="block font-semibold">Profile bio
      <textarea maxLength={80} rows={2} value={text} onChange={(event) => setText(event.target.value)} className={`${field} mt-2 w-full resize-none font-normal`} />
    </label>
    <output className={`block text-right tabular-nums ${text.length === 80 ? 'font-semibold text-teal-700 in-[.dark]:text-teal-300' : muted}`}>{text.length}/80</output>
  </Stage>
}

export function OriginQuantityStepper() {
  const [quantity, setQuantity] = useState(1)
  return <Stage>
    <div className="flex items-center justify-between gap-2">
      <span className="font-semibold">Prints</span>
      <div className="flex items-center gap-2">
        <button className={button} disabled={quantity <= 1} aria-label="Decrease quantity" onClick={() => setQuantity(quantity - 1)}><Minus size={14} /></button>
        <output aria-label="Quantity" className="min-w-5 text-center font-mono">{quantity}</output>
        <button className={button} disabled={quantity >= 9} aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={14} /></button>
      </div>
    </div>
    <output className="mt-2 block text-right font-semibold tabular-nums">${(quantity * 8).toFixed(2)}</output>
  </Stage>
}

export function OriginDualRange() {
  const [range, setRange] = useState([20, 75])
  return <Stage>
    <output className="mb-2 block font-semibold tabular-nums">${range[0]}–${range[1]}</output>
    <div className="grid grid-cols-[2rem_1fr] items-center gap-2">
      <span className={muted}>Min</span><input aria-label="Minimum price" type="range" min={0} max={100} value={range[0]} className={`w-full ${accent}`}
        onChange={(event) => setRange([Math.min(event.target.valueAsNumber, range[1]), range[1]])} />
      <span className={muted}>Max</span><input aria-label="Maximum price" type="range" min={0} max={100} value={range[1]} className={`w-full ${accent}`}
        onChange={(event) => setRange([range[0], Math.max(event.target.valueAsNumber, range[0])])} />
    </div>
  </Stage>
}

export function OriginInlineEdit() {
  const [name, setName] = useState('Studio North')
  const [draft, setDraft] = useState(name)
  const [editing, setEditing] = useState(false)
  const edit = useRef<HTMLButtonElement>(null)
  function stop() { setEditing(false); requestAnimationFrame(() => edit.current?.focus()) }
  return <Stage>
    {editing ? <form className="flex gap-1.5" onSubmit={(event) => { event.preventDefault(); if (draft.trim()) { setName(draft.trim()); stop() } }}>
      <input autoFocus aria-label="Workspace name" className={`${field} w-full`} value={draft} maxLength={36} onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') stop() }} />
      <button className={primary} disabled={!draft.trim()}>Save</button>
      <button type="button" className={button} aria-label="Cancel editing" onClick={stop}><X size={13} /></button>
    </form> : <div className="flex items-center justify-between gap-2"><span className="truncate font-semibold">{name}</span><button ref={edit} className={button}
      onClick={() => { setDraft(name); setEditing(true) }}>Rename</button></div>}
  </Stage>
}

export function OriginColorSwatches() {
  const colors = [{ name: 'Cobalt', hex: '#3158CB' }, { name: 'Jade', hex: '#087F6A' }, { name: 'Lilac', hex: '#7957B8' }, { name: 'Brick', hex: '#B44638' }]
  const [chosen, setChosen] = useState(colors[0])
  return <Stage>
    <div className="mb-3 flex items-center justify-between gap-2"><output className="font-semibold">{chosen.name}</output><code>{chosen.hex}</code></div>
    <div className="flex gap-2">
      {colors.map((color) => <button key={color.hex} aria-label={color.name} aria-pressed={chosen.hex === color.hex} onClick={() => setChosen(color)}
        style={{ backgroundColor: color.hex }} className="grid size-8 place-items-center rounded-lg text-white outline-offset-2 focus-visible:outline-2">{chosen.hex === color.hex && <Check size={16} />}</button>)}
    </div>
  </Stage>
}

export function OriginSortableTable() {
  const [sort, setSort] = useState<'ascending' | 'descending'>('descending')
  const rows = [{ name: 'Design', count: 12 }, { name: 'Research', count: 5 }, { name: 'Build', count: 8 }]
  rows.sort((a, b) => sort === 'ascending' ? a.count - b.count : b.count - a.count)
  return <Stage>
    <table className="w-full text-left">
      <thead><tr><th scope="col">Team</th><th scope="col" aria-sort={sort} className="text-right">
        <button className={button} onClick={() => setSort(sort === 'ascending' ? 'descending' : 'ascending')}>Tickets <ChevronDown size={13} className={sort === 'ascending' ? 'rotate-180' : ''} /></button>
      </th></tr></thead>
      <tbody>{rows.map((row) => <tr key={row.name} className="border-b border-zinc-100 last:border-none in-[.dark]:border-zinc-800"><td className="py-1.5">{row.name}</td><td className="text-right font-mono">{row.count}</td></tr>)}</tbody>
    </table>
  </Stage>
}

export function OriginPagination() {
  const [page, setPage] = useState(1)
  return <Stage>
    <output className="mb-3 block text-center font-semibold">Entries {(page - 1) * 5 + 1}–{page * 5}</output>
    <nav aria-label="Entries pages" className="flex justify-center gap-1">
      <button className={button} aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={14} /></button>
      {[1, 2, 3].map((item) => <button key={item} aria-label={`Page ${item}`} aria-current={item === page ? 'page' : undefined} className={item === page ? primary : button} onClick={() => setPage(item)}>{item}</button>)}
      <button className={button} aria-label="Next page" disabled={page === 3} onClick={() => setPage(page + 1)}><ChevronRight size={14} /></button>
    </nav>
  </Stage>
}

export function OriginTimeInput() {
  const [time, setTime] = useState('09:30')
  const [hours, minutes] = time.split(':').map(Number)
  return <Stage>
    <label className="flex items-center justify-between gap-2 font-semibold">Starts at
      <input type="time" className={`${field} font-normal in-[.dark]:[color-scheme:dark]`} value={time} onChange={(event) => setTime(event.target.value)} />
    </label>
    <output className={`mt-2 block ${muted}`}>{time ? `Ends at ${String((hours + Math.floor((minutes + 45) / 60)) % 24).padStart(2, '0')}:${String((minutes + 45) % 60).padStart(2, '0')}` : 'Select a start time'}</output>
  </Stage>
}

export function OriginCalendarPicker() {
  const [day, setDay] = useState(9)
  return <Stage>
    <output className="mb-2 block font-semibold">December {day}, 2026</output>
    <div className="grid grid-cols-7 gap-1 text-center">
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((name, index) => <span key={index} aria-hidden="true" className={muted}>{name}</span>)}
      {Array.from({ length: 14 }, (_, index) => index + 7).map((date) => <button key={date} aria-pressed={date === day} aria-label={`December ${date}`}
        onClick={() => setDay(date)} className={`grid h-7 place-items-center rounded-md focus-visible:outline-2 ${day === date ? selected : 'hover:bg-zinc-100 in-[.dark]:hover:bg-zinc-800'}`}>{date}</button>)}
    </div>
  </Stage>
}

export function OriginAccordion() {
  const entries = [{ label: 'Shipping', detail: 'Delivered in 3–5 business days.' }, { label: 'Returns', detail: 'Return unused items within 30 days.' }, { label: 'Pickup', detail: 'Available weekdays, 10–18.' }]
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return <Stage>{entries.map((entry, index) => <div key={entry.label} className="border-b border-zinc-100 last:border-none in-[.dark]:border-zinc-800">
    <button type="button" className="flex min-h-8 w-full items-center justify-between rounded-sm text-left font-medium focus-visible:outline-2 focus-visible:outline-teal-500"
      aria-expanded={open === index} aria-controls={`${id}-${index}`} onClick={() => setOpen(open === index ? null : index)}>{entry.label}<ChevronDown size={14} className={open === index ? 'rotate-180' : ''} /></button>
    <p id={`${id}-${index}`} hidden={open !== index} className={`pb-2 ${muted}`}>{entry.detail}</p>
  </div>)}</Stage>
}

export function OriginTooltip() {
  const id = useId()
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const visible = !dismissed && (hover || focus || pinned)
  return <Stage>
    <div className="relative flex items-center justify-between gap-2">
      <span className="font-semibold">Workspace visibility</span>
      <button className={button} aria-label="About workspace visibility" aria-describedby={visible ? id : undefined} aria-pressed={pinned}
        onPointerEnter={(event) => { if (event.pointerType !== 'touch') { setHover(true); setDismissed(false) } }} onPointerLeave={() => setHover(false)}
        onFocus={() => { setFocus(true); setDismissed(false) }} onBlur={() => { setFocus(false); setPinned(false) }}
        onClick={() => { setPinned(!pinned); setDismissed(pinned) }}
        onKeyDown={(event) => { if (event.key === 'Escape') { setPinned(false); setDismissed(true) } }}><Info size={15} /></button>
      <span id={id} role="tooltip" hidden={!visible} className="absolute right-0 bottom-full z-10 mb-2 max-w-full rounded-lg bg-zinc-900 px-2.5 py-2 text-white shadow-md in-[.dark]:bg-zinc-100 in-[.dark]:text-zinc-900">Invited members can find this workspace.</span>
    </div>
  </Stage>
}

export function OriginCopyField() {
  const [status, setStatus] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  return <Stage>
    <label className="mb-2 block font-semibold" htmlFor={id}>Workspace identifier</label>
    <div className="flex gap-1.5">
      <input id={id} ref={input} className={`${field} w-full font-mono`} value="studio-north" readOnly />
      <button className={button} aria-label="Copy identifier" onClick={async () => {
        try { await navigator.clipboard.writeText('studio-north'); setStatus('Copied') }
        catch { input.current?.select(); setStatus('Press your copy shortcut') }
      }}>{status === 'Copied' ? <Check size={14} /> : <Copy size={14} />}</button>
    </div>
    <p role="status" className={`mt-1 h-4 ${muted}`}>{status}</p>
  </Stage>
}
