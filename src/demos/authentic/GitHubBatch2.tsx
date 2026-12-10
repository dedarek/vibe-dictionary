import { useId, useState, type ReactNode } from 'react'
import {
  ArrowLeft, Bell, BookMarked, BookOpen, Bookmark, Check, ChevronDown, CircleCheck,
  CircleDot, CircleSlash, CircleX, ClipboardCheck, Columns3, FileCode2, FileText, Folder,
  GitBranch, GitCommitHorizontal, GitPullRequest, History, Inbox, MessageCircle, MessagesSquare,
  Pin, Star, Tag, Workflow,
} from 'lucide-react'
import { PrimerBox } from './PrimerBox'

const workbenchStyles = `
.gh-work {container-type:inline-size;--gh-danger:light-dark(#cf222e,#f85149);--gh-hover:light-dark(#eff2f5,#212830);--gh-bluewash:light-dark(#ddf4ff,#152537);overflow-wrap:anywhere}
.gh-work * {box-sizing:border-box}
.gh-work :where(h2,h3,p,pre,fieldset) {margin:0}
.gh-work h2 {font-size:18px;line-height:1.3;font-weight:600;letter-spacing:-.02em}
.gh-work h3 {font-size:14px;font-weight:600}
.gh-work :where(button,input,textarea,select) {font:inherit;color:inherit}
.gh-work button {cursor:pointer}
.gh-work button:disabled {cursor:default;opacity:.55}
.gh-work svg {flex:none}
.gh-work .bar,.gh-work .piece {display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.gh-work .bar {padding:9px 14px;background:var(--gh-inset);border-bottom:1px solid var(--gh-border);font-size:12px;color:var(--gh-muted)}
.gh-work .pad {padding:14px;display:grid;gap:12px}
.gh-work .spread {justify-content:space-between}
.gh-work .quiet,.gh-work small {color:var(--gh-muted);font-size:12px}
.gh-work .accent {color:var(--gh-accent)}
.gh-work .btn,.gh-work select {display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:32px;padding:4px 10px;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-inset);font-weight:550;font-size:13px;box-shadow:0 1px 0 #1f23280a}
.gh-work .btn:hover:not(:disabled) {background:var(--gh-hover);color:var(--gh-fg)}
.gh-work .btn.green {background:light-dark(#1f883d,#238636);border-color:#1f232826;color:white}
.gh-work .btn.green:hover:not(:disabled) {background:light-dark(#1a7f37,#29903b);color:white}
.gh-work .iconbtn {padding:4px;width:32px}
.gh-work .field {display:block;width:100%;padding:6px 9px;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-canvas)}
.gh-work textarea.field {min-height:76px;resize:vertical}
.gh-work .box {border:1px solid var(--gh-border);border-radius:6px;min-width:0}
.gh-work .cell {padding:8px 10px}
.gh-work .cell+.cell {border-top:1px solid var(--gh-border)}
.gh-work .stack {display:grid;gap:8px}
.gh-work .subhead {background:var(--gh-inset);border-radius:5px 5px 0 0}
.gh-work .tabs {display:flex;flex-wrap:wrap;border-bottom:1px solid var(--gh-border)}
.gh-work .tab {display:inline-flex;align-items:center;gap:5px;border:0;border-bottom:2px solid transparent;padding:6px 9px;background:none;font-size:13px}
.gh-work .tab[aria-pressed=true] {border-color:#fd8c73;font-weight:600}
.gh-work .choice {width:100%;display:flex;align-items:center;text-align:left;gap:7px;background:none;border:0;color:inherit}
.gh-work .choice:hover {background:var(--gh-hover)}
.gh-work .pill {display:inline-flex;align-items:center;gap:4px;border-radius:20px;padding:1px 7px;font-size:12px;border:1px solid var(--gh-border);white-space:nowrap}
.gh-work .ok {color:var(--gh-green)}
.gh-work .bad {color:var(--gh-danger)}
.gh-work .ident {display:inline-grid;place-items:center;width:23px;height:23px;border-radius:50%;background:light-dark(#ddf4ff,#183551);color:var(--gh-accent);font-size:11px;font-weight:650;flex:none}
.gh-work code,.gh-work pre {font:12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace}
.gh-work pre {white-space:pre-wrap;overflow-wrap:anywhere}
.gh-work .rail {border-left:2px solid var(--gh-border);margin-left:10px;padding-left:18px}
.gh-work .event {position:relative;padding:6px 0}
.gh-work .event>svg {position:absolute;left:-30px;top:6px;border:3px solid var(--gh-canvas);border-radius:50%;background:var(--gh-inset);box-sizing:content-box}
.gh-work .graph {display:grid;grid-template-columns:minmax(0,1fr) 16px minmax(0,1fr);gap:0;align-items:center;padding:16px 10px;background:var(--gh-inset)}
.gh-work .wire {height:2px;background:var(--gh-border)}
.gh-work .node {display:flex;align-items:center;justify-content:flex-start;gap:6px;padding:8px;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-canvas);font-weight:600}
.gh-work .node[aria-pressed=true] {border-color:var(--gh-accent);box-shadow:0 0 0 1px var(--gh-accent)}
.gh-work .console {padding:10px 12px;background:#0d1117;color:#e6edf3;border-radius:6px}
.gh-work .board,.gh-work .pins {display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr))}
.gh-work .pins {grid-template-columns:repeat(2,minmax(0,1fr))}
.gh-work .lane {background:var(--gh-inset);border:1px solid var(--gh-border);border-radius:8px;padding:8px;min-width:0;align-content:start}
.gh-work .ticket {padding:9px;background:var(--gh-canvas);box-shadow:0 1px 2px #1f232810;cursor:grab}
.gh-work .ticket select {width:fit-content;max-width:100%;min-height:26px;font-size:12px}
.gh-work .dot {height:10px;width:10px;display:inline-block;border-radius:50%;flex:none}
.gh-work .blame {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.65fr);border-top:1px solid var(--gh-border)}
.gh-work .gutter {background:var(--gh-inset);padding:6px 8px;border-right:1px solid var(--gh-border);display:grid;align-content:start;gap:5px}
.gh-work .code-line {display:flex;gap:9px;padding:3px 8px;white-space:pre-wrap}
.gh-work .code-line i {color:var(--gh-muted);font-style:normal;user-select:none}
.gh-work .answer {border-color:var(--gh-green)}
.gh-work .answer .subhead {background:light-dark(#dafbe1,#15291b)}
.gh-work .diff-line {padding:2px 9px}
.gh-work .lang {display:inline-flex;align-items:center;gap:5px;font-size:12px}
@container (max-width:460px) {.gh-work .board {grid-template-columns:minmax(0,1fr)}}
@container (max-width:340px) {.gh-work .pins {grid-template-columns:minmax(0,1fr)}}
@media(pointer:coarse){.gh-work :where(.btn,.tab,.choice,select) {min-height:40px}}
`

