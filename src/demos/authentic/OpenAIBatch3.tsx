import { useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, Check, ChevronRight, Clock3, CodeXml, Compass,
  FolderGit2, Globe2, GraduationCap, Lightbulb, ListFilter, MessageCircle,
  Microscope, Mountain, Pause, Pencil, Play, Plus, Search, Terminal, X,
} from 'lucide-react'
import { portoFacadeCover } from '../../data/studioImages'
import { Workspace } from './OpenAIWorkspace'

function Back({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button onClick={onClick}><ArrowLeft size={16} />{children}</button>
}

const chatHistory = [
  { title: 'A weekend in Porto', when: 'Today', ask: 'Where should I start a riverside walk?', answer: 'Start on the Ribeira waterfront. Follow the river east until you reach the lower deck of the bridge.' },
  { title: 'Contact sheet selects', when: 'Yesterday', ask: 'Which Porto photo should open the series?', answer: 'Open with the wide river view, then move closer to the tiled facade. That shift gives the series a sense of place.' },
  { title: 'Packing the camera bag', when: 'Yesterday', ask: 'One lens for a street photography walk?', answer: 'Take the 35 mm prime. It leaves room for the street around your subject while keeping the bag light.' },
]

export function SearchChats() {
  const [query, setQuery] = useState('')
  const [chat, setChat] = useState<typeof chatHistory[number] | null>(null)
  const term = query.trim().toLowerCase()
  const matches = chatHistory.filter(c => [c.title, c.ask, c.answer].some(s => s.toLowerCase().includes(term)))
  return <Workspace
    name="Search chats"
    css={`
    .oa-work .search-line{display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--line)}
    .oa-work .search-line input{flex:1;width:100%;border:0;background:transparent;font-size:16px}
    .oa-work .history-row{width:100%;justify-content:flex-start;text-align:left;gap:12px;padding:10px}
    .oa-work .history-row span{display:grid;gap:3px}.oa-work .history-row small{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
  `}
  >
    {chat ? <>
      <header className="header"><Back onClick={() => setChat(null)}>Search chats</Back></header>
      <article className="pad stack">
        <h2>{chat.title}</h2>
        <p className="bubble">{chat.ask}</p>
        <p>{chat.answer}</p>
      </article>
    </> : <>
      <div className="search-line">
        <Search size={20} />
        <input
          type="search"
          aria-label="Search chats"
          placeholder="Search chats"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <div className="pad">
        {matches.map((c, i) => <div key={c.title}>
          {c.when !== matches[i - 1]?.when && <small>{c.when}</small>}
          <button className="history-row" onClick={() => setChat(c)}>
            <MessageCircle size={17} />
            <span>
              <b>{c.title}</b>
              <small>{term && c.answer.toLowerCase().includes(term) ? c.answer : c.ask}</small>
            </span>
          </button>
        </div>)}
        {!matches.length && <p role="status">No chats found for “{query}”.</p>}
      </div>
    </>}
  </Workspace>
}

const directory = [
  { name: 'AllTrails', by: 'AllTrails', category: 'Lifestyle', icon: Mountain, color: '#276748', summary: 'Find a trail for your next day outside.', starter: 'Help me find a trail near home.', reply: 'Which city are you starting from, and how far would you like to walk?' },
  { name: 'Consensus', by: 'Consensus', category: 'Research', icon: Microscope, color: '#37548a', summary: 'Explore questions through published research.', starter: 'Help me frame a research question.', reply: 'What topic are you investigating, and which two outcomes would you like to compare?' },
  { name: 'Code Tutor', by: 'Khan Academy', category: 'Education', icon: CodeXml, color: '#61488f', summary: 'Work through a coding problem with a tutor.', starter: 'Walk me through a loop.', reply: 'Imagine a list of three songs. What would you like to do once for each song?' },
]

export function ExploreGPTs() {
  const [category, setCategory] = useState('Top picks')
  const [selected, setSelected] = useState<typeof directory[number] | null>(null)
  const [started, setStarted] = useState(false)
  const visible = directory.filter(g => category === 'Top picks' || g.category === category)
  function avatar(g: typeof directory[number]) {
    return <span className="gpt-avatar" style={{ background: g.color }}><g.icon size={23} /></span>
  }
  return <Workspace
    name="Explore GPTs"
    css={`
    .oa-work .gpt-avatar{width:46px;height:46px;display:grid;place-content:center;border-radius:50%;color:white;flex:none}
    .oa-work .gpt-picks{display:flex;flex-wrap:wrap;gap:3px}.oa-work .gpt-picks button{font-size:13px;border-radius:18px}.oa-work .gpt-picks button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
    .oa-work .gpt-card{width:100%;text-align:left;justify-content:flex-start;padding:10px 0;gap:12px}.oa-work .gpt-card span:nth-child(2){flex:1}.oa-work .gpt-card b,.oa-work .gpt-card small{display:block}
  `}
  >
    {selected ? <>
      <header className="header">
        <Back onClick={() => {
          setSelected(null)
          setStarted(false)
        }}>Explore GPTs</Back>
      </header>
      <div className="pad stack">
        {avatar(selected)}
        <div><h2>{selected.name}</h2><small>By {selected.by}</small></div>
        <p>{selected.summary}</p>
        {started ? <><p className="bubble">{selected.starter}</p><p>{selected.reply}</p></> :
          <button className="outline" onClick={() => setStarted(true)}>
            {selected.starter}
            <ArrowRight size={15} />
          </button>}
      </div>
    </> :
      <div className="pad stack">
        <div className="row"><Compass size={22} /><h2>Explore GPTs</h2></div>
        <div className="gpt-picks">
          {['Top picks', ...directory.map(g => g.category)].map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <div>
          {visible.map(g => <button className="gpt-card" key={g.name} onClick={() => setSelected(g)}>
            {avatar(g)}
            <span><b>{g.name}</b><small>{g.summary}</small></span>
            <ChevronRight size={15} />
          </button>)}
        </div>
      </div>}
  </Workspace>
}

// Deep research accepts a comma-separated mix of URLs and bare domains.
function researchHosts(raw: string) {
  const hosts = raw.split(',').map(part => {
    const value = part.trim()
    const url = new URL(value.includes('://') ? value : 'https://' + value)
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.') || url.username || url.password) throw Error()
    return url.hostname.toLowerCase()
  })
  return [...new Set(hosts)]
}

export function ResearchSites() {
  const [sites, setSites] = useState(['unesco.org'])
  const [priority, setPriority] = useState(false)
  const [editing, setEditing] = useState(true)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  function addSites() {
    try {
      setSites([...new Set([...sites, ...researchHosts(input)])])
      setInput('')
      setError('')
    } catch { setError('Enter a domain or website URL for each site.') }
  }
  const scope = !sites.length ? 'Search the web' : priority ? 'Prioritize these sites' : 'Search only these sites'
  return <Workspace name="Deep research sites">
    <header className="header row"><Microscope size={17} /><b>Deep research</b></header>
    <div className="pad stack">
      {editing ? <>
        <h2>Manage sites</h2>
        <form className="row" onSubmit={e => {
          e.preventDefault()
          addSites()
        }}>
          <input
            style={{ flex: '1 1 145px' }}
            aria-label="Website domains"
            placeholder="Add websites"
            value={input}
            onChange={e => {
              setInput(e.target.value)
              setError('')
            }}
          />
          <button className="outline" disabled={!input.trim()}><Plus size={15} />Add</button>
        </form>
        {error && <p role="alert">{error}</p>}
        <div>
          {sites.map(site => <div key={site} className="row between">
            <span className="row"><Globe2 size={15} />{site}</span>
            <button className="icon" aria-label={'Remove ' + site} onClick={() => setSites(sites.filter(s => s !== site))}>
              <X size={15} />
            </button>
          </div>)}
        </div>
        <label className="row rule" style={{ paddingTop: 12 }}><input type="checkbox" checked={priority} disabled={!sites.length} onChange={e => setPriority(e.target.checked)} />Allow full-web search</label>
        <div className="row">
          <button className="solid" disabled={!!input.trim()} onClick={() => setEditing(false)}>Done</button>
        </div>
      </> : <>
        <h2>Research plan</h2>
        <p>Trace the conservation history of Porto’s riverfront.</p>
        <div className="wash stack"><b>{scope}</b>{sites.length > 0 && <p>{sites.join(' · ')}</p>}</div>
        <div>
          <button className="outline" onClick={() => setEditing(true)}><ListFilter size={15} />Manage sites</button>
        </div>
      </>}
    </div>
  </Workspace>
}

const initialTask = { name: 'Morning design briefing', frequency: 'Weekdays', time: '08:30' }

export function ScheduledTask() {
  const [task, setTask] = useState(initialTask)
  const [draft, setDraft] = useState<typeof initialTask | null>(null)
  const [paused, setPaused] = useState(false)
  return <Workspace name="Scheduled task">
    <header className="header row"><Clock3 size={17} /><b>Scheduled</b></header>
    <div className="pad stack">
      {draft ? <form className="stack" onSubmit={e => {
        e.preventDefault()
        setTask({ ...draft, name: draft.name.trim() })
        setDraft(null)
      }}>
        <h2>Edit task</h2>
        <label className="field">Name<input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
        <div className="row">
          <label className="field">Repeats<select value={draft.frequency} onChange={e => setDraft({ ...draft, frequency: e.target.value })}>
            {['Daily', 'Weekdays', 'Every Monday'].map(f => <option key={f}>{f}</option>)}
          </select></label>
          <label className="field">Time<input type="time" required value={draft.time} onChange={e => setDraft({ ...draft, time: e.target.value })} /></label>
        </div>
        <div className="row">
          <button className="solid" disabled={!draft.name.trim()}>Save changes</button>
          <button type="button" onClick={() => setDraft(null)}>Cancel</button>
        </div>
      </form> : <>
        <div className="row between">
          <span className="muted">{task.frequency}</span>
          <small role="status">{paused ? 'Paused' : 'Active'}</small>
        </div>
        <div style={{ fontSize: 38, lineHeight: 1.1, letterSpacing: '-.05em', fontVariantNumeric: 'tabular-nums' }}>
          {task.time}
        </div>
        <h2>{task.name}</h2>
        <p>Summarize three design stories for my morning reading list.</p>
        <div className="row">
          <button className="outline" onClick={() => setDraft(task)}><Pencil size={15} />Edit task</button>
          <button onClick={() => setPaused(!paused)}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </>}
    </div>
  </Workspace>
}

type PhotoPoint = { x: number; y: number }

export function ImageComments() {
  const [placing, setPlacing] = useState(false)
  const [point, setPoint] = useState<PhotoPoint | null>(null)
  const [note, setNote] = useState('')
  const [comments, setComments] = useState<(PhotoPoint & { text: string })[]>([])
  function cancel() {
    setPlacing(false)
    setPoint(null)
    setNote('')
  }
  return <Workspace
    name="ChatGPT image comments"
    css={`
    .oa-work .edit-photo{position:relative;overflow:hidden}.oa-work .edit-photo img{display:block;width:100%;aspect-ratio:2.15;object-fit:cover}
    .oa-work .place-point{position:absolute;inset:0;width:100%;border-radius:0;cursor:crosshair}.oa-work .place-point:focus-visible{outline-offset:-3px;outline-color:white}
    .oa-work .photo-pin{position:absolute;transform:translate(-50%,-50%);display:grid;place-content:center;width:24px;height:24px;border-radius:50%;background:#212121;color:white;border:2px solid white;font-size:12px;box-shadow:0 2px 6px #0005;pointer-events:none}
  `}
  >
    <header className="header row between">
      <b>Images</b>
      <button className="outline" aria-pressed={placing} onClick={() => placing ? cancel() : setPlacing(true)}>
        <MessageCircle size={15} />
        {placing ? 'Cancel' : 'Comment'}
      </button>
    </header>
    <div className="edit-photo">
      <img src={portoFacadeCover} alt="Sunlit facades and tiled walls along a Porto street" />
      {placing && <button
        className="place-point"
        aria-label="Place a comment on the image"
        onClick={e => {
          const rect = e.currentTarget.getBoundingClientRect()
          const percent = (n: number) => Math.max(4, Math.min(96, n * 100))
          setPoint(e.detail === 0 ? { x: 50, y: 50 } : { x: percent((e.clientX - rect.left) / rect.width), y: percent((e.clientY - rect.top) / rect.height) })
        }}
      />}
      {[...comments, ...(point ? [point] : [])].map((p, i) => <span aria-hidden="true" key={i} className="photo-pin" style={{ left: p.x + '%', top: p.y + '%' }}>{i + 1}</span>)}
    </div>
    <div className="pad stack">
      {point ? <form
        className="stack"
        onSubmit={e => {
          e.preventDefault()
          if (!note.trim()) return
          setComments([...comments, { ...point, text: note.trim() }])
          cancel()
        }}
      >
        <label className="field">Describe the change<input value={note} autoFocus onChange={e => setNote(e.target.value)} /></label>
        <div><button className="solid" disabled={!note.trim()}>Add comment</button></div>
      </form> :
        <h3>{placing ? 'Select a spot on the image' : 'Porto street study'}</h3>}
      {comments.map((c, i) => <div className="row between rule" key={i}>
        <span>{i + 1}. {c.text}</span>
        <button className="icon" aria-label={'Remove comment ' + (i + 1)} onClick={() => setComments(comments.filter((_, j) => j !== i))}>
          <X size={15} />
        </button>
      </div>)}
    </div>
  </Workspace>
}

const answerSources = [
  { title: 'Deep research in ChatGPT', host: 'help.openai.com', detail: 'Deep research produces a report with links to the sources it used.', url: 'https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt' },
  { title: 'Introducing study mode', host: 'openai.com', detail: 'Study mode uses guided questions, hints and knowledge checks as you work through a topic.', url: 'https://openai.com/index/chatgpt-study-mode/' },
]

export function SearchCitations() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  function show(index: number | null) {
    setSelected(index)
    setOpen(true)
  }
  function citation(i: number) {
    return <button className="citation" aria-label={'Inspect citation ' + (i + 1)} onClick={() => show(i)}>
      {answerSources[i].host}
    </button>
  }
  return <Workspace
    name="Search citations"
    css={`
    .oa-work .citation{display:inline-flex;min-height:24px;border-radius:20px;font-size:11px;padding:2px 7px;background:var(--soft);margin-inline-start:4px;vertical-align:middle}
    .oa-work .source-entry{padding:8px 0}.oa-work .source-entry a{color:inherit;text-decoration:underline;text-underline-offset:3px}
  `}
  >
    <div className="pad stack">
      <p className="bubble">How can I research a topic and then quiz myself?</p>
      <div>
        <h3>Gather your sources</h3>
        <p>Start with Deep research to build a cited report on your question.{citation(0)}</p>
      </div>
      <div>
        <h3>Check your understanding</h3>
        <p>Take the report into study mode and ask for a guided knowledge check.{citation(1)}</p>
      </div>
      <div>
        <button className="outline" aria-expanded={open} onClick={() => open ? setOpen(false) : show(null)}><Globe2 size={15} />Sources</button>
      </div>
    </div>
    {open && <aside className="header stack rule">
      <div className="row between">
        <h3>Sources</h3>
        <button className="icon" aria-label="Close sources" onClick={() => setOpen(false)}>
          <X size={16} />
        </button>
      </div>
      {answerSources.map((s, i) => <div className="source-entry" key={s.url}>
        <button className="item" aria-expanded={selected === i} onClick={() => setSelected(selected === i ? null : i)}>
          <span>{i + 1}. {s.title}</span>
          <ChevronRight size={15} />
        </button>
        {selected === i && <div className="wash">
          <p>{s.detail}</p>
          <a href={s.url} target="_blank" rel="noreferrer">{s.host} ↗</a>
        </div>}
      </div>)}
    </aside>}
  </Workspace>
}

const lesson = [
  { question: 'What is the median of 2, 4 and 9?', options: ['4', '5', '9'], answer: '4', hint: 'Read the ordered values and look for the one in the middle.', why: '4 occupies the middle position.' },
  { question: 'Now add 11. What is the median of 2, 4, 9 and 11?', options: ['4', '6.5', '9'], answer: '6.5', hint: 'With an even number of values, average the middle pair.', why: 'The middle pair is 4 and 9. Their average is 6.5.' },
]

export function StudyMode() {
  const [step, setStep] = useState(0)
  const [choice, setChoice] = useState('')
  const [hint, setHint] = useState(false)
  const current = lesson[step]
  function move(to: number) {
    setStep(to)
    setChoice('')
    setHint(false)
  }
  return <Workspace
    name="Study mode"
    css={`
    .oa-work .study-book{display:grid;place-content:center;width:42px;height:42px;border-radius:13px;background:light-dark(#e4f2f1,#203e3c);color:light-dark(#16685b,#a4ded0)}
    .oa-work .answers button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  `}
  >
    <div className="pad stack">
      <div className="row between">
        <div className="row">
          <span className="study-book"><GraduationCap size={23} /></span>
          <b>Study and learn</b>
        </div>
        <small>Statistics</small>
      </div>
      {current ? <>
        <small>Knowledge check · {step + 1} of {lesson.length}</small>
        <h2>{current.question}</h2>
        <div className="row answers">
          {current.options.map(o => <button className="outline" key={o} aria-pressed={choice === o} onClick={() => setChoice(o)}>{o}</button>)}
        </div>
        {choice === current.answer ? <>
          <p role="status" className="wash">{current.why}</p>
          <div>
            <button className="solid" onClick={() => move(step + 1)}>
              {step + 1 === lesson.length ? 'Finish' : 'Next question'}
              <ArrowRight size={14} />
            </button>
          </div>
        </> :
          <>
            {choice && <p role="status">Try another value.</p>}
            {hint ? <p className="wash">{current.hint}</p> : <div><button onClick={() => setHint(true)}><Lightbulb size={15} />Give me a hint</button></div>}
          </>}
      </> : <>
        <h2>Knowledge check complete</h2>
        <p>You found the median for both an odd and an even number of values.</p>
        <div><button className="outline" onClick={() => move(0)}>Practice again</button></div>
      </>}
    </div>
  </Workspace>
}

const promptTemplate = 'Write a {{format}} about {{city}} for a first-time visitor.'

export function PromptVariables() {
  const [template, setTemplate] = useState(promptTemplate)
  const [values, setValues] = useState<Record<string, string>>({ format: 'walking guide', city: 'Porto' })
  const [preview, setPreview] = useState(false)
  const pattern = /\{\{\s*([a-zA-Z_]\w*)\s*\}\}/g
  const names = [...new Set(Array.from(template.matchAll(pattern), match => match[1]))]
  const bound = template.replace(pattern, (_, name: string) => Object.hasOwn(values, name) ? values[name] : '')
  return <Workspace name="Playground prompt variables">
    <header className="header row">
      <Terminal size={17} />
      <b>Playground</b>
      <ChevronRight size={13} />
      <span>Prompts</span>
    </header>
    <div className="pad stack">
      <h2>Visitor guide</h2>
      {preview ? <>
        <small>Rendered prompt</small>
        <pre className="wash">{bound}</pre>
        <div><Back onClick={() => setPreview(false)}>Edit template</Back></div>
      </> :
        <>
          <label className="field">User message<textarea rows={3} value={template} onChange={e => setTemplate(e.target.value)} /></label>
          {names.length > 0 && <div className="wash stack">
            <h3>Variables</h3>
            {names.map(name => <label className="field" key={name}>
              <code>{name}</code>
              <input value={Object.hasOwn(values, name) ? values[name] : ''} onChange={e => setValues({ ...values, [name]: e.target.value })} />
            </label>)}
          </div>}
          <div>
            <button
              className="solid"
              disabled={!template.trim() || names.some(n => !Object.hasOwn(values, n) || !values[n].trim())}
              onClick={() => setPreview(true)}
            ><Play size={14} />Preview prompt</button>
          </div>
        </>}
    </div>
  </Workspace>
}

const gradingOps = { eq: 'Equals', ne: 'Does not equal', like: 'Contains', ilike: 'Contains (ignore case)' }

export function StringGrader() {
  const [op, setOp] = useState<keyof typeof gradingOps>('eq')
  const [reference, setReference] = useState('Porto')
  const [sample, setSample] = useState('The city is Porto.')
  const [score, setScore] = useState<boolean | null>(null)
  function grade() {
    const tests = { eq: sample === reference, ne: sample !== reference, like: sample.includes(reference), ilike: sample.toLowerCase().includes(reference.toLowerCase()) }
    setScore(tests[op])
  }
  return <Workspace name="String check grader">
    <header className="header row">
      <ListFilter size={17} />
      <b>Graders</b>
      <ChevronRight size={13} />
      <code>string_check</code>
    </header>
    <form className="pad stack" onSubmit={e => {
      e.preventDefault()
      grade()
    }} onChange={() => setScore(null)}>
      <h2>Test grader</h2>
      <label className="field">Model output<textarea rows={2} value={sample} onChange={e => setSample(e.target.value)} /></label>
      <div className="row">
        <label className="field">Operation<select value={op} onChange={e => setOp(e.target.value as keyof typeof gradingOps)}>
          {Object.entries(gradingOps).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        </select></label>
        <label className="field" style={{ flex: '1 1 120px' }}>Reference<input value={reference} onChange={e => setReference(e.target.value)} /></label>
      </div>
      <div className="row between">
        <button className="solid"><Play size={14} />Run test</button>
        {score !== null && <strong role="status" className="row" style={{ color: score ? 'var(--green)' : 'var(--sub)' }}>{score ? <Check size={16} /> : <X size={16} />}Score {Number(score)} / 1</strong>}
      </div>
    </form>
  </Workspace>
}

export function CodexInternet() {
  const [online, setOnline] = useState(false)
  const [preset, setPreset] = useState('Common dependencies')
  const [readOnly, setReadOnly] = useState(true)
  const [domain, setDomain] = useState('')
  const [saved, setSaved] = useState(false)
  return <Workspace name="Codex agent internet access">
    <header className="header row"><Terminal size={17} /><b>Codex</b><ChevronRight size={13} />Environments</header>
    <div className="pad stack">
      <span className="row muted"><FolderGit2 size={16} />studio / field-notes</span>
      <h2>Agent internet access</h2>
      {saved ? <>
        <div className="wash stack">
          <strong>{online ? 'Internet access on' : 'Internet access off'}</strong>
          {online && <>
            <p>{preset}{preset !== 'All (unrestricted)' && domain && ' · ' + domain}</p>
            <code>{readOnly ? 'GET · HEAD · OPTIONS' : 'All HTTP methods'}</code>
          </>}
        </div>
        <div><button className="outline" onClick={() => setSaved(false)}>Edit environment</button></div>
      </> :
        <form className="stack" onSubmit={e => {
          e.preventDefault()
          setSaved(true)
        }}>
          <div className="row" role="group" aria-label="Agent internet access">
            {[false, true].map(v => <button
              type="button"
              key={String(v)}
              className={v === online ? 'solid' : 'outline'}
              aria-pressed={online === v}
              onClick={() => setOnline(v)}
            >
              {v ? 'On' : 'Off'}
            </button>)}
          </div>
          {online ? <>
            <label className="field">Domain allowlist<select value={preset} onChange={e => setPreset(e.target.value)}>
              {['None', 'Common dependencies', 'All (unrestricted)'].map(p => <option key={p}>{p}</option>)}
            </select></label>
            {preset !== 'All (unrestricted)' && <label className="field">Additional domain<input
              placeholder="docs.python.org"
              pattern="[a-zA-Z0-9\-]+(\.[a-zA-Z0-9\-]+)+"
              value={domain}
              onChange={e => setDomain(e.target.value.trim())}
            /></label>}
            <label className="row"><input type="checkbox" checked={readOnly} onChange={e => setReadOnly(e.target.checked)} />Limit methods to GET, HEAD and OPTIONS</label>
          </> :
            <p className="wash">Internet access is blocked during the agent phase.</p>}
          <div><button className="solid">Save environment</button></div>
        </form>}
    </div>
  </Workspace>
}
