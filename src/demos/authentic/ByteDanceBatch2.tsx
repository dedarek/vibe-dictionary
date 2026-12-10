import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDownUp, Check, ChevronDown, ChevronLeft, ChevronRight, FileText, Folder,
  GripVertical, RotateCw, Star, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { portoFacade, portoRiver } from '../../data/studioImages'

// ByteDance Arco Design React patterns: https://github.com/arco-design/arco-design/tree/main/components
const arcoStyles = `
.ar-case{color-scheme:light;--panel:light-dark(#fff,#232324);--ink:light-dark(#1d2129,#ffffffe6);--muted:light-dark(#4e5969,#ffffffb3);--line:light-dark(#e5e6eb,#484849);--fill:light-dark(#f2f3f5,#333335);--brand:light-dark(#165dff,#6aa1ff);--tint:light-dark(#e8f3ff,#253553);container-type:inline-size;width:100%;min-width:0;border:1px solid var(--line);border-radius:4px;background:var(--panel);color:var(--ink);font:14px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;text-align:left}
.dark .ar-case,[data-theme=dark] .ar-case{color-scheme:dark}
.ar-case,.ar-case *{box-sizing:border-box}
.ar-case :where(h2,h3,p,ol,figure){margin:0}.ar-case h2{font-size:18px;font-weight:600;line-height:1.4}
.ar-top,.ar-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ar-top{padding:14px 18px;border-bottom:1px solid var(--line)}
.ar-mark{color:var(--brand);flex:none}.ar-body{display:grid;gap:16px;min-width:0;padding:clamp(14px,4cqi,24px)}
.ar-case :where(button,input,select){font:inherit;color:inherit}.ar-case button,.ar-case select{cursor:pointer}
.ar-case button{border:0;border-radius:2px;padding:6px 12px;background:var(--fill);display:inline-flex;align-items:center;justify-content:center;gap:6px}
.ar-case button:hover:enabled{color:var(--brand);background:var(--tint)}.ar-case button:disabled{opacity:.42;cursor:default}
.ar-case :focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.ar-case button[aria-pressed=true]{background:var(--tint);color:var(--brand)}
.ar-case button.ar-primary{background:#165dff;color:white}
.ar-case input:not([type=checkbox]):not([type=range]),.ar-case select{min-width:0;padding:7px 10px;border:1px solid transparent;background:var(--fill);border-radius:2px}
.ar-case input[type=range],.ar-case input[type=checkbox]{accent-color:var(--brand)}
.ar-case small,.ar-muted{color:var(--muted);font-size:12px}.ar-case output{font-variant-numeric:tabular-nums}
.ar-between{justify-content:space-between}.ar-case .ar-tools{justify-content:center}.ar-case .ar-icon{padding:8px}
.ar-photo{margin:0;overflow:hidden;background:#17191c;display:grid;place-items:center;height:clamp(160px,48cqi,310px)}
.ar-photo img{width:100%;height:100%;min-height:0;object-fit:contain}
.ar-split{display:flex;min-width:0;border:1px solid var(--line);align-items:stretch}
.ar-split img{min-width:0;object-fit:cover;height:175px}.ar-copy{min-width:0;flex:1;padding:12px;overflow-wrap:anywhere}
.ar-copy strong,.ar-proof strong{display:block;font:600 clamp(17px,5cqi,27px)/1.15 Georgia,serif;margin:6px 0}
.ar-case .ar-grip{padding:0 2px;border-radius:0;touch-action:none;cursor:col-resize}
.ar-proof{position:relative;overflow:hidden;padding:22px 18px;background:var(--fill);border-left:3px solid var(--brand)}
.ar-water{position:absolute;inset:-30px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;text-align:center;pointer-events:none;overflow:hidden}.ar-water span{transform:rotate(-22deg);white-space:nowrap;font-weight:650}
.ar-case label.ar-field{display:grid;gap:4px;min-width:0}.ar-case .ar-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ar-case .ar-controls input{max-width:100%;width:100%}
.ar-tags{display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:var(--fill);padding:6px}
.ar-tag{display:inline-flex;align-items:center;background:var(--panel);border:1px solid var(--line);border-radius:2px;padding-left:8px}
.ar-tag button{background:transparent;padding:5px}.ar-tags input{flex:1 1 90px;width:100px}
.ar-file{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}.ar-file svg{color:var(--brand)}
.ar-month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;text-align:center}.ar-month small{padding:3px}
.ar-case .ar-day{background:transparent;position:relative;min-height:34px;padding:4px}.ar-case .ar-day[aria-pressed=true]{background:var(--brand);color:var(--panel)}
.ar-day i{position:absolute;bottom:3px;width:4px;height:4px;border-radius:100%;background:currentColor}
.ar-tree{display:grid;gap:6px}.ar-tree label{display:flex;align-items:center;gap:8px}.ar-tree .ar-child{margin-left:31px;padding:4px 0}.ar-tree .ar-icon{background:transparent;padding:4px}
.ar-stars{display:flex;gap:2px}.ar-stars button{background:transparent;padding:4px;color:var(--muted)}.ar-stars svg{width:27px;height:27px}.ar-stars [data-lit=true] svg{fill:#ffb400;stroke:#b97900}
.ar-list{list-style:none;padding:0}.ar-list li{position:relative;display:grid;grid-template-columns:52px 12px 1fr;gap:10px;padding-bottom:17px}.ar-list li:last-child{padding-bottom:0}.ar-dot{margin-top:6px;width:9px;height:9px;border:2px solid var(--brand);border-radius:50%}
.ar-list li:not(:last-child) .ar-dot:after{content:'';position:absolute;top:17px;bottom:-4px;left:66px;border-left:1px solid var(--line)}
.ar-steps{display:flex;list-style:none;padding:0}.ar-steps li{display:flex;align-items:center;gap:6px;flex:1;color:var(--muted);font-size:13px}.ar-steps li:not(:last-child):after{content:'';flex:1;border-bottom:1px solid var(--line);margin-right:7px}
.ar-step{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--fill)}.ar-steps [aria-current=step] .ar-step{background:#165dff;color:#fff}.ar-done{color:var(--brand);background:var(--tint)}
.ar-case table{border-collapse:collapse;width:100%;font-size:13px}.ar-case th,.ar-case td{padding:9px 7px;border-bottom:1px solid var(--line);text-align:left}.ar-case th,.ar-detail{background:var(--fill)}.ar-case th{font-weight:500}.ar-case td .ar-icon{background:transparent;padding:3px}
`

