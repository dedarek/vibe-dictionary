import { Fragment, useId, useRef, useState, type ReactNode } from 'react'
import { Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeftRight, CircleHelp, Layers, Minus, Plus, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { portoDining, portoFacade, portoFacadeCover, portoRiver } from '../../data/studioImages'

const antTokens = `
.ali-studio{color-scheme:light;--paper:light-dark(#fff,#141414);--fill:light-dark(#fafafa,#1d1d1d);--ink:light-dark(#232323,#eee);--muted:light-dark(#626262,#aaa);--line:light-dark(#d9d9d9,#424242);--subtle:light-dark(#f0f0f0,#303030);--blue:light-dark(#1677ff,#1668dc);--link:light-dark(#0958d9,#69b1ff);--wash:light-dark(#e6f4ff,#111d2c);width:100%;min-width:0;container-type:inline-size;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);text-align:start;font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
.dark .ali-studio,[data-theme=dark] .ali-studio{color-scheme:dark}
.ali-studio *,.ali-studio{box-sizing:border-box}
.ali-studio :is(h3,p,figure,dl,dd){margin:0}
.ali-studio .as-head{display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid var(--subtle);font-weight:600;font-size:13px}
.ali-studio .as-head small{margin-left:auto;font-size:12px;color:var(--muted);font-weight:400}
.ali-studio .as-body{display:grid;gap:14px;min-width:0;padding:clamp(12px,4cqi,24px)}
.ali-studio h3{font-size:18px;line-height:1.4;font-weight:600}
.ali-studio .as-row,.ali-studio .as-spread{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.ali-studio .as-spread{justify-content:space-between}
.ali-studio :is(button,input,select,textarea){font:inherit;color:inherit;accent-color:var(--blue)}
.ali-studio button{cursor:pointer}
.ali-studio button:disabled{cursor:default;opacity:.4}
.ali-studio :focus-visible{outline:2px solid var(--link);outline-offset:2px}
.ali-studio .as-btn,.ali-studio .as-field{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:0;max-width:100%;padding:4px 11px;min-height:32px;border:1px solid var(--line);border-radius:6px;background:var(--paper)}
.ali-studio .as-btn:hover:enabled,.ali-studio .as-field:focus{border-color:var(--blue);color:var(--link)}
.ali-studio .as-primary{background:var(--blue);color:#fff;border-color:var(--blue)}
.ali-studio .as-primary:hover:enabled{background:var(--link);color:var(--paper)}
.ali-studio .as-icon{width:32px;padding:4px}
.ali-studio .as-muted{color:var(--muted);font-size:13px}
.ali-studio .as-note{padding:10px 12px;background:var(--fill);border-radius:6px;overflow-wrap:anywhere}
.ali-studio .as-label{display:grid;gap:5px;min-width:0}
.ali-studio svg{flex:none}
@media(pointer:coarse){.ali-studio .as-btn,.ali-studio .as-field{min-height:44px}.ali-studio .as-icon{width:44px}}
`

function Panel({ component, title, styles, children, product = 'Ant Design' }: {
  component: string; title: string; styles?: string; children: ReactNode; product?: string
}) {
  return <section className="ali-studio w-full" aria-label={title} lang="zh-CN">
    <style href="ali-studio-tokens" precedence="default">{antTokens}</style>
    {styles && <style href={'ali-studio-' + component} precedence="default">{styles}</style>}
    <div className="as-head">{product === 'Ant Design'
      ? <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M15 5 10 1 1 10l9 9 9-9-2-2" fill="none" stroke="#1677ff" strokeWidth="2.4" strokeLinejoin="round"/><circle cx="10" cy="10" r="2.4" fill="#ff4d4f"/></svg>
      : <Layers size={17} color="#5b8ff9"/>}{product}<small>{component}</small></div>
    <div className="as-body"><h3>{title}</h3>{children}</div>
  </section>
}

function IconControl({ label, onClick, disabled, children }: {
  label: string; onClick: () => void; disabled?: boolean; children: ReactNode
}) {
  return <button type="button" className="as-btn as-icon" aria-label={label} title={label} disabled={disabled} onClick={onClick}>{children}</button>
}

const places = [
  { name: '浙江', cities: [{ name: '杭州', districts: ['上城', '拱墅'] }, { name: '宁波', districts: ['海曙', '江北'] }] },
  { name: '江苏', cities: [{ name: '南京', districts: ['秦淮', '鼓楼'] }, { name: '苏州', districts: ['姑苏', '吴中'] }] },
]
const cascaderCss = `
.ali-studio .as-field.as-spread{justify-content:space-between}
.ali-studio .as-cascade{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--subtle);border-radius:8px;padding:4px 0;box-shadow:0 4px 12px #0001}
.as-cascade>div{padding:0 4px;min-height:76px}.as-cascade>div+div{border-left:1px solid var(--subtle)}
.as-cascade button{width:100%;border:0;display:flex;align-items:center;justify-content:space-between;padding:7px;border-radius:4px;background:transparent}
.as-cascade button[aria-pressed=true]{background:var(--wash);color:var(--link);font-weight:600}.as-cascade button:hover{background:var(--fill)}
`
export function AddressCascader() {
  const [value, setValue] = useState([0, 0, 1])
  const [path, setPath] = useState<number[]>(value)
  const [open, setOpen] = useState(true)
  const trigger = useRef<HTMLButtonElement>(null)
  const province = places[path[0]]
  const city = province?.cities[path[1]]
  const savedCity = places[value[0]].cities[value[1]]
  const columns = [places.map(p => p.name), province?.cities.map(c => c.name) ?? [], city?.districts ?? []]
  function choose(level: number, index: number) {
    const next = [...path.slice(0, level), index]
    setPath(next)
    if (level === 2) { setValue(next); setOpen(false); trigger.current?.focus() }
  }
  return <Panel title="采集地点" component="Cascader" styles={cascaderCss}>
    <button ref={trigger} className="as-field as-spread" aria-expanded={open} onClick={() => { setPath(value); setOpen(!open) }}>
      {places[value[0]].name} / {savedCity.name} / {savedCity.districts[value[2]]}<ChevronDown size={14}/>
    </button>
    {open && <div className="as-cascade" onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); trigger.current?.focus() } }}>
      {columns.map((names, level) => <div key={level} role="group" aria-label={['省', '市', '区'][level]}>
        {names.map((name, index) => <button key={name} aria-pressed={path[level] === index} onClick={() => choose(level, index)}>
          {name}{level < 2 ? <ChevronRight size={12}/> : path[level] === index && <Check size={12}/>}
        </button>)}
      </div>)}
    </div>}
  </Panel>
}

