import { useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowUp, AudioLines, BookOpen, Captions, ChartColumn,
  Check, ChevronLeft, ChevronRight, Clapperboard, Columns2,
  FileJson2, FileText, Folder, GitBranch, History, Mic, MicOff,
  MoreHorizontal, Pencil, RotateCcw, Search, Table2, Trash2, X,
} from 'lucide-react'
import { portoDining, portoFacade, portoRiver } from '../../data/studioImages'

const openAIStyles = `
.oa-work{color-scheme:light;--paper:light-dark(#fff,#212121);--soft:light-dark(#f4f4f4,#2f2f2f);--ink:light-dark(#0d0d0d,#ececec);--sub:light-dark(#5d5d5d,#b4b4b4);--line:light-dark(#dedede,#454545);--green:light-dark(#087d67,#77d5bb);color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:0 2px 8px #00000009;container-type:inline-size;width:100%;min-width:0;text-align:start;overflow-wrap:anywhere;font:400 14px/1.5 "OpenAI Sans",-apple-system,BlinkMacSystemFont,system-ui,sans-serif}
.dark .oa-work,[data-theme=dark] .oa-work{color-scheme:dark}
.oa-work *,.oa-work *::before,.oa-work *::after{box-sizing:border-box}.oa-work :where(h2,h3,p,pre,figure,ol){margin:0}.oa-work h2{font-size:20px;font-weight:600;line-height:1.2;letter-spacing:-.035em}.oa-work h3{font-size:15px;font-weight:600}.oa-work small,.oa-work .muted{color:var(--sub)}.oa-work small{font-size:12px}
.oa-work .pad{padding:clamp(15px,4cqi,26px)}.oa-work .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.oa-work .between{justify-content:space-between}.oa-work .stack{display:grid;gap:14px;min-width:0}.oa-work .rule{border-top:1px solid var(--line)}.oa-work .wash{background:var(--soft);border-radius:12px;padding:12px}.oa-work .header{padding:12px 16px;border-bottom:1px solid var(--line)}
.oa-work :where(input,textarea,select,button){font:inherit;color:inherit}.oa-work button{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:9px;background:transparent;min-height:34px;padding:6px 9px;cursor:pointer}.oa-work button:hover:not(:disabled){box-shadow:inset 0 0 0 99px color-mix(in srgb,currentColor 7%,transparent)}.oa-work button:disabled{opacity:.36;cursor:default}.oa-work :focus-visible{outline:2px solid var(--ink);outline-offset:2px}.oa-work .solid{background:var(--ink);color:var(--paper);border-radius:20px;padding-inline:15px}.oa-work .outline{border:1px solid var(--line);border-radius:20px}.oa-work .icon{width:36px;height:36px;padding:0;border-radius:50%}.oa-work svg{flex:none}
.oa-work label.field{display:grid;gap:5px;font-size:13px;font-weight:550}.oa-work :where(input:not([type=range]),textarea,select){min-width:0;max-width:100%;background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:8px 10px}.oa-work textarea{width:100%;resize:vertical;font-weight:400}.oa-work pre{font:12px/1.55 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.oa-work .bubble{justify-self:end;max-width:90%;padding:9px 15px;border-radius:18px;background:var(--soft)}.oa-work .item{width:100%;justify-content:space-between;text-align:start}.oa-work .item[aria-pressed=true]{background:var(--soft)}.oa-work .split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}.oa-work .split>*+*{border-left:1px solid var(--line)}
@container(max-width:470px){.oa-work .split{grid-template-columns:1fr}.oa-work .split>*+*{border-left:0;border-top:1px solid var(--line)}}
@media(pointer:coarse){.oa-work button,.oa-work select,.oa-work input:not([type=range]){min-height:44px}.oa-work .icon{width:44px}}
@media(prefers-reduced-motion:reduce){.oa-work *,.oa-work *::before{animation:none!important;transition:none!important}}
`

