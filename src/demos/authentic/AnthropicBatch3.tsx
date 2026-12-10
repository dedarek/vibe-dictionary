import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Archive, ArrowLeft, ArrowRight, BookOpen, CalendarClock, Check, ChevronLeft, ChevronRight, Copy, FileText, FolderClosed, MoreHorizontal, Palette, Pause, Pencil, Play, Presentation, SlidersHorizontal, SquareTerminal, X } from 'lucide-react'
import { ClaudeCase, ClaudeMark } from './ClaudeCase'

const atelierStyles = `
.a132 {min-width:0}
.a132 .mast {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;border-bottom:1px solid var(--line);font-weight:600}
.a132 .mast svg {color:var(--clay)}
.a132 .mast .cl-mark {width:22px;height:22px;color:#d97757}
.a132 .body {padding:clamp(15px,4cqi,26px);display:grid;gap:14px;min-width:0}
.a132 label {display:grid;gap:5px;font-size:13px;font-weight:600}
.a132 .chooser {display:flex;gap:5px;flex-wrap:wrap}
.a132 .list {display:grid;gap:4px}
.a132 .list .cl-choice {justify-content:space-between}
.a132 .sheet {display:grid;align-content:center;gap:12px;padding:clamp(16px,5cqi,34px);border-radius:5px;background:#f5efdc;color:#263d36}
.a132 .sheet button {color:inherit;border:1px dashed transparent;text-align:left;background:transparent;justify-self:start}
.a132 .sheet button[aria-pressed=true] {border-color:currentColor;outline-offset:3px}
.a132 .swatch {border:2px solid var(--card);outline:1px solid var(--line);width:32px;height:32px;border-radius:50%}
.a132 .swatch[aria-pressed=true] {outline:2px solid var(--ink)}
.a132 .slide {display:grid;grid-template-columns:minmax(0,1fr) minmax(50px,.45fr);gap:12px;align-items:end;min-height:158px;padding:clamp(16px,5cqi,36px);border-radius:5px}
.a132 .slide h3 {font:normal clamp(25px,7cqi,45px)/1.05 var(--serif);margin:8px 0}
.a132 .slide svg {width:100%;height:auto}
.a132 .strip {display:flex;gap:6px}
.a132 .thumb {width:48px;height:32px;border:2px solid transparent;border-radius:4px;font:600 13px ui-monospace,monospace}
.a132 .thumb[aria-pressed=true] {outline:2px solid var(--clay);outline-offset:1px}
.a132 ins,.a132 del {padding:1px 4px}
.a132 ins {background:light-dark(#dfecda,#314636);text-decoration:none}
.a132 del {background:light-dark(#f3ded9,#563b35)}
.a132 .palette {display:flex;min-height:110px;border-radius:8px;overflow:hidden}
.a132 .palette span {flex:1;display:flex;align-items:flex-end;padding:6px;color:#fff;background-blend-mode:multiply}
.a132 .palette code {color:#252520;background:#faf9f5eb;padding:2px 4px;border-radius:3px;font-size:10px}
.a132 .folder {border-top:1px solid var(--line);padding:12px 0;display:grid;gap:8px}
.a132 .clock {font:normal clamp(30px,8cqi,48px)/1 var(--serif);font-variant-numeric:tabular-nums}
.a132 .term {font:13px/1.6 ui-monospace,Menlo,monospace;background:light-dark(#f6f5ef,#21211f)}
.a132 .term h2 {font:600 16px/1.3 ui-monospace,Menlo,monospace;letter-spacing:normal}
.a132 .term .cl-button {font:inherit}
.a132 .sample {border-radius:6px;padding:12px;white-space:pre-wrap}
.a132 .heat {display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;grid-auto-columns:1fr;gap:2px}
.a132 .heat i {height:9px;background:var(--inset);border-radius:2px}
.a132 .counts {display:flex;flex-wrap:wrap;gap:8px 26px}
.a132 .counts strong {display:block;font-size:21px;font-variant-numeric:tabular-nums}
@container(max-width:320px){.a132 .palette code{font-size:9px;padding:1px}.a132 .mast{padding:10px 12px}}
`

