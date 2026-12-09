import { useId, useState } from 'react'
import {
  Archive, ArrowUp, Check, ChevronDown, FileText, Globe, Link, LockKeyhole, Plus,
  Settings, Users, X,
} from 'lucide-react'
import { Study, IconButton, CopyButton, Tag, Toggle, Attachments, AttachButton } from './Study'

const railDestinations = [
  { name: 'Notes', icon: FileText },
  { name: 'Archive', icon: Archive },
  { name: 'Settings', icon: Settings },
]

export function GoogleNavigationRail() {
  const [destination, setDestination] = useState('Notes')
  const [notes, setNotes] = useState(['Field observations'])
  const [composing, setComposing] = useState(false)
  const [draft, setDraft] = useState('')
  const [reminders, setReminders] = useState(true)

  return (
    <Study family="google">
      <div className="bt-panel bt-rail-layout">
        <nav aria-label="Notes navigation" className="bt-rail">
          {railDestinations.map(({ name, icon: Icon }) => (
            <button type="button" key={name} className="bt-button" aria-current={destination === name ? 'page' : undefined}
              onClick={() => { setDestination(name); setComposing(false) }}>
              <span><Icon size={19} /></span><span>{name}</span>
            </button>
          ))}
        </nav>
        <section className="bt-rail-content bt-stack">
          <h2>{destination}</h2>
          {destination === 'Notes' && (
            <>
              <ul className="bt-list">{notes.map((note, index) => <li className="bt-cell" key={index}>{note}</li>)}</ul>
              {composing ? (
                <form className="bt-stack" onSubmit={event => {
                  event.preventDefault()
                  if (!draft.trim()) return
                  setNotes([...notes, draft.trim()])
                  setDraft('')
                  setComposing(false)
                }}>
                  <label className="bt-label">Note title<input autoFocus className="bt-field" value={draft} onChange={event => setDraft(event.target.value)} /></label>
                  <button className="bt-button bt-primary" disabled={!draft.trim()}>Save note</button>
                </form>
              ) : (
                <button type="button" className="bt-button bt-fab" onClick={() => setComposing(true)}><Plus size={21} />New note</button>
              )}
            </>
          )}
          {destination === 'Archive' && <p className="bt-muted">No archived notes</p>}
          {destination === 'Settings' && <Toggle active={reminders} onClick={() => setReminders(!reminders)}>Note reminders</Toggle>}
        </section>
      </div>
    </Study>
  )
}

const gems = ['Writing editor', 'Brainstormer', 'Learning coach']
const geminiTools = ['Canvas', 'Deep Research'] as const

function GeminiSparkle({ size = 18 }: { size?: number }) {
  const gradient = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="2" y1="19" x2="22" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2869ee" /><stop offset=".54" stopColor="#5589ee" /><stop offset="1" stopColor="#a477e4" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradient})`} d="M12 0c.85 7.15 4.85 11.15 12 12-7.15.85-11.15 4.85-12 12C11.15 16.85 7.15 12.85 0 12 7.15 11.15 11.15 7.15 12 0Z" />
    </svg>
  )
}

