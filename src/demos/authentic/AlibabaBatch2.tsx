import { useRef, useState, type ReactNode } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, File, Folder, Inbox, Paperclip, Plus, Settings2, Trash2, X } from 'lucide-react'

const consoleStyles = `
.ali-workbench {color-scheme:light;--paper:light-dark(#fff,#141414);--ink:light-dark(#1f1f1f,#eee);--muted:light-dark(#595959,#aaa);--border:light-dark(#d9d9d9,#424242);--soft:light-dark(#fafafa,#1d1d1d);--accent:light-dark(#1677ff,#3c89e8);--link:light-dark(#0958d9,#69b1ff);--wash:light-dark(#e6f4ff,#111d2c);--ok:light-dark(#389e0d,#95de64);--error:light-dark(#cf1322,#ff7875);box-sizing:border-box;container-type:inline-size;width:100%;min-width:0;border:1px solid var(--border);border-radius:8px;background:var(--paper);color:var(--ink);font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;text-align:start;font-variant-numeric:tabular-nums}
.dark .ali-workbench,[data-theme=dark] .ali-workbench {color-scheme:dark}
.ali-workbench[data-cloud=true] {--accent:light-dark(#ff6a00,#ff8533);--link:light-dark(#ad4700,#ff9d5c);--wash:light-dark(#fff4e9,#332218);border-radius:4px}
.ali-workbench * {box-sizing:border-box}
.ali-workbench :is(h3,p,dl,dd) {margin:0}
.ali-workbench header {display:flex;align-items:center;gap:9px;padding:10px 16px;border-bottom:1px solid var(--border);font-weight:600;font-size:13px}
.ali-workbench header .mark {width:15px;height:15px;transform:rotate(45deg);border:3px solid #1677ff;border-right-color:#f5222d;border-radius:3px;position:relative;margin:0 3px}
.ali-workbench header .mark::after {content:"";position:absolute;inset:2px;border-radius:50%;background:#1677ff}
.ali-workbench[data-cloud=true] .mark {transform:none;border:0;border-radius:0;width:23px;height:15px;background:linear-gradient(#ff6a00,#ff6a00) center/9px 3px no-repeat;margin:0}
.ali-workbench[data-cloud=true] .mark::before,.ali-workbench[data-cloud=true] .mark::after {content:"";position:absolute;inset:1px auto 1px 0;width:7px;border:3px solid #ff6a00;border-right:0;border-radius:2px;background:none}
.ali-workbench[data-cloud=true] .mark::after {left:auto;right:0;transform:rotate(180deg)}
.ali-workbench .body {padding:clamp(12px,4cqi,22px);display:grid;gap:14px}
.ali-workbench h3 {font-size:18px;line-height:1.35;font-weight:600}
.ali-workbench .row,.ali-workbench .spread {display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.ali-workbench .spread {justify-content:space-between}
.ali-workbench .stack,.ali-workbench .field {display:grid;gap:6px;min-width:0}
.ali-workbench .field {flex:1 1 110px}
.ali-workbench small,.ali-workbench .muted {font-size:12px;color:var(--muted)}
.ali-workbench :is(input,select,button) {font:inherit;color:inherit;accent-color:var(--accent);max-width:100%;min-width:0}
.ali-workbench :is(select,button,input:not([type=checkbox],[type=range],[type=file])) {background:var(--paper);border:1px solid var(--border);border-radius:6px;padding:4px 9px;min-height:32px}
.ali-workbench button {display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer}
.ali-workbench button:enabled:hover {color:var(--link);border-color:var(--accent)}
.ali-workbench button:disabled {opacity:.45;cursor:default}
.ali-workbench button[aria-pressed=true] {background:var(--wash);color:var(--link);border-color:var(--accent)}
.ali-workbench button.primary {background:var(--accent);color:white;border-color:var(--accent)}
.ali-workbench[data-cloud=true] button.primary {color:light-dark(#241408,#18100a)}
.ali-workbench button.link {color:var(--link);background:none;border:0;padding:2px 3px}
.ali-workbench :focus-visible {outline:2px solid var(--accent);outline-offset:2px}
.ali-workbench table {width:100%;border-collapse:collapse;font-size:13px}
.ali-workbench :is(td,th) {padding:7px 6px;border-bottom:1px solid var(--border);text-align:left;overflow-wrap:anywhere}
.ali-workbench th {font-weight:550;background:var(--soft)}
.ali-workbench .foot {border-top:1px solid var(--border);padding-top:10px;color:var(--muted);font-size:13px;overflow-wrap:anywhere}
.ali-workbench .panel {padding:10px;border:1px solid var(--border);border-radius:6px;min-width:0}
.ali-workbench .sheet {background:var(--paper);box-shadow:0 3px 12px #0002}
.ali-workbench .badge {display:inline-flex;gap:6px;align-items:center}
.ali-workbench .badge i {background:var(--ok);width:7px;height:7px;border-radius:50%}
.ali-workbench .badge[data-paused=true] i {background:var(--muted)}
.ali-workbench .props {display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 12px;font-size:13px}
.ali-workbench .props dt {color:var(--muted)}.ali-workbench .props dd {overflow-wrap:anywhere}
.ali-workbench .swatch {width:19px;height:19px;border-radius:4px;border:1px solid #8885;display:inline-block}
@media(pointer:coarse){.ali-workbench :is(select,button,input:not([type=checkbox],[type=range],[type=file])){min-height:44px}}
`

