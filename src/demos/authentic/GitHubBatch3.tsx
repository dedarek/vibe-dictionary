import { useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowUp, BookMarked, Braces, CalendarDays, ChartNoAxesCombined,
  Check, CheckCircle2, ChevronDown, CircleDot, Code2, FileCode2, FileText,
  GitBranch, GitCommitHorizontal, GitCompareArrows, GitFork, GitMerge, GitPullRequest,
  GripVertical, ListTree, Milestone, Plus, Reply, Search, X,
} from 'lucide-react'
import { PrimerBox } from './PrimerBox'

const repositoryStyles = `
.gh-repo {container-type:inline-size;overflow-wrap:anywhere}
.gh-repo * {box-sizing:border-box}
.gh-repo :where(h2,h3,p,ol,pre) {margin:0}
.gh-repo h2 {font-size:19px;font-weight:600;line-height:1.3;letter-spacing:-.025em}
.gh-repo svg {flex-shrink:0}
.gh-repo .gh-head {font-size:12px;font-weight:500;padding:10px 14px}
.gh-repo .body {display:grid;gap:14px;padding:16px;min-width:0}
.gh-repo .row,.gh-repo .between {display:flex;align-items:center;flex-wrap:wrap;gap:7px}
.gh-repo .between {justify-content:space-between}
.gh-repo .stack {display:grid;gap:8px;min-width:0}
.gh-repo .box {border:1px solid var(--gh-border);border-radius:6px;min-width:0;overflow:hidden}
.gh-repo .cell {padding:8px 10px}
.gh-repo .cell+.cell {border-top:1px solid var(--gh-border)}
.gh-repo .tint {background:var(--gh-inset)}
.gh-repo .muted,.gh-repo small {color:var(--gh-muted);font-size:12px}
.gh-repo .blue {color:var(--gh-accent)}
.gh-repo .ok {color:var(--gh-green)}
.gh-repo .purple {color:var(--gh-purple)}
.gh-repo :where(button,input,textarea,select) {font:inherit;color:inherit}
.gh-repo button:disabled {opacity:.5;cursor:default}
.gh-repo .btn[aria-pressed=true] {color:var(--gh-accent);border-color:var(--gh-accent)}
.gh-repo .btn,.gh-repo select {display:inline-flex;gap:6px;align-items:center;justify-content:center;max-width:100%;min-height:32px;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-inset);padding:4px 10px;font-size:13px;font-weight:550}
.gh-repo .primary {background:light-dark(#1f883d,#238636);color:white;border-color:#1f232826}
.gh-repo .primary:hover:enabled {color:white;background:light-dark(#1a7f37,#29903b)}
.gh-repo .bare {background:none;border:0;padding:3px;display:inline-flex;align-items:center;gap:5px}
.gh-repo .field {display:block;width:100%;min-width:0;max-width:100%;border:1px solid var(--gh-border);border-radius:6px;padding:6px 9px;background:var(--gh-canvas)}
.gh-repo textarea {resize:vertical;min-height:80px}
.gh-repo .choice {display:flex;text-align:left;align-items:center;gap:8px;width:100%;border:0;background:transparent;font-size:13px}
.gh-repo .choice:hover,.gh-repo .choice[aria-current=true] {background:var(--gh-inset);color:var(--gh-accent)}
.gh-repo code,.gh-repo pre,.gh-repo kbd,.gh-repo .mono {font:12px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace}
.gh-repo kbd {padding:0 4px;border:1px solid var(--gh-border);border-radius:4px}
.gh-repo pre {white-space:pre-wrap;tab-size:2}
.gh-repo .line {display:grid;grid-template-columns:2.5em minmax(0,1fr);padding:2px 5px}
.gh-repo .line>span:first-child {color:var(--gh-muted);text-align:right;padding-right:10px;user-select:none}
.gh-repo .highlight {background:light-dark(#fff8c5,#403216);box-shadow:inset 2px 0 #d29922}
.gh-repo .tabs {display:flex;gap:2px;flex-wrap:wrap}
.gh-repo .tabs button {padding:6px 9px;border:0;border-bottom:2px solid transparent;background:none;font-size:13px}
.gh-repo .tabs button[aria-pressed=true] {border-color:#fd8c73;font-weight:600}
.gh-repo .metric {font-size:24px;line-height:1.2;font-variant-numeric:tabular-nums;font-weight:600}
.gh-repo .heat-scroll {overflow-x:auto;padding:3px}
.gh-repo .heat {display:grid;gap:2px;align-items:center;min-width:485px}
.gh-repo .heat small {font-size:10px;white-space:nowrap}
.gh-repo .day,.gh-repo .swatch {aspect-ratio:1;border:1px solid light-dark(#1b1f230f,#ffffff12);border-radius:2px;padding:0;min-height:0}
.gh-repo [data-level="0"] {background:light-dark(#eff2f5,#151b23)}
.gh-repo [data-level="1"] {background:light-dark(#aceebb,#033a16)}
.gh-repo [data-level="2"] {background:light-dark(#4ac26b,#196c2e)}
.gh-repo [data-level="3"] {background:light-dark(#2da44e,#2ea043)}
.gh-repo [data-level="4"] {background:light-dark(#116329,#56d364)}
.gh-repo .day[aria-pressed=true] {outline:2px solid var(--gh-accent);outline-offset:0}
.gh-repo .swatch {width:11px}
.gh-repo .symbols {display:grid;grid-template-columns:minmax(0,3fr) minmax(140px,2fr)}
.gh-repo .symbols aside {border-left:1px solid var(--gh-border);align-content:start}
.gh-repo .keyword {color:light-dark(#cf222e,#ff7b72)}
.gh-repo .literal {color:light-dark(#0a3069,#a5d6ff)}
.gh-repo .split {display:inline-flex}
.gh-repo .split .btn:first-child {border-radius:6px 0 0 6px}
.gh-repo .split .btn:last-child {border-radius:0 6px 6px 0;border-left-color:#ffffff55}
.gh-repo .chart {display:block;width:100%;height:112px;touch-action:pan-y}
.gh-repo .chart-range {width:100%;accent-color:var(--gh-accent)}
.gh-repo .editor {width:100%;border:0;background:var(--gh-canvas);padding:10px}
@container(max-width:480px){.gh-repo .symbols {grid-template-columns:1fr}.gh-repo .symbols aside {border-left:0;border-top:1px solid var(--gh-border)}}
@media(pointer:coarse){.gh-repo :is(.btn,.choice,select,.tabs button,.bare) {min-height:40px}}
`