function Workspace({ name, css, children }: { name: string; css?: string; children: ReactNode }) {
  return <section className="oa-work w-full" aria-label={name} lang="en">
    <style href="oa-work-base" precedence="study-family">{openAIStyles}</style>
    {css && <style href={'oa-' + name.replaceAll(' ', '-')} precedence="study-family">{css}</style>}
    {children}
  </section>
}

const canvasDrafts = [
  'Start at the river and make your way uphill. Look for interesting doors along the way.',
  'Walk uphill from the river. Pause at the blue door on Rua das Flores and sketch its tiled arch.',
]

export function OpenAICanvas() {
  const [versions, setVersions] = useState(canvasDrafts)
  const [position, setPosition] = useState(1)
  const [compare, setCompare] = useState(false)
  const [draft, setDraft] = useState<string | null>(null)
  function commit(text: string) {
    setVersions([...versions, text])
    setPosition(versions.length)
    setDraft(null)
    setCompare(false)
  }
  return <Workspace name="Canvas version history" css={`
    .oa-work .manuscript{padding:clamp(20px,6cqi,42px);display:grid;align-content:start;gap:14px}.oa-work .manuscript h2{font-size:26px}.oa-work .manuscript p{line-height:1.75}.oa-work .manuscript del{color:var(--sub)}.oa-work .manuscript ins{background:light-dark(#e6f5ec,#234337);text-decoration:none}.oa-work .canvas-chat{align-content:start}
  `}>
    <header className="header row between"><b className="row"><Columns2 size={17}/>Canvas</b><div className="row">
      <button className="icon" aria-label="Previous version" disabled={position === 0 || draft !== null} onClick={() => setPosition(position - 1)}><ChevronLeft size={17}/></button>
      <small>Version {position + 1} of {versions.length}</small>
      <button className="icon" aria-label="Next version" disabled={position === versions.length - 1 || draft !== null} onClick={() => setPosition(position + 1)}><ChevronRight size={17}/></button>
    </div></header>
    <div className="split"><aside className="pad stack canvas-chat"><strong>ChatGPT</strong><p className="bubble">Make the route more specific.</p><p>I’ve revised the opening paragraph.</p></aside>
      <article className="manuscript"><FileText size={20}/><h2>Porto field notes</h2>
        {draft !== null ? <label className="field">Opening paragraph<textarea rows={4} value={draft} onChange={e => setDraft(e.target.value)}/></label>
          : compare && position > 0 ? <><p><del>{versions[position - 1]}</del></p><p><ins>{versions[position]}</ins></p></> : <p>{versions[position]}</p>}
        <div className="row">{draft !== null ? <>
          <button className="solid" disabled={!draft.trim() || draft.trim() === versions[position]} onClick={() => commit(draft.trim())}>Save edit</button><button onClick={() => setDraft(null)}>Cancel</button>
        </> : <>
          {position < versions.length - 1 ? <button className="outline" onClick={() => commit(versions[position])}><RotateCcw size={14}/>Restore version</button>
            : <button className="outline" onClick={() => setDraft(versions[position])}><Pencil size={14}/>Edit</button>}
          {position > 0 && <button aria-pressed={compare} onClick={() => setCompare(!compare)}>{compare ? 'Hide changes' : 'Show changes'}</button>}
        </>}</div>
      </article></div>
  </Workspace>
}

const savedMemories = [
  'Prefers walking routes to driving directions.',
  'Is collecting blue tile patterns for a field guide.',
  'Likes recipes written in metric units.',
]

