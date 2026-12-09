import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowRight, ChevronDown, ChevronRight, Component, Diamond, Eye, EyeOff, Frame, RectangleHorizontal, Type } from 'lucide-react'

const figmaStyles = `
.fg-case { color-scheme:light; width:100%; min-width:0; overflow:hidden; border:1px solid var(--fg-line); border-radius:11px; background:var(--fg-panel); color:light-dark(#242424,#f5f5f5); font:12px/1.45 Inter,system-ui,sans-serif; --fg-panel:light-dark(#fff,#2c2c2c); --fg-line:light-dark(#e5e5e5,#454545); --fg-field:light-dark(#f5f5f5,#383838); --fg-selected:light-dark(#e5f4ff,#164460); --fg-blue:#0d99ff; --fg-purple:light-dark(#8034cf,#c99aff); }
.dark .fg-case,[data-theme="dark"] .fg-case {color-scheme:dark}
.fg-case * {box-sizing:border-box}
.fg-case .fg-heading,.fg-case .fg-row {display:flex;align-items:center;gap:8px;padding:9px 12px}
.fg-case .fg-heading {font-size:12px;font-weight:650;border-bottom:1px solid var(--fg-line);margin:0}
.fg-case .fg-row {justify-content:space-between;flex-wrap:wrap}
.fg-case button,.fg-case select,.fg-case input {font:inherit;color:inherit}
.fg-case button,.fg-case select {cursor:pointer}
.fg-case :focus-visible {outline:2px solid var(--fg-blue);outline-offset:1px}
.fg-case .fg-field,.fg-case .fg-segment {border:0;border-radius:5px;background:var(--fg-field);padding:4px 7px}
.fg-case .fg-segment {display:inline-flex;gap:2px;padding:2px}
.fg-case .fg-segment button,.fg-case .fg-icon {display:grid;place-items:center;min-width:30px;min-height:28px;border:0;border-radius:4px;background:transparent}
.fg-case .fg-segment button[aria-pressed=true] {background:var(--fg-panel);box-shadow:0 1px 3px #0003}
.fg-case .fg-canvas {display:grid;place-items:center;padding:20px 16px;background-color:var(--fg-field);background-image:radial-gradient(light-dark(#c9c9c9,#535353) .7px,transparent .8px);background-size:8px 8px}
.fg-case .fg-selection {position:relative;outline:1px solid var(--fg-blue);width:max-content;max-width:100%}
.fg-case .fg-selection::before,.fg-case .fg-selection::after {content:'';position:absolute;width:5px;height:5px;background:var(--fg-panel);border:1px solid var(--fg-blue)}
.fg-case .fg-selection::before {left:-3px;top:-3px}.fg-case .fg-selection::after {right:-3px;bottom:-3px}
.fg-case .fg-tree {display:flex;align-items:center;gap:7px;padding:2px 9px;min-height:32px}
.fg-case .fg-tree[data-selected=true] {background:var(--fg-selected)}
.fg-case .fg-tree button:first-child {flex:1;display:flex;align-items:center;gap:7px;text-align:start;border:0;background:transparent;padding:5px}
.fg-case .fg-token {height:16px;width:16px;border:1px solid #80808066;border-radius:3px}
`

function FigmaPanel({ title, children }: { title: string; children: ReactNode }) {
  return <section aria-label={title} className="fg-case w-full">
    <style href="figma-inspectors" precedence="default">{figmaStyles}</style>
    <h3 className="fg-heading">{title}</h3>{children}
  </section>
}

export function FigmaAutoLayout() {
  const [vertical, setVertical] = useState(false)
  const [gap, setGap] = useState(8)
  return <FigmaPanel title="Auto layout">
    <div className="fg-canvas"><div className="fg-selection" style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', gap, padding: 6 }}>
      {['#9747ff', '#b57aff', '#d8bbff'].map(color => <span key={color} style={{ width: 24, height: 16, background: color, borderRadius: 3 }} />)}
    </div></div>
    <div className="fg-row"><span>Flow</span><div className="fg-segment">
      <button type="button" aria-label="Horizontal flow" aria-pressed={!vertical} onClick={() => setVertical(false)}><ArrowRight size={15} /></button>
      <button type="button" aria-label="Vertical flow" aria-pressed={vertical} onClick={() => setVertical(true)}><ArrowDown size={15} /></button>
    </div></div>
    <label className="fg-row">Gap<select className="fg-field" value={gap} onChange={e => setGap(Number(e.target.value))}>
      {[0, 4, 8, 16, 24].map(n => <option key={n} value={n}>{n} px</option>)}
    </select></label>
  </FigmaPanel>
}

