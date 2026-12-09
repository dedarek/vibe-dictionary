import { useState, type ReactNode } from 'react'
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleX,
  FileCode2,
  Minus,
  Plus,
  Search,
  X,
} from 'lucide-react'

const workbenchStyles = `
.vsc-case {color-scheme:light;--vc-editor:light-dark(#fff,#1f1f1f);--vc-side:light-dark(#f8f8f8,#181818);--vc-text:light-dark(#3b3b3b,#ccc);--vc-line:light-dark(#e5e5e5,#2b2b2b);--vc-blue:light-dark(#005fb8,#4daafc);--vc-muted:light-dark(#616161,#a0a0a0);--vc-selected:light-dark(#e8f2ff,#243951);background:var(--vc-editor);color:var(--vc-text);width:100%;min-width:0;box-sizing:border-box;overflow:hidden;border:1px solid var(--vc-line);border-radius:6px;font:13px/1.55 "Segoe UI",system-ui,sans-serif}
.dark .vsc-case,[data-theme=dark] .vsc-case {color-scheme:dark}
.vsc-case header,.vsc-case .vc-bar {display:flex;align-items:center;gap:8px;background:var(--vc-side);padding:8px 12px;border-bottom:1px solid var(--vc-line)}
.vsc-case header {font-size:11px;letter-spacing:.055em;text-transform:uppercase}
.vsc-case .vc-file {border-top:2px solid var(--vc-blue);background:var(--vc-editor);width:fit-content;font:italic 13px "Segoe UI",sans-serif;letter-spacing:0;text-transform:none}
.vsc-case .vc-file svg,.vsc-case .vc-kind {color:var(--vc-blue)}
.vsc-case .vc-lines {padding-block:9px;font:13px/1.75 Consolas,"SFMono-Regular",monospace}
.vsc-case .vc-line {display:grid;grid-template-columns:27px 20px minmax(0,1fr);align-items:baseline;padding-right:8px}
.vsc-case code {white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}
.vsc-case .vc-n {color:var(--vc-muted);font-size:11px;text-align:right;padding-right:5px}
.vsc-case .vc-key {color:light-dark(#0000ff,#569cd6)}
.vsc-case .vc-row {display:flex;align-items:center;gap:7px;padding:4px 12px;text-align:left;width:100%}
.vsc-case button {font:inherit;color:inherit;cursor:pointer}
.vsc-case button:hover {background:var(--vc-selected)}
.vsc-case :focus-visible {outline:1px solid var(--vc-blue);outline-offset:-1px}
.vsc-case .vc-tool {display:inline-grid;place-items:center;min-width:24px;min-height:24px;border:0;background:transparent}
.vsc-case .vc-line .vc-tool {min-width:18px;min-height:20px;align-self:center}
.vsc-case summary {cursor:pointer;list-style:none}
.vsc-case summary::-webkit-details-marker {display:none}
.vsc-case details:not([open]) > summary svg {transform:rotate(-90deg)}
.vsc-case .vc-group {background:var(--vc-side);font-size:11px;text-transform:uppercase;font-weight:650}
.vsc-case .vc-count {margin-left:auto;padding:0 6px;border-radius:10px;background:var(--vc-line);font-size:11px}
.vsc-case .vc-row small,.vsc-case .vc-bar small {color:var(--vc-muted)}
.vsc-case [aria-pressed=true].vc-row {background:var(--vc-selected)}
.vsc-case .vc-row .vc-tool {margin-left:auto}
.vsc-case .vc-find {display:flex;align-items:center;gap:3px;flex-wrap:wrap;padding:6px 9px;background:var(--vc-side);border-bottom:1px solid var(--vc-line)}
.vsc-case input {flex:1 1 76px;min-width:0;background:var(--vc-editor);color:inherit;border:1px solid var(--vc-line);padding:3px 6px;font:inherit}
.vsc-case mark {color:inherit;background:light-dark(#fff3a0,#51432a)}
.vsc-case mark[data-current=true] {outline:1px solid light-dark(#a35c00,#e49b4d);background:light-dark(#ffce89,#724c24)}
.vsc-case .vc-break {border-radius:50%;width:10px;height:10px;border:1px solid #ad3536}
.vsc-case [aria-pressed=true] .vc-break {background:#e51400}
.vsc-case footer {border-top:1px solid var(--vc-line);padding:4px 12px;background:var(--vc-side);font-size:12px}
@media(pointer:coarse) {.vsc-case .vc-tool,.vsc-case .vc-line .vc-tool {min-height:38px}.vsc-case .vc-row {min-height:42px}}
`

