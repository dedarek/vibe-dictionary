import { useRef, useState, type ReactNode } from 'react'
import { CheckSquare, FileText, Filter, Heading1, Lightbulb, Link2, Plus, Quote, Table2 } from 'lucide-react'

const notionStyles = `
.nt-case {color-scheme:light;width:100%;min-width:0;padding:16px;color:light-dark(#37352f,#e8e6e3);background:light-dark(#fff,#191919);border:1px solid var(--nt-line);border-radius:8px;font:14px/1.5 ui-sans-serif,system-ui,sans-serif;text-align:start;--nt-line:light-dark(#e9e8e5,#383734);--nt-soft:light-dark(#f7f6f3,#252525);--nt-muted:light-dark(#706d66,#b1aea8);--nt-blue:light-dark(#1866a2,#85bced)}
.dark .nt-case,[data-theme="dark"] .nt-case {color-scheme:dark}
.nt-case * {box-sizing:border-box}
.nt-case h3 {font-size:20px;line-height:1.25;letter-spacing:-.035em;margin:0 0 13px;font-weight:720}
.nt-case button,.nt-case select,.nt-case input,.nt-case textarea {font:inherit;color:inherit;max-width:100%}
.nt-case button,.nt-case select,.nt-case summary {cursor:pointer}
.nt-case button {border:0;background:transparent}
.nt-case :focus-visible {outline:2px solid #2383e2;outline-offset:1px}
.nt-case .nt-line {display:flex;align-items:center;gap:7px;min-width:0}
.nt-case .nt-meta {color:var(--nt-muted);font-size:12px}
.nt-case .nt-chip {display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:4px;background:var(--nt-soft);white-space:nowrap;font-size:12px}
.nt-case .nt-chip[data-status="In progress"] {color:light-dark(#205b82,#a2cef5);background:light-dark(#deecf5,#243d50)}
.nt-case .nt-chip[data-status="Done"] {color:light-dark(#315f48,#b2dbb6);background:light-dark(#e2eee4,#283d31)}
.nt-case .nt-menu {padding:4px;border:1px solid var(--nt-line);border-radius:7px;box-shadow:0 3px 10px #0001}
.nt-case .nt-menu button {width:100%;padding:5px;display:flex;align-items:center;gap:10px;text-align:start;border-radius:4px}
.nt-case .nt-menu button:hover,.nt-case .nt-menu button:focus-visible {background:var(--nt-soft)}
.nt-case .nt-glyph {padding:4px;border:1px solid var(--nt-line);border-radius:4px}
.nt-case table {width:100%;border-collapse:collapse;font-size:13px}
.nt-case td,.nt-case th {text-align:start;padding:6px 4px;border-bottom:1px solid var(--nt-line)}
.nt-case th {font-weight:450;color:var(--nt-muted);font-size:12px}
.nt-case .nt-note {width:100%;display:block;resize:vertical;background:transparent;border:0;padding:6px;min-height:44px}
`

function NotionPage({ title, children }: { title: string; children: ReactNode }) {
  return <section aria-label={title} className="nt-case w-full">
    <style href="notion-blocks" precedence="default">{notionStyles}</style>
    <h3>{title}</h3>{children}
  </section>
}

const blockTypes = [
  { name: 'Heading 1', command: 'h1', icon: Heading1 },
  { name: 'To-do list', command: 'todo', icon: CheckSquare },
  { name: 'Quote', command: 'quote', icon: Quote },
]

export function NotionSlashMenu() {
  const [query, setQuery] = useState('/')
  const [blocks, setBlocks] = useState<string[]>([])
  const input = useRef<HTMLInputElement>(null)
  const matches = blockTypes.filter(b => (b.name + ' ' + b.command).toLowerCase().includes(query.slice(1).toLowerCase()))
  function insert(name: string) {
    setBlocks([...blocks, name])
    setQuery('')
    input.current?.focus()
  }
  return <NotionPage title="Meeting notes">
    {blocks.map((name, index) => name === 'Heading 1' ? <h4 key={index} style={{ fontSize: 18, fontWeight: 700 }}>Next steps</h4>
      : name === 'Quote' ? <blockquote key={index} style={{ borderLeft: '3px solid', paddingLeft: 8 }}>Start with the reader.</blockquote>
      : <label className="nt-line" key={index}><input type="checkbox" />Review the draft</label>)}
    <div className="nt-line"><button type="button" aria-label="Insert a block" onClick={() => { setQuery('/'); input.current?.focus() }}><Plus size={15} /></button>
      <input ref={input} aria-label="Slash command" placeholder="Type / for commands" value={query} style={{ width: '100%', border: 0, background: 'transparent', padding: 5 }}
        onChange={e => setQuery(e.target.value)} onKeyDown={e => {
          if (e.key === 'Enter' && query.startsWith('/') && matches[0]) { e.preventDefault(); insert(matches[0].name) }
          if (e.key === 'Escape') { e.stopPropagation(); setQuery('') }
        }} /></div>
    {query.startsWith('/') && <div className="nt-menu" role="group" aria-label="Basic blocks">
      {matches.map(({ name, icon: Icon }) => <button key={name} type="button" onClick={() => insert(name)}><Icon className="nt-glyph" size={27} />{name}</button>)}
      {!matches.length && <span className="nt-meta" role="status">No matching blocks</span>}
    </div>}
  </NotionPage>
}