function Workbench({ product, title, cloud = false, styles, children }: {
  product: string; title: string; cloud?: boolean; styles?: string; children: ReactNode
}) {
  return <section className="ali-workbench w-full" data-cloud={cloud} lang="zh-CN" aria-label={title}>
    <style href="ali-workbench-base" precedence="default">{consoleStyles}</style>
    {styles && <style href={'ali-' + title} precedence="default">{styles}</style>}
    <header><span className="mark" aria-hidden="true" />{product}</header>
    <div className="body"><h3>{title}</h3>{children}</div>
  </section>
}

const services = [
  { name: 'atlas-api', region: '杭州', status: '运行中' },
  { name: 'atlas-jobs', region: '上海', status: '已停止' },
  { name: 'media-worker', region: '杭州', status: '已停止' },
  { name: 'edge-cache', region: '北京', status: '运行中' },
]
const initialQuery = { name: '', region: '', status: '' }
export function ProQueryFilter() {
  const [draft, setDraft] = useState(initialQuery)
  const [applied, setApplied] = useState(initialQuery)
  const [expanded, expand] = useState(false)
  const rows = services.filter(s => s.name.includes(applied.name.trim().toLowerCase()) &&
    (!applied.region || applied.region === s.region) && (!applied.status || applied.status === s.status))
  return <Workbench product="Ant Design Pro" title="服务查询">
    <form className="stack" onSubmit={e => { e.preventDefault(); setApplied(draft) }}>
      <div className="row">
        <label className="field">服务名称<input placeholder="atlas" value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
        <label className="field">状态<select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}>
          <option value="">全部状态</option><option>运行中</option><option>已停止</option></select></label>
        {expanded && <label className="field">地域<select value={draft.region} onChange={e => setDraft({ ...draft, region: e.target.value })}>
          <option value="">全部地域</option>{['杭州', '上海', '北京'].map(r => <option key={r}>{r}</option>)}</select></label>}
      </div>
      <div className="row"><button className="primary">查询</button><button type="button" onClick={() => { setDraft(initialQuery); setApplied(initialQuery) }}>重置</button>
        <button className="link" type="button" aria-expanded={expanded} onClick={() => expand(!expanded)}>{expanded ? '收起' : draft.region || '展开'}<ChevronDown size={14} /></button></div>
    </form>
    <table><thead><tr><th>服务名称</th><th>地域</th><th>状态</th></tr></thead><tbody>
      {rows.map(r => <tr key={r.name}><td>{r.name}</td><td>{r.region}</td><td><span className="badge" data-paused={r.status === '已停止'}><i />{r.status}</span></td></tr>)}
      {!rows.length && <tr><td colSpan={3}>无匹配服务</td></tr>}
    </tbody></table>
  </Workbench>
}