function RepoFrame({ path, title, icon, children }: { path: string; title: string; icon: ReactNode; children: ReactNode }) {
  return <PrimerBox label={title}>
    <style href="vibe-github-repository-tools" precedence="default">{repositoryStyles}</style>
    <div className="gh-repo">
      <div className="gh-head">{icon}<span>{path}</span></div>
      <div className="body"><h2>{title}</h2>{children}</div>
    </div>
  </PrimerBox>
}

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function contributionDays(year: number) {
  const length = new Date(Date.UTC(year, 1, 29)).getUTCDate() === 29 ? 366 : 365
  const format = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' })
  let seed = year
  return Array.from({ length }, (_, i) => {
    const date = new Date(Date.UTC(year, 0, i + 1))
    seed = (seed * 48271) % 2147483647
    const weekend = [0, 6].includes(date.getUTCDay())
    const count = seed % 10 < (weekend ? 8 : 3) ? 0 : 1 + seed % 9
    return { date, count, label: format.format(date) }
  })
}

export function ContributionCalendar() {
  const [year, setYear] = useState(2025)
  const [selected, setSelected] = useState(13)
  const grid = useRef<HTMLDivElement>(null)
  const days = useMemo(() => contributionDays(year), [year])
  const offset = days[0].date.getUTCDay()
  const weeks = Math.ceil((offset + days.length) / 7)
  const active = days[selected]
  return <RepoFrame path="mira / Overview" title={days.reduce((sum, day) => sum + day.count, 0).toLocaleString('en-US') + ' contributions in ' + year} icon={<CalendarDays size={16}/>}>
    <div className="box cell stack">
      <div className="heat-scroll"><div className="heat" ref={grid} style={{ gridTemplateColumns: '28px repeat(' + weeks + ', minmax(6px,1fr))' }}>
        {monthLabels.map((month, i) => <small key={month} style={{ gridRow: 1, gridColumn: 2 + Math.floor((offset + (Date.UTC(year, i, 1) - Date.UTC(year, 0, 1)) / 86400000) / 7) }}>{month}</small>)}
        {['Mon','Wed','Fri'].map((day,i) => <small key={day} style={{gridColumn:1,gridRow:3+i*2}}>{day}</small>)}
        {days.map((day,i) => <button key={i} className="day" data-level={Math.ceil(day.count / 2.5)} title={day.count + ' contributions · ' + day.label}
          aria-label={day.label + ', ' + day.count + ' contributions'} aria-pressed={selected === i} tabIndex={selected === i ? 0 : -1}
          style={{gridRow:2+day.date.getUTCDay(),gridColumn:2+Math.floor((i+offset)/7)}} onClick={() => setSelected(i)}
          onKeyDown={e => {
            const step: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }
            if (!(e.key in step)) return
            e.preventDefault()
            const next = Math.max(0, Math.min(days.length-1, i+step[e.key]))
            setSelected(next)
            grid.current?.querySelectorAll('button')[next]?.focus()
          }}/>)}
      </div></div>
      <div className="between"><select aria-label="Contribution year" value={year} onChange={e => {setYear(Number(e.target.value)); setSelected(13)}}>{[2025,2024].map(y => <option key={y}>{y}</option>)}</select>
        <small className="row">Less {[0,1,2,3,4].map(level => <i key={level} className="swatch" data-level={level}/>)} More</small></div>
    </div>
    <div className="stack" aria-live="polite"><strong>Contribution activity</strong><small>{active.label}</small>
      <div className="row"><GitCommitHorizontal size={17}/>{active.count ? 'Created ' + active.count + (active.count === 1 ? ' commit' : ' commits') + ' in northstar/atlas' : 'No contributions on this day'}</div></div>
  </RepoFrame>
}

