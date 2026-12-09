import { useId, useState } from 'react'
import {
  Archive, ArrowUp, Check, ChevronDown, FileText, Globe, Link, LockKeyhole, Plus,
  Settings, Users, X,
} from 'lucide-react'
import { createStudy, IconButton, CopyButton, Tag, Toggle, Attachments, AttachButton } from './Study'

const GoogleStudy = createStudy('google', `
.bt-study[data-family="google"] {
  --font: "Google Sans", Roboto, Arial, sans-serif;
  --surface: light-dark(#fff, #1e1f20);
  --soft: light-dark(#e9eef6, #282a2c); --ink: light-dark(#1f1f1f, #e3e3e3);
  --muted: light-dark(#444746, #c4c7c5); --line: light-dark(#c4c7c5, #545758);
  --accent: light-dark(#0b57d0, #a8c7fa); --on-accent: light-dark(#fff, #062e6f);
  --selected: light-dark(#d3e3fd, #334a72); --selected-ink: light-dark(#041e49, #d3e3fd);
  --radius: 24px; --control: 18px;
}

.bt-rail-layout { display: grid; grid-template-columns: 75px minmax(0, 1fr); padding: 0; overflow: hidden; }
.bt-rail { display: grid; gap: 10px; align-content: start; padding: 12px 4px; background: var(--soft); }
.bt-rail .bt-button { display: grid; justify-items: center; gap: 3px; min-height: 54px; font-size: 11px; padding: 1px; border: 0; background: none; }
.bt-rail .bt-button > span:first-child { display: grid; place-items: center; width: 56px; height: 32px; border-radius: 18px; }
.bt-rail .bt-button[aria-current="page"] > span:first-child { background: var(--selected); color: var(--selected-ink); }
.bt-rail-content { align-content: start; padding: clamp(10px, 4cqi, 22px); }
.bt-rail-content .bt-cell { overflow-wrap: anywhere; }
.bt-fab { min-height: 56px; padding-inline: 16px; border: 0; border-radius: 16px; color: var(--accent); background: var(--selected); box-shadow: 0 3px 8px #0002; justify-self: end; }
.bt-fab:hover:not(:disabled) { background: var(--selected); filter: brightness(.95); }
.bt-gemini { --composer-surface: light-dark(#f8fafd, #282a2c); }
.bt-gemini .bt-composer { background: var(--composer-surface); }
.bt-gemini .bt-composer .bt-button:not(.bt-primary), .bt-gems .bt-button { border-color: transparent; background: var(--soft); }
.bt-gemini .bt-composer .bt-button[aria-pressed="true"], .bt-gems .bt-button[aria-pressed="true"] { background: var(--selected); color: var(--accent); }
.bt-share { border-radius: 28px; }
.bt-share h2 { font-weight: 500; }
.bt-share .bt-select { border-color: transparent; }
.bt-share .bt-primary { padding-inline: 20px; }

.bt-share-person { flex: 1 1 160px; flex-wrap: nowrap; }
.bt-share-person small { display: block; overflow-wrap: anywhere; }
.bt-share-access { flex-wrap: nowrap; flex: 1 1 auto; }
.bt-share-copy .bt-button:not(.bt-primary) { color: var(--accent); }
.bt-material-chips .bt-button { min-height: 32px; border-radius: 8px; }
.bt-material-chips .bt-button[aria-pressed="true"], .bt-segments .bt-button[aria-pressed="true"] { border-color: var(--line); }
.bt-doc-icon { color: var(--accent); }
.bt-doc-icon[data-kind="Sheets"] { color: var(--good); }
.bt-segments { display: inline-flex; max-width: 100%; }
.bt-segments .bt-button { min-height: 40px; border-radius: 0; padding-inline: clamp(7px, 2cqi, 15px); }
.bt-segments .bt-button + .bt-button { margin-inline-start: -1px; }
.bt-segments .bt-button:first-child { border-radius: 22px 0 0 22px; }
.bt-segments .bt-button:last-child { border-radius: 0 22px 22px 0; }
.bt-segments .bt-button[aria-pressed="true"] { z-index: 1; }
.bt-ripple { position: relative; overflow: hidden; isolation: isolate; }
.bt-ripple::after { content: ''; position: absolute; z-index: -1; inset: 0; border-radius: inherit; background: currentColor; transform: scale(0); opacity: 0; }
.bt-ripple:active::after { transform: scale(1); opacity: .14; transition: transform 200ms, opacity 150ms; }
.bt-morph { display: inline-flex; width: 0; opacity: 0; margin-inline-end: -6px; transform: scale(.3); transition: width 160ms, opacity 160ms, transform 180ms, margin 160ms; }
[aria-pressed="true"] > .bt-morph { width: 15px; opacity: 1; margin: 0; transform: scale(1); }
.bt-overview h2 { color: light-dark(#174ea6, #a8c7fa); font-size: 17px; font-weight: 600; }
.bt-citations .bt-button { min-height: 28px; font-size: 12px; padding-inline: 8px; }
.bt-citations .bt-button[aria-pressed="true"] { border-color: transparent; }
.bt-overview .bt-panel { background: var(--soft); border-color: transparent; border-radius: 13px; padding: 12px; gap: 4px; }
.bt-overview a { color: var(--accent); font-weight: 600; }
.bt-overview .bt-disclosure-button { justify-self: start; color: var(--accent); }
@container (max-width: 350px) {
  .bt-rail-layout { grid-template-columns: 59px minmax(0,1fr); }
  .bt-rail .bt-button > span:first-child { width: 45px; }
}
`)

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
    <GoogleStudy>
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
    </GoogleStudy>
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
    <GoogleStudy>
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
    </GoogleStudy>
  )
}

export function GoogleWorkspaceShare() {
  const [open, setOpen] = useState(true)
  const [access, setAccess] = useState('Restricted')
  const [role, setRole] = useState('Viewer')
  const [memberRole, setMemberRole] = useState('Editor')
  const title = useId()

  return (
    <GoogleStudy>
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
    </GoogleStudy>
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
    <GoogleStudy>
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
    </GoogleStudy>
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
    <GoogleStudy>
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
    </GoogleStudy>
  )
}