function ArcoPanel({ title, children }: { title: string; children: ReactNode }) {
  return <section aria-label={title} className="ar-case w-full">
    <style href="byte-arco-patterns" precedence="study-family">{arcoStyles}</style>
    <header className="ar-top"><svg aria-hidden="true" className="ar-mark" viewBox="0 0 24 24" width="23" height="23"><path fill="currentColor" d="M2 20 11 3h4l-9 17zm12-12 8 12h-5l-5-8z" /></svg><h2>{title}</h2></header>
    <div className="ar-body">{children}</div>
  </section>
}

const photos = [
  { name: 'Ribeira waterfront', src: portoRiver },
  { name: 'Porto façade', src: portoFacade },
]

export function ImagePreview() {
  const [index, setIndex] = useState(0)
  const [angle, setAngle] = useState(0)
  const [zoom, setZoom] = useState(1)
  function navigate() {
    setIndex(1 - index)
    setAngle(0)
    setZoom(1)
  }
  return <ArcoPanel title="图片预览">
    <figure className="ar-photo"><img alt={photos[index].name} src={photos[index].src} style={{ transform: `rotate(${angle}deg) scale(${zoom})` }} /></figure>
    <div className="ar-row ar-between"><strong>{photos[index].name}</strong><small>{index + 1} / 2</small></div>
    <div className="ar-row ar-tools">
      <button className="ar-icon" aria-label="上一张" onClick={navigate}><ChevronLeft size={16} /></button>
      <button className="ar-icon" aria-label="缩小" disabled={zoom <= 0.5} onClick={() => setZoom(zoom - .25)}><ZoomOut size={16} /></button>
      <output>{zoom * 100}%</output>
      <button className="ar-icon" aria-label="放大" disabled={zoom >= 2} onClick={() => setZoom(zoom + .25)}><ZoomIn size={16} /></button>
      <button className="ar-icon" aria-label="顺时针旋转" onClick={() => setAngle((angle + 90) % 360)}><RotateCw size={16} /></button>
      <button className="ar-icon" aria-label="下一张" onClick={navigate}><ChevronRight size={16} /></button>
    </div>
  </ArcoPanel>
}

