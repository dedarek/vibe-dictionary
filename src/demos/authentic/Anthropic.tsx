import { useRef, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowUp, BookOpen, Check, Code2, Eye, FileText, FolderOpen,
  Ghost, History, MessageSquare, Pencil, Plus, SlidersHorizontal, Terminal, X,
} from 'lucide-react'

// Claude's classic parchment canvas, white input surfaces and clay accent.
const claudeStyles = `
.cl-case {
  color-scheme: light;
  --paper: light-dark(#faf9f5,#262624);
  --card: light-dark(#fff,#30302e);
  --inset: light-dark(#f0eee6,#393935);
  --ink: light-dark(#282823,#f5f4ed);
  --muted: light-dark(#65645c,#b8b7ab);
  --line: light-dark(#d9d7cc,#52524a);
  --clay: light-dark(#ad5237,#e9987a);
  --serif: Georgia, "Times New Roman", serif;
  box-sizing: border-box; container-type: inline-size; width: 100%; min-width: 0;
  background: var(--paper); color: var(--ink); border: 1px solid var(--line);
  border-radius: 14px; font: 14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  text-align: start; overflow-wrap: anywhere;
}
.dark .cl-case,[data-theme="dark"] .cl-case {color-scheme:dark}
.cl-case *, .cl-case *::before {box-sizing:border-box}
.cl-case :where(p,h2,h3,blockquote,pre) {margin:0}
.cl-case :where(button,input,textarea,select) {color:inherit;font:inherit}
.cl-case :where(button,select) {cursor:pointer}
.cl-case :focus-visible {outline:2px solid var(--clay);outline-offset:2px}
.cl-case :disabled {opacity:.45;cursor:default}
.cl-case svg {flex:none}
.cl-pad {padding:clamp(14px,4cqi,26px)}
.cl-stack {display:grid;gap:14px;min-width:0}
.cl-row {display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0}
.cl-between {justify-content:space-between}
.cl-case h2,.cl-heading {font:normal clamp(22px,5.8cqi,31px)/1.16 var(--serif);letter-spacing:-.035em}
.cl-reading {font:normal 18px/1.55 var(--serif);white-space:pre-wrap}
.cl-muted {color:var(--muted);font-size:13px}
.cl-mark {color:#d97757}
.cl-surface,.cl-field {border:1px solid var(--line);border-radius:10px;background:var(--card)}
.cl-field {width:100%;min-width:0;padding:9px 12px}
.cl-case textarea {resize:vertical}
.cl-button,.cl-icon,.cl-select {display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 10px;border-radius:7px;border:1px solid var(--line);background:var(--card);font-size:13px}
.cl-icon {width:34px;padding:0}
.cl-case :where(.cl-button,.cl-icon,.cl-choice):hover:enabled {background:var(--inset)}
.cl-button[aria-pressed=true] {background:var(--inset);border-color:var(--muted);font-weight:600}
.cl-case .cl-primary {background:var(--ink);color:var(--paper);border-color:var(--ink)}
.cl-case .cl-primary:hover:enabled {background:var(--ink);opacity:.88}
.cl-choice {display:flex;align-items:center;gap:10px;width:100%;min-height:42px;padding:8px 12px;border:0;border-radius:7px;background:transparent;text-align:start}
.cl-choice[aria-pressed=true] {background:var(--inset)}
.cl-user {justify-self:end;max-width:90%;padding:8px 13px;background:var(--inset);border-radius:13px;white-space:pre-wrap}
.cl-composer {padding:10px;border-radius:18px;box-shadow:0 2px 5px #17160e0b}
.cl-composer textarea {width:100%;min-height:58px;padding:4px;background:transparent;border:0}
.cl-composer .cl-send {background:#d97757;color:#211b17;border-color:transparent}
.cl-composer .cl-send:hover:enabled {background:#e48b6e}
.cl-rule {border-top:1px solid var(--line);padding-top:12px}
.cl-doc {padding:14px;border-left:2px solid var(--clay);background:var(--inset);white-space:pre-wrap}
.cl-spread {display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.2fr)}
.cl-spread>*+* {border-left:1px solid var(--line);background:var(--card);border-radius:0 14px 14px 0}
.cl-code {white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.55 ui-monospace,Menlo,monospace}
.cl-terminal {border-radius:13px;background:light-dark(#f7f6f1,#1c1c1a);font:13px/1.6 ui-monospace,Menlo,monospace}
.cl-terminal header {color:var(--clay)}
.cl-terminal .cl-choice {font:inherit}
.cl-terminal .cl-choice::before {content:"›";color:var(--clay)}
.cl-minus,.cl-plus {display:block;padding:3px 7px}
.cl-minus {background:light-dark(#f8e3df,#492e2c)}
.cl-plus {background:light-dark(#e3edde,#253c2b)}
@container (max-width:500px) {.cl-spread {grid-template-columns:minmax(0,1fr)} .cl-spread>*+* {border-left:0;border-top:1px solid var(--line);border-radius:0 0 14px 14px}}
@media(pointer:coarse) {.cl-button,.cl-icon,.cl-select,.cl-choice {min-height:44px}.cl-icon {width:44px}}
`