const sessions: Record<string, string[]> = {
  '2026-12-03': ['10:30 馆藏清点'], '2026-12-10': ['09:00 底片扫描', '14:30 校样会'],
  '2026-12-18': ['15:00 作者访谈'], '2027-01-06': ['10:00 新刊装订'],
}
function dateKey(d: Date) {
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
const calendarCss = `
.as-month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center}
.as-month small{padding-bottom:4px;color:var(--muted)}
.as-month button{display:grid;place-content:center;justify-items:center;gap:2px;border:1px solid transparent;background:none;border-radius:5px;min-height:32px;line-height:1.1}
.as-month button[data-other=true]{color:var(--muted)}.as-month button:hover{background:var(--fill)}
.as-month button[aria-pressed=true]{color:var(--link);border-color:var(--blue);background:var(--wash)}
.as-month i{width:4px;height:4px;border-radius:50%;background:var(--blue)}
`
export function ArchiveCalendar() {
  const [selected, setSelected] = useState(new Date(2026, 11, 10))
  const year = selected.getFullYear(), month = selected.getMonth()
  const start = new Date(year, month, 1).getDay()
  const schedule = sessions[dateKey(selected)] ?? []
  function move(by: number) {
    setSelected(new Date(year, month + by, Math.min(selected.getDate(), new Date(year, month + by + 1, 0).getDate())))
  }
  return <Panel component="Calendar" title="编辑部日程" styles={calendarCss}>
    <div className="as-spread"><strong>{year} 年 {month + 1} 月</strong><div className="as-row">
      <IconControl label="上个月" onClick={() => move(-1)}><ChevronLeft size={16}/></IconControl>
      <IconControl label="下个月" onClick={() => move(1)}><ChevronRight size={16}/></IconControl></div></div>
    <div className="as-month">{Array.from('日一二三四五六').map(name => <small key={name}>{name}</small>)}
      {Array.from({ length: Math.ceil((start + new Date(year, month + 1, 0).getDate()) / 7) * 7 }, (_, i) => {
        const day = new Date(year, month, i + 1 - start), key = dateKey(day)
        return <button key={key} aria-label={key + (sessions[key] ? ' 有日程' : '')} aria-pressed={key === dateKey(selected)}
          data-other={day.getMonth() !== month} onClick={() => setSelected(day)}>{day.getDate()}{sessions[key] && <i/>}</button>
      })}
    </div>
    <div className="as-note" aria-live="polite"><strong>{selected.getMonth() + 1} 月 {selected.getDate()} 日</strong>
      {schedule.length ? schedule.map(item => <p key={item}>{item}</p>) : <p className="as-muted">当日无日程</p>}</div>
  </Panel>
}

const album = [
  { name: '沿河立面', src: portoFacade }, { name: '餐厅内景', src: portoDining }, { name: '杜罗河岸', src: portoRiver },
]
const galleryCss = `
.as-prints{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.as-prints button{padding:0;border:0;background:none;text-align:left}.as-prints img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:5px}
.as-prints span{display:block;margin-top:5px;font-size:13px}
.as-proof{background:#151618;color:#fff;border-radius:6px;overflow:hidden}.as-proof .as-spread{padding:6px 10px}
.as-proof .as-spread button{color:white;border-color:#555;background:#252628}
.as-proof .as-photo{display:grid;place-items:center;overflow:hidden;height:clamp(140px,48cqi,260px);background:#090a0b}
.as-photo img{width:100%;height:100%;min-height:0;object-fit:contain}
`
export function AlbumPreview() {
  const [index, setIndex] = useState<number | null>(null)
  const [scale, setScale] = useState(1)
  const [turns, setTurns] = useState(0)
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const closeBtn = useRef<HTMLButtonElement>(null)
  function show(i: number) { setIndex(i); setScale(1); setTurns(0) }
  function close() { const last = index; setIndex(null); requestAnimationFrame(() => { if (last !== null) thumbs.current[last]?.focus() }) }
  return <Panel component="Image.PreviewGroup" title="波尔图建筑图集" styles={galleryCss}>
    {index === null ? <div className="as-prints">{album.map((photo, i) => <button key={photo.name} ref={el => { thumbs.current[i] = el }}
      onClick={() => { show(i); requestAnimationFrame(() => closeBtn.current?.focus()) }}><img src={photo.src} alt=""/><span>{photo.name}</span></button>)}</div>
      : <div className="as-proof" onKeyDown={e => {
        if (e.key === 'Escape') close()
        if (e.key === 'ArrowLeft' && index > 0) show(index - 1)
        if (e.key === 'ArrowRight' && index < album.length - 1) show(index + 1)
      }}>
        <div className="as-spread"><span>{index + 1} / {album.length} · {album[index].name}</span><button ref={closeBtn} aria-label="关闭预览" className="as-btn as-icon" onClick={close}><X size={16}/></button></div>
        <div className="as-photo"><img src={album[index].src} alt={album[index].name} style={{ transform: `rotate(${turns * 90}deg) scale(${scale})` }}/></div>
        <div className="as-spread"><div className="as-row">
          <IconControl label="上一张" disabled={!index} onClick={() => show(index - 1)}><ChevronLeft size={16}/></IconControl>
          <IconControl label="下一张" disabled={index === album.length - 1} onClick={() => show(index + 1)}><ChevronRight size={16}/></IconControl>
        </div><div className="as-row">
          <IconControl label="缩小" disabled={scale <= 1} onClick={() => setScale(scale - .5)}><ZoomOut size={16}/></IconControl>
          <IconControl label="放大" disabled={scale >= 2.5} onClick={() => setScale(scale + .5)}><ZoomIn size={16}/></IconControl>
          <IconControl label="旋转" onClick={() => setTurns(turns + 1)}><RotateCw size={16}/></IconControl>
        </div></div>
      </div>}
  </Panel>
}

const watermarkCss = `
.as-paper{position:relative;isolation:isolate;overflow:hidden;padding:22px 18px 26px;border:1px solid var(--line);border-radius:2px;box-shadow:0 2px 6px #0001;background:var(--fill)}
.as-paper strong{display:block;font:600 20px/1.5 Georgia,"Songti SC",serif;margin:12px 0}.as-paper p{font-size:13px}
.as-paper svg{pointer-events:none;position:absolute;inset:0;width:100%;height:100%;color:var(--muted);opacity:.24}
`
export function ProofWatermark() {
  const [mark, setMark] = useState('内部校样')
  const [angle, setAngle] = useState(-22)
  const pattern = useId()
  return <Panel title="出版校样" component="Watermark" styles={watermarkCss}>
    <div className="as-paper"><small>PORTO JOURNAL · VOL. 04</small><strong>港口城市的街道尺度</strong>
      <p>在杜罗河谷的坡道上，窄面宽的街屋顺着石阶向码头展开。</p>
      <svg aria-hidden="true"><defs><pattern id={pattern} width="128" height="60" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
        <text x="8" y="30" fill="currentColor" fontSize="13">{mark}</text></pattern></defs><rect width="100%" height="100%" fill={`url(#${pattern})`}/></svg>
    </div>
    <label className="as-label">水印文字<input className="as-field" maxLength={9} value={mark} onChange={e => setMark(e.target.value)}/></label>
    <label className="as-label"><span>旋转角度　<output>{angle}°</output></span><input type="range" min="-45" max="45" value={angle} onChange={e => setAngle(+e.target.value)}/></label>
  </Panel>
}

const tourStops = [
  { field: '刊名', value: '波尔图建筑手记', detail: '刊名会印在封面和书脊。' },
  { field: '版次', value: '第 4 期 · 冬季刊', detail: '同一刊名的印次与季别在这里核对。' },
  { field: '责任编辑', value: '林遥', detail: '交付印厂前，由责任编辑确认最终校样。' },
]
const tourCss = `
.as-tour{position:relative;overflow:hidden;isolation:isolate;border:1px solid var(--line);border-radius:6px;padding:12px;display:grid;gap:4px}
.as-stop{display:grid;grid-template-columns:6em 1fr;gap:6px;padding:8px;border-radius:4px}
.as-stop[data-current=true]{background:var(--paper);box-shadow:0 0 0 100vmax #0006;z-index:1}
.as-pop{background:var(--paper);border:1px solid var(--line);border-radius:8px;box-shadow:0 6px 20px #0002;padding:12px;z-index:2;position:relative;margin:4px 0}
.as-pop:before{content:"";position:absolute;top:-5px;left:22px;width:8px;height:8px;background:var(--paper);border:solid var(--line);border-width:1px 0 0 1px;transform:rotate(45deg)}
.as-pop p{margin:6px 0 12px}
`
export function EditionTour() {
  const [step, setStep] = useState<number | null>(null)
  const start = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  function visit(i: number) { setStep(i); requestAnimationFrame(() => next.current?.focus()) }
  function finish() { setStep(null); requestAnimationFrame(() => start.current?.focus()) }
  return <Panel component="Tour" title="期刊交付单" styles={tourCss}>
    <div className="as-spread"><span className="as-muted">交付档案 · PJ-004</span>
      <button ref={start} className="as-btn" disabled={step !== null} onClick={() => visit(0)}><CircleHelp size={15}/>字段导览</button></div>
    <div className="as-tour" onKeyDown={e => { if (e.key === 'Escape' && step !== null) finish() }}>
      {tourStops.map((stop, i) => <Fragment key={stop.field}><div className="as-stop" data-current={i === step}><span className="as-muted">{stop.field}</span><b>{stop.value}</b></div>
        {step === i && <div className="as-pop" role="group" aria-label={stop.field + '导览'}>
          <div className="as-spread"><strong>{stop.field}</strong><IconControl label="退出导览" onClick={finish}><X size={14}/></IconControl></div>
          <p>{stop.detail}</p><div className="as-spread"><span className="as-muted">{i + 1} / {tourStops.length}</span><div className="as-row">
            {i > 0 && <button className="as-btn" onClick={() => visit(i - 1)}>上一步</button>}
            <button className="as-btn as-primary" ref={next} onClick={() => i === tourStops.length - 1 ? finish() : visit(i + 1)}>{i === tourStops.length - 1 ? '完成' : '下一步'}</button>
          </div></div>
        </div>}</Fragment>)}
    </div>
  </Panel>
}

const editors = [{ name: 'lin', role: '责任编辑' }, { name: 'lu', role: '美术编辑' }, { name: 'chen', role: '摄影师' }]
const mentionCss = `
.ali-studio .as-message{width:100%;display:block;resize:vertical;min-height:78px;padding:9px 11px}
.as-suggestions{padding:4px;border:1px solid var(--subtle);border-radius:6px;box-shadow:0 4px 12px #0001}
.as-suggestions button{width:100%;border:0;background:none;padding:7px 10px;border-radius:4px}
.as-suggestions button[aria-selected=true]{background:var(--wash);color:var(--link)}
`
export function EditorMentions() {
  const [draft, setDraft] = useState('请核对封面，@')
  const [cursor, setCursor] = useState(draft.length)
  const [active, setActive] = useState(0)
  const [show, setShow] = useState(true)
  const [sent, setSent] = useState<string[]>([])
  const field = useRef<HTMLTextAreaElement>(null)
  const list = useId()
  const token = draft.slice(0, cursor).match(/@([a-z]*)$/i)
  const matches = show && token ? editors.filter(e => e.name.startsWith(token[1].toLowerCase())) : []
  const selected = Math.min(active, matches.length - 1)
  function insert(name: string) {
    if (!token) return
    const before = draft.slice(0, cursor - token[0].length) + '@' + name + ' '
    setDraft(before + draft.slice(cursor).replace(/^[a-z]*/i, '')); setShow(false)
    requestAnimationFrame(() => { field.current?.focus(); field.current?.setSelectionRange(before.length, before.length) })
  }
  return <Panel component="Mentions" title="校样批注" styles={mentionCss}>
    {sent.map((msg, i) => <p className="as-note" key={i}>{msg}</p>)}
    <textarea ref={field} className="as-field as-message" aria-label="批注内容" aria-autocomplete="list" aria-controls={matches.length ? list : undefined}
      aria-activedescendant={matches.length ? list + matches[selected].name : undefined}
      value={draft} placeholder="@ 编辑成员" onSelect={e => setCursor(e.currentTarget.selectionStart)}
      onChange={e => { setDraft(e.target.value); setCursor(e.target.selectionStart); setShow(true); setActive(0) }}
      onKeyDown={e => {
        if (!matches.length) return
        if (e.key === 'Escape') setShow(false)
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setActive((selected + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length) }
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); insert(matches[selected].name) }
      }}/>
    {matches.length > 0 && <div id={list} role="listbox" aria-label="编辑成员" className="as-suggestions">{matches.map((e, i) =>
      <button id={list + e.name} key={e.name} role="option" aria-selected={i === selected} className="as-spread"
        onMouseDown={ev => ev.preventDefault()} onClick={() => insert(e.name)}><b>@{e.name}</b><span className="as-muted">{e.role}</span></button>)}</div>}
    <div className="as-row"><button className="as-btn as-primary" disabled={!draft.trim()} onClick={() => { setSent([...sent, draft.trim()]); setDraft(''); setCursor(0); field.current?.focus() }}>发布批注</button></div>
  </Panel>
}

