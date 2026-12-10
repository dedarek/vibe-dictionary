import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Activity, BarChart3, BookOpen, Box, Building2, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronRight, Circle, CircleDot, FileClock, Flag,
  LayoutGrid, MessageSquare, Network, Plus, Repeat2, RotateCcw, Ruler, Send, Tag,
  TriangleAlert, X,
} from 'lucide-react'

const styles = `
.lxa {color-scheme:light;--bg:light-dark(#fff,#19191b);--sub:light-dark(#f7f7f8,#222225);--ink:light-dark(#232429,#ededf0);--muted:light-dark(#686972,#a9a9b2);--line:light-dark(#e3e3e7,#37373d);--accent:light-dark(#525eb8,#a5acff);--tint:light-dark(#efeffc,#303049);--warm:light-dark(#966213,#e4b660);--ok:light-dark(#327b54,#83cba2);color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:9px;box-shadow:0 1px 3px #1111;width:100%;min-width:0;container-type:inline-size;font:13px/1.48 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;letter-spacing:-.012em}
.dark .lxa,[data-theme=dark] .lxa{color-scheme:dark}
.lxa,.lxa *{box-sizing:border-box}
.lxa :where(h2,h3,h4,p,blockquote,ul){margin:0}
.lxa :where(h2,h3,h4){font-weight:615;letter-spacing:-.025em}
.lxa h2{font-size:14px}.lxa h3{font-size:19px;line-height:1.25}.lxa h4{font-size:13px}
.lxa svg{flex:none;vertical-align:middle}
.lxa :where(button,input,select,textarea){font:inherit;color:inherit}
.lxa :where(button,select,summary){cursor:pointer}
.lxa :where(button,select,input,textarea){background:var(--bg);border:1px solid var(--line);border-radius:5px;padding:5px 8px;max-width:100%;min-width:0}
.lxa button{display:inline-flex;align-items:center;justify-content:center;gap:6px;text-align:left}
.lxa button:hover:not(:disabled),.lxa summary:hover{background:var(--sub)}
.lxa :where(button[aria-pressed=true],button[aria-current=true]){background:var(--tint);color:var(--accent);border-color:var(--accent)}
.lxa button:disabled{opacity:.48;cursor:default}
.lxa .primary,.lxa .primary:hover:not(:disabled){background:#5e6ad2;border-color:#5561c4;color:white;font-weight:550}
.lxa :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.lxa textarea{resize:vertical;min-height:54px;width:100%}
.lxa .row,.lxa .between,.lxa header,.lxa .credit,.lxa .tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0}
.lxa .between{justify-content:space-between}
.lxa header{padding:10px 14px;border-bottom:1px solid var(--line);gap:6px}
.lxa header>svg:first-child{color:var(--accent)}.lxa header>span,.lxa small,.lxa .credit,.lxa .muted{color:var(--muted)}
.lxa small,.lxa header>span,.lxa .credit{font-size:12px}
.lxa .body{padding:clamp(12px,3.5cqi,22px);display:grid;gap:15px;min-width:0;overflow-wrap:anywhere}
.lxa .stack,.lxa .list,.lxa label{display:grid;gap:7px;min-width:0}
.lxa .list{gap:0}
.lxa .list>*+*{border-top:1px solid var(--line)}
.lxa .item{padding:9px 0}
.lxa .grow{flex:1 1 100px;min-width:0}
.lxa label{color:var(--muted);font-size:12px;font-weight:520}
.lxa label :where(input,select,textarea){color:var(--ink);font-size:13px}
.lxa .id,.lxa time,.lxa output{font-variant-numeric:tabular-nums}
.lxa .id{font-size:11px;color:var(--muted);letter-spacing:.02em}
.lxa .panel,.lxa .note{padding:11px;border:1px solid var(--line);border-radius:6px}
.lxa .note{background:var(--sub)}
.lxa .tools{padding-top:10px;border-top:1px solid var(--line)}
.lxa .chip{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);border-radius:12px;padding:2px 7px;font-size:12px}
.lxa .dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}
.lxa .tabs{display:flex;flex-wrap:wrap;gap:3px;border-bottom:1px solid var(--line)}
.lxa .tabs button{border:0;border-radius:0;border-bottom:2px solid transparent;background:transparent;color:var(--muted)}
.lxa .tabs button[aria-pressed=true]{color:var(--ink);border-bottom-color:var(--accent)}
.lxa .avatar{display:inline-grid;place-items:center;width:23px;height:23px;border-radius:50%;background:var(--tint);color:var(--accent);font-size:10px;font-weight:650}
.lxa .accent{color:var(--accent)}.lxa .amber{color:var(--warm)}.lxa .green{color:var(--ok)}
.lxa .lane{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.lxa .bucket{border:1px dashed var(--line);border-radius:6px;padding:6px;background:var(--sub);min-height:55px}
.lxa .ticket{width:100%;display:grid;justify-content:stretch;gap:3px;padding:8px;box-shadow:0 1px 2px #0001;cursor:grab}
.lxa .ticket+.ticket{margin-top:5px}
.lxa .lane-toggle{padding:4px 0;border:0;font-weight:570}
.lxa .bars{display:flex;gap:12px;border-bottom:1px solid var(--line);padding:0 10px;background:repeating-linear-gradient(to top,transparent 0 26px,var(--line) 26px 27px)}
.lxa .bar{height:108px;flex:1;display:flex;align-items:end;padding:0 8px;border:0;background:transparent}
.lxa .bar>span{width:100%;display:grid;place-items:start center;border-radius:4px 4px 0 0;background:#6873d8;color:white;font-size:12px;font-weight:600}
.lxa .bar[aria-pressed=true]>span{background:#484fa5}
.lxa .quote{border-left:2px solid var(--line);padding-left:10px}
.lxa .thread{border-left:1px solid var(--line);margin-left:10px;padding-left:14px}
.lxa .folio{display:grid;grid-template-columns:minmax(120px,1fr) minmax(0,2fr);gap:16px}
.lxa .version{border:0;justify-content:flex-start;padding:6px;width:100%;border-radius:4px}
.lxa .paper{border-top:3px solid var(--accent);padding-top:13px}
.lxa details>summary{padding:5px 2px;font-weight:550}
@container(max-width:440px){.lxa .folio{grid-template-columns:minmax(0,1fr)}}
@media(pointer:coarse){.lxa :where(button,select,input,summary){min-height:44px}}
`