function Surface({ title, product, terminal, children }: { title: string; product: string; terminal?: boolean; children: ReactNode }) {
  return <ClaudeCase label={title}><style href="claude-atelier" precedence="study-family">{atelierStyles}</style>
    <div className="a132"><header className="mast"><span className="cl-row">{terminal ? <SquareTerminal size={19} /> : <ClaudeMark />}{product}</span>
      {terminal && <code>{title}</code>}</header><div className={'body' + (terminal ? ' term' : '')}>{children}</div></div>
  </ClaudeCase>
}

const inks = [{ name: 'Pine', hex: '#264839' }, { name: 'Brick', hex: '#803e31' }, { name: 'Indigo', hex: '#3b426d' }]
export function DesignProperties() {
  const [layers, setLayers] = useState([{ name: 'Title', text: 'The fern room', ink: 0 }, { name: 'Caption', text: 'Glasshouse studies · Plate IV', ink: 1 }])
  const [selected, setSelected] = useState(0)
  const [panel, setPanel] = useState(true)
  const layer = layers[selected]
  function update(patch: Partial<typeof layer>) {
    setLayers(layers.map((item, i) => i === selected ? { ...item, ...patch } : item))
  }
  return <Surface title="Design layer properties" product="Claude Design">
    <header className="cl-row cl-between"><h2>Exhibition card</h2><button className="cl-icon" aria-label="Properties" aria-expanded={panel} onClick={() => setPanel(!panel)}><SlidersHorizontal size={16} /></button></header>
    <div className="sheet"><span aria-hidden="true" style={{ borderTop: '4px double', width: 40 }} />
      {layers.map((item, i) => <button key={item.name} aria-label={'Select '+item.name} aria-pressed={selected === i} onClick={() => setSelected(i)}
        style={{ color: inks[item.ink].hex, padding: '2px 4px', font: i === 0 ? 'italic 32px/1.2 Georgia,serif' : '13px/1.5 ui-monospace,monospace' }}>{item.text || item.name}</button>)}</div>
    {panel && <div className="cl-stack"><label>{layer.name}<input className="cl-field" value={layer.text} onChange={e => update({ text: e.target.value })} /></label>
      <div className="cl-row" role="group" aria-label="Text color">{inks.map((ink, i) => <button className="swatch" key={ink.name} title={ink.name} aria-label={ink.name} aria-pressed={layer.ink === i}
        style={{ background: ink.hex }} onClick={() => update({ ink: i })} />)}<code>{inks[layer.ink].hex}</code></div></div>}
  </Surface>
}

const slides = [
  { title: 'Under glass', text: 'A walk through three climates', ink: '#f8f2e3', paper: '#284738', shape: 'M8 76 Q8 20 45 9 Q82 20 82 76 Z M45 9 V76 M8 52 H82' },
  { title: 'The dry house', text: 'Water stays in the stem.', ink: '#512c20', paper: '#e6b99c', shape: 'M37 76 V51 Q17 52 17 34 V26 H26 V34 Q26 42 37 41 V18 Q44 4 51 18 V45 Q66 46 66 32 V24 H75 V33 Q75 56 51 56 V76 Z' },
  { title: 'The fern room', text: 'Shade holds the moisture.', ink: '#283b3d', paper: '#c9d7cd', shape: 'M23 78 Q44 37 67 9 M31 63 Q14 62 12 46 Q25 46 33 57 M42 46 Q25 44 24 29 Q38 29 44 41 M47 39 Q64 44 74 26 Q61 26 50 33 M37 56 Q57 61 66 43 Q51 43 40 50' },
]
export function SlidePresenter() {
  const [page, setPage] = useState(0)
  const [presenting, setPresenting] = useState(false)
  const presentButton = useRef<HTMLButtonElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const slide = slides[page]
  const entered = useRef(false)
  useLayoutEffect(() => {
    if (presenting) stage.current?.focus()
    else if (entered.current) presentButton.current?.focus()
    entered.current = presenting
  }, [presenting])
  function move(delta: number) { setPage(i => Math.max(0, Math.min(slides.length - 1, i + delta))) }
  return <Surface title="Claude Slides presentation" product="Claude Slides"><div ref={stage} tabIndex={-1} className="cl-stack" onKeyDown={e => {
    if (!presenting) return
    if (e.key === 'Escape') setPresenting(false)
    else if (e.key === 'ArrowRight' || (e.key === ' ' && e.target === e.currentTarget)) move(1)
    else if (e.key === 'ArrowLeft') move(-1)
    else return
    e.preventDefault()
  }}>
    <header className="cl-row cl-between"><strong>Glasshouse field guide</strong>{presenting
      ? <button className="cl-button" onClick={() => setPresenting(false)}><X size={14} />End presentation</button>
      : <button ref={presentButton} className="cl-button" onClick={() => setPresenting(true)}><Presentation size={15} />Present</button>}</header>
    <article className="slide" aria-live="polite" style={{ background: slide.paper, color: slide.ink }}><div><small>BOTANICAL COLLECTION · 0{page+1}</small><h3>{slide.title}</h3><p>{slide.text}</p></div>
      <svg viewBox="0 0 90 90" aria-hidden="true"><path d={slide.shape} fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></article>
    {presenting ? <div className="cl-row cl-between"><button className="cl-icon" aria-label="Previous slide" disabled={!page} onClick={() => move(-1)}><ChevronLeft size={16} /></button>
      <span>{page+1} / {slides.length}</span><button className="cl-icon" aria-label="Next slide" disabled={page === slides.length-1} onClick={() => move(1)}><ChevronRight size={16} /></button></div>
      : <div className="strip" aria-label="Slides">{slides.map((s, i) => <button className="thumb" key={s.title} style={{ background:s.paper, color:s.ink }}
        aria-label={'Slide '+(i+1)+', '+s.title} aria-pressed={page===i} onClick={() => setPage(i)}>{i+1}</button>)}</div>}
  </div></Surface>
}

