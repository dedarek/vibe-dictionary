import type { ReactNode } from 'react'

const primerStyles = `
.gh-case {color-scheme:light;--gh-canvas:light-dark(#fff,#0d1117);--gh-inset:light-dark(#f6f8fa,#151b23);--gh-border:light-dark(#d1d9e0,#3d444d);--gh-fg:light-dark(#1f2328,#f0f6fc);--gh-muted:light-dark(#59636e,#9198a1);--gh-accent:light-dark(#0969da,#4493f8);--gh-green:light-dark(#1a7f37,#3fb950);--gh-purple:light-dark(#8250df,#ab7df8);box-sizing:border-box;min-width:0;width:100%;overflow:hidden;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-canvas);color:var(--gh-fg);font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:start}
.dark .gh-case,[data-theme=dark] .gh-case {color-scheme:dark}
.gh-case .gh-head {display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;background:var(--gh-inset);border-bottom:1px solid var(--gh-border);font-weight:600}
.gh-case .gh-head svg {color:var(--gh-muted)}
.gh-case button,.gh-case input {font:inherit;color:inherit}
.gh-case button,.gh-case label,.gh-case summary {cursor:pointer}
.gh-case :focus-visible {outline:2px solid var(--gh-accent);outline-offset:-2px}
.gh-case .gh-pad {padding:12px}
.gh-case .gh-row {display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0}
.gh-case small,.gh-case .gh-muted {color:var(--gh-muted)}
.gh-case .gh-line {padding:8px 12px;border-bottom:1px solid var(--gh-border)}
.gh-case .gh-line:last-child {border-bottom:none}
.gh-case .gh-good {color:var(--gh-green)}
.gh-case .gh-closed {color:var(--gh-purple)}
.gh-case .gh-button {padding:3px 10px;border:1px solid var(--gh-border);border-radius:6px;background:var(--gh-inset);box-shadow:0 1px 0 light-dark(#1f23280a,#0003);font-size:12px;font-weight:550}
.gh-case button:hover,.gh-case summary:hover {color:var(--gh-accent)}
.gh-case .gh-counter {background:light-dark(#818b981f,#656c7633);border-radius:14px;padding:0 6px;font-size:12px}
.gh-case summary {display:flex;align-items:center;gap:6px;list-style:none}
.gh-case summary::-webkit-details-marker {display:none}
.gh-case details[open] summary .gh-caret {transform:rotate(90deg)}
.gh-case .gh-diff {display:grid;grid-template-columns:27px minmax(0,1fr);font:12px/1.8 ui-monospace,monospace;overflow-wrap:anywhere}
.gh-case .gh-diff span {padding-inline:6px;text-align:right;opacity:.7}
.gh-case .gh-minus {background:light-dark(#ffebe9,#3c1618)}
.gh-case .gh-plus {background:light-dark(#dafbe1,#12261e)}
.gh-case .gh-hunk {padding:4px 10px;color:var(--gh-muted);background:light-dark(#ddf4ff,#152537);font:12px/1.6 ui-monospace,monospace}
.gh-case .gh-state {display:flex;align-items:center;gap:4px;font-weight:400;color:var(--gh-muted)}
.gh-case .gh-state[aria-pressed=true] {font-weight:600;color:var(--gh-fg)}
.gh-case .gh-pill {display:inline-flex;align-items:center;gap:4px;border:1px solid var(--gh-border);border-radius:20px;padding:1px 8px;font-size:12px;font-weight:550}
.gh-case .gh-pill i {border-radius:100%;width:9px;height:9px}
.gh-case input[type=checkbox] {accent-color:var(--gh-accent)}
.gh-case .gh-progress {height:6px;border-radius:8px;background:var(--gh-border);overflow:hidden;flex:1 1 50px}
.gh-case .gh-progress i {display:block;height:100%;background:var(--gh-green)}
.gh-case .gh-tasks {display:grid;gap:5px;margin:10px 0 0}
.gh-case .gh-tasks label {display:flex;align-items:center;gap:8px}
.gh-case .gh-task-done {color:var(--gh-muted);text-decoration:line-through}
.gh-case .gh-filter {width:100%;background:var(--gh-canvas);border:1px solid var(--gh-border);padding:4px 8px;border-radius:6px}
.gh-case .gh-pop {border:1px solid var(--gh-border);border-radius:8px;margin-top:9px;box-shadow:0 4px 12px light-dark(#1f232815,#0004)}
.gh-case .gh-pop label {display:flex;align-items:center;gap:7px}
@media(pointer:coarse){.gh-case .gh-state,.gh-case .gh-tasks label,.gh-case .gh-button,.gh-case summary {min-height:40px}}
`
export function PrimerBox({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="gh-case w-full" aria-label={label}>
      <style href="vibe-github-primer" precedence="default">
        {primerStyles}
      </style>
      {children}
    </section>
  )
}
