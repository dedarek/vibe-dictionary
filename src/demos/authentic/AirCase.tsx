import type { ReactNode } from 'react'

const airStyles = `
.air-case{--paper:#fff;--ink:#222;--muted:#626262;--line:#ddd;--soft:#f7f7f7;--rausch:#ff385c;--action:#e31c5f;--lift:0 2px 6px #0001,0 6px 20px #00000012;color-scheme:light;background:var(--paper);color:var(--ink);container-type:inline-size;width:100%;min-width:0;box-sizing:border-box;border-radius:20px;font:400 15px/1.45 "Airbnb Cereal VF","Circular",system-ui,sans-serif;text-align:left}
.dark .air-case,.air-case.dark{--paper:#222;--ink:#f7f7f7;--muted:#bdbdbd;--line:#505050;--soft:#303030;--lift:0 2px 8px #0005;color-scheme:dark}
.air-case *{box-sizing:border-box}
.air-case :where(h2,h3,p,figure){margin:0}
.air-case h2{font-size:24px;font-weight:650;letter-spacing:-.045em;line-height:1.15}
.air-case h3{font-size:17px;font-weight:620;line-height:1.3;letter-spacing:-.025em}
.air-case :where(button,input,select){font:inherit;color:inherit}
.air-case button{cursor:pointer}
.air-case button:disabled{cursor:default;opacity:.36}
.air-case :focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.air-case .air-pad{padding:clamp(14px,4cqi,26px)}
.air-stack{display:grid;gap:16px}
.air-row,.air-split,.air-steps{display:flex;align-items:center;gap:10px}
.air-split{justify-content:space-between}
.air-case small,.air-muted{color:var(--muted);font-size:13px}
.air-case .air-round,.air-choice,.air-field,.air-solid{border:1px solid var(--line);background:var(--paper);border-radius:12px;padding:9px 13px}
.air-case .air-round{border-radius:50%;padding:0;display:inline-grid;place-items:center;width:34px;height:34px;flex:none}
.air-choice[aria-pressed=true]{background:var(--soft);border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.air-case .air-solid{border-color:transparent;font-weight:600;background:var(--ink);color:var(--paper)}
.air-link{padding:4px 0;background:none;border:0;text-decoration:underline;font-weight:600;text-underline-offset:3px}
.air-divider{border:0;border-top:1px solid var(--line);padding-top:14px}
.air-wrap{display:flex;flex-wrap:wrap;gap:8px}
.air-steps{gap:11px;font-variant-numeric:tabular-nums}
.air-steps output{min-width:2ch;text-align:center}
.air-case img{display:block;object-fit:cover}
.air-mini{width:78px;height:68px;border-radius:12px}
.air-case .air-photo{position:relative;overflow:hidden;border-radius:16px}
.air-photo>img{width:100%;height:clamp(145px,52cqi,290px)}
.air-rate{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.air-case .air-hero{font-size:clamp(30px,10cqi,50px);font-weight:650;line-height:1.05;letter-spacing:-.06em}
@media(pointer:coarse){.air-case .air-round{width:44px;height:44px}.air-choice,.air-solid,.air-link{min-height:44px}}
`

export function AirCase({ label, children, styles }: { label: string; children: ReactNode; styles?: string }) {
  return <section className="air-case w-full" aria-label={label} lang="en">
    <style href="airbnb-case-base" precedence="study-family">{airStyles}</style>
    {styles && <style href={'airbnb-' + label.toLowerCase().replaceAll(' ', '-')} precedence="study-family">{styles}</style>}
    <div className="air-pad air-stack">{children}</div>
  </section>
}