export function GoogleGeminiComposer() {
  const [gem, setGem] = useState('')
  const [mode, setMode] = useState<(typeof geminiTools)[number] | ''>('')
  const [files, setFiles] = useState<File[]>([])
  const [prompt, setPrompt] = useState('')
  const [sent, setSent] = useState<{ prompt: string; labels: string[] } | null>(null)

  return (
    <Study family="google">
      <section className="bt-panel bt-stack bt-gemini">
        <h2 className="bt-row"><GeminiSparkle size={23} />Gemini</h2>
        {sent && <div className="bt-message" role="status"><strong>{sent.prompt}</strong><div className="bt-row">{sent.labels.map((label, index) => <Tag key={index}>{label}</Tag>)}</div></div>}
        <form className="bt-panel bt-composer" onSubmit={event => {
          event.preventDefault()
          if (!prompt.trim() && !files.length) return
          setSent({ prompt: prompt.trim(), labels: [gem, mode, ...files.map(file => file.name)].filter(Boolean) })
          setPrompt('')
          setFiles([])
        }}>
          <textarea aria-label="Ask Gemini" placeholder="Ask Gemini" value={prompt} onChange={event => setPrompt(event.target.value)} />
          <Attachments files={files} setFiles={setFiles} />
          <div className="bt-row" role="group" aria-label="Composer tools">
            <AttachButton onAttach={items => setFiles([...files, ...items])} />
            {geminiTools.map(tool => <Toggle key={tool} active={mode === tool} onClick={() => setMode(mode === tool ? '' : tool)}>{tool}</Toggle>)}
            <button type="submit" className="bt-button bt-primary bt-icon bt-pill" aria-label="Send prompt" disabled={!prompt.trim() && !files.length}><ArrowUp size={18} /></button>
          </div>
        </form>
        <div className="bt-row bt-gems" role="group" aria-label="Gems">
          {gems.map(item => <Toggle key={item} active={gem === item} onClick={() => setGem(gem === item ? '' : item)}><GeminiSparkle size={13} />{item}</Toggle>)}
        </div>
      </section>
    </Study>
  )
}

export function GoogleWorkspaceShare() {
  const [open, setOpen] = useState(true)
  const [access, setAccess] = useState('Restricted')
  const [role, setRole] = useState('Viewer')
  const [memberRole, setMemberRole] = useState('Editor')
  const title = useId()

  return (
    <Study family="google">
      {open ? (
        <section role="dialog" aria-labelledby={title} className="bt-panel bt-share bt-stack" onKeyDown={event => {
          if (event.key === 'Escape') { event.stopPropagation(); setOpen(false) }
        }}>
          <div className="bt-row bt-between"><h2 id={title}>Share “Garden study”</h2><IconButton label="Close sharing" onClick={() => setOpen(false)}><X size={17} /></IconButton></div>
          <h3>People with access</h3>
          <div className="bt-row bt-between">
            <span className="bt-row bt-share-person">
              <span className="bt-avatar"><img src={`${import.meta.env.BASE_URL}avatars/aspen-lubin.webp`} alt="" /></span>
              <span>Jamie Lee (you)<small className="bt-muted">jamie@example.com</small></span>
            </span>
            <span className="bt-muted">Owner</span>
          </div>
          <div className="bt-row bt-between">
            <span className="bt-row bt-share-person">
              <span className="bt-avatar"><img src={`${import.meta.env.BASE_URL}avatars/kianna-vaccaro.webp`} alt="" /></span>
              <span>Mira Park<small className="bt-muted">mira@example.com</small></span>
            </span>
            <select className="bt-select" aria-label="Mira Park role" value={memberRole} onChange={event => setMemberRole(event.target.value)}>
              <option>Editor</option><option>Commenter</option><option>Viewer</option>
            </select>
          </div>
          <h3 className="bt-divider">General access</h3>
          <div className="bt-row bt-between">
            <span className="bt-row bt-share-access"><span className="bt-avatar" aria-hidden="true">{access === 'Restricted' ? <LockKeyhole size={16} /> : <Globe size={16} />}</span>
              <select className="bt-select" aria-label="General access" value={access} onChange={event => setAccess(event.target.value)}>
                <option>Restricted</option><option>Anyone with the link</option>
              </select>
            </span>
            {access !== 'Restricted' && (
              <select className="bt-select" aria-label="Link role" value={role} onChange={event => setRole(event.target.value)}>
                <option>Viewer</option><option>Commenter</option><option>Editor</option>
              </select>
            )}
          </div>
          <div className="bt-row bt-between bt-divider bt-share-copy">
            <CopyButton value="https://docs.example.com/document/garden-study" label="Copy link" />
            <button type="button" className="bt-button bt-primary" onClick={() => setOpen(false)}>Done</button>
          </div>
        </section>
      ) : <div className="bt-panel bt-row bt-between"><h2>Garden study</h2><button type="button" className="bt-button bt-primary" onClick={() => setOpen(true)}><Users size={16} />Share</button></div>}
    </Study>
  )
}