function ClaudeCase({ label, children }: { label: string; children: ReactNode }) {
  return <section aria-label={label} className="cl-case w-full">
    <style href="claude-case-tokens" precedence="study-family">{claudeStyles}</style>
    {children}
  </section>
}

function ClaudeMark() {
  return <svg className="cl-mark" width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
    {[0, 28, 59, 90, 119, 148, 181, 209, 239, 271, 300, 329].map((angle, i) =>
      <path key={angle} transform={`rotate(${angle} 16 16)`} fill="currentColor"
        d={`M14.9 16.8 14.4 ${i % 3 + 1} 17 ${i % 2 + 1} 16.9 16.8Z`} />)}
  </svg>
}

function IconAction({ label, children, onClick }: { label: string; children: ReactNode; onClick: () => void }) {
  return <button type="button" className="cl-icon" aria-label={label} title={label} onClick={onClick}>{children}</button>
}

export function ClaudeComposer() {
  const [text, setText] = useState('')
  const [model, setModel] = useState('Sonnet 4.5')
  const [files, setFiles] = useState<File[]>([])
  const [messages, setMessages] = useState<{ text: string; files: string[]; model: string }[]>([])
  const picker = useRef<HTMLInputElement>(null)
  function submit() {
    if (!text.trim() && !files.length) return
    setMessages([...messages, { text: text.trim(), files: files.map(file => file.name), model }])
    setText('')
    setFiles([])
  }
  return <ClaudeCase label="Claude composer"><div className="cl-pad cl-stack">
    <div className="cl-row"><ClaudeMark /><h2>{messages.length ? 'Conversation' : 'How can I help you today?'}</h2></div>
    <div className="cl-stack" aria-live="polite" hidden={!messages.length}>
      {messages.map((message, i) => <div className="cl-user" key={i}>
        <p>{message.text}</p>{message.files.map((name, j) => <div className="cl-row" key={j}><FileText size={14} />{name}</div>)}
        <small className="cl-muted">{message.model}</small>
      </div>)}
    </div>
    <form className="cl-surface cl-composer cl-stack" onSubmit={event => { event.preventDefault(); submit() }}>
      {files.length > 0 && <div className="cl-row">{files.map((file, i) =>
        <button type="button" className="cl-button" key={i} aria-label={`Remove ${file.name}`}
          onClick={() => setFiles(files.filter((_, index) => index !== i))}><FileText size={15} />{file.name}<X size={13} /></button>)}</div>}
      <textarea aria-label="Message to Claude" placeholder={messages.length ? 'Reply to Claude…' : 'Ask Claude anything…'}
        value={text} onChange={e => setText(e.target.value)} onKeyDown={e => {
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit() }
        }} />
      <div className="cl-row cl-between"><IconAction label="Attach files" onClick={() => picker.current?.click()}><Plus size={18} /></IconAction>
        <input hidden type="file" multiple ref={picker} onChange={e => { setFiles([...files, ...Array.from(e.target.files ?? [])]); e.target.value = '' }} />
        <div className="cl-row"><select className="cl-select" aria-label="Model" value={model} onChange={e => setModel(e.target.value)}>
          <option>Sonnet 4.5</option><option>Opus 4.5</option><option>Haiku 4.5</option>
        </select><button className="cl-icon cl-send" aria-label="Send message" disabled={!text.trim() && !files.length}><ArrowUp size={19} /></button></div>
      </div>
    </form>
  </div></ClaudeCase>
}