function Surface({ path, title, icon, children }: { path: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="lxa w-full" aria-label={title}>
    <style href="linear-planning-surfaces" precedence="linear">{styles}</style>
    <header>{icon}<span>{path}</span><ChevronRight size={12}/><h2>{title}</h2></header>
    <div className="body">{children}</div>
  </section>
}

const scaleValues = {
  Fibonacci: ['1', '2', '3', '5', '8', '13', '21'],
  Linear: ['1', '2', '3', '4', '5', '6', '7'],
  Exponential: ['1', '2', '4', '8', '16', '32', '64'],
  'T-Shirt': ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
}

export function TeamEstimates() {
  const [scale, setScale] = useState<keyof typeof scaleValues>('Fibonacci')
  const [extended, setExtended] = useState(false)
  const [rank, setRank] = useState(2)
  const values = scaleValues[scale].slice(0, extended ? 7 : 5)
  return <Surface path="Engineering settings" title="Estimates" icon={<Ruler size={16}/>}>
    <div className="between"><label>Estimate scale<select value={scale} onChange={e => setScale(e.target.value as keyof typeof scaleValues)}>
      {Object.keys(scaleValues).map(s => <option key={s}>{s}</option>)}</select></label>
      <label style={{display:'flex',alignItems:'center'}}><input type="checkbox" checked={extended} onChange={e => {
        setExtended(e.target.checked)
        if (!e.target.checked) setRank(Math.min(rank, 4))
      }}/>Extended scale</label></div>
    <div className="note stack"><span className="id">ENG-247</span><h3>Index archived documents</h3>
      <div className="row" aria-label="Issue estimate">{values.map((value, i) =>
        <button key={value} aria-label={'Estimate '+value} aria-pressed={rank === i} onClick={() => setRank(i)}>{value}</button>)}</div>
    </div>
    <div className="between"><span className="muted">Estimated effort</span><output>{scale === 'T-Shirt' ? scaleValues.Fibonacci[rank] : values[rank]} points</output></div>
  </Surface>
}

function dueDates(first: string, weeks: number) {
  if (!first) return []
  const day = new Date(first + 'T12:00:00Z')
  return [0, 1, 2].map(i => new Intl.DateTimeFormat('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year:'numeric', timeZone:'UTC',
  }).format(day.getTime() + i * weeks * 7 * 86400000))
}

