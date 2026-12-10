import type { ReactNode } from 'react'

// Claude's classic parchment canvas, white input surfaces and clay accent.
const claudeStyles = `
.cl-case {
  color-scheme: light;
  --paper: light-dark(#faf9f5,#262624);
  --card: light-dark(#fff,#30302e);
  --inset: light-dark(#f0eee6,#393935);
  --ink: light-dark(#282823,#f5f4ed);
  --muted: light-dark(#65645c,#b8b7ab);
  --line: light-dark(#d9d7cc,#52524a);
  --clay: light-dark(#ad5237,#e9987a);
  --serif: Georgia, "Times New Roman", serif;
  box-sizing: border-box; container-type: inline-size; width: 100%; min-width: 0;
  background: var(--paper); color: var(--ink); border: 1px solid var(--line);
  border-radius: 14px; font: 14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  text-align: start; overflow-wrap: anywhere;
}
.dark .cl-case,[data-theme="dark"] .cl-case {color-scheme:dark}
.cl-case *, .cl-case *::before {box-sizing:border-box}
.cl-case :where(p,h2,h3,blockquote,pre) {margin:0}
.cl-case :where(button,input,textarea,select) {color:inherit;font:inherit}
.cl-case :where(button,select) {cursor:pointer}
.cl-case :focus-visible {outline:2px solid var(--clay);outline-offset:2px}
.cl-case :disabled {opacity:.45;cursor:default}
.cl-case svg {flex:none}
.cl-pad {padding:clamp(14px,4cqi,26px)}
.cl-stack {display:grid;gap:14px;min-width:0}
.cl-row {display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0}
.cl-between {justify-content:space-between}
.cl-case h2,.cl-heading {font:normal clamp(22px,5.8cqi,31px)/1.16 var(--serif);letter-spacing:-.035em}
.cl-reading {font:normal 18px/1.55 var(--serif);white-space:pre-wrap}
.cl-muted {color:var(--muted);font-size:13px}
.cl-mark {color:#d97757}
.cl-surface,.cl-field {border:1px solid var(--line);border-radius:10px;background:var(--card)}
.cl-field {width:100%;min-width:0;padding:9px 12px}
.cl-case textarea {resize:vertical}
.cl-button,.cl-icon,.cl-select {display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 10px;border-radius:7px;border:1px solid var(--line);background:var(--card);font-size:13px}
.cl-icon {width:34px;padding:0}
.cl-case :where(.cl-button,.cl-icon,.cl-choice):hover:enabled {background:var(--inset)}
.cl-button[aria-pressed=true] {background:var(--inset);border-color:var(--muted);font-weight:600}
.cl-case .cl-primary {background:var(--ink);color:var(--paper);border-color:var(--ink)}
.cl-case .cl-primary:hover:enabled {background:var(--ink);opacity:.88}
.cl-choice {display:flex;align-items:center;gap:10px;width:100%;min-height:42px;padding:8px 12px;border:0;border-radius:7px;background:transparent;text-align:start}
.cl-choice[aria-pressed=true] {background:var(--inset)}
.cl-user {justify-self:end;max-width:90%;padding:8px 13px;background:var(--inset);border-radius:13px;white-space:pre-wrap}
.cl-composer {padding:10px;border-radius:18px;box-shadow:0 2px 5px #17160e0b}
.cl-composer textarea {width:100%;min-height:58px;padding:4px;background:transparent;border:0}
.cl-composer .cl-send {background:#d97757;color:#211b17;border-color:transparent}
.cl-composer .cl-send:hover:enabled {background:#e48b6e}
.cl-rule {border-top:1px solid var(--line);padding-top:12px}
.cl-doc {padding:14px;border-left:2px solid var(--clay);background:var(--inset);white-space:pre-wrap}
.cl-spread {display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.2fr)}
.cl-spread>*+* {border-left:1px solid var(--line);background:var(--card);border-radius:0 14px 14px 0}
.cl-code {white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.55 ui-monospace,Menlo,monospace}
.cl-terminal {border-radius:13px;background:light-dark(#f7f6f1,#1c1c1a);font:13px/1.6 ui-monospace,Menlo,monospace}
.cl-terminal header {color:var(--clay)}
.cl-terminal .cl-choice {font:inherit}
.cl-terminal .cl-choice::before {content:"›";color:var(--clay)}
.cl-minus,.cl-plus {display:block;padding:3px 7px}
.cl-minus {background:light-dark(#f8e3df,#492e2c)}
.cl-plus {background:light-dark(#e3edde,#253c2b)}
@container (max-width:500px) {.cl-spread {grid-template-columns:minmax(0,1fr)} .cl-spread>*+* {border-left:0;border-top:1px solid var(--line);border-radius:0 0 14px 14px}}
@media(pointer:coarse) {.cl-button,.cl-icon,.cl-select,.cl-choice {min-height:44px}.cl-icon {width:44px}}
`

export function ClaudeCase({ label, children }: { label: string; children: ReactNode }) {
  return <section aria-label={label} className="cl-case w-full">
    <style href="claude-case-tokens" precedence="study-family">{claudeStyles}</style>
    {children}
  </section>
}

export function ClaudeMark() {
  return <svg className="cl-mark" width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
    {[0, 28, 59, 90, 119, 148, 181, 209, 239, 271, 300, 329].map((angle, i) =>
      <path key={angle} transform={`rotate(${angle} 16 16)`} fill="currentColor"
        d={`M14.9 16.8 14.4 ${i % 3 + 1} 17 ${i % 2 + 1} 16.9 16.8Z`} />)}
  </svg>
}