export function ResizeSplit() {
  const [width, setWidth] = useState(48)
  const panel = useRef<HTMLDivElement>(null)
  const clamp = (n: number) => Math.max(25, Math.min(70, Math.round(n)))
  return <ArcoPanel title="分栏排版"><div className="ar-split" ref={panel}>
    <img src={portoFacade} alt="波尔图街边建筑" style={{ width: width + '%' }} />
    <button className="ar-grip" role="separator" aria-label="图片栏宽度" aria-orientation="vertical" aria-valuemin={25} aria-valuemax={70} aria-valuenow={width} aria-valuetext={width + '%'}
      onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e => {
        if (!panel.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return
        const rect = panel.current.getBoundingClientRect()
        setWidth(clamp((e.clientX - rect.left) / rect.width * 100))
      }} onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        setWidth(clamp(width + (e.key === 'ArrowLeft' ? -1 : 1)))
      }}><GripVertical size={13} /></button>
    <div className="ar-copy"><small>PORTO · 02</small><strong>Along the tiled streets</strong><p>从河岸往北，沿坡道记录立面的色彩与纹理。</p></div>
  </div><div className="ar-row ar-between"><output>图片栏 {width}%</output><button onClick={() => setWidth(48)} disabled={width === 48}>还原比例</button></div></ArcoPanel>
}

export function ProofWatermark() {
  const [mark, setMark] = useState('内部校样')
  const [opacity, setOpacity] = useState(18)
  return <ArcoPanel title="校样水印"><article className="ar-proof"><small>FIELD NOTES / PORTO</small><strong>Ribeira, in print</strong><p>河岸图册 · 二校</p>
    <div className="ar-water" aria-hidden="true" style={{ opacity: opacity / 100 }}>{Array.from({length: 12}, (_, i) => <span key={i}>{mark}</span>)}</div>
  </article><div className="ar-controls"><label className="ar-field">水印文字<input value={mark} maxLength={16} onChange={e => setMark(e.target.value)} /></label>
    <label className="ar-field">不透明度 {opacity}%<input type="range" min="5" max="50" value={opacity} onChange={e => setOpacity(+e.target.value)} /></label></div></ArcoPanel>
}

const archive = [
  { name: '河岸手记.pdf', tags: ['波尔图', '校样'] },
  { name: '立面底片.tif', tags: ['波尔图', '摄影'] },
  { name: '封面打样.pdf', tags: ['印刷', '校样'] },
]

export function TagSearch() {
  const [tags, setTags] = useState(['波尔图'])
  const [draft, setDraft] = useState('')
  const matches = archive.filter(file => tags.every(tag => file.tags.includes(tag)))
  return <ArcoPanel title="素材标签"><form className="ar-tags" onSubmit={e => {
    e.preventDefault()
    const value = draft.trim()
    if (value && !tags.includes(value)) setTags([...tags, value])
    setDraft('')
  }}>{tags.map(tag => <span className="ar-tag" key={tag}>{tag}<button type="button" aria-label={'移除' + tag} onClick={() => setTags(tags.filter(t => t !== tag))}><X size={13} /></button></span>)}
    <input aria-label="筛选标签" placeholder="输入标签" value={draft} onChange={e => setDraft(e.target.value)} /><button disabled={!draft.trim()}>添加</button>
  </form><div>{matches.map(file => <div className="ar-file" key={file.name}><FileText size={16}/><strong>{file.name}</strong><small>{file.tags.join(' / ')}</small></div>)}
    {matches.length === 0 && <p role="status">没有同时匹配这些标签的素材</p>}</div></ArcoPanel>
}