export function OpenAIMemory() {
  const [memories, setMemories] = useState(savedMemories)
  const [query, setQuery] = useState('')
  const [pending, setPending] = useState<string | null>(null)
  const visible = memories.filter(m => m.toLowerCase().includes(query.trim().toLowerCase()))
  return <Workspace name="Manage saved memories" css={`
    .oa-work .memory-search{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:24px;padding:0 12px}.oa-work .memory-search input{flex:1;border:0;background:transparent}.oa-work .memory-row{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:9px 0}.oa-work .memory-row+.memory-row{border-top:1px solid var(--line)}.oa-work .danger{background:light-dark(#b42318,#a32a24);color:white;border-radius:20px}
  `}>
    <div className="pad stack"><small>Settings / Personalization</small><h2>Saved memories</h2>
      <label className="memory-search"><Search size={16}/><input type="search" aria-label="Search memories" placeholder="Search memories" value={query} onChange={e => { setQuery(e.target.value); setPending(null) }}/></label>
      <div>{visible.map(memory => <div className="memory-row" key={memory}><span>{memory}</span><button className="icon" aria-label={'Delete memory: ' + memory} onClick={() => setPending(memory)}><Trash2 size={16}/></button></div>)}
        {!visible.length && <p role="status" className="muted">{memories.length ? 'No matching memories' : 'No saved memories'}</p>}</div>
      {pending && <section className="wash stack" aria-label="Confirm memory deletion"><h3>Delete this memory?</h3><p>{pending}</p><div className="row"><button className="danger" onClick={() => { setMemories(memories.filter(m => m !== pending)); setPending(null) }}>Delete memory</button><button onClick={() => setPending(null)}>Cancel</button></div></section>}
    </div>
  </Workspace>
}

export function OpenAIGptBuilder() {
  const [name, setName] = useState('Field Guide')
  const [description, setDescription] = useState('A pocket notebook for architecture walks.')
  const [starter, setStarter] = useState('Plan a sketch walk in Porto')
  const [message, setMessage] = useState('')
  return <Workspace name="Custom GPT configuration" css={`
    .oa-work .gpt-preview{display:grid;align-content:center;justify-items:center;gap:10px;min-height:195px;text-align:center}.oa-work .gpt-mark{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#d6e4cf;color:#36563e}.oa-work .starter{text-align:start;border:1px solid var(--line);margin-top:8px;max-width:100%}.oa-work .gpt-preview strong{font-size:22px;letter-spacing:-.035em}
  `}>
    <header className="header row between"><b>GPT editor</b><small>Draft</small></header>
    <div className="split"><div className="pad stack"><h3>Configure</h3>
      <label className="field">Name<input maxLength={50} value={name} onChange={e => setName(e.target.value)}/></label>
      <label className="field">Description<textarea rows={2} value={description} onChange={e => setDescription(e.target.value)}/></label>
      <label className="field">Conversation starter<textarea rows={2} value={starter} onChange={e => setStarter(e.target.value)}/></label>
    </div><div className="pad stack"><h3>Preview</h3><div className="gpt-preview"><span className="gpt-mark"><BookOpen size={24}/></span><strong>{name.trim() || 'New GPT'}</strong>
      {message ? <><p className="bubble">{message}</p><button className="outline" onClick={() => setMessage('')}><RotateCcw size={14}/>New preview chat</button></> : <>
        <p className="muted">{description}</p>{starter.trim() && <button className="starter" onClick={() => setMessage(starter.trim())}>{starter}<ArrowUp size={15}/></button>}
      </>}</div></div></div>
  </Workspace>
}

const voiceReply = 'Start with the riverfront. The light is softer there in the morning.'