const libraryEntries = [
  { name: 'Design brief', kind: 'Docs', shared: true, starred: true },
  { name: 'Release notes', kind: 'Docs', shared: false, starred: true },
  { name: 'Roadmap', kind: 'Sheets', shared: true, starred: false },
  { name: 'Research log', kind: 'Sheets', shared: true, starred: true },
]

export function GoogleSegmentedFilters() {
  const [segment, setSegment] = useState('All')
  const [starred, setStarred] = useState(false)
  const [shared, setShared] = useState(false)
  const visible = libraryEntries.filter(item =>
    (segment === 'All' || item.kind === segment) && (!starred || item.starred) && (!shared || item.shared))

  return (
    <Study family="google">
      <div className="bt-panel bt-stack">
        <div className="bt-segments" role="group" aria-label="File type">
          {['All', 'Docs', 'Sheets'].map(item => (
            <button type="button" className="bt-button bt-ripple" key={item} aria-pressed={item === segment} onClick={() => setSegment(item)}>
              <span className="bt-morph"><Check size={15} /></span>{item}
            </button>
          ))}
        </div>
        <div className="bt-row bt-material-chips" role="group" aria-label="Filters">
          {[{ label: 'Starred', active: starred, change: setStarred }, { label: 'Shared', active: shared, change: setShared }].map(filter => (
            <button type="button" key={filter.label} className="bt-button bt-ripple" aria-pressed={filter.active} onClick={() => filter.change(!filter.active)}>
              <span className="bt-morph"><Check size={15} /></span>{filter.label}
            </button>
          ))}
        </div>
        <ul className="bt-list">
          {visible.map(item => <li className="bt-cell bt-row" key={item.name}><FileText size={16} className="bt-doc-icon" data-kind={item.kind} />{item.name}<span className="bt-muted">{item.kind}</span></li>)}
          {visible.length === 0 && <li className="bt-cell bt-muted">No matching files</li>}
        </ul>
      </div>
    </Study>
  )
}

const overviewSources = [
  { title: 'Solar energy basics', publisher: 'U.S. Department of Energy', excerpt: 'Photovoltaic materials convert sunlight into electricity.', href: 'https://www.energy.gov/eere/solar/solar-photovoltaic-technology-basics' },
  { title: 'Solar radiation', publisher: 'U.S. Department of Energy', excerpt: 'Cloud cover changes the amount and type of solar radiation reaching the surface.', href: 'https://www.energy.gov/eere/solar/solar-radiation-basics' },
]

export function GoogleAiOverview() {
  const [expanded, setExpanded] = useState(false)
  const [source, setSource] = useState(0)
  const current = overviewSources[source]

  return (
    <Study family="google">
      <section className="bt-panel bt-overview bt-stack">
        <h2 className="bt-row"><GeminiSparkle size={20} />AI Overview</h2>
        <p>Can solar panels work on cloudy days? Yes. Panels still produce electricity from diffuse daylight, with lower output under thick cloud cover.</p>
        <div className="bt-row bt-citations" aria-label="Citation sources" role="group">
          {overviewSources.map((item, index) => (
            <Toggle key={item.title} active={expanded && source === index} onClick={() => { setSource(index); setExpanded(true) }}><Link size={13} />{item.title}</Toggle>
          ))}
        </div>
        <button type="button" className="bt-button bt-quiet bt-disclosure-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Hide sources' : 'Show sources'}<ChevronDown size={15} />
        </button>
        {expanded && (
          <article className="bt-panel bt-stack" aria-live="polite">
            <a href={current.href} target="_blank" rel="noreferrer">{current.title} · {current.publisher}</a>
            <p>{current.excerpt}</p>
          </article>
        )}
      </section>
    </Study>
  )
}