const repoFiles = [
  { path: 'src/palette.ts', lines: ["export const ink = '#1f2328'", "export const paper = '#ffffff'"] },
  { path: 'src/theme.ts', lines: ["import { ink, paper } from './palette'", 'export const theme = { ink, paper }'] },
  { path: 'tests/palette.test.ts', lines: ["import { ink } from '../src/palette'", "it('uses ink for text', () => {", "  expect(ink).toBe('#1f2328')", '})'] },
  { path: 'docs/colors.md', lines: ['# Color tokens', '', 'Use ink for body text and paper for surfaces.'] },
  { path: 'README.md', lines: ['# Atlas', '', 'A field guide to accessible color.'] },
]

function codeLines(lines: string[], active = -1) {
  return <pre>{lines.map((line, i) => <span key={i} className={'line' + (active === i ? ' highlight' : '')}>
    <span>{i + 1}</span><span>{(line || ' ').split(/('.*?'|\b(?:const|export|function|return|from|import)\b)/g).map((part, j) =>
      j % 2 ? <span key={j} className={part.startsWith("'") ? 'literal' : 'keyword'}>{part}</span> : part)}</span>
  </span>)}</pre>
}

function matchesPath(path: string, query: string) {
  let index = 0
  for (const ch of path.toLowerCase()) if (ch === query[index]) index++
  return index === query.length
}

export function FileFinder() {
  const [query, setQuery] = useState('')
  const [file, setFile] = useState<typeof repoFiles[number] | null>(null)
  const [cursor, setCursor] = useState(0)
  const results = repoFiles.filter(item => matchesPath(item.path, query.trim().toLowerCase()))
  return <RepoFrame path="northstar / atlas / Code" title={file?.path || 'Go to file'} icon={<BookMarked size={16}/>}>
    {file ? <><div><button className="btn" onClick={() => setFile(null)}><ArrowLeft size={14}/>Go to file</button></div>
      <div className="box"><div className="cell tint row"><FileCode2 size={15}/><strong>{file.path.split('/').pop()}</strong><small>{file.lines.length} lines</small></div>{codeLines(file.lines)}</div></> :
      <><label className="row"><Search size={16}/><input className="field" style={{flex:'1 1 120px'}} aria-label="Search files" placeholder="Search files by name…" value={query}
        onChange={e => {setQuery(e.target.value); setCursor(0)}} onKeyDown={e => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault(); setCursor(Math.max(0, Math.min(results.length-1, cursor + (e.key === 'ArrowDown' ? 1 : -1))))
          } else if (e.key === 'Enter' && results[cursor]) setFile(results[cursor])
        }}/></label>
        <div className="box"><div className="cell tint row"><GitBranch size={14}/>main</div>
          {results.map((item,i) => <button key={item.path} className="cell choice" aria-current={i === cursor} onClick={() => setFile(item)}><FileText size={15}/>{item.path}</button>)}
          {!results.length && <p className="cell muted">No matching files</p>}
        </div></>}
  </RepoFrame>
}

