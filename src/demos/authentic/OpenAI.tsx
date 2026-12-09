import { useState } from 'react'
import {
  ArrowUp, Brain, Check, CircleCheck, Code, GitBranch, GitPullRequest, Globe, PanelTop,
} from 'lucide-react'
import { Study, Tag, Range, Attachments, AttachButton } from './Study'

const chatTools = [
  { label: 'Search', icon: Globe },
  { label: 'Reason', icon: Brain },
  { label: 'Canvas', icon: PanelTop },
]

export function OpenAiChatComposer() {
  const [model, setModel] = useState('GPT-4o')
  const [activeTools, setActiveTools] = useState<string[]>([])
  const [prompt, setPrompt] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [sent, setSent] = useState<{ text: string; tags: string[] } | null>(null)

  function toggleTool(tool: string) {
    setActiveTools(previous => previous.includes(tool) ? previous.filter(item => item !== tool) : [...previous, tool])
  }

  return (
    <Study family="openai">
      <section className="bt-panel bt-stack bt-chat">
        <div className="bt-row">
          <h2>ChatGPT</h2>
          <select className="bt-select bt-chat-model" aria-label="ChatGPT model" value={model} onChange={event => setModel(event.target.value)}>
            <option>GPT-4o</option><option>GPT-4.1</option><option>o3</option>
          </select>
        </div>
        {sent && (
          <div className="bt-message" role="status">
            <p>{sent.text}</p>
            <div className="bt-row">{sent.tags.map((tag, index) => <Tag key={index}>{tag}</Tag>)}</div>
          </div>
        )}
        <form className="bt-panel bt-composer" onSubmit={event => {
          event.preventDefault()
          if (!prompt.trim() && !files.length) return
          setSent({ text: prompt.trim(), tags: [model, ...activeTools, ...files.map(file => file.name)] })
          setPrompt('')
          setFiles([])
        }}>
          <textarea aria-label="Message ChatGPT" placeholder="Ask anything" value={prompt}
            onChange={event => setPrompt(event.target.value)} onKeyDown={event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }
            }} />
          <Attachments files={files} setFiles={setFiles} />
          <div className="bt-row">
            <AttachButton onAttach={items => setFiles([...files, ...items])} />
            {chatTools.map(({ label, icon: Icon }) => (
              <button type="button" key={label} className="bt-button bt-pill" aria-pressed={activeTools.includes(label)} onClick={() => toggleTool(label)}>
                <Icon size={14} />{label}
              </button>
            ))}
            <button type="submit" className="bt-button bt-primary bt-icon bt-pill" aria-label="Send message" disabled={!prompt.trim() && !files.length}><ArrowUp size={17} /></button>
          </div>
        </form>
      </section>
    </Study>
  )
}

const reasoningSummary = [
  { title: 'Defined the comparison', summary: 'Compared sun exposure by direction and time of day.' },
  { title: 'Checked the growing conditions', summary: 'Used the herbs’ preference for mild morning sun.' },
  { title: 'Summarized the result', summary: 'Recommended an east-facing window for the stated conditions.' },
]

export function OpenAiReasoningTrace() {
  return (
    <Study family="openai">
      <article className="bt-panel bt-stack bt-reasoning">
        <details className="bt-disclosure" open>
          <summary><Brain size={14} /> Thought for 12s</summary>
          <ol className="bt-timeline" aria-label="Example reasoning summary">
            {reasoningSummary.map(step => (
              <li key={step.title}>
                <details className="bt-disclosure">
                  <summary>{step.title}</summary><p className="bt-muted">{step.summary}</p>
                </details>
              </li>
            ))}
          </ol>
        </details>
        <p>An east-facing window gives your herbs gentle morning light while keeping them out of the hottest afternoon sun.</p>
      </article>
    </Study>
  )
}

export function OpenAiPlayground() {
  const [systemPrompt, setSystemPrompt] = useState('Write one short, practical suggestion.')
  const [userPrompt, setUserPrompt] = useState('How should I start a balcony herb garden?')
  const [temperature, setTemperature] = useState(0.7)
  const [tokens, setTokens] = useState(512)
  const [showRequest, setShowRequest] = useState(false)
  const request = {
    model: 'gpt-4.1-mini',
    input: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
    temperature,
    max_output_tokens: tokens,
  }

  return (
    <Study family="openai">
      <div className="bt-panel bt-stack bt-playground">
        <div className="bt-row bt-between"><h2>Playground</h2><Tag>gpt-4.1-mini</Tag></div>
        <div className="bt-split">
          <div className="bt-stack">
            <label className="bt-label">System<textarea className="bt-field" rows={2} value={systemPrompt} onChange={event => setSystemPrompt(event.target.value)} /></label>
            <label className="bt-label">User<textarea className="bt-field" rows={2} value={userPrompt} onChange={event => setUserPrompt(event.target.value)} /></label>
          </div>
          <div className="bt-stack bt-parameters">
            <h3>Parameters</h3>
            <Range label="Temperature" value={temperature} onChange={setTemperature} max={2} step={0.1} />
            <Range label="Max output tokens" value={tokens} onChange={setTokens} min={64} max={2048} step={64} />
            <button type="button" className="bt-button bt-primary" aria-expanded={showRequest} onClick={() => setShowRequest(!showRequest)}>
              <Code size={15} />{showRequest ? 'Hide request' : 'Preview request'}
            </button>
          </div>
        </div>
        {showRequest && <pre className="bt-pre" aria-label="Request JSON">{JSON.stringify(request, null, 2)}</pre>}
      </div>
    </Study>
  )
}

