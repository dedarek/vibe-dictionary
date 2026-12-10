import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Coffee,
  CreditCard, FileText, Heart, Link as LinkIcon, MessageSquare,
  MoreHorizontal, Plus, RotateCw, Search, ShoppingBag, Trash2, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { alpineNight, concreteFacade, neonStreet, portraitPhoto, portoDining, portoFacade, portoRiver } from '../../data/studioImages'

const panelStyles = `
.tx-case { color-scheme:light; container-type:inline-size; width:100%; min-width:0; color:var(--ink); background:var(--paper); border:1px solid var(--line); border-radius:8px; font:14px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif; text-align:start; --paper:light-dark(#fff,#191919); --well:light-dark(#f7f7f7,#242424); --line:light-dark(#dedede,#414141); --ink:light-dark(#191919,#ededed); --muted:light-dark(#626262,#b3b3b3); --action:light-dark(#006e37,#70d99b); --tint:light-dark(#e9f7ef,#20372b); --name:light-dark(#576b95,#9fb1db) }
.dark .tx-case,[data-theme=dark] .tx-case {color-scheme:dark}
.tx-case.td {--action:light-dark(#0052d9,#80aaff);--tint:light-dark(#ecf2fe,#223457);--well:light-dark(#f3f3f3,#292929);border-radius:6px}
.tx-case *, .tx-case *::before,.tx-case *::after {box-sizing:border-box}
.tx-case :where(p,h2,h3,dl,dd,figure) {margin:0}
.tx-case :where(button,input,select,textarea) {font:inherit;color:inherit}
.tx-case button {background:transparent;border:0;cursor:pointer}
.tx-case button:disabled {cursor:default;opacity:.4}
.tx-case :focus-visible {outline:2px solid var(--action);outline-offset:2px}
.tx-case .pad {padding:clamp(12px,4cqi,22px)}
.tx-case .stack {display:grid;gap:12px;min-width:0}
.tx-case .row,.tx-case .between {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tx-case .between {justify-content:space-between}
.tx-case .title {font-size:17px;font-weight:600;letter-spacing:.015em}
.tx-case .mobile-title {padding:12px;text-align:center;background:var(--well);border-radius:8px 8px 0 0}
.tx-case .muted,.tx-case small {color:var(--muted)}
.tx-case .icon {display:inline-grid;place-items:center;width:36px;height:36px;border-radius:4px}
.tx-case .icon:hover:not(:disabled),.tx-case .item:hover {background:var(--well)}
.tx-case .field,.tx-case select {min-width:0;max-width:100%;background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:6px 9px}
.tx-case .field {flex:1;width:100%}
.tx-case .action {border:1px solid var(--line);border-radius:4px;padding:6px 12px;background:var(--paper)}
.tx-case .primary {background:#07c160;color:#052b18;border:0;border-radius:6px;padding:7px 18px;font-weight:600}
.tx-case .item {display:flex;align-items:center;gap:10px;width:100%;padding:10px 0;text-align:start}
.tx-case .item + .item {border-top:1px solid var(--line)}
.tx-case .grow {flex:1;min-width:0;overflow-wrap:anywhere}
.tx-case .thumb,.tx-case .avatar {width:38px;height:38px;border-radius:5px;object-fit:cover;flex:none}
.tx-case .tile,.tx-case .avatar {display:grid;place-items:center;background:var(--tint);color:var(--action)}
.tx-case .tile {width:40px;height:40px;border-radius:8px;flex:none}
.tx-case .social {display:grid;grid-template-columns:38px minmax(0,1fr);gap:10px}
.tx-case .name {color:var(--name);font-weight:600}
.tx-case .triptych {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;max-width:540px}
.tx-case .triptych img {width:100%;aspect-ratio:1;object-fit:cover}
.tx-case .replies {background:var(--well);border-radius:4px;padding:8px 10px;overflow-wrap:anywhere}
.tx-case .social-menu {display:flex;align-items:center;gap:4px}
.tx-case .social-menu button {display:flex;align-items:center;gap:4px;padding:5px 8px;border-radius:4px;background:#4c5154;color:white}
.tx-case .social-menu .more {background:var(--well);color:var(--name)}
.tx-case .chat {background:light-dark(#ededed,#111);display:grid;gap:16px}
.tx-case .bubble {position:relative;max-width:80%;padding:8px 12px;border-radius:6px;background:var(--paper);color:var(--ink)}
.tx-case .bubble::before {content:'';position:absolute;left:-5px;top:12px;width:10px;height:10px;background:inherit;transform:rotate(45deg)}
.tx-case .out {flex-direction:row-reverse}
.tx-case .out .bubble {background:light-dark(#95ec69,#388444);color:light-dark(#15310b,#fff)}
.tx-case .out .bubble::before {right:-5px;left:auto}
.tx-case input[type=range],.tx-case input[type=checkbox] {accent-color:var(--action)}
.tx-case .ticks {display:flex;justify-content:space-between;align-items:baseline}
.tx-case .amount {font:600 30px/1.3 -apple-system,sans-serif;font-variant-numeric:tabular-nums}
.tx-case .details {display:grid;grid-template-columns:auto minmax(0,1fr);gap:9px 14px}
.tx-case .details dt {color:var(--muted)} .tx-case .details dd {text-align:end;overflow-wrap:anywhere}
.tx-case .photos {display:grid;grid-template-columns:repeat(auto-fill,minmax(min(80px,100%),1fr));gap:7px}
.tx-case .photos button {padding:0;aspect-ratio:1;display:grid;place-items:center;border:1px solid var(--line);color:var(--muted)}
.tx-case .photos img {width:100%;height:100%;object-fit:cover}
.tx-case .viewer {background:#121212;color:white;padding:10px;border-radius:5px}
.tx-case .viewer img {display:block;max-width:100%;width:100%;height:clamp(150px,40cqi,290px);object-fit:contain}
.tx-case .viewer button {color:white}
.tx-case .viewer .icon:hover:not(:disabled) {background:#383838}
.tx-case .chips {display:flex;flex-wrap:wrap;gap:6px}
.tx-case .chips button {padding:5px 12px;border-radius:5px;background:var(--well);color:var(--muted)}
.tx-case .chips button[aria-pressed=true] {background:var(--tint);color:var(--action)}
.tx-case .picker,.tx-case .listbox {border:1px solid var(--line);border-radius:4px}
.tx-case .picker {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding-block:4px;box-shadow:0 3px 10px #0001}
.tx-case .picker > div {min-width:0;padding:3px}
.tx-case .picker > div + div {border-left:1px solid var(--line)}
.tx-case .picker button {display:flex;align-items:center;justify-content:space-between;width:100%;padding:7px 5px;text-align:start;border-radius:3px}
.tx-case .picker button[aria-pressed=true],.tx-case .date[aria-pressed=true] {color:var(--action);background:var(--tint);font-weight:600}
.tx-case .transfer {display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:7px;align-items:center}
.tx-case .listbox {align-self:stretch}
.tx-case .listbox h3 {font-size:13px;background:var(--well);padding:8px}
.tx-case .listbox label {display:flex;gap:6px;align-items:center;padding:6px 8px}
.tx-case .listbox input {margin:0}
.tx-case .arrows {display:grid;gap:5px}
.tx-case .arrows button {border:1px solid var(--line);color:var(--action);width:32px}
.tx-case .spectrum {position:relative;height:130px;border-radius:4px;touch-action:none;cursor:crosshair;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,transparent)}
.tx-case .marker {position:absolute;width:14px;height:14px;transform:translate(-50%,-50%);border:2px solid white;border-radius:50%;box-shadow:0 0 0 1px #333}
.tx-case .hue {width:100%;appearance:none;height:10px;border-radius:8px;background:linear-gradient(90deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.tx-case .hue::-webkit-slider-thumb {appearance:none;width:16px;height:16px;background:white;border:2px solid #777;border-radius:50%}
.tx-case .swatch {height:29px;width:29px;border-radius:4px;border:1px solid #8887;display:grid;place-items:center}
.tx-case .swatch[aria-pressed=true] {outline:2px solid var(--action);outline-offset:2px}
.tx-case .film {overflow:hidden;background:#181818;display:grid;place-items:center}
.tx-case .film img {width:100%;height:clamp(190px,51cqi,320px);object-fit:contain;transition:transform .15s}
.tx-case .calendar {display:grid;grid-template-columns:repeat(7,minmax(0,1fr));text-align:center}
.tx-case .calendar small {padding:6px 0}
.tx-case .date {display:grid;justify-items:center;align-content:center;gap:2px;min-height:36px;border-top:1px solid var(--line);font-variant-numeric:tabular-nums}
.tx-case .date::after {content:'';width:4px;height:4px;border-radius:50%}
.tx-case .date.has-event::after {background:var(--action)}
@media (pointer:coarse){.tx-case :where(.icon,.item,.action,.chips button,.picker button,.date,.listbox label){min-height:44px}}
@media (prefers-reduced-motion:reduce){.tx-case .film img {transition:none}}
`