const tasks = [
  { name: 'Cover study', status: 'Done' },
  { name: 'Type specimen', status: 'In progress' },
  { name: 'Print proof', status: 'Not started' },
]

export function NotionDatabaseFilter() {
  const [filter, setFilter] = useState('All statuses')
  return <NotionPage title="Editorial calendar">
    <div className="nt-line" style={{ justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 8 }}>
      <span className="nt-line"><Table2 size={14} />Table</span>
      <label className="nt-line" style={{ color: 'var(--nt-blue)' }}><Filter size={13} />
        <select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)} style={{ fontSize: 12 }}>
          {['All statuses', 'Not started', 'In progress', 'Done'].map(s => <option key={s}>{s}</option>)}</select></label></div>
    <table><thead><tr><th>Name</th><th>Status</th></tr></thead><tbody>
      {tasks.filter(task => filter === 'All statuses' || task.status === filter).map(task => <tr key={task.name}>
        <td><span className="nt-line"><FileText size={13} />{task.name}</span></td>
        <td><span className="nt-chip" data-status={task.status}>{task.status}</span></td></tr>)}
    </tbody></table>
  </NotionPage>
}

export function NotionToggleList() {
  const [done, setDone] = useState<string[]>(['Copy edit'])
  return <NotionPage title="Publication checklist">
    <div className="nt-line" style={{ padding: 10, background: 'var(--nt-soft)', borderRadius: 4, alignItems: 'flex-start' }}>
      <Lightbulb size={17} style={{ flexShrink: 0, color: 'light-dark(#98711f,#ebc66b)' }} />Send the proof to print after sign-off.</div>
    <details open style={{ paddingTop: 10 }}><summary>Before publishing <span className="nt-meta">{done.length}/3</span></summary>
      <div style={{ paddingLeft: 18 }}>{['Copy edit', 'Check alt text', 'Approve proof'].map(name =>
        <label key={name} className="nt-line" style={{ paddingTop: 6, textDecoration: done.includes(name) ? 'line-through' : 'none' }}>
          <input type="checkbox" checked={done.includes(name)} style={{ accentColor: '#2383e2' }}
            onChange={() => setDone(done.includes(name) ? done.filter(item => item !== name) : [...done, name])} />{name}</label>)}</div>
    </details>
  </NotionPage>
}

export function NotionSyncedBlock() {
  const [text, setText] = useState('Proofs are due on Friday.')
  return <NotionPage title="Synced block">
    {['Editorial handbook', 'Issue planning'].map((page, i) => <div key={page} style={{ marginTop: 10 }}>
      <label className="nt-line nt-meta" style={{ paddingBottom: 4 }}><FileText size={13} />{page}</label>
      <div style={{ border: '1px solid light-dark(#cd5750,#cb7975)', borderRadius: 3 }}>
        <div className="nt-line nt-meta" style={{ padding: '3px 6px' }}><Link2 size={12} />{i ? 'Synced copy' : 'Original'}</div>
        <textarea aria-label={page + ' synced text'} className="nt-note" rows={1} value={text} onChange={e => setText(e.target.value)} /></div>
    </div>)}
  </NotionPage>
}

export function NotionStatusBoard() {
  const [items, setItems] = useState(tasks.slice(1))
  return <NotionPage title="Production board">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 8 }}>
      {['Not started', 'In progress'].map(status => <section key={status} aria-label={status}>
        <div className="nt-line"><span className="nt-chip" data-status={status}>{status}</span>
          <span className="nt-meta">{items.filter(i => i.status === status).length}</span></div>
        {items.filter(item => item.status === status).map(item => <div key={item.name} style={{ border: '1px solid var(--nt-line)', borderRadius: 5, padding: 7, marginTop: 7, boxShadow: '0 1px 3px #0001' }}>
          <FileText size={14} /><strong style={{ display: 'block', margin: '4px 0', fontSize: 13 }}>{item.name}</strong>
          <select aria-label={'Status of ' + item.name} value={item.status} className="nt-chip" data-status={item.status}
            onChange={e => setItems(items.map(row => row.name === item.name ? { ...row, status: e.target.value } : row))}>
            <option>Not started</option><option>In progress</option></select>
        </div>)}</section>)}
    </div>
  </NotionPage>
}