const edits = [
  { before: 'Visitors are requested to enter through the east door.', after: 'Enter through the east door.' },
  { before: 'The misting system is operational every day at noon.', after: 'The misters run daily at noon.' },
]
export function WritingSuggestions() {
  const [decisions, setDecisions] = useState<('accept'|'reject')[]>([])
  const edit = edits[decisions.length]
  return <Surface title="Claude suggested edits in Google Docs" product="Claude for Google Docs">
    <div className="cl-row cl-muted"><FileText size={15} />Visitor notes</div>
    <article className="cl-surface cl-pad cl-stack"><h2>Before your visit</h2><p className="cl-reading">{edits.map((item,i) => decisions[i]==='accept' ? item.after : item.before).join(' ')}</p></article>
    {edit ? <div className="cl-stack"><strong>Suggested edit {decisions.length+1} of {edits.length}</strong>
      <p><del>{edit.before}</del></p><p><ins>{edit.after}</ins></p><div className="cl-row">
        <button className="cl-button cl-primary" onClick={() => setDecisions([...decisions,'accept'])}><Check size={14} />Accept</button>
        <button className="cl-button" onClick={() => setDecisions([...decisions,'reject'])}><X size={14} />Reject</button></div></div>
      : <p role="status" className="cl-row"><Check size={16} />All edits reviewed</p>}
    {decisions.length>0 && <div><button className="cl-button" onClick={() => setDecisions(decisions.slice(0,-1))}>Undo last decision</button></div>}
  </Surface>
}

const originalPalette = ['#273f35','#638470','#b1bfa3','#d9c6a5']
export function ArtifactDuplicate() {
  const [copy, setCopy] = useState<string[] | null>(null)
  const [mine, setMine] = useState(false)
  const [pick, setPick] = useState(0)
  const palette = mine && copy ? copy : originalPalette
  return <Surface title="Duplicate a shared artifact" product="Claude Artifacts">
    <div className="cl-row cl-between"><h2>Glasshouse palette</h2><Palette size={19} /></div>
    <p className="cl-muted">{mine ? 'Private · Your copy' : 'Shared by Rowan Hale'}</p>
    <div className="palette">{palette.map((color,i) => <span key={i} style={{background:color}}><code>{color.toUpperCase()}</code></span>)}</div>
    {mine && <div className="cl-row"><select className="cl-select" aria-label="Color to edit" value={pick} onChange={e=>setPick(Number(e.target.value))}>
      {['Canopy','Leaf','Sage','Sand'].map((name,i)=><option key={name} value={i}>{name}</option>)}</select>
      <input type="color" aria-label="Swatch color" value={palette[pick]} onChange={e=>setCopy(palette.map((v,i)=>i===pick?e.target.value:v))} /></div>}
    <div><button className="cl-button" onClick={()=>{ if (!copy) setCopy([...originalPalette]); setMine(!mine) }}>
      {mine ? <ArrowLeft size={14}/> : <Copy size={14}/>}{mine ? 'View original' : copy ? 'Open your copy' : 'Duplicate'}</button></div>
  </Surface>
}