const printOrders = [
  { code: 'PJ-041', title: '波尔图', parts: [['内页', 96], ['封面', 4]], press: '海岸印务', quantity: 240 },
  { code: 'KJ-016', title: '京都', parts: [['内页', 72], ['插页', 8], ['封面', 4]], press: '春山印务', quantity: 180 },
  { code: 'LY-008', title: '里昂', parts: [['内页', 64], ['封面', 4]], press: '海岸印务', quantity: 320 },
]
const tableCss = `
.as-orders{width:100%;border-collapse:collapse;font-size:13px}.as-orders :is(td,th){text-align:left;border-bottom:1px solid var(--subtle);padding:9px 6px}
.as-orders th{font-weight:550;background:var(--fill)}.as-orders .as-expand{width:20px;height:20px;padding:0;display:inline-grid;place-items:center;background:var(--paper);border:1px solid var(--line);border-radius:4px}
.as-orders .as-order-detail{background:var(--fill);padding:12px 16px}.as-order-detail dl{display:grid;grid-template-columns:1fr auto;font-size:13px;margin-top:5px}
`
export function ExpandedPrintOrders() {
  const [expanded, setExpanded] = useState<string[]>(['PJ-041'])
  return <Panel component="Table.expandable" title="印制订单" styles={tableCss}>
    <table className="as-orders"><thead><tr><th aria-label="明细"/><th>单号</th><th>图集</th><th>印数</th></tr></thead><tbody>
      {printOrders.map(order => {
        const open = expanded.includes(order.code)
        return <Fragment key={order.code}><tr><td><button className="as-expand" aria-label={order.code + ' 明细'} aria-expanded={open}
          onClick={() => setExpanded(open ? expanded.filter(k => k !== order.code) : [...expanded, order.code])}>{open ? <Minus size={13}/> : <Plus size={13}/>}</button></td>
          <td>{order.code}</td><td>{order.title}</td><td>{order.quantity} 册</td></tr>
          {open && <tr><td colSpan={4} className="as-order-detail"><strong>{order.press}</strong><dl>{order.parts.map(([part, count]) =>
            <Fragment key={part}><dt>{part}</dt><dd>{count} 页</dd></Fragment>)}</dl></td></tr>}</Fragment>
      })}
    </tbody></table>
  </Panel>
}

