import type { ReactNode } from 'react'

const fluentStyles = `
.ms-fluent { color-scheme:light; --paper:light-dark(#fff,#292929); --chrome:light-dark(#f5f5f5,#1f1f1f); --ink:light-dark(#242424,#f5f5f5); --muted:light-dark(#616161,#c2c2c2); --line:light-dark(#d1d1d1,#575757); --brand:#0f6cbd; --active:light-dark(var(--brand),#8fc8ff); --wash:color-mix(in srgb,var(--active) 12%,var(--paper)); box-sizing:border-box; container-type:inline-size; width:100%; min-width:0; border:1px solid var(--line); border-radius:8px; box-shadow:0 2px 6px #0001; background:var(--paper); color:var(--ink); font:14px/1.45 "Segoe UI Variable","Segoe UI",system-ui,sans-serif; text-align:start; }
.dark .ms-fluent,[data-theme=dark] .ms-fluent {color-scheme:dark}
.ms-fluent[data-app=Excel] {--brand:#107c41;--active:light-dark(#107c41,#83d8a4)}
.ms-fluent[data-app=PowerPoint] {--brand:#b7472a;--active:light-dark(#a63d20,#ffae96)}
.ms-fluent[data-app=Teams] {--brand:#5b5fc7;--active:light-dark(#5054b4,#b9baff)}
.ms-fluent[data-app=OneNote] {--brand:#7719aa;--active:light-dark(#7719aa,#d6a8f0)}
.ms-fluent * {box-sizing:border-box}
.ms-fluent :is(h3,h4,p,ul) {margin:0}
.ms-fluent h3 {font-size:clamp(18px,5cqi,23px);font-weight:600;letter-spacing:-.026em;line-height:1.2}
.ms-fluent h4 {font-size:15px;font-weight:600}
.ms-fluent small,.ms-fluent .muted {color:var(--muted);font-size:12px}
.ms-fluent .titlebar,.ms-fluent .row,.ms-fluent .between {display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.ms-fluent .between {justify-content:space-between}
.ms-fluent .titlebar {padding:9px 14px;border-radius:7px 7px 0 0;border-bottom:1px solid var(--line);background:var(--chrome);font-size:12px;font-weight:600}
.ms-fluent .tile {display:grid;place-content:center;width:23px;height:23px;border-radius:4px;background:var(--brand);color:white;font-size:15px;font-weight:650;line-height:1}
.ms-fluent .win {width:16px;height:16px;background:linear-gradient(90deg,transparent 45%,var(--chrome) 45% 55%,transparent 55%),linear-gradient(transparent 45%,var(--chrome) 45% 55%,transparent 55%),#0078d4}
.ms-fluent .filename {border-left:1px solid var(--line);padding-left:9px;color:var(--muted);font-weight:400}
.ms-fluent .body {padding:clamp(12px,3.8cqi,21px);display:grid;gap:14px;min-width:0}
.ms-fluent .stack {display:grid;gap:8px;min-width:0}
.ms-fluent :is(input,textarea,select,button) {font:inherit;color:inherit;min-width:0;max-width:100%;accent-color:var(--active)}
.ms-fluent :is(select,textarea,input:not([type=checkbox]),button) {background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:5px 9px}
.ms-fluent button,.ms-fluent select {cursor:pointer;min-height:32px}
.ms-fluent button {display:inline-flex;align-items:center;justify-content:center;gap:6px;font-weight:550}
.ms-fluent button:hover:enabled {background:var(--wash)}
.ms-fluent button:disabled {opacity:.45;cursor:default}
.ms-fluent button[aria-pressed=true] {background:var(--wash);border-color:var(--active);color:var(--active)}
.ms-fluent button.primary {background:var(--brand);color:white;border-color:var(--brand)}
.ms-fluent button.primary:enabled:hover {filter:brightness(1.1);background:var(--brand)}
.ms-fluent :focus-visible {outline:2px solid var(--active);outline-offset:2px}
.ms-fluent button.icon {padding:5px;min-width:32px}
.ms-fluent .list {border-top:1px solid var(--line)}
.ms-fluent .list>div {padding:8px 0;border-bottom:1px solid var(--line)}
.ms-fluent .foot {border-top:1px solid var(--line);padding-top:9px;font-size:12px;color:var(--muted)}
.ms-fluent table {width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.ms-fluent th,.ms-fluent td {text-align:left;padding:6px;border:1px solid var(--line)}
.ms-fluent th {background:var(--chrome);font-size:12px;font-weight:600}
.ms-fluent .num {text-align:right}
@media(pointer:coarse){.ms-fluent :is(button,select,input:not([type=checkbox])){min-height:44px}.ms-fluent button.icon{min-width:44px}}
`

export function Surface({ app, file, mark, styles, children }: { app: string; file: string; mark?: string; styles?: string; children: ReactNode }) {
  return <section className="ms-fluent w-full" data-app={app} aria-label={app + ' · ' + file}>
    <style href="ms-fluent-products" precedence="default">{fluentStyles}</style>
    {styles && <style href={'ms-fluent-' + file.replaceAll(' ', '-')} precedence="default">{styles}</style>}
    <header className="titlebar">{mark ? <span className="tile" aria-hidden="true">{mark}</span> : <span className="win" aria-hidden="true" />}
      {app}<span className="filename">{file}</span></header>
    <div className="body">{children}</div>
  </section>
}