function Surface({ area, title, icon, children }: { area: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <PrimerBox label={title}>
    <style href="vibe-github-workflows" precedence="default">{workbenchStyles}</style>
    <div className="gh-work">
      <div className="bar">{icon}<span>{area}</span></div>
      <div className="pad"><h2>{title}</h2>{children}</div>
    </div>
  </PrimerBox>
}

const refs = [
  { name: 'main', kind: 'Branches', sha: '6ac49fe', message: 'Adjust focus ring', files: ['src', 'tests', 'README.md'] },
  { name: 'docs/keyboard', kind: 'Branches', sha: '9d1ab82', message: 'Add keyboard guide', files: ['docs', 'src', 'tests', 'README.md'] },
  { name: 'v2.0.0', kind: 'Tags', sha: '10bcaa7', message: 'Release v2.0.0', files: ['src', 'CHANGELOG.md', 'README.md'] },
  { name: 'v1.9.0', kind: 'Tags', sha: '534b84a', message: 'Release v1.9.0', files: ['lib', 'README.md'] },
]

export function RefSwitcher() {
  const [ref, setRef] = useState(refs[0])
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('Branches')
  const [query, setQuery] = useState('')
  const options = refs.filter(item => item.kind === kind && item.name.includes(query.trim().toLowerCase()))
  return <Surface area="northstar / atlas" title="Code" icon={<BookMarked size={15}/>}>
    <div><button className="btn" aria-expanded={open} onClick={() => {
      setOpen(!open); setQuery(''); setKind(ref.kind)
    }}>{ref.kind === 'Branches' ? <GitBranch size={15}/> : <Tag size={15}/>} {ref.name} <ChevronDown size={13}/></button></div>
    {open && <div className="box" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <div className="cell stack"><strong>Switch branches/tags</strong><input className="field" autoFocus aria-label="Find a branch or tag" placeholder="Find a branch or tag…" value={query} onChange={e => setQuery(e.target.value)}/></div>
      <div className="tabs">{['Branches', 'Tags'].map(tab => <button className="tab" key={tab} aria-pressed={kind === tab} onClick={() => {setKind(tab); setQuery('')}}>{tab}</button>)}</div>
      {options.map(item => <button className="cell choice" key={item.name} onClick={() => {setRef(item); setOpen(false)}}>{item.name === ref.name && <Check size={14}/>} {item.name}</button>)}
      {!options.length && <p className="cell quiet">No matching {kind.toLowerCase()}</p>}
    </div>}
    <div className="box"><div className="cell subhead piece spread"><strong>{ref.message}</strong><code>{ref.sha}</code></div>
      {ref.files.map(file => <div className="cell piece" key={file}>{file.includes('.') ? <FileText size={16}/> : <Folder className="accent" size={16}/>} {file}</div>)}
    </div>
  </Surface>
}

const blameCommits = [
  { sha: '573ac18', title: 'Add focus tokens', user: 'jo', lines: ['export const focus = {', '  width: 1,', "  color: 'blue',", '}'] },
  { sha: '6ac49fe', title: 'Adjust focus ring', user: 'mira', lines: ['export const focus = {', '  width: 2,', "  color: 'blue',", '}'] },
]

export function BlameHistory() {
  const [revision, setRevision] = useState(1)
  const commit = blameCommits[revision]
  const groups = revision ? [[0], [1], [2, 3]] : [[0, 1, 2, 3]]
  return <Surface area="atlas / src / focus.ts" title="Blame" icon={<FileCode2 size={15}/>}>
    <div className="piece spread"><span className="piece"><GitCommitHorizontal size={16}/><code>{commit.sha}</code></span>
      {revision === 0 ? <button className="btn" onClick={() => setRevision(1)}>Back to main</button> : <span className="pill"><GitBranch size={12}/>main</span>}</div>
    <div className="box">{groups.map(indices => {
      const modified = revision === 1 && indices[0] === 1
      const author = blameCommits[modified ? 1 : 0]
      return <div className="blame" key={indices[0]}>
        <div className="gutter"><small>{author.user} · <code>{author.sha}</code></small><strong>{author.title}</strong>
          {modified && <button className="btn" aria-label="View blame prior to this change" title="View blame prior to this change" onClick={() => setRevision(0)}><History size={14}/>Prior blame</button>}</div>
        <div>{indices.map(i => <code className="code-line" key={i}><i>{i+1}</i>{commit.lines[i]}</code>)}</div>
      </div>
    })}</div>
  </Surface>
}

const reviewVerbs = { Comment: 'commented', Approve: 'approved these changes', 'Request changes': 'requested changes' }
type ReviewDecision = keyof typeof reviewVerbs
export function PullRequestReview() {
  const group = useId()
  const [open, setOpen] = useState(false)
  const [decision, setDecision] = useState<ReviewDecision>('Comment')
  const [summary, setSummary] = useState('')
  const [reviews, setReviews] = useState<{decision: ReviewDecision; text: string}[]>([])
  return <Surface area="atlas / Pull requests / #128" title="Refine keyboard focus" icon={<GitPullRequest size={15}/>}>
    <div className="piece"><span className="pill ok"><GitPullRequest size={13}/>Open</span><code>focus-ring → main</code></div>
    <div className="rail"><div className="event"><GitCommitHorizontal size={16}/><strong>mira</strong> adjusted the focus ring <code>6ac49fe</code></div>
      {reviews.map((review,i) => <div className="event" key={i}><ClipboardCheck size={16}/><strong>You</strong> {reviewVerbs[review.decision]}{review.text && <p>{review.text}</p>}</div>)}</div>
    {open ? <form className="box stack cell" onSubmit={e => {
      e.preventDefault(); setReviews([...reviews, { decision, text: summary.trim() }]); setOpen(false); setSummary(''); setDecision('Comment')
    }}>
      <h3>Finish your review</h3><textarea className="field" aria-label="Review summary" placeholder="Leave a comment" value={summary} onChange={e => setSummary(e.target.value)}/>
      <div role="radiogroup" aria-label="Review decision" className="stack">{(Object.keys(reviewVerbs) as ReviewDecision[]).map(value =>
        <label className="piece" key={value}><input type="radio" name={group} checked={decision === value} onChange={() => setDecision(value)}/>{value}</label>)}</div>
      <div className="piece"><button className="btn green" disabled={decision !== 'Approve' && !summary.trim()}>Submit review</button><button type="button" className="btn" onClick={() => setOpen(false)}>Cancel</button></div>
    </form> : <div><button className="btn green" onClick={() => setOpen(true)}>Review changes</button></div>}
  </Surface>
}

const actionJobs = [
  { name: 'test', steps: ['Set up job', 'Run unit tests'], logs: ['Runner ready · ubuntu-latest', '48 tests passed in 1.8s'] },
  { name: 'package', steps: ['Build package', 'Upload artifact'], logs: ['Built atlas.tgz (42 kB)', 'Uploaded atlas.tgz'] },
]
export function WorkflowGraph() {
  const [attempt, setAttempt] = useState(2)
  const [job, setJob] = useState(0)
  const failed = attempt === 1
  const current = actionJobs[job]
  return <Surface area="atlas / Actions / ci.yml" title="Build package #84" icon={<Workflow size={15}/>}>
    <div className="piece spread"><span className="piece"><GitBranch size={14}/><code>main</code></span><select aria-label="Run attempt" value={attempt} onChange={e => setAttempt(Number(e.target.value))}><option value={2}>Attempt #2</option><option value={1}>Attempt #1</option></select></div>
    <div className="graph box">{actionJobs.map((item,i) => <div key={item.name} style={{display:'contents'}}>
      {i > 0 && <span className="wire"/>}<button className="node" aria-pressed={i === job} aria-label={item.name + (failed ? (i ? ' skipped' : ' failed') : ' succeeded')} onClick={() => setJob(i)}>
        {failed ? (i ? <CircleSlash size={16}/> : <CircleX className="bad" size={16}/>) : <CircleCheck className="ok" size={16}/>} {item.name}</button></div>)}</div>
    <div className="box" key={attempt+'-'+job}><div className="cell subhead piece spread"><strong>{current.name}</strong><small>{failed ? (job ? 'Skipped' : 'Failure') : 'Success'}</small></div>
      {failed && job ? <p className="cell quiet">Skipped because test failed.</p> : current.steps.map((step,i) =>
        <details className="cell" key={step} open={i === 1}><summary><ChevronDown size={14}/>{step}</summary><pre className="console">{failed && i === 1 ? 'focus.test.ts · expected width 2, received 1' : current.logs[i]}</pre></details>)}</div>
  </Surface>
}

const mergedChanges = [
  { minor: 9, text: 'Add color aliases by @jo in #118' },
  { minor: 10, text: 'Adjust keyboard focus by @mira in #128' },
  { minor: 10, text: 'Document shortcut keys by @jo in #130' },
]
export function ReleaseDraft() {
  const [previous, setPrevious] = useState(9)
  const [body, setBody] = useState('')
  const [saved, setSaved] = useState(false)
  const [title, setTitle] = useState('Atlas 1.10')
  function generate() {
    const changes = mergedChanges.filter(change => change.minor > previous)
    setBody("## What's Changed\n" + changes.map(change => '* ' + change.text).join('\n') + '\n\nFull Changelog: v1.' + previous + '.0...v1.10.0')
  }
  return <Surface area="atlas / Releases" title={saved ? title : 'Draft a new release'} icon={<Tag size={15}/>}>
    <div className="piece spread"><span className="pill"><Tag size={12}/>v1.10.0</span>{saved && <span className="pill">Draft</span>}</div>
    {saved ? <><pre>{body}</pre><div><button className="btn" onClick={() => setSaved(false)}>Edit draft</button></div></> :
      <form className="stack" onSubmit={e => { e.preventDefault(); setSaved(true) }}>
        <label className="stack"><strong>Release title</strong><input className="field" value={title} onChange={e => setTitle(e.target.value)}/></label>
        <div className="piece"><label className="piece">Previous tag <select value={previous} onChange={e => setPrevious(Number(e.target.value))}><option value={9}>v1.9.0</option><option value={8}>v1.8.0</option></select></label>
          <button type="button" className="btn" onClick={generate}>Generate release notes</button></div>
        <textarea className="field" rows={5} aria-label="Release notes" placeholder="Describe this release" value={body} onChange={e => setBody(e.target.value)}/>
        <div><button className="btn green" disabled={!title.trim()}>Save draft</button></div>
      </form>}
  </Surface>
}

const stages = ['Todo', 'In progress', 'Done']
const projectItems = [
  { id: 128, title: 'Refine keyboard focus', status: 'In progress' },
  { id: 130, title: 'Document shortcut keys', status: 'Todo' },
  { id: 118, title: 'Add color aliases', status: 'Done' },
]
export function ProjectBoard() {
  const [items, setItems] = useState(projectItems)
  const dragType = 'application/x-atlas-project-issue'
  function move(id: number, status: string) {
    setItems(current => current.map(item => item.id === id ? { ...item, status } : item))
  }
  return <Surface area="northstar / Projects" title="Atlas roadmap" icon={<Columns3 size={15}/>}>
    <div className="board">{stages.map((status,i) => <section className="lane stack" aria-label={status} key={status}
      onDragOver={e => { if (e.dataTransfer.types.includes(dragType)) e.preventDefault() }}
      onDrop={e => { e.preventDefault(); move(Number(e.dataTransfer.getData(dragType)),status) }}>
      <h3 className="piece"><span className="dot" style={{background:['#3fb950','#d29922','#a371f7'][i]}}/>{status}<span className="gh-counter">{items.filter(t => t.status === status).length}</span></h3>
      {items.filter(item => item.status === status).map(item => <article className="ticket box stack" draggable key={item.id}
        onDragStart={e => { e.dataTransfer.setData(dragType,String(item.id)); e.dataTransfer.effectAllowed='move' }}>
        <small className="piece"><CircleDot size={14} className="ok"/>atlas #{item.id}</small><strong>{item.title}</strong>
        <select aria-label={'Status for ' + item.title} value={item.status} onChange={e => move(item.id,e.target.value)}>{stages.map(s => <option key={s}>{s}</option>)}</select>
      </article>)}
    </section>)}</div>
  </Surface>
}

const replies = [
  { user: 'mira', text: 'Use the focus.ring token. It resolves to the current color mode.' },
  { user: 'jo', text: 'The keyboard examples in the guide also use focus.ring.' },
]
export function DiscussionAnswer() {
  const [answer, setAnswer] = useState<number | null>(null)
  return <Surface area="atlas / Discussions / Q&A" title="Which token styles keyboard focus?" icon={<MessagesSquare size={15}/>}>
    <div className="piece"><span className={'pill ' + (answer !== null ? 'ok' : '')}>{answer === null ? <MessageCircle size={13}/> : <CircleCheck size={13}/>}
      {answer === null ? 'Unanswered' : 'Answered by ' + replies[answer].user}</span><small>#92 · asked by kim</small></div>
    {replies.map((reply,i) => <article className={'box ' + (answer === i ? 'answer' : '')} key={reply.user}>
      <div className="cell subhead piece"><span className="ident">{reply.user[0].toUpperCase()}</span><strong>{reply.user}</strong>{answer === i && <span className="piece ok"><Check size={14}/>Answer</span>}</div>
      <div className="cell stack"><p>{reply.text}</p><div>{(answer === i || answer === null) && <button className="btn" onClick={() => setAnswer(answer === i ? null : i)}>{answer === i ? 'Unmark as answer' : 'Mark as answer'}</button>}</div></div>
    </article>)}
  </Surface>
}

const notificationThreads = [
  { id: 128, title: 'Refine keyboard focus', reason: 'Review requested' },
  { id: 131, title: 'Update the migration guide', reason: 'Mention' },
  { id: 114, title: 'Support high contrast themes', reason: 'Subscribed' },
]
export function NotificationInbox() {
  const [tab, setTab] = useState('Inbox')
  const [saved, setSaved] = useState<number[]>([])
  const [done, setDone] = useState<number[]>([])
  const tabs = [{ name:'Inbox', icon: Inbox }, { name:'Saved', icon: Bookmark }, { name:'Done', icon: Check }]
  function members(view: string) {
    return notificationThreads.filter(t => view === 'Saved' ? saved.includes(t.id) : view === 'Done' ? done.includes(t.id) : !done.includes(t.id))
  }
  return <Surface area="GitHub / Notifications" title="Notifications" icon={<Bell size={15}/>}>
    <div className="tabs">{tabs.map(({name,icon: Icon}) => <button className="tab" key={name} aria-pressed={tab === name} onClick={() => setTab(name)}><Icon size={15}/>{name}<span className="gh-counter">{members(name).length}</span></button>)}</div>
    <div className="box">{members(tab).map(thread => {
      const pinned = saved.includes(thread.id)
      const complete = done.includes(thread.id)
      const saveLabel = (pinned ? 'Unsave' : 'Save') + ' #' + thread.id
      const doneLabel = complete ? 'Move #' + thread.id + ' to inbox' : 'Mark #' + thread.id + ' as done'
      return <div className="cell piece spread" key={thread.id}>
        <div><small>northstar / atlas #{thread.id}</small><h3>{thread.title}</h3><small>{thread.reason}</small></div>
        <div className="piece"><button className="btn iconbtn" aria-label={saveLabel} title={saveLabel} aria-pressed={pinned} onClick={() => setSaved(pinned ? saved.filter(id => id !== thread.id) : [...saved,thread.id])}><Bookmark size={15} fill={pinned ? 'currentColor' : 'none'}/></button>
          <button className="btn iconbtn" aria-label={doneLabel} title={doneLabel} onClick={() => setDone(complete ? done.filter(id => id !== thread.id) : [...done,thread.id])}>{complete ? <Inbox size={15}/> : <Check size={15}/>}</button></div>
      </div>
    })}{!members(tab).length && <p className="cell quiet">{tab === 'Inbox' ? 'All caught up.' : 'No ' + tab.toLowerCase() + ' notifications.'}</p>}</div>
  </Surface>
}

const revisions = [
  { sha: '573ac18', user: 'jo', title: 'Create install guide', lines: ['# Installation', 'npm install atlas@1', 'Import the base styles.'] },
  { sha: '2bfa9e1', user: 'kim', title: 'Update package version', lines: ['# Installation', 'npm install atlas@2', 'Import the base styles.'] },
  { sha: '9d1ab82', user: 'mira', title: 'Document the focus styles', lines: ['# Installation', 'npm install atlas@2', 'Import the focus styles.'] },
]
export function WikiRevisions() {
  const [picked, setPicked] = useState<number[]>([1,2])
  const [comparing, setComparing] = useState(false)
  const [before,after] = [...picked].sort((a,b) => a-b).map(index => revisions[index])
  return <Surface area="atlas / Wiki / Installation" title={comparing ? 'Comparing revisions' : 'Page history'} icon={<BookOpen size={15}/>}>
    {comparing ? <>
      <div className="piece spread"><code>{before.sha}…{after.sha}</code><button className="btn" onClick={() => setComparing(false)}><ArrowLeft size={14}/>History</button></div>
      <div className="box"><div className="cell subhead piece"><FileText size={15}/>Installation.md</div>{before.lines.map((line,i) =>
        line === after.lines[i] ? <pre className="diff-line" key={i}>{'  '+line}</pre> :
          <div key={i}><pre className="diff-line gh-minus">{'− '+line}</pre><pre className="diff-line gh-plus">{'+ '+after.lines[i]}</pre></div>)}</div>
    </> : <><div className="piece spread"><small>3 revisions</small><button className="btn" disabled={picked.length !== 2} onClick={() => setComparing(true)}>Compare revisions</button></div>
      <div className="box">{[2,1,0].map(index => {
        const rev = revisions[index]
        return <label className="cell piece" key={rev.sha}><input type="checkbox" checked={picked.includes(index)} disabled={!picked.includes(index) && picked.length === 2}
          onChange={e => setPicked(e.target.checked ? [...picked,index] : picked.filter(n => n !== index))}/>
          <span><strong>{rev.title}</strong><br/><small>{rev.user} · <code>{rev.sha}</code></small></span></label>
      })}</div></>}
  </Surface>
}

const repos = [
  { name:'atlas', description:'Accessible components for the web.', language:'TypeScript', stars:128 },
  { name:'swatches', description:'Color scales for day and night.', language:'CSS', stars:46 },
  { name:'wayfinder', description:'Keyboard navigation primitives.', language:'TypeScript', stars:34 },
  { name:'field-notes', description:'Design system field notes.', language:'HTML', stars:21 },
  { name:'icons', description:'Small symbols on a 16px grid.', language:'TypeScript', stars:19 },
  { name:'contrast', description:'Theme contrast fixtures.', language:'CSS', stars:13 },
  { name:'type-specimens', description:'Samples of interface typography.', language:'HTML', stars:9 },
]
export function ProfilePins() {
  const [pins, setPins] = useState(['atlas','swatches'])
  const [draft, setDraft] = useState<string[] | null>(null)
  const [query, setQuery] = useState('')
  const matches = repos.filter(repo => repo.name.includes(query.trim().toLowerCase()))
  return <Surface area="mira / Overview" title={draft ? 'Customize your pins' : pins.length ? 'Pinned' : 'Popular repositories'} icon={<Pin size={15}/>}>
    {draft ? <>
      <input className="field" aria-label="Filter repositories" autoFocus placeholder="Filter repositories" value={query} onChange={e => setQuery(e.target.value)}/>
      <div className="box">{matches.map(repo => <label className="piece cell" key={repo.name}><input type="checkbox" checked={draft.includes(repo.name)} disabled={draft.length === 6 && !draft.includes(repo.name)}
        onChange={e => setDraft(e.target.checked ? [...draft,repo.name] : draft.filter(name => name !== repo.name))}/>{repo.name}</label>)}
        {!matches.length && <p className="cell quiet">No repositories found</p>}</div>
      <div className="piece spread"><small>{6 - draft.length} remaining</small><div className="piece"><button className="btn" onClick={() => setDraft(null)}>Cancel</button>
        <button className="btn green" onClick={() => {setPins(draft); setDraft(null)}}>Save pins</button></div></div>
    </> : <><div className="pins">{(pins.length ? pins : repos.slice(0,6).map(repo => repo.name)).map(name => {
      const repo = repos.find(item => item.name === name)!
      return <article className="box cell stack" key={name}><div className="piece"><BookMarked size={14}/><strong className="accent">{name}</strong><small className="pill">Public</small></div>
        <small>{repo.description}</small><span className="piece quiet"><span className="lang"><i className="dot" style={{background:{TypeScript:'#3178c6',CSS:'#663399',HTML:'#e34c26'}[repo.language]}}/>{repo.language}</span><Star size={13}/>{repo.stars}</span></article>
    })}</div><div><button className="btn" onClick={() => {setDraft([...pins]); setQuery('')}}>Customize your pins</button></div></>}
  </Surface>
}
