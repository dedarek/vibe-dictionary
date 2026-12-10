import type { ReactNode } from 'react'

const openAIStyles = `
.oa-work{color-scheme:light;--paper:light-dark(#fff,#212121);--soft:light-dark(#f4f4f4,#2f2f2f);--ink:light-dark(#0d0d0d,#ececec);--sub:light-dark(#5d5d5d,#b4b4b4);--line:light-dark(#dedede,#454545);--green:light-dark(#087d67,#77d5bb);color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:0 2px 8px #00000009;container-type:inline-size;width:100%;min-width:0;text-align:start;overflow-wrap:anywhere;font:400 14px/1.5 "OpenAI Sans",-apple-system,BlinkMacSystemFont,system-ui,sans-serif}
.dark .oa-work,[data-theme=dark] .oa-work{color-scheme:dark}
.oa-work *,.oa-work *::before,.oa-work *::after{box-sizing:border-box}.oa-work :where(h2,h3,p,pre,figure,ol){margin:0}.oa-work h2{font-size:20px;font-weight:600;line-height:1.2;letter-spacing:-.035em}.oa-work h3{font-size:15px;font-weight:600}.oa-work small,.oa-work .muted{color:var(--sub)}.oa-work small{font-size:12px}
.oa-work .pad{padding:clamp(15px,4cqi,26px)}.oa-work .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.oa-work .between{justify-content:space-between}.oa-work .stack{display:grid;gap:14px;min-width:0}.oa-work .rule{border-top:1px solid var(--line)}.oa-work .wash{background:var(--soft);border-radius:12px;padding:12px}.oa-work .header{padding:12px 16px;border-bottom:1px solid var(--line)}
.oa-work :where(input,textarea,select,button){font:inherit;color:inherit}.oa-work button{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:9px;background:transparent;min-height:34px;padding:6px 9px;cursor:pointer}.oa-work button:hover:not(:disabled){box-shadow:inset 0 0 0 99px color-mix(in srgb,currentColor 7%,transparent)}.oa-work button:disabled{opacity:.36;cursor:default}.oa-work :focus-visible{outline:2px solid var(--ink);outline-offset:2px}.oa-work .solid{background:var(--ink);color:var(--paper);border-radius:20px;padding-inline:15px}.oa-work .outline{border:1px solid var(--line);border-radius:20px}.oa-work .icon{width:36px;height:36px;padding:0;border-radius:50%}.oa-work svg{flex:none}
.oa-work label.field{display:grid;gap:5px;font-size:13px;font-weight:550}.oa-work :where(input:not([type=range]),textarea,select){min-width:0;max-width:100%;background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:8px 10px}.oa-work textarea{width:100%;resize:vertical;font-weight:400}.oa-work pre{font:12px/1.55 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.oa-work .bubble{justify-self:end;max-width:90%;padding:9px 15px;border-radius:18px;background:var(--soft)}.oa-work .item{width:100%;justify-content:space-between;text-align:start}.oa-work .item[aria-pressed=true]{background:var(--soft)}.oa-work .split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}.oa-work .split>*+*{border-left:1px solid var(--line)}
@container(max-width:470px){.oa-work .split{grid-template-columns:1fr}.oa-work .split>*+*{border-left:0;border-top:1px solid var(--line)}}
@media(pointer:coarse){.oa-work button,.oa-work select,.oa-work input:not([type=range]){min-height:44px}.oa-work .icon{width:44px}}
@media(prefers-reduced-motion:reduce){.oa-work *,.oa-work *::before{animation:none!important;transition:none!important}}
`

export function Workspace({ name, css, children }: { name: string; css?: string; children: ReactNode }) {
  return <section className="oa-work w-full" aria-label={name} lang="en">
    <style href="oa-work-base" precedence="study-family">{openAIStyles}</style>
    {css && <style href={'oa-' + name.replaceAll(' ', '-')} precedence="study-family">{css}</style>}
    {children}
  </section>
}