const initialTopics = [
  { name:'Writing preferences', text:'Use common plant names first. Keep exhibition labels under forty words.' },
  { name:'Current work', text:'I curate the winter glasshouse exhibition and edit its printed field guide.' },
  { name:'Working hours', text:'I review print proofs on Thursday mornings.' },
]
export function MemoryTopics() {
  const [topics,setTopics]=useState(initialTopics)
  const [selected,setSelected]=useState<number|null>(null)
  const [draft,setDraft]=useState<string|null>(null)
  const topic=selected===null?null:topics[selected]
  return <Surface title="Claude memory topics" product="Your Claude">
    {topic ? <><div><button className="cl-button" onClick={()=>{setDraft(null);setSelected(null)}}><ArrowLeft size={14}/>Topics</button></div>
      <h2>{topic.name}</h2>{draft===null ? <><p className="cl-reading">{topic.text}</p><div><button className="cl-button" onClick={()=>setDraft(topic.text)}><Pencil size={14}/>Edit topic</button></div></>
        : <><label>Memory<textarea className="cl-field" rows={3} value={draft} onChange={e=>setDraft(e.target.value)}/></label><div className="cl-row">
          <button className="cl-button cl-primary" disabled={!draft.trim()} onClick={()=>{setTopics(topics.map((t,i)=>i===selected?{...t,text:draft.trim()}:t));setDraft(null)}}>Save changes</button>
          <button className="cl-button" onClick={()=>setDraft(null)}>Cancel</button></div></>}</>
      : <><h2>Your memory</h2><strong>Topics</strong><div className="list">{topics.map((t,i)=><button className="cl-choice" key={t.name} onClick={()=>setSelected(i)}>
        <span className="cl-row"><BookOpen size={16}/>{t.name}</span><ChevronRight size={15}/></button>)}</div></>}
  </Surface>
}

const projectNames=['Winter glasshouse','Seed exchange','Autumn exhibition']
export function ProjectArchive() {
  const [archived,setArchived]=useState([false,false,true])
  const [tab,setTab]=useState(false)
  const [menu,setMenu]=useState<number|null>(null)
  const [confirm,setConfirm]=useState<number|null>(null)
  function move(i:number) {setArchived(archived.map((a,n)=>n===i?!a:a));setConfirm(null);setMenu(null)}
  return <Surface title="Claude project archive" product="Claude Projects"><h2>Projects</h2>
    <div className="chooser">{['Active','Archived'].map((name,i)=><button className="cl-button" key={name} aria-pressed={tab===Boolean(i)}
      onClick={()=>{setTab(Boolean(i));setMenu(null);setConfirm(null)}}>{name}</button>)}</div>
    <div>{projectNames.map((name,i)=>archived[i]===tab && <article className="folder" key={name}>
      <div className="cl-row cl-between"><strong className="cl-row"><FolderClosed size={18}/>{name}</strong>
        <button className="cl-icon" aria-label={'Options for '+name} aria-expanded={menu===i} onClick={()=>{setMenu(menu===i?null:i);setConfirm(null)}}><MoreHorizontal size={17}/></button></div>
      <p className="cl-muted">{[6,3,8][i]} chats · {[4,2,5][i]} knowledge files</p>
      {menu===i && confirm===null && <div><button className="cl-button" onClick={()=>{if(tab) move(i); else setConfirm(i)}}><Archive size={14}/>{tab?'Unarchive':'Archive project'}</button></div>}
      {confirm===i && <div className="cl-surface cl-pad cl-stack"><strong>Archive {name}?</strong><p>Members keep access to its chats and files.</p><div className="cl-row">
        <button className="cl-button cl-primary" onClick={()=>move(i)}>Archive</button><button className="cl-button" onClick={()=>{setConfirm(null);setMenu(null)}}>Cancel</button></div></div>}
    </article>)}{!archived.includes(tab) && <p className="cl-muted">No {tab?'archived':'active'} projects.</p>}</div>
  </Surface>
}