export function FigmaFill() {
  const [fill, setFill] = useState('#9747ff')
  const [opacity, setOpacity] = useState(80)
  return <FigmaPanel title="Fill">
    <div className="fg-canvas"><div className="fg-selection">
      <div style={{ width: 96, height: 42, borderRadius: 9, background: fill, opacity: opacity / 100 }} />
    </div></div>
    <div className="fg-row"><label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <input type="color" aria-label="Fill color" value={fill} onChange={e => setFill(e.target.value)} style={{ width: 24, height: 24 }} />
      <code>{fill.slice(1).toUpperCase()}</code></label><output>{opacity}%</output></div>
    <div className="fg-row"><input type="range" aria-label="Fill opacity" min={0} max={100} value={opacity}
      style={{ width: '100%', accentColor: '#0d99ff' }} onChange={e => setOpacity(Number(e.target.value))} /></div>
  </FigmaPanel>
}

const layerNames = ['Surface', 'Label'] as const
export function FigmaLayers() {
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState('Label')
  const [hidden, setHidden] = useState<string[]>([])
  return <FigmaPanel title="Layers">
    <div className="fg-canvas"><div className="fg-selection" style={{ padding: '6px 18px', background: hidden.includes('Surface') ? 'transparent' : '#753ac2', borderRadius: 6 }}>
      <span style={{ color: hidden.includes('Surface') ? 'inherit' : 'white', visibility: hidden.includes('Label') ? 'hidden' : 'visible' }}>Continue</span>
    </div></div>
    <div className="fg-tree"><button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}<Frame size={14} />Button</button></div>
    {open && layerNames.map(name => <div className="fg-tree" data-selected={selected === name} key={name} style={{ paddingLeft: 29 }}>
      <button type="button" aria-pressed={selected === name} onClick={() => setSelected(name)}>{name === 'Label' ? <Type size={14} /> : <RectangleHorizontal size={14} />}{name}</button>
      <button className="fg-icon" type="button" aria-label={`${hidden.includes(name) ? 'Show' : 'Hide'} ${name}`}
        onClick={() => setHidden(hidden.includes(name) ? hidden.filter(item => item !== name) : [...hidden, name])}>
        {hidden.includes(name) ? <EyeOff size={14} /> : <Eye size={14} />}</button>
    </div>)}
  </FigmaPanel>
}

export function FigmaConstraints() {
  const [anchor, setAnchor] = useState('Right')
  const [width, setWidth] = useState(80)
  return <FigmaPanel title="Constraints">
    <div className="fg-canvas"><div className="fg-selection" style={{ width: width + '%', display: 'flex', padding: 5,
      justifyContent: anchor === 'Left' ? 'flex-start' : anchor === 'Right' ? 'flex-end' : 'center' }}>
      <span style={{ width: 24, height: 24, borderRadius: 3, background: '#9747ff' }} /></div></div>
    <label className="fg-row">Horizontal<select className="fg-field" value={anchor} onChange={e => setAnchor(e.target.value)}>
      {['Left', 'Center', 'Right'].map(value => <option key={value}>{value}</option>)}</select></label>
    <label className="fg-row">Frame width<input aria-label="Frame width" type="range" min="40" max="100" value={width}
      style={{ width: '46%', accentColor: '#0d99ff' }} onChange={e => setWidth(Number(e.target.value))} /></label>
  </FigmaPanel>
}

export function FigmaVariants() {
  const [variant, setVariant] = useState('Primary')
  const [icon, setIcon] = useState(true)
  return <FigmaPanel title="Instance">
    <div className="fg-canvas"><div style={{ padding: 9, border: '1px dashed #9747ff', borderRadius: 5 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 6, fontWeight: 600,
        background: variant === 'Primary' ? '#753ac2' : 'var(--fg-panel)', color: variant === 'Primary' ? '#fff' : 'inherit' }}>
        {icon && <ArrowRight size={14} />}Continue</div></div></div>
    <div className="fg-row" style={{ justifyContent: 'flex-start', color: 'var(--fg-purple)' }}><Component size={14} /><strong>Button</strong></div>
    <label className="fg-row">Variant<select className="fg-field" value={variant} onChange={e => setVariant(e.target.value)}>
      <option>Primary</option><option>Secondary</option></select></label>
    <label className="fg-row"><span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Diamond size={12} />Show icon</span>
      <input type="checkbox" checked={icon} style={{ accentColor: '#9747ff' }} onChange={e => setIcon(e.target.checked)} /></label>
  </FigmaPanel>
}
