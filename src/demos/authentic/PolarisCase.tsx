import type { ReactNode } from 'react'
import { Minus, Plus } from 'lucide-react'

const polarisStyles = `
.sp-case{--paper:#fff;--soft:#f7f7f7;--chip:#f1f1f1;--ink:#303030;--sub:#616161;--line:#e3e3e3;--stroke:#8a8a8a;--green:#008060;--success:#affebf;--success-ink:#014b40;--amber:#ffeb78;--amber-ink:#4f4700;--primary:#303030;--on-primary:#fff;--blue:#005bd3;--chart:#2595e4;container-type:inline-size;width:100%;min-width:0;background:var(--paper);color:var(--ink);color-scheme:light;border-radius:12px;box-shadow:0 0 0 1px #00000012,0 1px 3px #00000018;font:450 13px/1.45 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;font-variant-numeric:tabular-nums}
.dark .sp-case,.sp-case.dark{--paper:#252525;--soft:#2e2e2e;--chip:#393939;--ink:#f1f1f1;--sub:#b5b5b5;--line:#4a4a4a;--stroke:#888;--green:#54c6a2;--success:#204d3c;--success-ink:#b6f7ce;--amber:#564d1e;--amber-ink:#ffe996;--primary:#ededed;--on-primary:#202020;--blue:#90bfff;--chart:#53b1ef;color-scheme:dark}
.sp-case *{box-sizing:border-box}
.sp-case :where(h2,h3,p,figure,dl,dd){margin:0}
.sp-case h2{font-size:16px;font-weight:650;letter-spacing:-.035em}
.sp-case h3{font-size:13px;font-weight:650}
.sp-case small{font-size:12px;color:var(--sub)}
.sp-case :where(button,input,select){font:inherit;color:inherit;max-width:100%}
.sp-case :where(button,select){cursor:pointer}
.sp-case button:disabled{opacity:.42;cursor:default}
.sp-case :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.sp-case button,.sp-case select{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:30px;background:var(--paper);padding:4px 9px;border:1px solid var(--line);border-radius:8px;font-weight:550;box-shadow:0 1px 1px #0001}
.sp-case button:hover:enabled,.sp-case select:hover{background:var(--chip)}
.sp-case button.sp-primary{background:var(--primary);color:var(--on-primary);border-color:var(--primary);box-shadow:inset 0 1px 1px #ffffff42,0 1px 2px #0002}
.sp-case button.sp-primary:hover:enabled{opacity:.87}
.sp-case :where(input:not([type=checkbox])){min-height:32px;padding:5px 8px;min-width:0;background:var(--paper);border:1px solid var(--stroke);border-radius:8px}
.sp-case input[type=checkbox]{accent-color:var(--primary);width:15px;height:15px;cursor:pointer;margin:0}
.sp-head,.sp-body,.sp-foot{padding:14px 16px}
.sp-head,.sp-row,.sp-between,.sp-inline,.sp-foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.sp-between,.sp-foot{justify-content:space-between}
.sp-head{padding-bottom:0;gap:9px}.sp-head>svg{color:var(--sub);flex:none}
.sp-stack,.sp-field{display:grid;gap:10px;min-width:0}
.sp-field{gap:4px;font-weight:550}.sp-field input,.sp-field select{width:100%;font-weight:450}
.sp-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.sp-foot{background:var(--soft);border-top:1px solid var(--line);border-radius:0 0 12px 12px}
.sp-slab{background:var(--soft);border:1px solid var(--line);border-radius:9px;padding:10px 12px}
.sp-case .sp-tabs{display:flex;gap:3px;flex-wrap:wrap}
.sp-tabs button{background:transparent;border-color:transparent;box-shadow:none;color:var(--sub)}
.sp-tabs button[aria-pressed=true]{background:var(--chip);color:var(--ink)}
.sp-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:6px;background:var(--chip);font-size:12px;font-weight:550;white-space:nowrap}
.sp-badge.good{background:var(--success);color:var(--success-ink)}.sp-badge.wait{background:var(--amber);color:var(--amber-ink)}
.sp-lines>*+*{border-top:1px solid var(--line)}
.sp-line{padding:9px 0}.sp-case .sp-muted{color:var(--sub)}
.sp-case table{width:100%;border-collapse:collapse;font-size:12px}
.sp-case td,.sp-case th{padding:9px 4px;border-bottom:1px solid var(--line);text-align:left}
.sp-case th{background:var(--soft);color:var(--sub);font-weight:550}.sp-case tr:last-child td{border-bottom:0}
.sp-case .sp-num{text-align:right}
.sp-case .sp-step{display:inline-flex;align-items:center;gap:7px}.sp-step button{width:30px;padding:0}
.sp-product{display:flex;align-items:center;gap:10px;min-width:0}
.sp-thumb{display:grid;place-items:center;position:relative;flex:none;width:44px;height:44px;border:1px solid #0002;border-radius:8px;background:#ebe6db;overflow:hidden}
.sp-thumb img{height:100%;width:100%;object-fit:cover}.sp-strap{width:13px;height:52px;background:repeating-linear-gradient(0deg,#344a42 0 2px,#4d6859 2px 3px);transform:rotate(27deg);border:1px solid #2f4138;border-radius:4px}.sp-strap:before{content:"";position:absolute;top:7px;left:-3px;width:17px;height:12px;border:2px solid #bec7bd;border-radius:2px}
.sp-roll{width:31px;height:22px;border-radius:8px;background:#a65e3a;border:1px solid #78432b;transform:rotate(-14deg);box-shadow:inset 0 -4px 5px #61371f55}.sp-roll:before{content:"";position:absolute;inset:0 10px;border:1px solid #874d33;background:#bd7951}
.sp-case .sp-total{font-size:24px;font-weight:650;letter-spacing:-.045em}
.sp-case .sp-link{background:none;border:0;box-shadow:none;padding:0;color:var(--blue)}
@container(max-width:310px){.sp-head,.sp-body,.sp-foot{padding-left:10px;padding-right:10px}.sp-case td,.sp-case th{padding-left:2px;padding-right:2px}}
@media(pointer:coarse){.sp-case :where(button,select,input:not([type=checkbox])){min-height:40px}}
`