function Panel({ title, desktop = false, children }: {title: string; desktop?: boolean; children: ReactNode}) {
  return <section lang="zh-CN" className={desktop ? 'tx-case td w-full' : 'tx-case w-full'} aria-label={title}>
    <style href="tencent-batch-two" precedence="study-family">{panelStyles}</style>
    {desktop ? <div className="pad stack"><h2 className="title">{title}</h2>{children}</div>
      : <><h2 className="title mobile-title">{title}</h2>{children}</>}
  </section>
}

function Tool({ label, children, onClick, disabled }: {label: string; children: ReactNode; onClick: () => void; disabled?: boolean}) {
  return <button type="button" className="icon" title={label} aria-label={label} disabled={disabled} onClick={onClick}>{children}</button>
}

const trip = [
  { src: portoRiver, name: '杜罗河岸' }, { src: portoFacade, name: '蓝瓷外墙' }, { src: portoDining, name: '街角餐厅' },
]

export function TencentMoments() {
  const [menu, setMenu] = useState(false)
  const [liked, setLiked] = useState(false)
  const [writing, setWriting] = useState(false)
  const [draft, setDraft] = useState('')
  const [comments, setComments] = useState<string[]>([])
  return <Panel title="朋友圈"><article className="pad social">
    <img className="avatar" alt="" src={portraitPhoto}/>
    <div className="stack"><div><strong className="name">林舟</strong><p>沿着杜罗河走了一下午。</p></div>
      <div className="triptych">{trip.map(p => <img key={p.name} src={p.src} alt={p.name}/>)}</div>
      <div className="between"><small>12 分钟前</small><div className="social-menu">
        {menu && <><button onClick={() => { setLiked(!liked); setMenu(false) }}><Heart size={15}/>{liked ? '取消赞' : '赞'}</button>
          <button onClick={() => { setWriting(true); setMenu(false) }}><MessageSquare size={15}/>评论</button></>}
        <button className="more" aria-label="动态操作" aria-expanded={menu} onClick={() => setMenu(!menu)}><MoreHorizontal size={18}/></button>
      </div></div>
      <div className="replies" aria-live="polite"><p className="row name"><Heart size={14}/>{liked ? '小满，我' : '小满'}</p>
        {comments.map((text, i) => <p key={i}><strong className="name">我：</strong>{text}</p>)}</div>
      {writing && <form className="row" onSubmit={e => { e.preventDefault(); if (!draft.trim()) return; setComments([...comments, draft.trim()]); setDraft(''); setWriting(false) }}>
        <input className="field" autoFocus aria-label="评论内容" placeholder="评论" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setWriting(false) }}/>
        <button className="primary" disabled={!draft.trim()}>发送</button></form>}
    </div></article></Panel>
}