export function RecurringIssue() {
  const [saved, setSaved] = useState({first:'2026-12-14', weeks:1})
  const [draft, setDraft] = useState(saved)
  const [editing, setEditing] = useState(true)
  const schedule = editing ? draft : saved
  return <Surface path="Engineering" title="Recurring issues" icon={<Repeat2 size={16}/>}>
    <div className="stack"><small>Release operations</small><h3>Review the release checklist</h3></div>
    {editing ? <div className="row"><label>First due date<input type="date" value={draft.first} onChange={e => setDraft({...draft,first:e.target.value})}/></label>
      <label>Repeats<select value={draft.weeks} onChange={e => setDraft({...draft,weeks:Number(e.target.value)})}>
        <option value={1}>Every week</option><option value={2}>Every 2 weeks</option><option value={4}>Every 4 weeks</option></select></label></div>
      : <div className="row accent"><Repeat2 size={15}/>{saved.weeks === 1 ? 'Every week' : 'Every '+saved.weeks+' weeks'}</div>}
    <div className="list">{dueDates(schedule.first,schedule.weeks).map((date,i) =>
      <div className="between item" key={date}><span className="credit"><CalendarDays size={14}/>{i === 0 ? 'First due' : 'Following due'}</span><time>{date}</time></div>)}</div>
    <div className="tools">{editing ? <><button className="primary" disabled={!draft.first} onClick={() => {setSaved(draft);setEditing(false)}}>Save schedule</button>
      <button onClick={() => setEditing(false)}>Cancel</button></> :
      <button onClick={() => {setDraft(saved);setEditing(true)}}>Edit schedule</button>}</div>
  </Surface>
}

const groups = [
  {name:'Type', multiple:false, labels:[['Bug','#e06c73'],['Feature','#9b87d3'],['Improvement','#569ac5']]},
  {name:'Platform', multiple:true, labels:[['Web','#6f87d6'],['iOS','#9c82ba'],['Android','#63aa8c']]},
]
export function IssueLabelGroups() {
  const [selected, setSelected] = useState(['Bug','Web'])
  const [open, setOpen] = useState(true)
  function pick(group: typeof groups[number], name: string) {
    if (selected.includes(name)) setSelected(selected.filter(s => s !== name))
    else setSelected([...selected.filter(s => group.multiple || !group.labels.some(([n]) => n === s)), name])
  }
  return <Surface path="ENG-318" title="Issue labels" icon={<Tag size={16}/>}>
    <h3>Restore scroll position on return</h3>
    <div className="row">{groups.flatMap(g => g.labels).filter(([n]) => selected.includes(n)).map(([n,c]) =>
      <span className="chip" key={n}><i className="dot" style={{background:c}}/>{n}</span>)}
      <button aria-expanded={open} onClick={() => setOpen(!open)}><Tag size={13}/>Edit labels</button></div>
    {open && <div className="panel stack">{groups.map(group => <div key={group.name} className="stack">
      <div className="between"><h4>{group.name}</h4><small>{group.multiple ? 'Multi-select' : 'Single-select'}</small></div>
      <div className="row">{group.labels.map(([n,c]) => <button key={n} aria-pressed={selected.includes(n)} onClick={() => pick(group,n)}>
        <i className="dot" style={{background:c}}/>{n}{selected.includes(n) && <Check size={12}/>}</button>)}</div>
    </div>)}</div>}
  </Surface>
}