const specimenEditions = [
  { title: 'Field Notes', issue: '01', ink: '#324d3f', paper: '#e8e9d9' },
  { title: 'Field Notes', issue: '02', ink: '#8f432e', paper: '#f8e7ce' },
]
function specimenSource(edition: typeof specimenEditions[number]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 190">
  <rect width="380" height="190" fill="${edition.paper}"/>
  <g fill="${edition.ink}">
    <text x="20" y="32" font-family="monospace" font-size="13">FIELD STUDIES / ${edition.issue}</text>
    <text x="18" y="158" font-family="Georgia,serif" font-size="52">${edition.title}</text>
    <path d="M250 108Q239 54 286 31Q296 74 250 108ZM253 111Q275 67 337 68Q311 111 253 111Z"/>
  </g>
</svg>`
}

export function ClaudeArtifacts() {
  const [version, setVersion] = useState(1)
  const [code, setCode] = useState(false)
  const source = specimenSource(specimenEditions[version])
  return <ClaudeCase label="Claude Artifacts"><div className="cl-spread">
    <div className="cl-pad cl-stack" style={{ alignContent: 'start' }}>
      <p className="cl-user">Make a cover for my field journal.</p><ClaudeMark />
      <p className="cl-reading">I made two editions of the cover. The second uses a warm clay ink.</p>
    </div>
    <div className="cl-pad cl-stack"><div className="cl-row cl-between"><strong>Field Notes.svg</strong>
      <select className="cl-select" aria-label="Artifact version" value={version} onChange={e => setVersion(Number(e.target.value))}>
        <option value="0">Version 1</option><option value="1">Version 2</option></select></div>
      <div className="cl-row">{['Preview', 'Code'].map((mode, index) => <button className="cl-button"
        key={mode} aria-pressed={code === Boolean(index)} onClick={() => setCode(Boolean(index))}>
        {index ? <Code2 size={14} /> : <Eye size={14} />}{mode}</button>)}</div>
      {code ? <pre className="cl-code cl-doc">{source}</pre> :
        <img width="380" height="190" style={{ width: '100%', height: 'auto', borderRadius: 5 }}
          alt={`Field Notes journal cover, edition ${specimenEditions[version].issue}`} src={`data:image/svg+xml,${encodeURIComponent(source)}`} />}
    </div>
  </div></ClaudeCase>
}

const projectFiles = [
  { title: 'Editorial brief', body: 'Field Notes is a pocket journal for observations made on foot. Each entry pairs a place with one precise detail.' },
  { title: 'Print specifications', body: 'Trim to A6. Use uncoated ivory stock and saddle stitching. The first print run is 240 copies.' },
]

export function ClaudeProjectKnowledge() {
  const [files, setFiles] = useState(projectFiles)
  const [selected, setSelected] = useState<number | null>(null)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  return <ClaudeCase label="Project knowledge"><div className="cl-pad cl-stack">
    <div className="cl-row cl-muted"><FolderOpen size={15} />Field Notes</div>
    <div className="cl-row cl-between"><h2>Project knowledge</h2>
      <IconAction label="Add text content" onClick={() => setAdding(true)}><Plus size={17} /></IconAction></div>
    {adding ? <form className="cl-stack" onSubmit={e => {
      e.preventDefault()
      if (!title.trim() || !body.trim()) return
      setFiles([...files, { title: title.trim(), body: body.trim() }]); setSelected(files.length)
      setTitle(''); setBody(''); setAdding(false)
    }}>
      <input aria-label="Document title" placeholder="Document title" className="cl-field" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea aria-label="Text content" placeholder="Text content" className="cl-field" rows={3} value={body} onChange={e => setBody(e.target.value)} />
      <div className="cl-row"><button className="cl-button cl-primary" disabled={!title.trim() || !body.trim()}>Add content</button>
        <button type="button" className="cl-button" onClick={() => setAdding(false)}>Cancel</button></div>
    </form> : <div className="cl-surface">{files.map((file, i) => <div key={i}>
      <button className="cl-choice" aria-expanded={selected === i} onClick={() => setSelected(selected === i ? null : i)}>
        <FileText size={17} />{file.title}</button>
      {selected === i && <p className="cl-doc">{file.body}</p>}
    </div>)}</div>}
  </div></ClaudeCase>
}

export function ClaudeProjectInstructions() {
  const [saved, setSaved] = useState('Write in the first person. Keep the place names and measurements from the field notes.')
  const [draft, setDraft] = useState(saved)
  const [editing, setEditing] = useState(false)
  return <ClaudeCase label="Project instructions"><div className="cl-pad cl-stack">
    <div className="cl-row cl-muted"><FolderOpen size={15} />Field Notes</div>
    <div className="cl-row cl-between"><h2>Project instructions</h2>{!editing &&
      <IconAction label="Edit instructions" onClick={() => { setDraft(saved); setEditing(true) }}><Pencil size={16} /></IconAction>}</div>
    {editing ? <form className="cl-stack" onSubmit={e => { e.preventDefault(); setSaved(draft.trim()); setEditing(false) }}>
      <textarea className="cl-field" aria-label="Project instructions" rows={4} value={draft} onChange={e => setDraft(e.target.value)} />
      <div className="cl-row"><button className="cl-button cl-primary">Save instructions</button>
        <button type="button" className="cl-button" onClick={() => setEditing(false)}>Cancel</button></div>
    </form> : <p className="cl-reading cl-rule">{saved || 'No instructions yet.'}</p>}
  </div></ClaudeCase>
}

const responseStyles = [
  { name: 'Normal', sample: 'Fold the pages into a booklet, then stitch through the fold to hold them together.' },
  { name: 'Concise', sample: 'Fold the pages. Staple along the fold.' },
  { name: 'Explanatory', sample: 'Imagine a folded greeting card with extra pages tucked inside. Two staples along the crease hold the entire booklet together.' },
  { name: 'Formal', sample: 'Saddle stitching is a binding method in which nested, folded sheets are secured through the central fold.' },
]

export function ClaudeResponseStyles() {
  const [style, setStyle] = useState(responseStyles[0])
  const [open, setOpen] = useState(false)
  return <ClaudeCase label="Claude classic response styles"><div className="cl-pad cl-stack">
    <p className="cl-user">What is saddle stitching?</p>
    <ClaudeMark /><p className="cl-reading" aria-live="polite">{style.sample}</p>
    <div className="cl-rule"><button className="cl-button" aria-expanded={open} onClick={() => setOpen(!open)}>
      <SlidersHorizontal size={15} />Use style · {style.name}</button></div>
    {open && <div className="cl-surface">{responseStyles.map(item => <button key={item.name} className="cl-choice cl-between"
      aria-pressed={item === style} onClick={() => { setStyle(item); setOpen(false) }}>{item.name}{item === style && <Check size={14} />}</button>)}</div>}
  </div></ClaudeCase>
}

export function ClaudeIncognito() {
  const [privateChat, setPrivateChat] = useState(false)
  const [draft, setDraft] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [turns, setTurns] = useState<string[]>([])
  function closeChat() {
    setPrivateChat(false); setTurns([]); setDraft('')
  }
  return <ClaudeCase label="Incognito chat"><div className="cl-pad cl-stack" style={{ border: privateChat ? '2px solid var(--ink)' : '2px solid transparent', borderRadius: 13 }}>
    <div className="cl-row cl-between"><h2>{privateChat ? 'Incognito chat' : turns.length ? 'Chat' : 'New chat'}</h2>
      {privateChat || turns.length ? <IconAction label="Close chat" onClick={closeChat}><X size={17} /></IconAction> :
        <IconAction label="Start incognito chat" onClick={() => { setPrivateChat(true); setDraft('') }}><Ghost size={19} /></IconAction>}</div>
    {privateChat && <p className="cl-muted">This conversation stays out of your chat history.</p>}
    {turns.map((message, i) => <p className="cl-user" key={i}>{message}</p>)}
    <form className="cl-row" onSubmit={e => {
      e.preventDefault()
      if (!draft.trim()) return
      if (!privateChat && !turns.length) setHistory([draft.trim(), ...history])
      setTurns([...turns, draft.trim()]); setDraft('')
    }}><input className="cl-field" style={{ flex: '1 1 120px' }} placeholder="Message Claude…" aria-label="Chat message" value={draft} onChange={e => setDraft(e.target.value)} />
      <button className="cl-icon" aria-label="Send" disabled={!draft.trim()}><ArrowUp size={18} /></button></form>
    <div className="cl-rule cl-stack"><strong className="cl-muted">Recents</strong>
      {[...history, 'Field journal outline'].map((name, i) => <p key={i} className="cl-row"><MessageSquare size={14} />{name}</p>)}</div>
  </div></ClaudeCase>
}

const printCitations = [
  { claim: 'The journal fits an A6 trim.', file: 'Production brief.pdf', page: 2, quote: 'Finished size is 105 × 148 mm (A6), measured after trimming.' },
  { claim: 'The first edition has 240 copies.', file: 'Printer estimate.pdf', page: 1, quote: 'Quantity approved for the first edition: 240 bound copies.' },
]

export function ClaudeCitations() {
  const [active, setActive] = useState<number | null>(null)
  const citation = active === null ? null : printCitations[active]
  return <ClaudeCase label="Document citations"><div className="cl-pad cl-stack">
    <p className="cl-user">What are we printing?</p><ClaudeMark />
    <p className="cl-reading">{printCitations.map((source, i) => <span key={source.file}>{source.claim}{' '}
      <button className="cl-button" style={{ borderRadius: 20, minHeight: 25, verticalAlign: 'middle' }}
        aria-label={`Read citation ${i + 1}`} aria-expanded={active === i} onClick={() => setActive(active === i ? null : i)}>
        <BookOpen size={13} />{i + 1}</button>{' '}</span>)}</p>
    {citation && <aside className="cl-rule cl-stack"><div className="cl-row cl-between">
      <strong>{citation.file} · p. {citation.page}</strong><IconAction label="Close source" onClick={() => setActive(null)}><X size={15} /></IconAction>
    </div><blockquote className="cl-doc">{citation.quote}</blockquote></aside>}
  </div></ClaudeCase>
}

const permissionChoices = ['Always allow', 'Always ask', 'Blocked']
export function ClaudeConnectorPermissions() {
  const [rules, setRules] = useState(['Always allow', 'Always ask', 'Blocked'])
  return <ClaudeCase label="Connector tool permissions"><div className="cl-pad cl-stack">
    <div className="cl-row cl-muted"><SlidersHorizontal size={15} />Connectors / Google Calendar</div>
    <h2>Tool permissions</h2>
    {['Read events', 'Create events', 'Delete events'].map((name, i) =>
      <label className="cl-row cl-between cl-rule" key={name}><span>{name}</span>
        <select className="cl-select" value={rules[i]} onChange={e => setRules(rules.map((rule, index) => index === i ? e.target.value : rule))}>
          {permissionChoices.map(choice => <option key={choice}>{choice}</option>)}</select>
      </label>)}
  </div></ClaudeCase>
}

const originalLine = 'const trim = "A5";'
const editedLine = 'const trim = "A6";'
export function ClaudeCodeEdit() {
  const [decision, setDecision] = useState<'pending' | 'accepted' | 'rejected'>('pending')
  return <ClaudeCase label="Claude Code edit permission"><div className="cl-terminal cl-pad cl-stack">
    <header className="cl-row"><Terminal size={16} /><strong>Claude Code</strong></header>
    <div><strong>Edit</strong> (press.ts)</div>
    {decision === 'pending' ? <>
      <pre className="cl-code"><span className="cl-minus">− {originalLine}</span><span className="cl-plus">+ {editedLine}</span></pre>
      <div className="cl-rule"><strong>Do you want to make this edit?</strong>
        <button className="cl-choice" onClick={() => setDecision('accepted')}>1. Yes</button>
        <button className="cl-choice" onClick={() => setDecision('rejected')}>2. No</button>
      </div></> : <>
      <p role="status">{decision === 'accepted' ? '✓ Update applied' : 'Edit declined'}</p>
      <pre className="cl-code cl-doc">{decision === 'accepted' ? editedLine : originalLine}</pre>
      <button className="cl-choice" onClick={() => setDecision('pending')}><History size={14} />Review original proposal</button>
    </>}
  </div></ClaudeCase>
}

const checkpoints = [
  { prompt: 'Set the trim size', code: 'export const press = {}' },
  { prompt: 'Add the print quantity', code: 'export const press = { trim: "A6" }' },
]
const latestPrintConfig = 'export const press = { trim: "A6", copies: 240 }'

export function ClaudeCodeRewind() {
  const [selected, setSelected] = useState<number | null>(null)
  const [code, setCode] = useState(latestPrintConfig)
  const [restored, setRestored] = useState(false)
  const point = selected === null ? null : checkpoints[selected]
  return <ClaudeCase label="Claude Code rewind"><div className="cl-terminal cl-pad cl-stack">
    <header className="cl-row"><Terminal size={16} /><strong>Claude Code</strong><span>/rewind</span></header>
    {point ? <>
      <strong>Rewind to before “{point.prompt}”?</strong>
      <pre className="cl-code cl-doc">{point.code}</pre>
      <button className="cl-choice" onClick={() => { setCode(point.code); setRestored(true); setSelected(null) }}>Restore code only</button>
      <button className="cl-choice" onClick={() => setSelected(null)}><ArrowLeft size={14} />Cancel</button>
    </> : <>
      <strong>Rewind to a checkpoint</strong>
      <div>{checkpoints.map((item, i) => <button key={item.prompt} className="cl-choice" onClick={() => setSelected(i)}>{item.prompt}</button>)}</div>
      <div className="cl-rule cl-stack"><div className="cl-row cl-between"><span>press.ts</span>{restored && <span role="status">✓ Code restored</span>}</div>
        <pre className="cl-code">{code}</pre></div>
    </>}
  </div></ClaudeCase>
}