const chatSizes = [14,16,18,20,22,24,28]
export function TencentChatTextSize() {
  const [saved, setSaved] = useState(1)
  const [size, setSize] = useState(1)
  const [editing, setEditing] = useState(true)
  return <Panel title={editing ? '字体大小' : '林舟'}>
    <div className="pad chat" style={{fontSize: chatSizes[size]}}>
      <div className="row"><img className="avatar" src={portraitPhoto} alt="林舟"/><p className="bubble">照片洗好了，周末带给你。</p></div>
      <div className="row out"><span className="avatar" aria-hidden="true">我</span><p className="bubble">好呀，河边那张我很喜欢。</p></div>
    </div>
    {editing ? <div className="pad stack"><div className="ticks" aria-hidden="true"><small>A</small><span>{size === 1 ? '标准' : chatSizes[size]+' px'}</span><b style={{fontSize:23}}>A</b></div>
      <input type="range" aria-label="字体大小" min="0" max={chatSizes.length-1} value={size} aria-valuetext={chatSizes[size]+' 像素'} onChange={e => setSize(+e.target.value)}/>
      <div className="between"><button className="action" onClick={() => {setSize(saved); setEditing(false)}}>取消</button>
        <button className="primary" onClick={() => {setSaved(size); setEditing(false)}}>完成</button></div></div>
      : <div className="pad"><button className="action" onClick={() => setEditing(true)}>调整字体大小</button></div>}
  </Panel>
}