const boardOwners = ['Mira','Leon']
const boardStates = ['Todo','In progress']
const tickets = [
  {id:'ENG-254',title:'Pin recent searches',owner:'Mira',state:'Todo'},
  {id:'ENG-256',title:'Index note titles',owner:'Mira',state:'In progress'},
  {id:'ENG-260',title:'Tune query ranking',owner:'Leon',state:'Todo'},
]
export function BoardSwimlanes() {
  const [items,setItems] = useState(tickets)
  const [selected,setSelected] = useState('')
  const [folded,setFolded] = useState<string[]>([])
  const boardId = useId()
  const active = items.find(item => item.id === selected)
  function move(id:string, owner:string, state:string) {
    setItems(current => current.map(item => item.id === id ? {...item,owner,state} : item))
    setSelected(id)
  }
  return <Surface path="Search team" title="Issue board" icon={<LayoutGrid size={16}/>}>
    {boardOwners.map(owner => <div className="stack" key={owner}>
      <div><button className="lane-toggle" aria-expanded={!folded.includes(owner)} onClick={() =>
        setFolded(folded.includes(owner) ? folded.filter(n => n !== owner) : [...folded,owner])}>
        {folded.includes(owner) ? <ChevronRight size={13}/> : <ChevronDown size={13}/>}<span className="avatar">{owner[0]}</span>{owner}<small>{items.filter(t => t.owner === owner).length}</small></button></div>
      {!folded.includes(owner) && <div className="lane">{boardStates.map(state =>
        <div className="bucket stack" key={state} aria-label={owner+' · '+state}
          onDragOver={e => e.preventDefault()} onDrop={e => {e.preventDefault()
            const payload = e.dataTransfer.getData('text/plain')
            const ticket = items.find(t => payload === boardId+'/'+t.id)
            if (ticket) move(ticket.id,owner,state)
          }}>
          <span className="credit">{state === 'Todo' ? <Circle size={12}/> : <CircleDot size={12} className="amber"/>}{state}</span>
          <div>{items.filter(t => t.owner === owner && t.state === state).map(t =>
            <button key={t.id} className="ticket" draggable onDragStart={e => e.dataTransfer.setData('text/plain',boardId+'/'+t.id)}
              aria-pressed={selected === t.id} onClick={() => setSelected(t.id)}><span className="id">{t.id}</span>{t.title}</button>)}</div>
        </div>)}</div>}
    </div>)}
    {active && <div className="tools"><span className="id">{active.id}</span>
      <label>Assignee<select value={active.owner} onChange={e => move(active.id,e.target.value,active.state)}>{boardOwners.map(n => <option key={n}>{n}</option>)}</select></label>
      <label>Status<select value={active.state} onChange={e => move(active.id,active.owner,e.target.value)}>{boardStates.map(n => <option key={n}>{n}</option>)}</select></label></div>}
  </Surface>
}