export function OpenAIVoice() {
  const [active, setActive] = useState(true)
  const [muted, setMuted] = useState(false)
  const [captions, setCaptions] = useState(false)
  return <Workspace name="Voice separate mode" css={`
    .oa-work .voice-stage{display:grid;place-items:center;gap:14px;text-align:center}.oa-work .voice-orb{width:clamp(105px,34cqi,165px);aspect-ratio:1;border-radius:50%;overflow:hidden;position:relative;background:#6db9ff;box-shadow:inset 0 -8px 21px #237ad95c}.oa-work .voice-orb:before{content:'';position:absolute;inset:-25%;background:radial-gradient(ellipse at 32% 36%,white 5%,#f2fcff 17%,transparent 43%),radial-gradient(ellipse at 73% 32%,#dfedff 10%,transparent 42%),radial-gradient(ellipse at 54% 71%,#217be8 8%,transparent 44%);animation:oa-drift 7s ease-in-out infinite alternate}.oa-work .voice-orb[data-muted=true]{filter:saturate(.3)}.oa-work .voice-orb[data-muted=true]:before{animation-play-state:paused}@keyframes oa-drift{to{transform:rotate(22deg) translateY(4%)}}.oa-work .voice-controls{justify-content:center}.oa-work .voice-controls button{background:var(--soft);width:46px;height:46px}.oa-work .voice-controls [aria-pressed=true]{background:var(--ink);color:var(--paper)}
  `}>
    <div className="pad stack"><header className="row between"><b className="row"><AudioLines size={17}/>ChatGPT Voice</b>{active && <button className="icon" aria-label="Toggle captions" aria-pressed={captions} onClick={() => setCaptions(!captions)}><Captions size={20}/></button>}</header>
      {active ? <><div className="voice-stage"><div className="voice-orb" data-muted={muted}/><small role="status">{muted ? 'Microphone muted' : 'Voice conversation'}</small>{captions && <p className="wash">{voiceReply}</p>}</div>
        <div className="row voice-controls"><button className="icon" aria-label={muted ? 'Unmute microphone' : 'Mute microphone'} aria-pressed={muted} onClick={() => setMuted(!muted)}>{muted ? <MicOff size={20}/> : <Mic size={20}/>}</button>
          <button className="icon" aria-label="End voice conversation" onClick={() => setActive(false)}><X size={22}/></button></div></>
        : <><small>Voice conversation ended</small><p className="bubble">Where should I start the walk?</p><p>{voiceReply}</p><div><button className="solid" onClick={() => { setActive(true); setMuted(false); setCaptions(false) }}><AudioLines size={16}/>Start voice</button></div></>}
    </div>
  </Workspace>
}

const storyboardScenes = [
  { start: 0, image: portoRiver, prompt: 'Wide shot of the river at first light.' },
  { start: 4, image: portoFacade, prompt: 'Tilt up the tiled facade as the shadows move.' },
  { start: 7, image: portoDining, prompt: 'Cut to a quiet table set for lunch.' },
]

export function OpenAISoraStoryboard() {
  const [scenes, setScenes] = useState(storyboardScenes)
  const [playhead, setPlayhead] = useState(0)
  const current = scenes.filter(scene => scene.start <= playhead).length - 1
  const scene = scenes[current]
  const min = current ? scenes[current - 1].start + 1 : 0
  const max = scenes[current + 1] ? scenes[current + 1].start - 1 : 9
  function changeScene(patch: Partial<typeof scene>) {
    setScenes(scenes.map((item, i) => i === current ? { ...item, ...patch } : item))
  }
  return <Workspace name="Sora storyboard" css={`
    .oa-work .sora-frame{position:relative;overflow:hidden;border-radius:12px;background:#181818}.oa-work .sora-frame img{display:block;width:100%;height:clamp(140px,38cqi,240px);object-fit:cover}.oa-work .timecode{position:absolute;bottom:9px;right:9px;background:#141414c9;color:white;padding:2px 7px;border-radius:5px;font:12px/1.6 ui-monospace,monospace}.oa-work .filmstrip{display:flex;gap:3px}.oa-work .filmstrip button{display:grid;justify-content:stretch;align-content:end;min-width:0;padding:3px;text-align:left}.oa-work .filmstrip img{width:100%;height:38px;object-fit:cover;border-radius:5px}.oa-work .filmstrip [aria-pressed=true]{outline:2px solid var(--ink)}.oa-work input[type=range]{width:100%;accent-color:var(--ink)}
  `}>
    <div className="pad stack"><header className="row between"><h2>Storyboard</h2><small className="row"><Clapperboard size={15}/>Sora · 10s</small></header>
      <figure className="sora-frame"><img src={scene.image} alt={'Scene ' + (current + 1) + ': ' + scene.prompt}/><span className="timecode">00:{String(playhead).padStart(2, '0')} / 00:10</span></figure>
      <input type="range" min="0" max="9" value={playhead} aria-label="Storyboard playhead in seconds" onChange={e => setPlayhead(Number(e.target.value))}/>
      <div className="filmstrip">{scenes.map((s, i) => <button key={i} style={{ flex: (scenes[i + 1]?.start ?? 10) - s.start }} aria-label={'Select scene ' + (i + 1)} aria-pressed={current === i} onClick={() => setPlayhead(s.start)}><img src={s.image} alt=""/><small>{s.start}s</small></button>)}</div>
      <div className="row between"><h3>Scene {current + 1}</h3><label>Start <select aria-label="Scene start time" disabled={!current} value={scene.start} onChange={e => { const start = Number(e.target.value); changeScene({ start }); setPlayhead(start) }}>{Array.from({ length: current ? max - min + 1 : 1 }, (_, i) => min + i).map(t => <option key={t} value={t}>{t}s</option>)}</select></label></div>
      <textarea aria-label="Scene description" rows={2} value={scene.prompt} onChange={e => changeScene({ prompt: e.target.value })}/>
    </div>
  </Workspace>
}