const bills = [
  { shop:'河畔咖啡', item:'手冲咖啡', cents:3200, date:'12月8日 14:36', method:'零钱', type:'商户消费', icon:Coffee },
  { shop:'南山书店', item:'城市漫步手册', cents:6800, date:'12月7日 10:12', method:'储蓄卡', type:'商户消费', icon:ShoppingBag },
  { shop:'林舟', item:'收到转账', cents:5000, date:'12月6日 19:20', method:'零钱', type:'转账收入', icon:CreditCard },
]
const money = (cents:number) => (cents / 100).toFixed(2)

export function TencentPayBills() {
  const [filter, setFilter] = useState('全部')
  const [bill, setBill] = useState<(typeof bills)[number] | null>(null)
  const visible = bills.filter(b => filter === '全部' || b.type === filter)
  return <Panel title={bill ? '账单详情' : '账单'}><div className="pad stack">
    {bill ? <><div style={{textAlign:'center'}}><bill.icon size={26} style={{margin:'0 auto 6px',color:'var(--action)'}}/><p>{bill.shop}</p>
      <strong className="amount">{bill.type === '转账收入' ? '+' : '−'}{money(bill.cents)}</strong></div>
      <dl className="details"><dt>当前状态</dt><dd>交易成功</dd><dt>商品 / 说明</dt><dd>{bill.item}</dd>
        <dt>交易时间</dt><dd>{bill.date}</dd><dt>{bill.type === '转账收入' ? '收款账户' : '支付方式'}</dt><dd>{bill.method}</dd></dl>
      <button className="action" onClick={() => setBill(null)}>返回账单</button></>
    : <><div className="between"><strong>12月</strong><select aria-label="交易类型" value={filter} onChange={e => setFilter(e.target.value)}>
      {['全部','商户消费','转账收入'].map(x => <option key={x}>{x}</option>)}</select></div>
      <div>{visible.map(b => <button className="item" key={b.shop} onClick={() => setBill(b)}><span className="tile"><b.icon size={21}/></span>
        <span className="grow">{b.shop}<br/><small>{b.date}</small></span><b>{b.type === '转账收入' ? '+' : '−'}{money(b.cents)}</b></button>)}</div></>}
  </div></Panel>
}

type Photo = {src:string; name:string}
export function TencentWeuiUploader() {
  const [photos, setPhotos] = useState<Photo[]>([{src:concreteFacade, name:'建筑立面草图'}, {src:neonStreet, name:'街景灯光草图'}])
  const [view, setView] = useState<Photo | null>(null)
  const [error, setError] = useState('')
  const file = useRef<HTMLInputElement>(null)
  const blobs = useRef(new Set<string>())
  useEffect(() => {
    const urls = blobs.current
    return () => { for (const url of urls) URL.revokeObjectURL(url) }
  }, [])
  function add(files: FileList | null) {
    const selected = Array.from(files ?? [])
    const valid = selected.filter(f => ['image/jpeg','image/png','image/webp'].includes(f.type))
    const added = valid.slice(0, 6 - photos.length).map(f => {
      const src = URL.createObjectURL(f)
      blobs.current.add(src)
      return {src, name:f.name}
    })
    setPhotos([...photos,...added])
    setError(valid.length < selected.length ? '请选择 JPG、PNG 或 WebP 图片。' : added.length < valid.length ? '最多可添加 6 张图片。' : '')
  }
  function remove(photo: Photo) {
    setPhotos(photos.filter(p => p.src !== photo.src))
    if (blobs.current.delete(photo.src)) URL.revokeObjectURL(photo.src)
    setView(null)
    setError('')
  }
  return <Panel title="图片上传"><div className="pad stack">
    {view ? <div className="viewer stack"><div className="between"><Tool label="关闭预览" onClick={() => setView(null)}><X size={20}/></Tool>
      <span>{photos.indexOf(view)+1} / {photos.length}</span><Tool label="移除这张图片" onClick={() => remove(view)}><Trash2 size={19}/></Tool></div>
      <img src={view.src} alt={view.name}/></div>
    : <><div className="between"><strong>参考图片</strong><span className="muted">{photos.length}/6</span></div>
      <div className="photos">{photos.map(p => <button key={p.src} aria-label={'预览'+p.name} onClick={() => setView(p)}><img src={p.src} alt={p.name}/></button>)}
        {photos.length < 6 && <button aria-label="添加图片" onClick={() => file.current?.click()}><Plus size={34} strokeWidth={1}/></button>}</div>
      <input hidden type="file" ref={file} multiple accept="image/jpeg,image/png,image/webp" onChange={e => {add(e.target.files); e.target.value=''}}/>
      {error && <p role="status">{error}</p>}</>}
  </div></Panel>
}