const work = [
  {name:'Sync offline edits',team:'Mobile',type:'Feature',points:8},
  {name:'Fix keyboard inset',team:'Mobile',type:'Bug',points:2},
  {name:'Restore draft focus',team:'Desktop',type:'Bug',points:1},
  {name:'Pin to sidebar',team:'Desktop',type:'Feature',points:3},
  {name:'Repair window bounds',team:'Desktop',type:'Bug',points:2},
  {name:'Coalesce writes',team:'Platform',type:'Improvement',points:5},
]
export function IssueInsights() {
  const [measure,setMeasure] = useState('Issue count')
  const [slice,setSlice] = useState<'team'|'type'>('team')
  const [focus,setFocus] = useState('')
  const chart = [...new Set(work.map(issue => issue[slice]))].map(name => {
    const issues = work.filter(issue => issue[slice] === name)
    return {name,value:measure === 'Effort' ? issues.reduce((sum,i) => sum+i.points,0) : issues.length}
  })
  const peak = Math.max(...chart.map(bar => bar.value))
  return <Surface path="Engineering" title="Insights" icon={<BarChart3 size={16}/>}>
    <div className="row"><label>Measure<select value={measure} onChange={e => setMeasure(e.target.value)}><option>Issue count</option><option>Effort</option></select></label>
      <label>Slice<select value={slice} onChange={e => {setSlice(e.target.value as typeof slice);setFocus('')}}><option value="team">Team</option><option value="type">Label</option></select></label></div>
    <div><div className="bars">{chart.map(bar => <button key={bar.name} className="bar" aria-label={bar.name+', '+bar.value+' '+(measure === 'Effort' ? 'points' : 'issues')}
      aria-pressed={focus === bar.name} onClick={() => setFocus(focus === bar.name ? '' : bar.name)}>
      <span style={{height:(bar.value/peak*86)+'%'}}>{bar.value}</span></button>)}</div>
      <div style={{display:'flex',padding:'4px 10px',gap:12}}>{chart.map(bar => <small key={bar.name} style={{flex:1,textAlign:'center'}}>{bar.name}</small>)}</div></div>
    <div className="between"><h4>{focus || 'All issues'}</h4>{focus && <button onClick={() => setFocus('')}><X size={12}/>Clear filter</button>}</div>
    <div className="list">{work.filter(i => !focus || i[slice] === focus).map(i => <div className="between item" key={i.name}>
      <span>{i.name}</span><small>{i.points} pt</small></div>)}</div>
  </Surface>
}