const usageRows = [
  { model: 'GPT-4.1', rpm: [364, 500], tpm: [24080, 30000] },
  { model: 'GPT-4.1 mini', rpm: [148, 500], tpm: [16400, 200000] },
]

export function OpenAiUsageMeter() {
  const [selected, setSelected] = useState(0)
  const { rpm, tpm } = usageRows[selected]

  return (
    <Study family="openai">
      <section className="bt-panel bt-stack bt-usage">
        <div className="bt-row bt-between"><h2>Rate limits</h2><Tag tone="good"><span className="bt-dot" />Usage tier 1</Tag></div>
        <select className="bt-select" aria-label="Usage model" value={selected} onChange={event => setSelected(Number(event.target.value))}>
          {usageRows.map(({ model }, index) => <option key={model} value={index}>{model}</option>)}
        </select>
        {[{ label: 'Requests per minute (RPM)', values: rpm }, { label: 'Tokens per minute (TPM)', values: tpm }].map(({ label, values }) => {
          const [used, limit] = values
          return (
            <label key={label} className="bt-label">
              <span className="bt-row bt-between">{label}<strong className="bt-number">{used.toLocaleString('en-US')} / {limit.toLocaleString('en-US')}</strong></span>
              <progress className="bt-meter" max={limit} value={used} data-warning={used / limit > 0.8} aria-label={label} />
            </label>
          )
        })}
      </section>
    </Study>
  )
}

export function OpenAiCodexTask() {
  const [draftOpen, setDraftOpen] = useState(false)
  const [draftTitle, setDraftTitle] = useState('Add keyboard navigation')
  const [savedTitle, setSavedTitle] = useState('')

  return (
    <Study family="openai">
      <section className="bt-panel bt-stack bt-codex">
        <div className="bt-row bt-between"><h2 className="bt-row"><GitPullRequest size={18} />Add keyboard navigation</h2><Tag tone="good"><CircleCheck size={14} />Checks passed</Tag></div>
        <div className="bt-row bt-between">
          <code className="bt-row bt-codex-branch"><GitBranch size={14} />codex/keyboard-nav</code>
          <code className="bt-row bt-diff-count" aria-label="42 additions, 11 deletions"><span className="bt-good">+42</span><span className="bt-bad">-11</span></code>
        </div>
        <details className="bt-disclosure bt-divider">
          <summary>View diff</summary>
          <ul className="bt-list">
            <li className="bt-cell bt-row bt-between"><code>ShortcutMenu.tsx</code><code><span className="bt-good">+31</span> <span className="bt-bad">-8</span></code></li>
            <li className="bt-cell bt-row bt-between"><code>keyBindings.ts</code><code><span className="bt-good">+11</span> <span className="bt-bad">-3</span></code></li>
          </ul>
          <pre className="bt-pre"><span className="bt-bad">- onKeyDown=&#123;handleEscape&#125;</span><span className="bt-good">+ onKeyDown=&#123;handleMenuKeys&#125;</span></pre>
        </details>
        <details className="bt-disclosure">
          <summary>2 passing checks</summary>
          <div className="bt-row"><Tag tone="good"><Check size={13} />Typecheck</Tag><Tag tone="good"><Check size={13} />Unit tests</Tag></div>
        </details>
        {draftOpen ? (
          <form className="bt-stack bt-divider" onSubmit={event => {
            event.preventDefault()
            if (!draftTitle.trim()) return
            setSavedTitle(draftTitle.trim())
            setDraftOpen(false)
          }}>
            <label className="bt-label">PR title<input autoFocus className="bt-field" value={draftTitle} onChange={event => setDraftTitle(event.target.value)} /></label>
            <div className="bt-row">
              <button type="submit" className="bt-button bt-primary" disabled={!draftTitle.trim()}>Save local draft</button>
              <button type="button" className="bt-button" onClick={() => setDraftOpen(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <div className="bt-row">
            <button type="button" className="bt-button bt-primary" onClick={() => { setDraftTitle(savedTitle || 'Add keyboard navigation'); setDraftOpen(true) }}>
              <GitPullRequest size={16} />{savedTitle ? 'Edit PR draft' : 'Create PR'}
            </button>
            {savedTitle && <span role="status" className="bt-muted bt-wrap">Local draft · {savedTitle}</span>}
          </div>
        )}
      </section>
    </Study>
  )
}