const symbolCode = ['function clamp(n: number) {', '  return Math.max(0, Math.min(255, n))', '}', '', 'function hex(n: number) {', "  return clamp(n).toString(16).padStart(2, '0')", '}', '', 'const swatch = hex(48)']
const symbols = [{ name:'clamp', definition:0, reference:5 }, { name:'hex', definition:4, reference:8 }]

export function SymbolsPane() {
  const [symbol, setSymbol] = useState<typeof symbols[number] | null>(null)
  const [line, setLine] = useState(-1)
  return <RepoFrame path="northstar / atlas / src" title="color.ts" icon={<FileCode2 size={16}/>}>
    <div className="box"><div className="cell tint between"><span className="row"><Code2 size={15}/>Code</span><small>9 lines</small></div>
      <div className="symbols"><div>{codeLines(symbolCode,line)}</div><aside className="cell stack">
        {symbol ? <><button className="bare blue" onClick={() => {setSymbol(null); setLine(-1)}}><ArrowLeft size={14}/>All symbols</button>
          <strong className="mono">{symbol.name}</strong>
          {[['Definition',symbol.definition],['1 reference',symbol.reference]].map(([label,target]) => <button className="btn" key={label} aria-pressed={line === target} onClick={() => setLine(Number(target))}>{label} · L{Number(target)+1}</button>)}</> :
          <><strong className="row"><ListTree size={15}/>Symbols</strong>
            {symbols.map(s => <button key={s.name} className="choice cell" onClick={() => {setSymbol(s); setLine(s.definition)}}><Braces size={14} className="purple"/><code>{s.name}</code></button>)}</>}
      </aside></div>
    </div>
  </RepoFrame>
}

const changes = [
  { sha:'d1b924c', title:'Add dusk palette', file:'src/dusk.ts', add:12, del:0 },
  { sha:'7d3f18e', title:'Document dusk tokens', file:'docs/dusk.md', add:6, del:1 },
  { sha:'9cf202a', title:'Add keyboard guide', file:'docs/keys.md', add:18, del:0 },
]
const histories: Record<string, number[]> = { main:[], 'feat/dusk':[0,1], 'docs/keys':[2] }

export function CompareBranches() {
  const [base,setBase] = useState('main')
  const [head,setHead] = useState('feat/dusk')
  const [files,setFiles] = useState(false)
  const ahead = histories[head].filter(commit => !histories[base].includes(commit)).map(i => changes[i])
  return <RepoFrame path="northstar / atlas / Compare" title="Comparing changes" icon={<GitCompareArrows size={16}/>}>
    <div className="row tint box cell"><GitCompareArrows size={17}/>{(['base','compare'] as const).map(kind =>
      <label className="row" key={kind}>{kind}: <select value={kind === 'base' ? base : head} onChange={e => kind === 'base' ? setBase(e.target.value) : setHead(e.target.value)}>
        {Object.keys(histories).map(branch => <option key={branch}>{branch}</option>)}</select></label>)}</div>
    {ahead.length ? <><div className="tabs">{['Commits','Files changed'].map((name,i) => <button key={name} aria-pressed={files === Boolean(i)} onClick={() => setFiles(Boolean(i))}>{name} <span className="gh-counter">{ahead.length}</span></button>)}</div>
      <div className="box">{ahead.map(change => <div className="cell between" key={change.sha}>{files ? <><span className="row"><FileCode2 size={15}/>{change.file}</span><code><b className="ok">+{change.add}</b> −{change.del}</code></> :
        <><span className="row"><GitCommitHorizontal size={15}/>{change.title}</span><code className="blue">{change.sha}</code></>}</div>)}</div></> :
      <div className="box cell stack"><strong>There isn’t anything to compare.</strong><p className="muted">{base === head ? 'Choose two different branches.' : base + ' is up to date with all commits from ' + head + '.'}</p></div>}
  </RepoFrame>
}