function Workbench({ title, file, children }: { title: string; file?: string; children: ReactNode }) {
  return (
    <section className="vsc-case w-full" aria-label={title}>
      <style href="vibe-vscode-workbench" precedence="default">
        {workbenchStyles}
      </style>
      {file ? (
        <header className="vc-file">
          <FileCode2 size={14} />
          {file}
        </header>
      ) : (
        <header>{title}</header>
      )}
      {children}
    </section>
  )
}

export function VSCodeFolding() {
  const [folded, setFolded] = useState(false)
  const lines = [
    'export function palette() {',
    '  const accent = "#007acc";',
    '  return { accent };',
    '}',
    '',
    'export default palette;',
  ]
  return (
    <Workbench title="Code folding" file="palette.ts">
      <div className="vc-lines">
        {lines.map((line, index) =>
          folded && index > 0 && index < 4 ? null : (
            <div className="vc-line" key={index}>
              <span className="vc-n">{index + 1}</span>
              {index === 0 ? (
                <button
                  type="button"
                  className="vc-tool"
                  aria-expanded={!folded}
                  aria-label={folded ? 'Unfold function' : 'Fold function'}
                  onClick={() => setFolded(!folded)}
                >
                  {folded ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                </button>
              ) : (
                <span />
              )}
              <code>
                {index === 0 ? (
                  <>
                    <span className="vc-key">export function</span> palette() {'{'}
                    {folded && ' …'}
                  </>
                ) : (
                  line
                )}
              </code>
            </div>
          ),
        )}
      </div>
    </Workbench>
  )
}

export function VSCodeStaging() {
  const files = ['palette.ts', 'theme.css', 'index.ts']
  const [staged, setStaged] = useState<string[]>(['index.ts'])
  return (
    <Workbench title="Source control">
      {[true, false].map((group) => {
        const rows = files.filter((file) => staged.includes(file) === group)
        return (
          <details open key={String(group)}>
            <summary className="vc-row vc-group">
              <ChevronDown size={13} />
              {group ? 'Staged Changes' : 'Changes'}
              <span className="vc-count">{rows.length}</span>
            </summary>
            {rows.map((file) => (
              <div key={file} className="vc-row">
                <FileCode2 size={14} className="vc-kind" />
                {file}
                <small>src</small>
                <button
                  type="button"
                  className="vc-tool"
                  aria-label={(group ? 'Unstage ' : 'Stage ') + file}
                  onClick={() =>
                    setStaged(group ? staged.filter((name) => name !== file) : [...staged, file])
                  }
                >
                  {group ? <Minus size={15} /> : <Plus size={15} />}
                </button>
                <small>M</small>
              </div>
            ))}
          </details>
        )
      })}
    </Workbench>
  )
}

export function VSCodeBreakpoints() {
  const [points, setPoints] = useState<number[]>([2])
  const code = ['const rate = 24;', 'const seats = 3;', 'const total = rate * seats;']
  return (
    <Workbench title="Line breakpoints" file="billing.ts">
      <div className="vc-lines">
        {code.map((line, i) => (
          <div className="vc-line" key={line}>
            <span className="vc-n">{i + 1}</span>
            <button
              type="button"
              className="vc-tool"
              aria-label={'Breakpoint line ' + (i + 1)}
              aria-pressed={points.includes(i + 1)}
              onClick={() =>
                setPoints(points.includes(i + 1) ? points.filter((n) => n !== i + 1) : [...points, i + 1])
              }
            >
              <span className="vc-break" />
            </button>
            <code>
              <span className="vc-key">const</span>
              {line.slice(5)}
            </code>
          </div>
        ))}
      </div>
      <div className="vc-row vc-group">
        Breakpoints<span className="vc-count">{points.length}</span>
      </div>
      {code.map(
        (line, i) =>
          points.includes(i + 1) && (
            <div className="vc-row" key={line}>
              <Check size={14} />
              billing.ts<small>:{i + 1}</small>
            </div>
          ),
      )}
    </Workbench>
  )
}

const diagnostics = [
  { line: 4, code: 'send(label);', message: "Cannot find name 'label'.", error: true },
  { line: 7, code: 'const draft = true;', message: "'draft' is declared but never read.", error: false },
]
export function VSCodeProblems() {
  const [index, setIndex] = useState(0)
  const active = diagnostics[index]
  return (
    <Workbench title="Problems panel" file="index.ts">
      <div className="vc-lines">
        <div className="vc-line">
          <span className="vc-n">{active.line}</span>
          <span />
          <code>{active.code}</code>
        </div>
      </div>
      <div className="vc-row vc-group">
        Problems<span className="vc-count">2</span>
      </div>
      {diagnostics.map((item, i) => (
        <button
          type="button"
          className="vc-row"
          key={item.line}
          aria-pressed={i === index}
          onClick={() => setIndex(i)}
        >
          {item.error ? (
            <CircleX size={14} color="#f14c4c" aria-label="Error" />
          ) : (
            <AlertTriangle size={14} color="#bf8803" aria-label="Warning" />
          )}
          <span>
            {item.message} <small>[Ln {item.line}]</small>
          </span>
        </button>
      ))}
    </Workbench>
  )
}

const findLines = ['const theme = "dawn";', 'apply(theme);', 'save(theme);']
export function VSCodeFind() {
  const [query, setQuery] = useState('theme')
  const [current, setCurrent] = useState(0)
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp('(' + escaped + ')', 'gi')
  const parts = findLines.map((line) => (query ? line.split(pattern) : [line]))
  const total = parts.reduce((sum, row) => sum + (row.length - 1) / 2, 0)
  function nextMatch(direction: number) {
    if (total) setCurrent((current + direction + total) % total)
  }
  let match = 0
  return (
    <Workbench title="Find in file" file="theme.ts">
      <div className="vc-find">
        <Search size={14} />
        <input
          aria-label="Find text"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              nextMatch(e.shiftKey ? -1 : 1)
            }
          }}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setCurrent(0)
          }}
        />
        <output>{total ? current + 1 + ' of ' + total : 'No results'}</output>
        <button
          type="button"
          className="vc-tool"
          aria-label="Previous match"
          disabled={!total}
          onClick={() => nextMatch(-1)}
        >
          <ChevronUp size={15} />
        </button>
        <button
          type="button"
          className="vc-tool"
          aria-label="Next match"
          disabled={!total}
          onClick={() => nextMatch(1)}
        >
          <ChevronDown size={15} />
        </button>
        <button
          type="button"
          className="vc-tool"
          aria-label="Clear search"
          onClick={() => {
            setQuery('')
            setCurrent(0)
          }}
        >
          <X size={14} />
        </button>
      </div>
      <div className="vc-lines">
        {parts.map((row, i) => (
          <div className="vc-line" key={i}>
            <span className="vc-n">{i + 1}</span>
            <span />
            <code>
              {row.map((part, j) => (
                <span key={j}>
                  {j % 2 === 1 ? <mark data-current={match++ === current}>{part}</mark> : part}
                </span>
              ))}
            </code>
          </div>
        ))}
      </div>
    </Workbench>
  )
}