const columns = ['负责人', '版本', '环境']
const releases = [
  { app: 'portal', values: ['王宁', 'v2.8.1', '生产'] },
  { app: 'studio', values: ['陈秋', 'v1.6.0', '预发'] },
  { app: 'gateway', values: ['林雨', 'v3.0.2', '生产'] },
]
export function ProColumnSettings() {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(columns)
  const [compact, setCompact] = useState(false)
  return <Workbench product="Ant Design Pro" title="应用发布">
    <div className="spread"><span>发布清单</span><div className="row">
      <select aria-label="表格密度" value={compact ? '紧凑' : '默认密度'} onChange={e => setCompact(e.target.value === '紧凑')}><option>默认密度</option><option>紧凑</option></select>
      <button aria-expanded={open} onClick={() => setOpen(!open)}><Settings2 size={16} />列设置</button></div></div>
    {open && <div className="panel sheet stack"><div className="spread"><b>列展示</b><button className="link" onClick={() => setVisible(columns)}>重置</button></div>
      {columns.map(col => <label key={col}><input type="checkbox" checked={visible.includes(col)} onChange={e =>
        setVisible(e.target.checked ? [...visible, col] : visible.filter(c => c !== col))} /> {col}</label>)}</div>}
    <table style={{ lineHeight: compact ? 1.15 : 2 }}><thead><tr><th>应用</th>{columns.filter(c => visible.includes(c)).map(c => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{releases.map(r => <tr key={r.app}><td>{r.app}</td>{columns.map((c, i) => visible.includes(c) && <td key={c}>{r.values[i]}</td>)}</tr>)}</tbody></table>
  </Workbench>
}

export function DynamicFormList() {
  const [rows, setRows] = useState([{ id: 0, value: 'design' }])
  const [saved, setSaved] = useState(['design'])
  const nextId = useRef(1)
  const names = rows.map(r => r.value.trim())
  const duplicate = new Set(names).size !== names.length
  return <Workbench product="Ant Design · Form.List" title="发布通知组">
    <form className="stack" onSubmit={e => { e.preventDefault(); if (rows.length && !duplicate && names.every(Boolean)) setSaved(names) }}>
      {rows.map((r, i) => <div className="row" key={r.id}><label className="field">通知组 {i + 1}
        <input required value={r.value} placeholder="frontend" onChange={e => setRows(rows.map(row => row.id === r.id ? { ...row, value: e.target.value } : row))} /></label>
        <button type="button" aria-label={'移除通知组 ' + (i + 1)} onClick={() => setRows(rows.filter(row => row.id !== r.id))}><Trash2 size={15} /></button></div>)}
      <button type="button" style={{ borderStyle: 'dashed' }} onClick={() => setRows([...rows, { id: nextId.current++, value: '' }])}><Plus size={15} />添加通知组</button>
      {duplicate && <span role="alert" style={{ color: 'var(--error)' }}>通知组名称重复</span>}
      <div><button className="primary" disabled={!rows.length || duplicate || names.some(n => !n)}>保存通知组</button></div>
    </form><output className="foot">已保存 · {saved.join('、')}</output>
  </Workbench>
}

const palette = ['#1677ff', '#13c2c2', '#722ed1', '#eb2f96', '#fa8c16', '#52c41a']
export function TokenColorPicker() {
  const [color, setColor] = useState(palette[0])
  const [alpha, setAlpha] = useState(100)
  const [format, setFormat] = useState('HEX')
  const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16))
  const value = format === 'HEX' ? color + (alpha === 100 ? '' : Math.round(alpha * 255 / 100).toString(16).padStart(2, '0')) : 'rgba(' + [...rgb, alpha / 100].join(', ') + ')'
  return <Workbench product="Ant Design · ColorPicker" title="主题色">
    <div style={{ background: 'repeating-conic-gradient(var(--border) 0 25%,var(--paper) 0 50%) 0 0 / 16px 16px', borderRadius: 6 }}>
      <div aria-label="颜色预览" style={{ background: color, opacity: alpha / 100, height: 66, borderRadius: 6 }} /></div>
    <div className="stack"><span>预设颜色</span><div className="row">{palette.map(p => <button key={p} aria-label={p} aria-pressed={color === p}
      onClick={() => setColor(p)}><span className="swatch" style={{ background: p, color: '#fff' }}>{color === p && <Check size={16} />}</span></button>)}</div></div>
    <label className="stack"><span className="spread">不透明度 <b>{alpha}%</b></span><input type="range" min="0" max="100" value={alpha} onChange={e => setAlpha(+e.target.value)} /></label>
    <div className="row"><input type="color" aria-label="自定义颜色" value={color} onChange={e => setColor(e.target.value)} />
      <select aria-label="颜色格式" value={format} onChange={e => setFormat(e.target.value)}><option>HEX</option><option>RGB</option></select>
      <output style={{ fontFamily: 'monospace' }}>{value}</output></div>
  </Workbench>
}