type ChatTurn = { role: 'user' | 'assistant'; text: string }
const walkingChat: ChatTurn[] = [
  { role: 'user', text: 'Suggest a subject for my next photo walk.' },
  { role: 'assistant', text: 'Try photographing reflections in shop windows.' },
  { role: 'user', text: 'What about a rainy afternoon?' },
  { role: 'assistant', text: 'Look down. Puddles can frame an entire facade.' },
]

export function OpenAIBranchChat() {
  const [threads, setThreads] = useState([{ title: 'Photo walk', turns: walkingChat }])
  const [selected, setSelected] = useState(0)
  const [menu, setMenu] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const thread = threads[selected]
  function switchChat(index: number) {
    setSelected(index)
    setMenu(null)
    setDraft('')
  }
  function branch(at: number) {
    setThreads([...threads, { title: 'Photo walk · Branch ' + threads.length, turns: thread.turns.slice(0, at + 1) }])
    switchChat(threads.length)
  }
  function send() {
    if (!draft.trim()) return
    setThreads(threads.map((t, i) => i === selected ? { ...t, turns: [...t.turns, { role: 'user', text: draft.trim() }] } : t))
    setDraft('')
  }
  return <Workspace name="Branch in new chat" css={`
    .oa-work .chat-entry{display:flex;align-items:center;gap:7px;padding:5px 6px 5px 12px;border:1px solid var(--line);border-radius:24px}.oa-work .chat-entry input{flex:1;border:0;background:transparent}.oa-work .chat-entry button{padding:0}.oa-work .branch-turn{display:grid;justify-items:start;gap:3px}.oa-work .branch-turn .icon{width:32px;height:32px;color:var(--sub)}
  `}>
    <header className="header row between"><b>ChatGPT</b><select aria-label="Conversation" value={selected} onChange={e => switchChat(Number(e.target.value))}>{threads.map((t, i) => <option key={i} value={i}>{t.title}</option>)}</select></header>
    <div className="pad stack">{thread.turns.map((turn, i) => turn.role === 'user' ? <p key={i} className="bubble">{turn.text}</p> : <div className="branch-turn" key={i}><p>{turn.text}</p>
      <button className="icon" aria-label={'More actions for response ' + ((i + 1) / 2)} aria-expanded={menu === i} onClick={() => setMenu(menu === i ? null : i)}><MoreHorizontal size={16}/></button>
      {menu === i && <button className="outline" onClick={() => branch(i)}><GitBranch size={15}/>Branch in new chat</button>}</div>)}
      <form className="chat-entry" onSubmit={e => { e.preventDefault(); send() }}><input aria-label="Follow-up message" placeholder="Ask anything" value={draft} onChange={e => setDraft(e.target.value)}/><button className="solid icon" aria-label="Send follow-up" disabled={!draft.trim()}><ArrowUp size={17}/></button></form>
    </div>
  </Workspace>
}