const mergeMethods = [
  { name:'Create a merge commit', action:'Merge pull request', confirm:'Confirm merge', hint:'Preserve both commits with a merge commit.', outcome:'Merged 2 commits into main.' },
  { name:'Squash and merge', action:'Squash and merge', confirm:'Confirm squash and merge', hint:'Combine both commits into one commit.', outcome:'Squashed 2 commits into one on main.' },
  { name:'Rebase and merge', action:'Rebase and merge', confirm:'Confirm rebase and merge', hint:'Add both commits individually to main.', outcome:'Rebased 2 commits onto main.' },
]

export function MergeMethod() {
  const [index,setIndex] = useState(0)
  const [menu,setMenu] = useState(false)
  const [stage,setStage] = useState<'ready'|'confirm'|'merged'>('ready')
  const [message,setMessage] = useState('')
  const method = mergeMethods[index]
  return <RepoFrame path="northstar / atlas / Pull requests / #48" title="Add dusk palette" icon={<GitPullRequest size={16}/>}>
    <div className="row"><span className={'gh-pill '+(stage === 'merged' ? 'purple' : 'ok')}>{stage === 'merged' ? <GitMerge size={14}/> : <GitPullRequest size={14}/>} {stage === 'merged' ? 'Merged' : 'Open'}</span><code>feat/dusk → main</code></div>
    {stage === 'merged' ? <div className="box cell stack" role="status"><strong className="row purple"><GitMerge size={18}/>Pull request successfully merged</strong><p>{method.outcome}</p>{index !== 2 && <code>{message}</code>}</div> :
      <div className="box"><div className="cell row"><CheckCircle2 size={20} className="ok"/><strong>No conflicts with base branch</strong></div>
        <div className="cell tint stack">{stage === 'ready' ? <>
          <div><div className="split"><button className="btn primary" onClick={() => {setMenu(false); setMessage(index === 0 ? 'Merge pull request #48 from northstar/feat/dusk' : 'Add dusk palette (#48)'); setStage('confirm')}}>{method.action}</button>
            <button className="btn primary" aria-label="Choose merge method" aria-expanded={menu} onClick={() => setMenu(!menu)}><ChevronDown size={14}/></button></div></div>
          {menu && <div className="box" onKeyDown={e => {if (e.key === 'Escape') setMenu(false)}}>{mergeMethods.map((m,i) => <button className="cell choice" key={m.name} aria-pressed={index === i} onClick={() => {setIndex(i); setMenu(false)}}>
            <span style={{width:14}}>{index === i && <Check size={14}/>}</span><span><strong>{m.name}</strong><br/><small>{m.hint}</small></span></button>)}</div>}</> :
          <>{index === 2 ? <p>{method.hint}</p> : <label className="stack"><strong>Commit message</strong><input className="field" value={message} onChange={e => setMessage(e.target.value)}/></label>}
            <div className="row"><button className="btn primary" disabled={index !== 2 && !message.trim()} onClick={() => setStage('merged')}>{method.confirm}</button><button className="btn" onClick={() => setStage('ready')}>Cancel</button></div></>}
        </div>
      </div>}
  </RepoFrame>
}