export function Panel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return <section className="sp-case w-full" aria-label={title} lang="en">
    <style href="shopify-polaris-case" precedence="study-family">{polarisStyles}</style>
    <header className="sp-head">{icon}<h2>{title}</h2></header>{children}
  </section>
}

export function Tabs({ values, value, change }: { values: string[]; value: string; change: (value: string) => void }) {
  return <div className="sp-tabs">{values.map(item => <button key={item} aria-pressed={value === item} onClick={() => change(item)}>{item}</button>)}</div>
}

export const products = [
  { name: 'Field watch', option: 'Steel / 38 mm', price: 168, sku: 'FW-038' },
  { name: 'Woven strap', option: 'Forest / 20 mm', price: 32, sku: 'WS-020' },
  { name: 'Travel roll', option: 'Cognac / Single', price: 54, sku: 'TR-001' },
]
export const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

export function Product({ index, watchImage }: { index: number; watchImage: string } | { index: 1 | 2; watchImage?: never }) {
  return <div className="sp-product"><span className="sp-thumb" aria-hidden="true">{index === 0
    ? <img src={watchImage} alt="" /> : <i className={index === 1 ? 'sp-strap' : 'sp-roll'} />}</span>
    <div><b>{products[index].name}</b><br /><small>{products[index].option}</small></div></div>
}

export function Stepper({ name, value, max, change }: { name: string; value: number; max: number; change: (n: number) => void }) {
  return <div className="sp-step"><button aria-label={'Decrease ' + name} disabled={!value} onClick={() => change(value - 1)}><Minus size={13} /></button>
    <output aria-label={name}>{value}</output><button aria-label={'Increase ' + name} disabled={value >= max} onClick={() => change(value + 1)}><Plus size={13} /></button></div>
}