const firstTask = { name:'Morning greenhouse brief', prompt:'Summarize new observations from the greenhouse notebook.', cadence:'Weekdays', time:'08:30' }
export function CoworkSchedule() {
  const [task,setTask]=useState(firstTask)
  const [draft,setDraft]=useState<typeof firstTask|null>(null)
  const [paused,setPaused]=useState(false)
  return <Surface title="Cowork scheduled task" product="Claude Cowork">
    <div className="cl-row cl-muted"><CalendarClock size={16}/>Scheduled tasks</div>
    {draft ? <form className="cl-stack" onSubmit={e=>{e.preventDefault();if(draft.name.trim() && draft.prompt.trim()){setTask({...draft,name:draft.name.trim(),prompt:draft.prompt.trim()});if(draft.cadence==='Manually')setPaused(false);setDraft(null)}}}>
      <h2>Edit scheduled task</h2><label>Task name<input className="cl-field" required value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></label>
      <label>Instructions<textarea rows={2} className="cl-field" required value={draft.prompt} onChange={e=>setDraft({...draft,prompt:e.target.value})}/></label>
      <div className="cl-row"><label>Frequency<select className="cl-select" value={draft.cadence} onChange={e=>setDraft({...draft,cadence:e.target.value})}>
        {['Daily','Weekdays','Manually'].map(v=><option key={v}>{v}</option>)}</select></label>
        {draft.cadence!=='Manually' && <label>Local time<input className="cl-select" type="time" required value={draft.time} onChange={e=>setDraft({...draft,time:e.target.value})}/></label>}</div>
      <div className="cl-row"><button className="cl-button cl-primary" disabled={!draft.name.trim()||!draft.prompt.trim()}>Save</button><button type="button" className="cl-button" onClick={()=>setDraft(null)}>Cancel</button></div>
    </form> : <><h2>{task.name}</h2><div className="cl-rule cl-stack">
      <p className="clock">{task.cadence==='Manually'?'On demand':task.time}</p>
      <strong>{task.cadence}{paused?' · Paused':''}</strong><p>{task.prompt}</p></div>
      <div className="cl-row"><button className="cl-button" onClick={()=>setDraft({...task})}><Pencil size={14}/>Edit task</button>
        {task.cadence!=='Manually' && <button className="cl-button" onClick={()=>setPaused(!paused)}>{paused?<Play size={14}/>:<Pause size={14}/>} {paused?'Resume':'Pause'}</button>}</div></>}
  </Surface>
}

const themes = [
  {name:'Auto',paper:'var(--card)',ink:'var(--ink)',minus:'light-dark(#f0d5cf,#663b33)',plus:'light-dark(#d4e7ce,#34553c)'},
  {name:'Light mode',paper:'#faf9f5',ink:'#252523',minus:'#efd3cd',plus:'#d4e6ce'},
  {name:'Dark mode',paper:'#22221f',ink:'#f3f2eb',minus:'#653a34',plus:'#344f39'},
  {name:'Dark mode (colorblind-friendly)',paper:'#202126',ink:'#f4f1eb',minus:'#664526',plus:'#294d6c'},
]
export function TerminalTheme() {
  const group = useId()
  const [active,setActive]=useState(0)
  const [preview,setPreview]=useState(0)
  const theme=themes[preview]
  return <Surface title="/theme" product="Claude Code" terminal><h2>Choose a theme</h2>
    <div role="radiogroup" aria-label="Theme preview" className="list">{themes.map((item,i)=><label key={item.name} style={{display:'flex',alignItems:'center',gap:9,fontWeight:'normal'}}>
      <input type="radio" checked={i===preview} name={group} onChange={()=>setPreview(i)} onKeyDown={e=>{
        if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key))return
        e.preventDefault()
        const next=(i+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1)+themes.length)%themes.length
        setPreview(next)
        e.currentTarget.closest('[role="radiogroup"]')?.querySelectorAll('input')[next].focus()
      }}/>{item.name}{i===active && <Check size={14} aria-label="Applied"/>}</label>)}</div>
    <div className="sample" style={{background:theme.paper,color:theme.ink}}><div>labels.ts</div>
      <div style={{background:theme.minus}}>− const ink = 'black'</div><div style={{background:theme.plus}}>+ const ink = 'pine'</div></div>
    <div className="cl-row cl-between"><span role="status">Current: {themes[active].name}</span><button className="cl-button" disabled={preview===active} onClick={()=>setActive(preview)}>Apply theme</button></div>
  </Surface>
}