const deadlines: Record<string,string> = {'2026-12-10':'河岸图册 · 二校','2026-12-16':'封面签样','2027-1-5':'样书寄送'}
export function MonthAgenda() {
  const [selected,setSelected] = useState(new Date(2026,11,10))
  const year=selected.getFullYear(), month=selected.getMonth(), day=selected.getDate()
  const offset=(new Date(year,month,1).getDay()+6)%7
  const count=new Date(year,month+1,0).getDate()
  const entry=(d:number)=>deadlines[`${year}-${month+1}-${d}`]
  return <ArcoPanel title="出版日历"><div className="ar-row ar-between"><strong>{year} 年 {month+1} 月</strong><div className="ar-row">{[-1,1].map(n=><button key={n} className="ar-icon" aria-label={n<0?'上个月':'下个月'} onClick={()=>setSelected(new Date(year,month+n,1))}>{n<0?<ChevronLeft size={16}/>:<ChevronRight size={16}/>}</button>)}</div></div>
    <div className="ar-month">{Array.from('一二三四五六日', w=><small key={w}>{w}</small>)}{Array.from({length:offset},(_,i)=><span key={'gap'+i}/>)}{Array.from({length:count},(_,i)=><button className="ar-day" key={i} aria-label={`${month+1}月${i+1}日 ${entry(i+1) || ''}`} aria-pressed={day===i+1} onClick={()=>setSelected(new Date(year,month,i+1))}>{i+1}{entry(i+1)&&<i/>}</button>)}</div>
    <div className="ar-file"><small>{month+1} / {day}</small><strong>{entry(day)||'当日无排期'}</strong></div></ArcoPanel>
}

const folders = [
  { name: '版面', files: ['扉页.indd', '内文.indd'] },
  { name: '打样', files: ['封面.pdf', '书脊.pdf'] },
]

function FolderCheck({ count, total, name, toggle }: { count: number; total: number; name: string; toggle: () => void }) {
  const box = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (box.current) box.current.indeterminate = count > 0 && count < total
  }, [count, total])
  return <label><input ref={box} type="checkbox" checked={count === total} onChange={toggle}/><Folder size={16}/>{name}</label>
}

export function PackageTree() {
  const [selected, setSelected] = useState(['扉页.indd'])
  const [closed, setClosed] = useState<string[]>([])
  function toggle(files: string[]) {
    setSelected(previous => {
      const rest = previous.filter(file => !files.includes(file))
      return files.every(file => previous.includes(file)) ? rest : [...rest, ...files]
    })
  }
  return <ArcoPanel title="选择交付文件"><div className="ar-tree">{folders.map(group => {
    const open = !closed.includes(group.name)
    return <div key={group.name}><div className="ar-row">
      <button className="ar-icon" aria-expanded={open} aria-label={group.name + '目录'} onClick={() => setClosed(open ? [...closed, group.name] : closed.filter(name => name !== group.name))}>
        {open ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}</button>
      <FolderCheck name={group.name} total={group.files.length} count={group.files.filter(file => selected.includes(file)).length} toggle={() => toggle(group.files)}/>
    </div>{open && group.files.map(file => <label className="ar-child" key={file}><input type="checkbox" checked={selected.includes(file)} onChange={() => toggle([file])}/><FileText size={14}/>{file}</label>)}</div>
  })}</div><output>已选 {selected.length} 个文件</output></ArcoPanel>
}

const ratings = ['待评分', '需重做', '待调整', '合格', '清晰', '优秀']
export function ProofRating() {
  const [scores, setScores] = useState([0, 0])
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const visible = hover ?? scores[index]
  return <ArcoPanel title="印样评分"><div className="ar-row">{['河岸', '街景'].map((name, i) =>
    <button key={name} aria-pressed={i === index} onClick={() => { setIndex(i); setHover(null) }}>{name}</button>)}</div>
    <figure className="ar-photo"><img src={photos[index].src} alt={photos[index].name} style={{objectFit:'cover'}}/></figure>
    <div className="ar-row ar-between"><div className="ar-stars" onMouseLeave={() => setHover(null)}>{[1,2,3,4,5].map(value =>
      <button key={value} aria-label={value + ' 星'} aria-pressed={scores[index] === value} data-lit={value <= visible}
        onMouseEnter={() => setHover(value)} onClick={() => setScores(scores.map((score, i) => i === index ? (score === value ? 0 : value) : score))}><Star/></button>)}</div>
      <output>{ratings[visible]}</output></div></ArcoPanel>
}