const projects = ['Field guide', 'Print studio']
const projectChats = [
  { title: 'Tile patterns', folder: '' }, { title: 'A weekend in Porto', folder: '' },
  { title: 'Riverside route', folder: 'Field guide' }, { title: 'Paper stock', folder: 'Print studio' },
]

export function OpenAIProjectChats() {
  const [chats, setChats] = useState(projectChats)
  const [folder, setFolder] = useState('')
  const [moving, setMoving] = useState<string | null>(null)
  const visible = chats.filter(chat => chat.folder === folder)
  function navigate(next: string) {
    setFolder(next)
    setMoving(null)
  }
  function move(next: string) {
    setChats(chats.map(chat => chat.title === moving ? { ...chat, folder: next } : chat))
    navigate(next)
  }
  return <Workspace name="Project chat organizer" css={`
    .oa-work .project-nav{display:grid;align-content:start;gap:3px;background:var(--soft);border-radius:0 0 0 18px}.oa-work .project-nav button{justify-content:start}.oa-work .project-nav [aria-pressed=true]{background:var(--paper);font-weight:550}.oa-work .folder-mark{color:light-dark(#296d93,#93c6ee)}.oa-work .project-line{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;padding:5px 0}.oa-work .project-line+.project-line{border-top:1px solid var(--line)}@container(max-width:470px){.oa-work .project-nav{display:flex;flex-wrap:wrap;border-radius:0}}
  `}>
    <header className="header row"><Folder size={18}/><b>Projects</b></header>
    <div className="split"><nav className="project-nav pad" aria-label="Chat location">{['', ...projects].map(f => <button key={f} aria-pressed={f === folder} onClick={() => navigate(f)}>{f ? <Folder size={16} className="folder-mark"/> : <History size={16}/>} {f || 'Your chats'}</button>)}</nav>
      <div className="pad stack"><div className="row between"><h2>{folder || 'Your chats'}</h2><small>{visible.length} {visible.length === 1 ? 'chat' : 'chats'}</small></div>
        <div>{visible.map(chat => <div className="project-line" key={chat.title}><span>{chat.title}</span><button className="icon" aria-label={'Move ' + chat.title} aria-expanded={moving === chat.title} onClick={() => setMoving(moving === chat.title ? null : chat.title)}><MoreHorizontal size={18}/></button></div>)}{!visible.length && <p className="muted">No chats here yet</p>}</div>
        {moving && <div className="wash stack"><h3>Move “{moving}”</h3>{projects.filter(p => p !== folder).map(p => <button key={p} className="item" onClick={() => move(p)}>{p}<Folder size={15}/></button>)}{folder && <button className="item" onClick={() => move('')}>Remove from project<ArrowLeft size={15}/></button>}</div>}
      </div></div>
  </Workspace>
}

const batchJobs = [
  { id: 'batch_7c08', file: 'tile-labels.jsonl', status: 'In progress', total: 80, completed: 52, failed: 2 },
  { id: 'batch_6e14', file: 'walk-captions.jsonl', status: 'Completed', total: 48, completed: 48, failed: 0 },
  { id: 'batch_5b37', file: 'print-tags.jsonl', status: 'Cancelled', total: 32, completed: 11, failed: 1 },
]