const splitterCss = `
.as-split{display:flex;min-width:0;border:1px solid var(--line);border-radius:6px;overflow:hidden}
.as-split .as-pane{min-width:0;overflow:hidden;overflow-wrap:anywhere;padding:10px;flex:1}.as-split .as-pane:first-child{background:var(--fill)}
.as-pane img{width:100%;height:104px;object-fit:cover;border-radius:3px;display:block;margin-top:8px}
.as-pane p{margin:7px 0;font-size:13px}.as-grip{display:flex;align-items:center;justify-content:center;flex:0 0 16px;background:var(--fill);border-inline:1px solid var(--line);color:var(--muted);cursor:col-resize;touch-action:none}
.as-grip:focus-visible,.as-grip:hover{background:var(--wash);color:var(--link);outline-offset:-2px}
`
export function ProofSplitter() {
  const [width, setWidth] = useState(46)
  const container = useRef<HTMLDivElement>(null)
  function resize(value: number) { setWidth(Math.max(22, Math.min(76, Math.round(value)))) }
  return <Panel component="Splitter" title="图文对照" styles={splitterCss}>
    <div className="as-split" ref={container}>
      <div className="as-pane" style={{ flex: '0 0 ' + width + '%' }}><b>原片</b><img src={portoFacadeCover} alt="波尔图街屋立面"/></div>
      <div className="as-grip" role="separator" aria-label="调整原片宽度" aria-orientation="vertical" aria-valuemin={22} aria-valuemax={76} aria-valuenow={width}
        aria-valuetext={width + '%'} tabIndex={0} onPointerDown={e => { e.preventDefault(); e.currentTarget.focus(); e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || !container.current) return
          const rect = container.current.getBoundingClientRect()
          resize(100 * (e.clientX - rect.left - e.currentTarget.clientWidth / 2) / rect.width)
        }} onKeyDown={e => {
          const values: Record<string, number> = { ArrowLeft: width - 2, ArrowRight: width + 2, Home: 22, End: 76 }
          if (e.key in values) { e.preventDefault(); resize(values[e.key]) }
        }}><ChevronsLeftRight size={14}/></div>
      <div className="as-pane"><b>图注</b><p>沿河立面</p><p className="as-muted">窄面宽街屋在石堤上连成一线。顶层窗洞映出河面的光。</p></div>
    </div>
    <div className="as-spread"><output className="as-muted">原片宽度 {width}%</output><button className="as-btn" disabled={width === 46} onClick={() => setWidth(46)}>复位</button></div>
  </Panel>
}