const week = ['一', '二', '三', '四', '五', '六', '日']
function dateKey(year: number, month: number, day: number) {
  return [String(year), String(month + 1).padStart(2, '0'), String(day).padStart(2, '0')].join('-')
}
const calendarStyles = `
.ali-workbench .days {display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center}
.ali-workbench .days button {border:0;padding:3px;min-height:30px}
.ali-workbench .days .between-days {background:var(--wash);border-radius:0}
.ali-workbench .days .endpoint {background:var(--accent);color:white}
`
export function ReportRangePicker() {
  const [month, setMonth] = useState(new Date(2026, 11, 1))
  const [range, setRange] = useState(['2026-12-07', '2026-12-13'])
  const [start, setStart] = useState('')
  const [open, setOpen] = useState(true)
  const y = month.getFullYear(), m = month.getMonth()
  const offset = (month.getDay() + 6) % 7
  const length = new Date(y, m + 1, 0).getDate()
  function choose(day: string) {
    if (!start) { setStart(day); return }
    setRange([start, day].sort()); setStart(''); setOpen(false)
  }
  const shown = start ? [start, '结束日期'] : range
  return <Workbench product="Ant Design · RangePicker" title="报表周期" styles={calendarStyles}>
    <button className="spread" aria-expanded={open} aria-label="选择报表周期" onClick={() => { setOpen(!open); setStart('') }}>
      {shown[0]}<ArrowRight size={14} />{shown[1]}<CalendarDays size={15} /></button>
    {open && <div className="panel sheet stack" onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); setStart('') } }}>
      <div className="spread"><button aria-label="上个月" onClick={() => setMonth(new Date(y, m - 1, 1))}><ChevronLeft size={14} /></button>
        <b>{y} 年 {m + 1} 月</b><button aria-label="下个月" onClick={() => setMonth(new Date(y, m + 1, 1))}><ChevronRight size={14} /></button></div>
      <div className="days">{week.map(w => <small key={w}>{w}</small>)}{Array.from({ length: offset }, (_, i) => <i key={'blank' + i} />)}
        {Array.from({ length }, (_, i) => {
          const key = dateKey(y, m, i + 1)
          return <button key={key} aria-label={key} aria-pressed={shown.includes(key)}
            className={shown.includes(key) ? 'endpoint' : !start && key > range[0] && key < range[1] ? 'between-days' : ''}
            onClick={() => choose(key)}>{i + 1}</button>
        })}</div></div>}
  </Workbench>
}

type QueuedFile = { key: string; name: string; size: number }
export function UploadDragger() {
  const [files, setFiles] = useState<QueuedFile[]>([])
  const [over, setOver] = useState(false)
  const picker = useRef<HTMLInputElement>(null)
  function add(incoming: FileList | null) {
    if (!incoming) return
    const items = Array.from(incoming, f => ({ key: [f.name, f.lastModified, f.size].join('/'), name: f.name, size: f.size }))
    setFiles(current => [...new Map([...current, ...items].map(f => [f.key, f])).values()])
  }
  return <Workbench product="Ant Design · Upload.Dragger" title="附件队列">
    <input ref={picker} hidden type="file" multiple onChange={e => { add(e.target.files); e.target.value = '' }} />
    <button style={{ display: 'grid', justifyItems: 'center', padding: '20px 12px', borderStyle: 'dashed', background: over ? 'var(--wash)' : 'var(--soft)' }}
      onDragOver={e => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }} onClick={() => picker.current?.click()}>
      <Inbox size={38} strokeWidth={1.45} color="var(--accent)" /><b>点击或拖入文件</b><small>支持多文件选择</small></button>
    <div className="stack">{files.map(f => <div className="spread" key={f.key}><span style={{ overflowWrap: 'anywhere' }}><Paperclip size={14} /> {f.name}</span>
      <span className="row"><small>{f.size.toLocaleString('zh-CN')} B</small><button aria-label={'移除 ' + f.name} onClick={() => setFiles(files.filter(item => item.key !== f.key))}><X size={14} /></button></span></div>)}</div>
    <output className="foot">待上传 {files.length} 个文件 · {files.reduce((sum, f) => sum + f.size, 0).toLocaleString('zh-CN')} B</output>
  </Workbench>
}