export function ForkRepository() {
  const [owner,setOwner] = useState('mira')
  const [name,setName] = useState('atlas')
  const [mainOnly,setMainOnly] = useState(true)
  const [forked,setForked] = useState(false)
  const valid = /^[a-z0-9_-][a-z0-9._-]*$/i.test(name)
  return <RepoFrame path="northstar / atlas / Fork" title={forked ? owner + ' / ' + name : 'Create a new fork'} icon={<GitFork size={16}/>}>
    {forked ? <><small className="row"><GitFork size={14}/>Forked from northstar/atlas</small>
      <div className="box"><div className="cell tint row"><GitBranch size={15}/><strong>Branches</strong><span className="gh-counter">{mainOnly ? 1 : 3}</span></div>
        {(mainOnly ? ['main'] : Object.keys(histories)).map(branch => <div key={branch} className="cell between"><code>{branch}</code>{branch === 'main' && <span className="gh-pill">Default</span>}</div>)}</div></> :
      <form className="stack" onSubmit={e => {e.preventDefault(); if (valid) setForked(true)}}>
        <small className="row"><BookMarked size={15}/>Source repository <b>northstar/atlas</b></small>
        <div className="row"><label className="stack"><strong>Owner</strong><select value={owner} onChange={e => setOwner(e.target.value)}><option>mira</option><option>field-lab</option></select></label>
          <label className="stack" style={{flex:'1 1 140px'}}><strong>Repository name</strong><input className="field" maxLength={100} value={name} aria-invalid={!valid} onChange={e => setName(e.target.value)}/></label></div>
        {!valid && <small role="status">Enter a name using letters, numbers, hyphens, periods or underscores.</small>}
        <label className="row cell"><input type="checkbox" checked={mainOnly} onChange={e => setMainOnly(e.target.checked)}/>Copy the main branch only</label>
        <div><button className="btn primary" disabled={!valid}><GitFork size={15}/>Create fork</button></div>
      </form>}
  </RepoFrame>
}

const milestoneIssues = [
  { id:62, title:'Document the contrast scale', closed:false },
  { id:58, title:'Review keyboard focus', closed:false },
  { id:54, title:'Ship the dusk palette', closed:false },
  { id:49, title:'Publish token names', closed:true },
]

export function MilestonePriority() {
  const [ordered,setOrdered] = useState(milestoneIssues)
  const [closed,setClosed] = useState(false)
  const dragging = useRef<number | null>(null)
  const visible = ordered.filter(issue => issue.closed === closed)
  function move(from: number, to: number) {
    if (from === to) return
    const next = [...ordered]
    const source = next.findIndex(issue => issue.id === from)
    const target = next.findIndex(issue => issue.id === to)
    if (source < 0 || target < 0) return
    const [moved] = next.splice(source, 1)
    next.splice(target, 0, moved)
    setOrdered(next)
  }
  const completed = ordered.filter(issue => issue.closed).length
  const percent = Math.round(100*completed/ordered.length)
  return <RepoFrame path="northstar / atlas / Milestones" title="Atlas 2.0" icon={<Milestone size={16}/>}>
    <div className="stack"><div className="between"><small className="row"><CalendarDays size={14}/>Due December 18</small><strong>{percent}% complete</strong></div>
      <div className="gh-progress" role="progressbar" aria-label="Milestone completion" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{width:percent+'%'}}/></div></div>
    <div className="box"><div className="cell tint tabs">{[false,true].map(value => <button key={String(value)} aria-pressed={closed === value} onClick={() => setClosed(value)}>{value ? completed+' Closed' : (ordered.length-completed)+' Open'}</button>)}</div>
      {visible.map((issue,i) => <div key={issue.id} className="cell between" draggable={!closed} onDragStart={e => {dragging.current=issue.id; e.dataTransfer.setData('text/plain',String(issue.id))}}
        onDragEnd={() => {dragging.current=null}} onDragOver={e => {if (!closed && dragging.current !== null) e.preventDefault()}}
        onDrop={e => {e.preventDefault(); if (!closed && dragging.current !== null) move(dragging.current,issue.id); dragging.current=null}}>
        <div className="row">{closed ? <CheckCircle2 size={16} className="purple"/> : <GripVertical size={15} className="muted"/>}<span>{issue.title} <small>#{issue.id}</small></span></div>
        {!closed && <div className="row">{[-1,1].map(delta => <button className="bare" key={delta} disabled={!visible[i+delta]} aria-label={'Move #'+issue.id+(delta<0 ? ' up' : ' down')} onClick={() => move(issue.id,visible[i+delta].id)}>{delta<0 ? <ArrowUp size={14}/> : <ArrowDown size={14}/>}</button>)}</div>}
      </div>)}</div>
  </RepoFrame>
}