const channels = [
  { name: '书店', color: '#5b8ff9', counts: [42, 54, 66, 57] },
  { name: '订阅', color: '#5ad8a6', counts: [58, 62, 73, 82] },
  { name: '市集', color: '#f6bd16', counts: [24, 30, 21, 45] },
]
const chartCss = `
.as-key{background:none;border:0;padding:3px 5px;display:inline-flex;align-items:center;gap:5px}
.as-key i{width:10px;height:10px;border-radius:2px}.as-key[aria-pressed=false]{color:var(--muted);text-decoration:line-through}.as-key[aria-pressed=false] i{filter:grayscale(1)}
.as-chart{width:100%;height:auto;display:block}.as-chart text{font:12px system-ui,sans-serif;fill:var(--muted)}
`
export function ChannelLegend() {
  const [visible, setVisible] = useState(channels.map(c => c.name))
  const series = channels.filter(c => visible.includes(c.name))
  const total = series.reduce((sum, c) => sum + c.counts.reduce((a, b) => a + b, 0), 0)
  return <Panel product="AntV G2" component="LegendFilter" title="冬季刊发行量" styles={chartCss}>
    <div className="as-row">{channels.map(c => <button className="as-key" key={c.name} aria-pressed={visible.includes(c.name)}
      onClick={() => setVisible(visible.includes(c.name) ? visible.filter(n => n !== c.name) : [...visible, c.name])}>
      <i style={{ background: c.color }}/>{c.name}</button>)}</div>
    <svg className="as-chart" viewBox="0 0 360 162" role="img" aria-label={'四周发行量，' + (series.map(c => c.name + ' ' + c.counts.join('、') + ' 册').join('；') || '未选择渠道')}>
      {[0, 30, 60, 90].map(n => <g key={n}><line x1="28" x2="356" y1={134 - n * 1.35} y2={134 - n * 1.35} stroke="var(--subtle)"/>
        <text x="22" y={138 - n * 1.35} textAnchor="end">{n}</text></g>)}
      {[0, 1, 2, 3].map(w => <g key={w}><text textAnchor="middle" x={70 + w * 82} y="156">第 {w + 1} 周</text>
        {series.map((c, i) => <rect key={c.name} x={70 + w * 82 - 25 + i * 50 / series.length} y={134 - c.counts[w] * 1.35}
          width={50 / series.length - 2} height={c.counts[w] * 1.35} rx="1.5" fill={c.color}><title>{c.name + ' · ' + c.counts[w] + ' 册'}</title></rect>)}</g>)}
    </svg>
    <output className="as-note">{series.length ? '所选渠道合计　' + total + ' 册' : '选择渠道以显示发行量'}</output>
  </Panel>
}