const pools = [{ name: '生产空间', used: 72 }, { name: '测试空间', used: 36 }]
export function QuotaDashboard() {
  const [pool, setPool] = useState(0)
  const [limits, setLimits] = useState([100, 60])
  const { used } = pools[pool]
  const percent = Math.round(100 * used / limits[pool])
  return <Workbench product="Ant Design · Progress" title="空间配额">
    <div className="row">{pools.map((p, i) => <button key={p.name} aria-pressed={pool === i} onClick={() => setPool(i)}>{p.name}</button>)}</div>
    <div style={{ display: 'grid', placeItems: 'center' }}>
      <svg width="166" height="136" viewBox="0 0 160 132" role="img" aria-label={'已用 ' + percent + '%'}>
        <g fill="none" strokeWidth="9" strokeLinecap="round">
          <path d="M 35 110 A 64 64 0 1 1 125 110" stroke="var(--border)" />
          <path d="M 35 110 A 64 64 0 1 1 125 110" stroke={percent >= 90 ? 'var(--error)' : 'var(--accent)'} pathLength="100" strokeDasharray={percent + ' 100'} />
        </g><text x="80" y="71" textAnchor="middle" fill="var(--ink)" fontSize="30">{percent}%</text>
        <text x="80" y="94" textAnchor="middle" fill="var(--muted)" fontSize="12">已用 {used} GiB</text>
      </svg></div>
    <label className="stack"><span className="spread">容量上限 <b>{limits[pool]} GiB</b></span>
      <input aria-label="容量上限" type="range" min={used} max="200" value={limits[pool]} onChange={e => setLimits(limits.map((v, i) => i === pool ? +e.target.value : v))} /></label>
    <output className="foot">剩余 {limits[pool] - used} GiB</output>
  </Workbench>
}

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + ':00')
const baselinePolicy = { days: [0, 3], hour: '02:00', retention: '7' }
export function SnapshotPolicy() {
  const [saved, setSaved] = useState(baselinePolicy)
  const [draft, setDraft] = useState<typeof baselinePolicy | null>(null)
  return <Workbench cloud product="阿里云 · 云服务器 ECS" title="自动快照策略">
    <div className="spread"><strong>weekly-backup</strong>{!draft && <button onClick={() => setDraft(saved)}>修改策略</button>}</div>
    {draft ? <form className="stack" onSubmit={e => { e.preventDefault(); if (draft.days.length) { setSaved(draft); setDraft(null) } }}>
      <span>执行周期</span><div className="row">{week.map((w, i) => <button key={w} type="button" aria-pressed={draft.days.includes(i)}
        onClick={() => setDraft({ ...draft, days: draft.days.includes(i) ? draft.days.filter(d => d !== i) : [...draft.days, i].sort() })}>周{w}</button>)}</div>
      <div className="row"><label className="field">执行时间 (UTC+8)<select value={draft.hour} onChange={e => setDraft({ ...draft, hour: e.target.value })}>{hours.map(h => <option key={h}>{h}</option>)}</select></label>
        <label className="field">保留天数<input type="number" min="1" max="65536" required value={draft.retention} onChange={e => setDraft({ ...draft, retention: e.target.value })} /></label></div>
      <div className="row"><button className="primary" disabled={!draft.days.length}>保存策略</button><button type="button" onClick={() => setDraft(null)}>取消</button></div>
    </form> : <dl className="props panel"><dt>执行周期</dt><dd>{saved.days.map(i => '周' + week[i]).join('、')}</dd>
      <dt>执行时间</dt><dd>{saved.hour} (UTC+8)</dd><dt>保留期限</dt><dd>{saved.retention} 天</dd></dl>}
  </Workbench>
}