const sideQuestions=[
  {question:'Which file holds the labels?',answer:'The labels are in src/labels.ts.'},
  {question:'How many rooms are listed?',answer:'Three rooms: Palm, Fern and Desert.'},
]
export function SideQuestion() {
  const [choice,setChoice]=useState(0)
  const [history,setHistory]=useState<number[]>([])
  const [cursor,setCursor]=useState<number|null>(null)
  const answer=cursor===null?null:sideQuestions[history[cursor]]
  function close() { setCursor(null) }
  return <Surface title="/btw" product="Claude Code" terminal>
    <div className="cl-stack"><strong>› Review the glasshouse labels</strong><div className="cl-doc cl-code">Read src/labels.ts<br/>rooms = ["Palm", "Fern", "Desert"]</div></div>
    {answer && cursor!==null ? <section className="cl-surface cl-pad cl-stack" aria-label="Side question answer" onKeyDown={e=>{
      if(e.key==='Escape'){e.preventDefault();close()}
      else if(e.key==='[')setCursor(Math.max(0,cursor-1))
      else if(e.key===']')setCursor(Math.min(history.length-1,cursor+1))
    }}><div className="cl-row cl-between"><strong>/btw</strong><button autoFocus className="cl-icon" aria-label="Dismiss side question" onClick={close}><X size={15}/></button></div>
      <div aria-live="polite"><p className="cl-muted">{answer.question}</p><p>{answer.answer}</p></div>
      <div className="cl-row"><button className="cl-icon" aria-label="Earlier answer" disabled={!cursor} onClick={()=>setCursor(cursor-1)}><ChevronLeft size={14}/></button>
        {cursor+1} / {history.length}<button className="cl-icon" aria-label="Later answer" disabled={cursor===history.length-1} onClick={()=>setCursor(cursor+1)}><ChevronRight size={14}/></button></div></section>
    : <div className="cl-stack cl-rule"><label>Side question<select className="cl-field" value={choice} onChange={e=>setChoice(Number(e.target.value))}>
      {sideQuestions.map((q,i)=><option key={q.question} value={i}>{q.question}</option>)}</select></label><div className="cl-row">
      <button autoFocus={history.length > 0} className="cl-button" onClick={()=>{setHistory([...history,choice]);setCursor(history.length)}}>/btw <ArrowRight size={13}/></button>
      {history.length>0 && <button className="cl-button" onClick={()=>setCursor(history.length-1)}>Last answer</button>}</div></div>}
  </Surface>
}

// One local activity record per day, oldest first. Both views aggregate the same records.
const activityEnd = Date.UTC(2026, 10, 29)
const dayLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const activity = Array.from({length:364},(_,i)=>{
  const sessions=[0,2,1,4,3,1,0,2,0,5,1][(i*3+Math.floor(i/7))%11]
  return {date: dayLabel.format(activityEnd - (363-i)*86400000), sessions, messages:sessions*(4+(i%9))}
})
export function ActivityStats() {
  const [days,setDays]=useState(364)
  const [metric,setMetric]=useState<'sessions'|'messages'>('sessions')
  const rows=activity.slice(-days)
  const total=rows.reduce((sum,r)=>sum+r[metric],0)
  const max=Math.max(...rows.map(r=>r[metric]))
  return <Surface title="/stats" product="Claude Code" terminal><header className="cl-row cl-between"><h2>Activity</h2><select className="cl-select" aria-label="Activity period" value={days} onChange={e=>setDays(Number(e.target.value))}>
    <option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={364}>All time</option></select></header>
    <div className="chooser">{(['sessions','messages'] as const).map(m=><button className="cl-button" aria-pressed={metric===m} key={m} onClick={()=>setMetric(m)}>{m==='sessions'?'Sessions':'Messages'}</button>)}</div>
    <div className="cl-muted">{rows[0].date} – {rows[rows.length-1].date}</div>
    <div className="heat" aria-label={'Daily '+metric+' over '+days+' days'} role="img" style={{gridTemplateColumns:'repeat('+Math.ceil(days/7)+', minmax(0, 12px))'}}>
      {Array.from({length:(7-days%7)%7},(_,i)=><i key={'empty'+i} style={{visibility:'hidden'}}/>)}
      {rows.map((r,i)=><i key={i} title={r.date+': '+r[metric]+' '+metric}
        style={{background:r[metric]?'color-mix(in srgb, var(--clay) '+Math.round(24+76*r[metric]/max)+'%, var(--inset))':undefined}}/>)}</div>
    <div className="counts" aria-live="polite"><div><strong>{total}</strong>{metric}</div><div><strong>{rows.filter(r=>r.sessions>0).length}</strong>active days</div></div>
  </Surface>
}