const contributors = [
  { name: '采编', x: 14, y: 50 }, { name: '摄影', x: 38, y: 25 }, { name: '文字', x: 38, y: 76 },
  { name: '美编', x: 64, y: 30 }, { name: '校对', x: 64, y: 74 }, { name: '印务', x: 87, y: 52 },
]
const connections = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]]
const graphCss = `
.as-network{position:relative;height:clamp(170px,48cqi,235px);background-color:var(--fill);background-image:radial-gradient(var(--line) .8px,transparent .8px);background-size:14px 14px;border:1px solid var(--subtle);border-radius:6px}
.as-network>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.as-network button{position:absolute;transform:translate(-50%,-50%);width:clamp(32px,10cqi,45px);aspect-ratio:1;border-radius:50%;border:1.5px solid #5b8ff9;background:var(--wash);color:var(--link);font-size:13px;padding:0}
.as-network button[aria-pressed=true]{background:var(--blue);color:white;border-color:var(--blue);box-shadow:0 0 0 4px var(--wash)}
.as-network button[data-dim=true]{color:var(--muted);border-color:var(--line);background:var(--paper)}
`
export function ContributorGraph() {
  const [node, setNode] = useState<number | null>(1)
  const [degree, setDegree] = useState(1)
  const distances = new Map<number, number>()
  if (node !== null) {
    distances.set(node, 0)
    for (let depth = 1; depth <= degree; depth++) {
      for (const [a, b] of connections) {
        if (distances.get(a) === depth - 1 && !distances.has(b)) distances.set(b, depth)
        if (distances.get(b) === depth - 1 && !distances.has(a)) distances.set(a, depth)
      }
    }
  }
  return <Panel product="AntV G6" component="ClickSelect" title="出版协作关系" styles={graphCss}>
    <div className="as-spread"><span className="as-muted">协作岗位</span><label>关联范围　<select className="as-field" value={degree} onChange={e => setDegree(+e.target.value)}>
      <option value="1">一度关系</option><option value="2">二度关系</option></select></label></div>
    <div className="as-network"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      {connections.map(([a, b]) => <line key={a + '-' + b} x1={contributors[a].x} y1={contributors[a].y} x2={contributors[b].x} y2={contributors[b].y}
        stroke={distances.has(a) && distances.has(b) ? '#5b8ff9' : 'var(--line)'} strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}</svg>
      {contributors.map((c, i) => <button key={c.name} style={{ left: c.x + '%', top: c.y + '%' }} aria-pressed={node === i} data-dim={node !== null && !distances.has(i)}
        onClick={() => setNode(node === i ? null : i)}>{c.name}</button>)}</div>
    <output className="as-muted">{node !== null ? contributors[node].name + ' → ' + contributors.filter((_, i) => i !== node && distances.has(i)).map(c => c.name).join('、') : '选择岗位以查看关联'}</output>
  </Panel>
}