const objects = [
  { key: 'exports/december/orders.csv', size: '124 KB', tier: '标准存储' },
  { key: 'exports/november/orders.csv', size: '98 KB', tier: '低频访问' },
  { key: 'exports/schema.json', size: '2.4 KB', tier: '标准存储' },
  { key: 'manifest.json', size: '870 B', tier: '标准存储' },
]
export function ObjectBrowser() {
  const [prefix, setPrefix] = useState('')
  const [objectKey, setObjectKey] = useState('')
  const folders = new Set<string>()
  const files = objects.filter(item => {
    if (!item.key.startsWith(prefix)) return false
    const [first, second] = item.key.slice(prefix.length).split('/')
    if (!second) return true
    folders.add(first); return false
  })
  const parts = prefix.split('/').filter(Boolean)
  const selected = objects.find(o => o.key === objectKey)
  function navigate(next: string) { setPrefix(next); setObjectKey('') }
  return <Workbench cloud product="阿里云 · 对象存储 OSS" title="文件列表">
    <nav aria-label="对象路径" className="row"><button className="link" onClick={() => navigate('')}>atlas-archive</button>
      {parts.map((p, i) => <span className="row" key={i}>/<button className="link" onClick={() => navigate(parts.slice(0, i + 1).join('/') + '/')}>{p}</button></span>)}</nav>
    <table><thead><tr><th>文件名</th><th>大小</th></tr></thead><tbody>
      {[...folders].map(f => <tr key={f}><td><button className="link" onClick={() => navigate(prefix + f + '/')}><Folder size={17} color="var(--accent)" />{f}/</button></td><td>—</td></tr>)}
      {files.map(o => <tr key={o.key}><td><button className="link" onClick={() => setObjectKey(o.key)}><File size={15} />{o.key.slice(prefix.length)}</button></td><td>{o.size}</td></tr>)}
    </tbody></table>
    {selected && <div className="panel stack"><div className="spread"><b>对象详情</b><button aria-label="关闭对象详情" onClick={() => setObjectKey('')}><X size={14} /></button></div>
      <dl className="props"><dt>Object Key</dt><dd>{selected.key}</dd><dt>存储类型</dt><dd>{selected.tier}</dd><dt>文件大小</dt><dd>{selected.size}</dd></dl></div>}
  </Workbench>
}

const spans = [
  { name: 'GET /orders', service: 'gateway', start: 0, duration: 240, depth: 0, color: '#408efa', parent: -1 },
  { name: 'listOrders', service: 'order-api', start: 12, duration: 178, depth: 1, color: '#9474db', parent: 0 },
  { name: 'SELECT orders', service: 'mysql', start: 34, duration: 104, depth: 2, color: '#23a99e', parent: 1 },
  { name: 'GET stock', service: 'inventory', start: 194, duration: 31, depth: 1, color: '#e9993b', parent: 0 },
]
const traceStyles = `
.ali-workbench .span-row {display:grid;grid-template-columns:minmax(6em,1fr) minmax(0,1.3fr);width:100%;border:0;border-radius:3px;text-align:left;padding:6px 2px;font:12px/1.5 ui-monospace,monospace}
.ali-workbench .span-row[aria-pressed=true] {background:var(--wash);color:var(--ink)}
.ali-workbench .track {height:18px;position:relative;border-left:1px solid var(--border);background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),var(--border) calc(25% - 1px) 25%)}
.ali-workbench .track i {display:block;position:absolute;top:4px;height:10px;border-radius:2px}
`
export function TraceWaterfall() {
  const [selected, select] = useState(1)
  const [focus, setFocus] = useState(0)
  const root = spans[focus], active = spans[selected]
  function inBranch(index: number) {
    for (let n = index; n >= 0; n = spans[n].parent) if (n === focus) return true
    return false
  }
  return <Workbench cloud product="阿里云 · ARMS" title="调用链瀑布图" styles={traceStyles}>
    <div className="spread"><b>{root.name}</b><small>{root.duration} ms</small></div>
    <div>{spans.map((s, i) => inBranch(i) && <button className="span-row" key={s.name} aria-pressed={selected === i} onClick={() => select(i)}>
      <span style={{ paddingLeft: (s.depth - root.depth) * 8 }}>{s.name}</span>
      <span className="track"><i style={{ background: s.color, left: (s.start - root.start) / root.duration * 100 + '%', width: s.duration / root.duration * 100 + '%' }} /></span>
    </button>)}</div>
    <dl className="props panel"><dt>应用</dt><dd>{active.service}</dd><dt>耗时</dt><dd>{active.duration} ms</dd><dt>起始偏移</dt><dd>+{active.start} ms</dd></dl>
    <div className="row"><button disabled={focus === selected} onClick={() => setFocus(selected)}>聚焦此调用</button>
      {focus !== 0 && <button className="link" onClick={() => setFocus(0)}>查看完整链路</button>}</div>
  </Workbench>
}