export function OpenAIBatches() {
  const [filter, setFilter] = useState('All statuses')
  const [expanded, setExpanded] = useState<string | null>(batchJobs[0].id)
  const visible = batchJobs.filter(job => filter === 'All statuses' || job.status === filter)
  return <Workspace name="Batch job monitor" css={`
    .oa-work .batch-row{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;justify-content:stretch;text-align:left;padding:12px 0}.oa-work .batch-row b,.oa-work .batch-row small{display:block}.oa-work .job-state{font-size:12px;background:var(--soft);padding:3px 8px;border-radius:12px}.oa-work .job-state[data-state=Completed]{color:var(--green)}.oa-work .batch-meter{height:7px;display:flex;background:var(--line);border-radius:6px;overflow:hidden}.oa-work .batch-meter span:first-child{background:var(--green)}.oa-work .batch-meter span+span{background:light-dark(#bd643b,#e49063)}.oa-work .batch-stats{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.oa-work .batch-stats b{display:block;font-size:20px;font-variant-numeric:tabular-nums}
  `}>
    <div className="pad stack"><small>Platform / Dashboard</small><div className="row between"><h2>Batches</h2><select aria-label="Filter batches by status" value={filter} onChange={e => { setFilter(e.target.value); setExpanded(null) }}>{['All statuses', ...batchJobs.map(job => job.status)].map(s => <option key={s}>{s}</option>)}</select></div>
      <div>{visible.map(job => <div key={job.id} className="rule"><button className="batch-row" aria-expanded={expanded === job.id} onClick={() => setExpanded(expanded === job.id ? null : job.id)}><span><b>{job.file}</b><small>{job.id}</small></span><span className="job-state" data-state={job.status}>{job.status}</span></button>
        {expanded === job.id && <div className="wash stack"><div className="row between"><code>/v1/responses</code><small>24h window</small></div><div className="batch-meter" aria-hidden="true"><span style={{ width: job.completed / job.total * 100 + '%' }}/><span style={{ width: job.failed / job.total * 100 + '%' }}/></div>
          <div className="batch-stats">{[[job.completed, 'Completed'], [job.failed, 'Failed'], [job.total - job.completed - job.failed, job.status === 'Cancelled' ? 'Unprocessed' : 'Pending']].map(([n, label]) => <div key={label}><b>{n}</b><small>{label}</small></div>)}</div><small>{job.total} requests in input file</small></div>}</div>)}</div>
    </div>
  </Workspace>
}

const fieldTypes = ['string', 'integer', 'boolean'] as const
type SchemaType = typeof fieldTypes[number]

function checkSample(sample: string, field: string, type: SchemaType) {
  let value
  try { value = JSON.parse(sample) } catch { return 'Enter valid JSON.' }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'Expected a JSON object.'
  if (!Object.hasOwn(value, field)) return 'Missing required property: ' + field
  const extra = Object.keys(value).find(key => key !== field)
  if (extra !== undefined) return 'Unexpected property: ' + extra
  if (type === 'integer' ? !Number.isInteger(value[field]) : typeof value[field] !== type) return field + ' must be ' + type + '.'
  return 'Matches schema'
}