const replies = [
  { title:'Request a reproduction', text:'Could you share a minimal example and the browser version you tested?' },
  { title:'Ready for review', text:'The changes are ready for another review. Thanks for taking a look!' },
  { title:'Documentation update', text:'The guide now includes an example of this workflow.' },
]

export function SavedReplies() {
  const [text,setText] = useState('')
  const [open,setOpen] = useState(false)
  const [query,setQuery] = useState('')
  const [comments,setComments] = useState<string[]>([])
  const editor = useRef<HTMLTextAreaElement>(null)
  const matches = replies.filter(reply => reply.title.toLowerCase().includes(query.toLowerCase()))
  function insert(reply: string) {
    const start = editor.current?.selectionStart ?? text.length
    const end = editor.current?.selectionEnd ?? start
    setText(text.slice(0,start)+reply+text.slice(end))
    setOpen(false)
    requestAnimationFrame(() => {editor.current?.focus(); editor.current?.setSelectionRange(start+reply.length,start+reply.length)})
  }
  return <RepoFrame path="northstar / atlas / Issues / #62" title="Document the contrast scale" icon={<CircleDot size={16}/>}>
    <div className="box"><div className="cell tint between"><strong>lee</strong><small>opened this issue</small></div><p className="cell">Which token should I use for text on the dusk surface?</p></div>
    {comments.map((comment,i) => <div className="box" key={i}><div className="cell tint"><strong>mira</strong> <small>commented just now</small></div><p className="cell" style={{whiteSpace:'pre-wrap'}}>{comment}</p></div>)}
    <div className="box"><div className="cell tint between"><strong>Add a comment</strong><button className="btn" aria-expanded={open} onClick={() => {setOpen(!open); setQuery('')}}><Reply size={15}/>Saved replies</button></div>
      {open && <div className="cell stack" onKeyDown={e => {if (e.key === 'Escape') {setOpen(false); editor.current?.focus()}}}><input className="field" aria-label="Filter saved replies" autoFocus value={query} placeholder="Filter saved replies…" onChange={e => setQuery(e.target.value)}/>
        {matches.map(reply => <button key={reply.title} className="choice cell" onClick={() => insert(reply.text)}>{reply.title}</button>)}{!matches.length && <small>No matching replies</small>}</div>}
      <textarea className="editor" ref={editor} aria-label="Comment body" placeholder="Leave a comment" value={text} onChange={e => setText(e.target.value)}/></div>
    <div><button className="btn primary" disabled={!text.trim()} onClick={() => {setComments([...comments,text.trim()]); setText(''); setOpen(false)}}>Comment</button></div>
  </RepoFrame>
}

export function GistComposer() {
  const [files,setFiles] = useState([{ id:0, name:'palette.css', text:':root {\n  --ink: #1f2328;\n}' }])
  const nextId = useRef(1)
  const [visibility,setVisibility] = useState('secret')
  const [created,setCreated] = useState(false)
  const names = files.map(file => file.name.trim())
  const duplicate = new Set(names.filter(Boolean)).size !== names.filter(Boolean).length
  const valid = !duplicate && files.every(file => file.name.trim() && file.text.trim())
  function edit(id: number, key: 'name'|'text', value: string) {
    setFiles(files.map(file => file.id === id ? {...file,[key]:value} : file))
  }
  return <RepoFrame path="GitHub Gist / mira" title={created ? 'mira / '+names[0] : 'Create a new gist'} icon={<Code2 size={16}/>}>
    {created && <div className="row"><span className="gh-pill">{visibility === 'secret' ? 'Secret' : 'Public'}</span><small>{files.length} {files.length === 1 ? 'file' : 'files'}</small></div>}
    {files.map((file,i) => <div key={file.id} className="box"><div className="cell tint between">
      {created ? <strong className="row blue"><FileCode2 size={16}/>{names[i]}</strong> : <><input className="field mono" style={{flex:'1 1 120px'}} aria-label={'Filename '+(i+1)} placeholder="Filename including extension…" value={file.name} onChange={e => edit(file.id,'name',e.target.value)}/>
        {files.length>1 && <button className="bare" aria-label={'Remove file '+(i+1)} onClick={() => setFiles(files.filter(f => f.id !== file.id))}><X size={16}/></button>}</>}
      </div>{created ? codeLines(file.text.split('\n')) : <textarea className="editor mono" aria-label={'File contents '+(i+1)} value={file.text} onChange={e => edit(file.id,'text',e.target.value)}/>}</div>)}
    {!created && <>{duplicate && <small role="status">Give each file a distinct filename.</small>}<div className="between">
      <button className="btn" onClick={() => setFiles([...files,{id:nextId.current++,name:'',text:''}])}><Plus size={14}/>Add file</button>
      <div className="row"><select aria-label="Gist visibility" value={visibility} onChange={e => setVisibility(e.target.value)}><option value="secret">Secret</option><option value="public">Public</option></select><button className="btn primary" disabled={!valid} onClick={() => setCreated(true)}>Create {visibility} gist</button></div></div></>}
  </RepoFrame>
}