const favorites = [
  { title:'建筑立面草图', kind:'图片', author:'林舟', src:concreteFacade, detail:'速写本 · 午后光影' },
  { title:'周末散步路线', kind:'笔记', author:'我', src:'', detail:'从书店出发，沿河向西，到桥下的咖啡馆集合。' },
  { title:'杜罗河岸', kind:'图片', author:'小满', src:portoRiver, detail:'旅行相册 · 杜罗河' },
  { title:'摄影展观展指南', kind:'链接', author:'南山美术馆', src:'', detail:'周二至周日 10:00–18:00，南山美术馆二层。' },
]
export function TencentFavorites() {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('全部')
  const [entry, setEntry] = useState<(typeof favorites)[number] | null>(null)
  const visible = favorites.filter(f => (kind === '全部' || kind === f.kind) && (f.title+f.author+f.detail).includes(query.trim()))
  return <Panel title={entry ? entry.title : '我的收藏'}><div className="pad stack">
    {entry ? <><small>{entry.author} · {entry.kind}</small>{entry.src && <img src={entry.src} alt={entry.title} style={{width:'100%',maxHeight:230,objectFit:'cover'}}/>}
      <p>{entry.detail}</p><button className="action" onClick={() => setEntry(null)}>返回收藏</button></>
    : <><label className="row"><Search size={17}/><input className="field" type="search" placeholder="搜索收藏" aria-label="搜索收藏" value={query} onChange={e => setQuery(e.target.value)}/></label>
      <div className="chips" aria-label="收藏类型" role="group">{['全部','图片','笔记','链接'].map(k => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}</div>
      <div>{visible.map(f => <button className="item" key={f.title} onClick={() => setEntry(f)}>
        {f.src ? <img className="thumb" src={f.src} alt=""/> : <span className="tile">{f.kind === '笔记' ? <FileText size={20}/> : <LinkIcon size={20}/>}</span>}
        <span className="grow">{f.title}<br/><small>{f.author} · {f.kind}</small></span><ChevronRight size={15}/></button>)}
        {!visible.length && <p className="muted" role="status">没有找到相关收藏</p>}</div></>}
  </div></Panel>
}

const regions = [
  {name:'广东省', cities:[{name:'深圳市', districts:['南山区','福田区','宝安区']},{name:'广州市',districts:['天河区','越秀区']}]},
  {name:'浙江省', cities:[{name:'杭州市', districts:['西湖区','拱墅区']},{name:'宁波市',districts:['海曙区','江北区']}]},
  {name:'江苏省', cities:[{name:'南京市', districts:['玄武区','鼓楼区']},{name:'苏州市',districts:['姑苏区','吴中区']}]},
]
export function TencentRegionCascader() {
  const [path, setPath] = useState([0,0,0])
  const [province, setProvince] = useState(0)
  const [city, setCity] = useState<number | null>(0)
  const [open, setOpen] = useState(true)
  const trigger = useRef<HTMLButtonElement>(null)
  const chosenProvince = regions[path[0]]
  const chosenCity = chosenProvince.cities[path[1]]
  const current = regions[province]
  function close() {setOpen(false); trigger.current?.focus()}
  return <Panel desktop title="所在地区"><div className="stack" onKeyDown={e => { if (open && e.key === 'Escape') {e.stopPropagation(); close()} }}>
    <button ref={trigger} className="action between" aria-expanded={open} onClick={() => {setProvince(path[0]); setCity(path[1]); setOpen(!open)}}>
      {chosenProvince.name} / {chosenCity.name} / {chosenCity.districts[path[2]]}<ChevronDown size={16}/></button>
    {open && <div className="picker">
      <div role="group" aria-label="省">{regions.map((r,i) => <button key={r.name} aria-pressed={province === i} onClick={() => {setProvince(i); setCity(null)}}>{r.name}<ChevronRight size={13}/></button>)}</div>
      <div role="group" aria-label="市">{current.cities.map((c,i) => <button key={c.name} aria-pressed={city === i} onClick={() => setCity(i)}>{c.name}<ChevronRight size={13}/></button>)}</div>
      <div role="group" aria-label="区">{city !== null && current.cities[city].districts.map((d,i) => <button key={d} aria-pressed={province === path[0] && city === path[1] && i === path[2]}
        onClick={() => {setPath([province,city,i]); close()}}>{d}</button>)}</div>
    </div>}</div></Panel>
}

const members = ['陈一','周宁','徐颖','林舟','顾晨','小满']
export function TencentMemberTransfer() {
  const [assigned,setAssigned] = useState(['顾晨','小满'])
  const [checked,setChecked] = useState<string[]>([])
  const available = members.filter(m => !assigned.includes(m))
  function move(toAssigned:boolean) {
    const moving = (toAssigned ? available : assigned).filter(m => checked.includes(m))
    setAssigned(toAssigned ? [...assigned,...moving] : assigned.filter(m => !moving.includes(m)))
    setChecked(checked.filter(m => !moving.includes(m)))
  }
  function list(title:string, names:string[]) {
    return <div className="listbox" role="group" aria-label={title}><h3>{title}（{names.length}）</h3>
      {names.map(m => <label key={m}><input type="checkbox" checked={checked.includes(m)}
        onChange={e => setChecked(e.target.checked ? [...checked,m] : checked.filter(n => n !== m))}/>{m}</label>)}
      {!names.length && <p className="muted" style={{padding:8}}>暂无成员</p>}</div>
  }
  return <Panel desktop title="项目成员"><div className="transfer">{list('待选成员',available)}
    <div className="arrows"><Tool label="加入项目" disabled={!available.some(m => checked.includes(m))} onClick={() => move(true)}><ArrowRight size={15}/></Tool>
      <Tool label="移出项目" disabled={!assigned.some(m => checked.includes(m))} onClick={() => move(false)}><ArrowLeft size={15}/></Tool></div>
    {list('已选成员',assigned)}</div></Panel>
}

type Hsv = {h:number; s:number; v:number}
function hexColor({h,s,v}:Hsv) {
  const channel = (offset:number) => {
    const k = (offset+h/60)%6
    return Math.round(255*v/100*(1-s/100*Math.max(0,Math.min(k,4-k,1)))).toString(16).padStart(2,'0')
  }
  return ('#'+channel(5)+channel(3)+channel(1)).toUpperCase()
}
const tdPalette = [
  {h:217.33,s:100,v:85.1},{h:161,s:100,v:53.3},{h:30,s:100,v:93},{h:357,s:74,v:83},{h:260,s:66,v:78},
]
export function TencentColorPanel() {
  const [color,setColor] = useState<Hsv>(tdPalette[0])
  const hex = hexColor(color)
  function pick(x:number,y:number,rect:DOMRect) {
    const pct = (n:number) => Math.round(100*Math.min(1,Math.max(0,n)))
    setColor({...color,s:pct((x-rect.left)/rect.width),v:100-pct((y-rect.top)/rect.height)})
  }
  return <Panel desktop title="主题色"><div className="spectrum" style={{backgroundColor:'hsl('+color.h+' 100% 50%)'}} aria-hidden="true"
    onPointerDown={e => {e.currentTarget.setPointerCapture(e.pointerId); pick(e.clientX,e.clientY,e.currentTarget.getBoundingClientRect())}}
    onPointerMove={e => {if (e.currentTarget.hasPointerCapture(e.pointerId)) pick(e.clientX,e.clientY,e.currentTarget.getBoundingClientRect())}}>
    <span className="marker" style={{left:color.s+'%',top:100-color.v+'%'}}/></div>
    <input className="hue" type="range" min="0" max="360" step="0.01" aria-label="色相" value={color.h} onChange={e => setColor({...color,h:+e.target.value})}/>
    <div className="between"><div className="row"><span className="swatch" style={{backgroundColor:hex}}/><output>{hex}</output></div>
      <div className="row">{tdPalette.map(c => <button key={c.h} className="swatch" aria-label={'选择 '+hexColor(c)} aria-pressed={hexColor(c) === hex}
        style={{backgroundColor:hexColor(c)}} onClick={() => setColor(c)}/>)}</div></div>
    <div className="row">{(['s','v'] as const).map(key => <label key={key} className="row">{key === 's' ? '饱和度' : '明度'}
      <input className="field" type="number" min="0" max="100" step="any" style={{width:70,flex:'none'}} value={color[key]}
        onChange={e => setColor({...color,[key]:Math.max(0,Math.min(100,e.target.valueAsNumber || 0))})}/>%</label>)}</div>
  </Panel>
}

const artwork = [
  {src:alpineNight, name:'山间极光'}, {src:neonStreet, name:'霓虹街景'}, {src:concreteFacade, name:'建筑立面'},
]
export function TencentImageViewer() {
  const [index,setIndex] = useState(0)
  const [scale,setScale] = useState(1)
  const [rotation,setRotation] = useState(0)
  function select(next:number) {setIndex(next); setScale(1); setRotation(0)}
  return <Panel desktop title="图片预览"><figure className="viewer stack">
    <div className="film"><img src={artwork[index].src} alt={artwork[index].name} style={{transform:'scale('+scale+') rotate('+rotation+'deg)'}}/></div>
    <figcaption className="between"><strong>{artwork[index].name}</strong><span aria-live="polite">{index+1} / {artwork.length}</span></figcaption>
    <div className="between"><div className="row"><Tool label="上一张" disabled={index === 0} onClick={() => select(index-1)}><ChevronLeft size={18}/></Tool>
      <Tool label="下一张" disabled={index === artwork.length-1} onClick={() => select(index+1)}><ChevronRight size={18}/></Tool></div>
      <div className="row"><Tool label="缩小" disabled={scale <= .5} onClick={() => setScale(scale-.25)}><ZoomOut size={17}/></Tool>
        <button title="恢复原图" onClick={() => {setScale(1); setRotation(0)}}>{scale*100}%</button>
        <Tool label="放大" disabled={scale >= 2} onClick={() => setScale(scale+.25)}><ZoomIn size={17}/></Tool>
        <Tool label="顺时针旋转" onClick={() => setRotation((rotation+90)%360)}><RotateCw size={16}/></Tool></div></div>
    </figure><div className="row" role="group" aria-label="选择图片">{artwork.map((p,i) => <button key={p.name} aria-label={p.name} aria-pressed={i===index}
      onClick={() => select(i)} style={{padding:2,border:'2px solid '+(i === index ? 'var(--action)' : 'transparent'),borderRadius:4}}>
      <img src={p.src} alt="" style={{display:'block',width:52,height:36,objectFit:'cover'}}/></button>)}</div></Panel>
}

const agenda:Record<string,string[]> = {
  '2026-12-8':['10:00 设计评审','15:30 素材归档'], '2026-12-11':['14:00 印刷打样'],
  '2026-12-17':['09:30 新品拍摄'], '2026-11-24':['16:00 项目启动'], '2027-1-5':['11:00 展览开幕'],
}
export function TencentMonthCalendar() {
  const [date,setDate] = useState(new Date(2026,11,8))
  const year = date.getFullYear(), month = date.getMonth(), day = date.getDate()
  const start = (new Date(year,month,1).getDay()+6)%7
  const length = new Date(year,month+1,0).getDate()
  const events = (d:number) => agenda[[year,month+1,d].join('-')] ?? []
  const heading = year+'年'+(month+1)+'月'
  return <Panel desktop title="项目日历"><div className="between"><strong aria-live="polite">{heading}</strong><div className="row">
    <Tool label="上个月" onClick={() => setDate(new Date(year,month-1,1))}><ChevronLeft size={16}/></Tool>
    <Tool label="下个月" onClick={() => setDate(new Date(year,month+1,1))}><ChevronRight size={16}/></Tool></div></div>
    <div className="calendar" role="group" aria-label={heading}>{Array.from('一二三四五六日',d => <small key={d}>{d}</small>)}
      {Array.from({length:start},(_,i) => <span key={'blank'+i}/>)}
      {Array.from({length},(_,i) => i+1).map(d => <button className={'date'+(events(d).length ? ' has-event' : '')} key={d}
        aria-label={heading+d+'日，'+events(d).length+'项日程'} aria-pressed={day === d} onClick={() => setDate(new Date(year,month,d))}>{d}</button>)}</div>
    <div className="stack" aria-live="polite"><strong>{month+1}月{day}日</strong>
      {events(day).length ? events(day).map(item => <p key={item}>{item}</p>) : <p className="muted">当天暂无日程</p>}</div></Panel>
}