export function OpenAIStructuredOutput() {
  const [field, setField] = useState('stops')
  const [type, setType] = useState<SchemaType>('integer')
  const [sample, setSample] = useState('{ "stops": 3 }')
  const [view, setView] = useState('Test output')
  const property = field.trim()
  const format = { type: 'json_schema', name: 'walk', strict: true, schema: { type: 'object', properties: { [property]: { type } }, required: [property], additionalProperties: false } }
  const status = property ? checkSample(sample, property, type) : 'Enter a property name.'
  return <Workspace name="Structured output schema" css={`
    .oa-work .schema-fields{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:8px}.oa-work .format-kind{color:var(--green);background:var(--soft);border-radius:7px;padding:3px 7px}.oa-work .code-input{font:14px/1.6 ui-monospace,monospace;background:var(--soft)}.oa-work .schema-switch{border-bottom:1px solid var(--line)}.oa-work .schema-switch button{border-radius:0;border-bottom:2px solid transparent}.oa-work .schema-switch [aria-pressed=true]{border-bottom-color:var(--ink);font-weight:600}
  `}>
    <div className="pad stack"><header className="row between"><h2>Response format</h2><code className="format-kind">json_schema</code></header>
      <div className="schema-fields"><label className="field">Required property<input value={field} onChange={e => setField(e.target.value)}/></label><label className="field">Type<select value={type} onChange={e => setType(e.target.value as SchemaType)}>{fieldTypes.map(t => <option key={t}>{t}</option>)}</select></label></div>
      <nav className="row schema-switch" aria-label="Schema inspector">{['Test output', 'Schema JSON'].map(v => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}</nav>
      {view === 'Test output' ? <><textarea rows={3} className="code-input" aria-label="Sample JSON output" value={sample} onChange={e => setSample(e.target.value)}/><div role="status" className="row">{status === 'Matches schema' ? <Check size={16} color="var(--green)"/> : <FileJson2 size={16}/>} {status}</div></> : property ? <pre className="wash">{JSON.stringify(format, null, 2)}</pre> : <p>{status}</p>}
    </div>
  </Workspace>
}

const printSales = [
  { month: 'Jan', units: 18 }, { month: 'Feb', units: 24 }, { month: 'Mar', units: 35 },
  { month: 'Apr', units: 31 }, { month: 'May', units: 48 }, { month: 'Jun', units: 42 },
]

export function OpenAIDataAnalysis() {
  const [table, setTable] = useState(false)
  const [selected, setSelected] = useState(4)
  const point = printSales[selected]
  const max = Math.ceil(Math.max(...printSales.map(m => m.units)) / 10) * 10
  return <Workspace name="Data analysis chart" css={`
    .oa-work .plot-area{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px}.oa-work .plot-scale{display:flex;height:150px;flex-direction:column;justify-content:space-between;font:11px/1 ui-monospace,monospace;color:var(--sub)}.oa-work .plot-bars{height:150px;display:flex;gap:6px;border-bottom:1px solid var(--line);background:repeating-linear-gradient(to top,transparent 0 calc(50% - 1px),var(--line) calc(50% - 1px) 50%)}.oa-work .plot-bars button{min-width:0;flex:1;align-items:flex-end;height:100%;padding:0 3%;border-radius:0}.oa-work .plot-bars i{display:block;width:100%;background:light-dark(#95b9e5,#527aaa);border-radius:3px 3px 0 0}.oa-work .plot-bars button[aria-pressed=true] i{background:light-dark(#3973b7,#a8ccf5)}.oa-work .plot-labels{grid-column:2;display:flex;text-align:center}.oa-work .plot-labels small{flex:1}.oa-work .data-table{width:100%;border-collapse:collapse;text-align:left}.oa-work .data-table td,.oa-work .data-table th{padding:5px;border-bottom:1px solid var(--line)}.oa-work .data-table tr[data-selected=true]{background:var(--soft)}.oa-work .data-table button{width:100%;justify-content:flex-start}
  `}>
    <div className="pad stack"><header className="row between"><small className="row"><FileText size={15}/>print-sales.csv</small><button className="outline" onClick={() => setTable(!table)}>{table ? <ChartColumn size={15}/> : <Table2 size={15}/>}View as {table ? 'chart' : 'table'}</button></header><h2>Monthly print sales</h2>
      {table ? <table className="data-table"><thead><tr><th>Month</th><th>Prints sold</th></tr></thead><tbody>{printSales.map((m, i) => <tr data-selected={i === selected} key={m.month}><td><button aria-label={'Select ' + m.month} aria-pressed={i === selected} onClick={() => setSelected(i)}>{m.month}</button></td><td>{m.units}</td></tr>)}</tbody></table>
        : <figure className="plot-area" aria-label="Prints sold by month"><div className="plot-scale" aria-hidden="true">{[max, max / 2, 0].map(n => <span key={n}>{n}</span>)}</div>
          <div className="plot-bars">{printSales.map((m, i) => <button key={m.month} aria-label={m.month + ', ' + m.units + ' prints'} aria-pressed={i === selected} onFocus={() => setSelected(i)} onClick={() => setSelected(i)}><i style={{ height: m.units / max * 100 + '%' }}/></button>)}</div>
          <div className="plot-labels">{printSales.map(m => <small key={m.month}>{m.month}</small>)}</div></figure>}
      <div className="row between wash" role="status"><strong>{point.month}</strong><span>{point.units} prints sold</span></div>
    </div>
  </Workspace>
}