const pressLog = [
  { time: '09:12', title: '收稿', note: '收到内文 PDF，共 48 页。' },
  { time: '10:36', title: '色彩校对', note: '调整河岸跨页的阴影密度。' },
  { time: '14:05', title: '装订打样', note: '锁线样书已送至编辑部。' },
]
export function PressTimeline() {
  const [reverse, setReverse] = useState(false)
  const [expanded, setExpanded] = useState('14:05')
  const events = reverse ? [...pressLog].reverse() : pressLog
  return <ArcoPanel title="印制记录"><div className="ar-row ar-between"><strong>12 月 10 日</strong>
    <button aria-pressed={reverse} onClick={() => setReverse(!reverse)}><ArrowDownUp size={14}/>{reverse ? '最新在前' : '最早在前'}</button></div>
    <ol className="ar-list">{events.map(event => <li key={event.time}><small>{event.time}</small><i className="ar-dot"/><div>
      <button aria-expanded={expanded === event.time} onClick={() => setExpanded(expanded === event.time ? '' : event.time)}>{event.title}<ChevronDown size={13}/></button>
      {expanded === event.time && <p>{event.note}</p>}</div></li>)}</ol></ArcoPanel>
}

const stages = ['规格', '纸张', '确认']
export function PrintSteps() {
  const [step, setStep] = useState(0)
  const [format, setFormat] = useState('A5')
  const [paper, setPaper] = useState('自然白 · 100 g')
  const finished = step === stages.length
  return <ArcoPanel title="创建打样单"><ol className="ar-steps">{stages.map((stage, i) =>
    <li key={stage} aria-current={i === step ? 'step' : undefined}><span className={'ar-step' + (step > i ? ' ar-done' : '')}>{step > i ? <Check size={13}/> : i + 1}</span>{stage}</li>)}</ol>
    {step < 2 ? <label className="ar-field">{step === 0 ? '成品尺寸' : '内文用纸'}<select value={step === 0 ? format : paper} onChange={e => step === 0 ? setFormat(e.target.value) : setPaper(e.target.value)}>
      {(step === 0 ? ['A5', 'B5', 'A4'] : ['自然白 · 100 g', '米白 · 120 g']).map(option => <option key={option}>{option}</option>)}</select></label> :
      <div className="ar-proof"><small>{finished ? '打样单已创建' : '打样单预览'}</small><strong>Ribeira, in print</strong><p>{format} / {paper}</p></div>}
    <div className="ar-row">{step > 0 && !finished && <button onClick={() => setStep(step - 1)}>上一步</button>}
      <button className="ar-primary" onClick={() => setStep(finished ? 0 : step + 1)}>{finished ? '再次打样' : step === 2 ? '创建打样单' : '下一步'}</button></div></ArcoPanel>
}

const editions = [
  { name: '河岸手记', pages: 48, quantity: 600, binding: '锁线胶装', code: 'PT–016' },
  { name: '墙面图谱', pages: 32, quantity: 350, binding: '骑马订', code: 'PT–021' },
  { name: '坡道散步', pages: 64, quantity: 420, binding: '裸脊锁线', code: 'PT–025' },
]
export function EditionTable() {
  const [expanded, setExpanded] = useState<string[]>(['PT–016'])
  const [ascending, setAscending] = useState(true)
  const rows = [...editions].sort((a, b) => ascending ? a.quantity - b.quantity : b.quantity - a.quantity)
  return <ArcoPanel title="印次明细"><table><thead><tr><th>书名</th><th>页数</th><th aria-sort={ascending ? 'ascending' : 'descending'}><button onClick={() => setAscending(!ascending)}>印数 <ArrowDownUp size={13}/></button></th></tr></thead>
    {rows.map(book => {
      const open = expanded.includes(book.code)
      return <tbody key={book.code}><tr><td><button className="ar-icon" aria-expanded={open} onClick={() => setExpanded(open ? expanded.filter(code => code !== book.code) : [...expanded, book.code])}>
        {open ? <ChevronDown size={14}/> : <ChevronRight size={14}/>} {book.name}</button></td><td>{book.pages}</td><td>{book.quantity}</td></tr>
        {open && <tr className="ar-detail"><td colSpan={3}><small>{book.code}</small> · {book.binding}</td></tr>}</tbody>
    })}</table></ArcoPanel>
}