const trafficSeries = {
  Visitors:{ total:[42,58,51,37,68,82,60,45,78,65,94,110,86,96], unique:[18,26,20,15,31,38,29,20,33,28,43,51,34,41], totalLabel:'Views', uniqueLabel:'Unique visitors' },
  'Git clones':{ total:[12,16,9,13,26,24,17,21,14,28,34,22,38,27], unique:[5,7,4,6,9,12,8,12,6,14,18,11,19,13], totalLabel:'Clones', uniqueLabel:'Unique cloners' },
}

export function TrafficGraph() {
  const [metric,setMetric] = useState<keyof typeof trafficSeries>('Visitors')
  const [day,setDay] = useState(13)
  const data = trafficSeries[metric]
  const max = Math.ceil(Math.max(...data.total)/10)*10
  const x = (i: number) => 8+i*284/13
  const y = (n: number) => 96-n*88/max
  const series = [data.total,data.unique]
  return <RepoFrame path="northstar / atlas / Insights" title="Traffic" icon={<ChartNoAxesCombined size={16}/>}>
    <div className="tabs">{(Object.keys(trafficSeries) as (keyof typeof trafficSeries)[]).map(key => <button key={key} aria-pressed={metric === key} onClick={() => setMetric(key)}>{key}</button>)}</div>
    <div className="box"><div className="cell tint between"><strong>{metric}</strong><small>November 1–14</small></div>
      <div className="cell stack"><div className="between"><div className="stack"><small>{data.totalLabel} · 14 days</small><strong className="metric">{data.total.reduce((a,b) => a+b,0)}</strong></div>
        <small className="row"><span className="blue">● {data.totalLabel}</span><span className="ok">● {data.uniqueLabel}</span></small></div>
        <svg className="chart" viewBox="0 0 300 104" preserveAspectRatio="none" role="img" aria-label={metric+' trend from November 1 to 14'}
          onPointerMove={e => {
            const rect = e.currentTarget.getBoundingClientRect()
            const chartX = (e.clientX - rect.left) * 300 / rect.width
            setDay(Math.max(0, Math.min(13, Math.round((chartX - 8) * 13 / 284))))
          }}>
          {[0,.5,1].map(v => <line key={v} x1="8" x2="292" y1={y(v*max)} y2={y(v*max)} stroke="var(--gh-border)" strokeDasharray="3 3"/>)}
          {series.map((values,i) => <polyline key={i} points={values.map((v,j) => x(j)+','+y(v)).join(' ')} fill="none" stroke={i ? 'var(--gh-green)' : 'var(--gh-accent)'} strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}
          <line x1={x(day)} x2={x(day)} y1="4" y2="98" stroke="var(--gh-muted)" strokeDasharray="2 3"/>
          {series.map((values,i) => <circle key={i} cx={x(day)} cy={y(values[day])} r="3.5" fill={i ? 'var(--gh-green)' : 'var(--gh-accent)'} stroke="var(--gh-canvas)"/>)}
        </svg>
        <input className="chart-range" aria-label="Traffic day" aria-valuetext={'November '+(day+1)} type="range" min="0" max="13" value={day} onChange={e => setDay(Number(e.target.value))}/>
        <div className="between" aria-live="polite"><strong>Nov {day+1}</strong><small>{data.total[day]} {data.totalLabel.toLowerCase()} · {data.unique[day]} {data.uniqueLabel.toLowerCase()}</small></div>
      </div></div>
  </RepoFrame>
}