const companies = ['Meridian','Fieldwork','Northline']
export function CustomerRequests() {
  const [requests,setRequests] = useState([
    {company:'Meridian',quote:'We need a copy of each workspace before moving regions.',source:'Intercom',important:true},
    {company:'Fieldwork',quote:'A scheduled export would save our team a manual step every Friday.',source:'Support call',important:false},
  ])
  const [adding,setAdding] = useState(false)
  const [company,setCompany] = useState(companies[2])
  const [quote,setQuote] = useState('')
  const count = new Set(requests.map(r => r.company)).size
  return <Surface path="PLT-182" title="Customer requests" icon={<Building2 size={16}/>}>
    <div className="stack"><h3>Schedule workspace exports</h3><small>{count} customers · {requests.filter(r => r.important).length} important</small></div>
    <div className="list">{requests.map((r,i) => <div className="item stack" key={i}>
      <div className="between"><div className="row"><span className="avatar">{r.company[0]}</span><strong>{r.company}</strong><small>{r.source}</small></div>
        <button aria-label={'Important request from '+r.company+': '+r.quote} title="Mark as important" aria-pressed={r.important}
          onClick={() => setRequests(requests.map((x,j) => i === j ? {...x,important:!x.important} : x))}>
          <TriangleAlert size={14} className={r.important ? 'amber' : 'muted'}/></button></div>
      <blockquote className="quote">{r.quote}</blockquote></div>)}</div>
    {adding ? <form className="panel stack" onSubmit={e => {
      e.preventDefault()
      if (!quote.trim()) return
      setRequests([...requests,{company,quote:quote.trim(),source:'Manual',important:false}])
      setQuote('');setAdding(false)
    }}><label>Customer<select value={company} onChange={e => setCompany(e.target.value)}>{companies.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Feedback<textarea value={quote} onChange={e => setQuote(e.target.value)}/></label><div className="row">
        <button className="primary" disabled={!quote.trim()}>Add request</button><button type="button" onClick={() => setAdding(false)}>Cancel</button></div></form>
      : <div><button onClick={() => setAdding(true)}><Plus size={14}/>Customer request</button></div>}
  </Surface>
}

export function ResolutionThread() {
  const [replies,setReplies] = useState([{author:'Leon',body:'Keep the query in the URL so Back restores the same results.'}])
  const [resolution,setResolution] = useState<number | null>(null)
  const [expanded,setExpanded] = useState(true)
  const [draft,setDraft] = useState('')
  function post() {
    if (!draft.trim()) return
    setReplies([...replies,{author:'You',body:draft.trim()}]);setDraft('')
  }
  return <Surface path="ENG-254" title="Activity" icon={<MessageSquare size={16}/>}>
    <div className="stack"><div className="credit"><span className="avatar">M</span><strong>Mira</strong> · Today</div>
      <p>Where should we keep the query when someone opens a search result?</p></div>
    {resolution !== null && <div className="note stack">
      <div className="between"><span className="row green"><CheckCircle2 size={14}/>Resolved</span>
        <button onClick={() => {setResolution(null);setExpanded(true)}}>Reopen thread</button></div>
      <blockquote className="quote">{replies[resolution].body}</blockquote>
      <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide replies' : 'Show replies'} ({replies.length})</button></div>}
    {expanded && <div className="thread stack">{replies.map((reply,i) => <div className="stack item" key={i}>
      <div className="between"><span className="credit"><span className="avatar">{reply.author[0]}</span>{reply.author}</span>
        {resolution === null && <button aria-label={'Resolve with reply '+(i+1)} title="Resolve with this reply"
          onClick={() => {setResolution(i);setExpanded(false)}}><Check size={13}/>Resolve</button>}</div><p>{reply.body}</p></div>)}
      {resolution === null && <form className="stack" onSubmit={e => {e.preventDefault();post()}}>
        <textarea aria-label="Reply to thread" placeholder="Reply to thread…" value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => {if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {e.preventDefault();post()}}}/>
        <div><button className="primary" disabled={!draft.trim()}><Send size={13}/>Reply</button></div></form>}</div>}
  </Surface>
}

const projects = [
  {name:'Offline search',team:'Search',health:'On track',progress:72},
  {name:'Desktop indexing',team:'Desktop',health:'At risk',progress:41},
  {name:'Quiet sync',team:'Platform',health:'On track',progress:56},
  {name:'Quick capture',team:'Mobile',health:'On track',progress:29},
]
export function InitiativeProjects() {
  const [linked,setLinked] = useState([0,1])
  const [picking,setPicking] = useState(false)
  return <Surface path="Initiatives" title="Overview" icon={<Network size={16}/>}>
    <div className="stack"><div className="row accent"><Flag size={19}/><small>Product quality</small></div>
      <h3>Work from anywhere</h3><p className="muted">Keep search, capture and editing available while a workspace is offline.</p></div>
    <div className="between"><h4>Projects · {linked.length}</h4><button disabled={linked.length === projects.length} aria-expanded={picking}
      onClick={() => setPicking(!picking)}><Plus size={13}/>Add project</button></div>
    {picking && <div className="note stack">{projects.map((p,i) => !linked.includes(i) && <button key={p.name}
      onClick={() => {setLinked([...linked,i]);setPicking(false)}}><Box size={13}/>{p.name}</button>)}</div>}
    <div className="list">{linked.map(i => {const p = projects[i]; return <details key={p.name} className="item">
      <summary>{p.name} <small>· {p.team}</small></summary>
      <div className="panel stack"><div className="between"><span className={p.health === 'At risk' ? 'amber' : 'green'}>● {p.health}</span><span>{p.progress}% complete</span></div>
        <progress aria-label={p.name+' completion'} max={100} value={p.progress} style={{width:'100%',accentColor:'var(--accent)'}}/>
        <div><button onClick={() => setLinked(linked.filter(n => n !== i))}>Unlink project</button></div></div>
    </details>})}</div>
    {linked.length === 0 && <p className="muted">Add a project to this initiative.</p>}
  </Surface>
}

const dispatches = [
  {project:'Quick capture',age:'1h',author:'June',health:'On track',text:'The capture sheet now opens offline. Drafts sync when the connection returns.',member:false,reactions:3},
  {project:'Desktop indexing',age:'3h',author:'Mira',health:'At risk',text:'Indexing is within budget on new workspaces. Large imports still need a second pass.',member:true,reactions:8},
  {project:'Offline search',age:'1d',author:'Leon',health:'On track',text:'Search results now include cached documents. The first pilot starts on Monday.',member:true,reactions:12},
]
export function PulseFeed() {
  const [tab,setTab] = useState('For me')
  const [reacted,setReacted] = useState<string[]>([])
  const [cadence,setCadence] = useState('Weekly on Mondays')
  const [options,setOptions] = useState(false)
  const score = (item:typeof dispatches[number]) => item.reactions + Number(reacted.includes(item.project))
  const feed = dispatches.filter(item => tab !== 'For me' || item.member)
  if (tab === 'Popular') feed.sort((a,b) => score(b)-score(a))
  return <Surface path="Workspace" title="Pulse" icon={<Activity size={16}/>}>
    <div className="between"><div className="tabs">{['For me','Popular','Recent'].map(name =>
      <button key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>)}</div>
      <button aria-expanded={options} onClick={() => setOptions(!options)}>Subscribe<ChevronDown size={12}/></button></div>
    {options && <label className="note">Inbox summaries<select value={cadence} onChange={e => setCadence(e.target.value)}>
      <option>Weekly on Mondays</option><option>Every weekday</option><option>Never</option></select></label>}
    <div className="list">{feed.map(item => <article key={item.project} className="stack item">
      <div className="between"><h4><Box size={14}/> {item.project}</h4><span className={item.health === 'On track' ? 'green' : 'amber'}>● {item.health}</span></div>
      <p>{item.text}</p><div className="between"><span className="credit"><span className="avatar">{item.author[0]}</span>{item.author} · {item.age}</span>
        <button aria-label={'Applaud '+item.project} aria-pressed={reacted.includes(item.project)} onClick={() =>
          setReacted(reacted.includes(item.project) ? reacted.filter(n => n !== item.project) : [...reacted,item.project])}>👏 {score(item)}</button></div>
    </article>)}</div>
  </Surface>
}

const initialVersions = [
  {stamp:'Today, 10:24',author:'Mira',heading:'Pilot rollout',body:'Start with three field teams. Expand the pilot once offline edits sync within five seconds.'},
  {stamp:'Yesterday, 16:40',author:'Leon',heading:'Internal rollout',body:'Enable offline editing for the mobile team first. Collect sync traces before inviting pilot teams.'},
  {stamp:'Dec 7, 09:15',author:'Mira',heading:'Prototype scope',body:'Cache the last opened document and allow a single local draft during the prototype.'},
]
export function DocumentHistory() {
  const [versions,setVersions] = useState(initialVersions)
  const [index,setIndex] = useState(0)
  const version = versions[index]
  return <Surface path="Offline editing" title="Version history" icon={<FileClock size={16}/>}>
    <div className="folio"><div className="stack" style={{alignContent:'start'}}>{versions.map((v,i) =>
      <button className="version" key={versions.length-i} aria-current={index === i} onClick={() => setIndex(i)}>
        <span className="avatar">{v.author[0]}</span><span>{v.stamp}<br/><small>{i === 0 ? 'Current · ' : ''}{v.author}</small></span></button>)}</div>
      <article className="paper stack" style={{alignContent:'start'}}>
        <div className="credit"><BookOpen size={14}/>Project document</div><h3>Offline editing brief</h3>
        <h4>{version.heading}</h4><p>{version.body}</p></article></div>
    <div className="tools"><button disabled={index === 0} onClick={() => {
      setVersions([{...version,author:'You',stamp:'Just now'},...versions]);setIndex(0)
    }}><RotateCcw size={14}/>Restore version</button><small>{index === 0 ? 'Viewing current version' : 'Viewing saved version'}</small></div>
  </Surface>
}
