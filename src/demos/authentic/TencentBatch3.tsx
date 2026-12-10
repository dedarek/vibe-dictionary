import { useId, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import {
  Archive, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Coffee, Columns3,
  FileText, Folder, FolderOpen, Mail, MailOpen, Minus, MoreHorizontal, Plus, Star, X,
} from 'lucide-react'
import { portoDiningCover, portoFacadeCover, portoRiverCover } from '../../data/studioImages'

const surfaceStyle = `
.tdx{width:100%;min-width:0;container-type:inline-size;box-sizing:border-box;color-scheme:light;--paper:light-dark(#fff,#242424);--text:light-dark(#181818,#eee);--muted:light-dark(#626469,#aaaeb6);--soft:light-dark(#f3f5f8,#303238);--line:light-dark(#dcdfe5,#484b51);--blue:light-dark(#0052d9,#83aaff);--tint:light-dark(#ecf2fe,#263750);color:var(--text);background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:clamp(14px,4%,24px);text-align:start;font:14px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}
.dark .tdx,[data-theme=dark] .tdx{color-scheme:dark}
.tdx *,.tdx *::before,.tdx *::after{box-sizing:border-box}
.tdx h3,.tdx p,.tdx figure{margin:0}.tdx h3{font-size:17px;font-weight:600;line-height:1.4}
.tdx header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.tdx button,.tdx input,.tdx textarea{font:inherit;color:inherit}
.tdx button{border:0;background:transparent;cursor:pointer;padding:0}
.tdx button:disabled{opacity:.4;cursor:default}
.tdx :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.tdx .row,.tdx .spread,.tdx .tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tdx .spread{justify-content:space-between}.tdx .tools{justify-content:flex-end;margin-top:12px}
.tdx .grid{display:grid;gap:10px;min-width:0}.tdx .quiet,.tdx small{color:var(--muted)}.tdx small{font-size:12px}
.tdx .action,.tdx .main,.tdx .square{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:3px;border:1px solid var(--line);padding:6px 12px;background:var(--paper)}
.tdx .square{height:32px;width:32px;padding:0}.tdx .main{color:white;background:#0052d9;border-color:#0052d9}
.tdx .action:hover,.tdx .square:hover:not(:disabled){background:var(--soft)}
.tdx .box{border:1px solid var(--line);border-radius:4px;padding:12px}
.tdx .stripe{background:var(--soft);padding:8px 12px;color:var(--muted);font-size:12px}
.tdx input[type=checkbox],.tdx input[type=range]{accent-color:var(--blue)}
.tdx input[type=checkbox]{width:16px;height:16px;margin:0}
.tdx .field{background:var(--paper);border:1px solid var(--line);border-radius:3px;padding:8px;min-width:0;width:100%}
.tdx .price{font-variant-numeric:tabular-nums;font-size:20px;font-weight:600}.tdx .blue{color:var(--blue)}
.tdx .rule{margin-top:12px;border-top:1px solid var(--line);padding-top:12px}
.tdx .cell{width:100%;display:flex;align-items:center;gap:10px;text-align:start;min-height:46px}
.tdx .grow{flex:1;min-width:0;overflow-wrap:anywhere}
.tdx .tile{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:8px;background:var(--tint);color:var(--blue)}
.tdx .cell+.cell{border-top:1px solid var(--line)}.tdx .cell:hover{background:var(--soft)}
.tdx svg{flex:none;vertical-align:middle}.tdx .mono{font-variant-numeric:tabular-nums}
.tdx.mobile{border-radius:10px}.tdx.mobile header{padding-bottom:12px;border-bottom:1px solid var(--line)}
@media(prefers-reduced-motion:reduce){.tdx *{transition:none!important}}
`

function Surface({ title, mobile, accessory, children }: { title: string; mobile?: boolean; accessory?: ReactNode; children: ReactNode }) {
  return <section className={'tdx w-full' + (mobile ? ' mobile' : '')} aria-label={title}>
    <style>{surfaceStyle}</style><header><h3>{title}</h3>{accessory}</header>{children}
  </section>
}

const departments = [
  { name: '设计中心', teams: ['体验设计', '视觉设计', '用户研究'] },
  { name: '研发中心', teams: ['客户端', '服务端'] },
]

export function DepartmentTree() {
  const [selected, setSelected] = useState(['体验设计'])
  const [expanded, setExpanded] = useState(['设计中心'])
  function check(items: string[], checked: boolean) {
    setSelected(prev => checked ? [...new Set([...prev, ...items])] : prev.filter(team => !items.includes(team)))
  }
  return <Surface title="通知范围" accessory={<small>已选 {selected.length} 个小组</small>}>
    {departments.map(({ name, teams }) => {
      const open = expanded.includes(name)
      const count = teams.filter(team => selected.includes(team)).length
      const Icon = open ? FolderOpen : Folder
      return <div key={name}>
        <div className="row" style={{ minHeight: 38 }}>
          <button className="square" aria-label={name + (open ? '收起' : '展开')} aria-expanded={open}
            onClick={() => setExpanded(open ? expanded.filter(n => n !== name) : [...expanded, name])}>
            {open ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}
          </button>
          <label className="row"><input type="checkbox" checked={count === teams.length}
            ref={node => { if (node) node.indeterminate = count > 0 && count < teams.length }}
            onChange={e => check(teams, e.target.checked)}/><Icon size={17} className="blue"/>{name}</label>
        </div>
        {open && <div style={{ marginLeft: 16, paddingLeft: 26, borderLeft: '1px solid var(--line)' }}>
          {teams.map(team => <label key={team} className="row" style={{ minHeight: 34 }}>
            <input type="checkbox" checked={selected.includes(team)} onChange={e => check([team], e.target.checked)}/>
            {team}</label>)}
        </div>}
      </div>
    })}
    <p className="rule quiet" aria-live="polite">{selected.join('、') || '尚未选择小组'}</p>
  </Surface>
}

const columns = ['项目名称', '负责人', '状态', '版本']
const projects = [['移动组件库', '陈默', '维护中', '1.8'], ['图标资源', '林青', '已发布', '3.2'], ['桌面组件库', '周宁', '维护中', '2.4']]

export function ColumnSettings() {
  const [visible, setVisible] = useState(columns.slice(0, 3))
  const [draft, setDraft] = useState<string[] | null>(null)
  return <Surface title="项目清单" accessory={<button className="action" aria-expanded={draft !== null} onClick={() => setDraft(draft ? null : [...visible])}><Columns3 size={15}/>列配置</button>}>
    <style>{`.tdx .project-table{width:100%;border-collapse:collapse;text-align:left;table-layout:fixed}.tdx .project-table :is(th,td){padding:9px 5px;overflow-wrap:anywhere;border-bottom:1px solid var(--line)}.tdx .project-table th{background:var(--soft);font-size:12px;font-weight:500}.tdx .state-dot{display:inline-block;width:6px;height:6px;margin-right:4px;border-radius:50%;background:var(--blue)}`}</style>
    {draft && <div className="box" style={{ marginBottom: 12 }}>
      <div className="row">{columns.map((col, i) => <label key={col} className="row">
        <input type="checkbox" disabled={!i} checked={draft.includes(col)} onChange={e => setDraft(e.target.checked ? [...draft, col] : draft.filter(c => c !== col))}/>{col}
      </label>)}</div>
      <div className="tools"><button className="action" onClick={() => setDraft(null)}>取消</button>
        <button className="main" onClick={() => { setVisible(draft); setDraft(null) }}>确定</button></div>
    </div>}
    <table className="project-table"><thead><tr>{columns.filter(c => visible.includes(c)).map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{projects.map(row => <tr key={row[0]}>{row.map((value, i) => visible.includes(columns[i]) && <td key={columns[i]}>{i === 2 && <span className="state-dot" style={{ background: value === '已发布' ? '#00a870' : undefined }}/>}{value}</td>)}</tr>)}</tbody>
    </table>
  </Surface>
}

const libraryTags = ['无障碍', '组件', '规范', '移动端', '图标']
export function AssetTags() {
  const [tags, setTags] = useState(['组件', '移动端'])
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)
  function add(value: string) {
    const tag = value.trim()
    if (!tag) return
    if (tags.includes(tag)) { setError('标签已存在'); return }
    setTags([...tags, tag]); setText(''); setError(''); input.current?.focus()
  }
  function remove(tag: string) { setTags(tags.filter(t => t !== tag)); setError(''); input.current?.focus() }
  return <Surface title="资源标签" accessory={<FileText size={18} className="quiet"/>}>
    <style>{`.tdx .tokens{display:flex;align-items:center;flex-wrap:wrap;gap:5px;border:1px solid var(--line);border-radius:3px;padding:6px}.tdx .tokens:focus-within{border-color:var(--blue);box-shadow:0 0 0 2px var(--tint)}.tdx .token{display:inline-flex;align-items:center;gap:4px;background:var(--tint);color:var(--blue);border-radius:3px;padding:3px 6px;overflow-wrap:anywhere;max-width:100%}.tdx .tokens input{background:transparent;border:0;padding:3px;min-width:6em;flex:1;width:8em;outline:none}.tdx .suggest{padding:4px 8px;border-radius:3px;background:var(--soft)}`}</style>
    <div className="tokens">{tags.map(tag => <span className="token" key={tag}>{tag}<button aria-label={'移除' + tag} onClick={() => remove(tag)}><X size={14}/></button></span>)}
      <input ref={input} aria-label="新标签" placeholder="输入标签" maxLength={30} value={text} onChange={e => { setText(e.target.value); setError('') }}
        onKeyDown={e => {
          if (e.nativeEvent.isComposing) return
          if (e.key === 'Enter') { e.preventDefault(); add(text) }
          if (e.key === 'Backspace' && !text && tags.length) remove(tags[tags.length - 1])
        }}/>
      <button className="square" aria-label="添加标签" disabled={!text.trim()} onClick={() => add(text)}><Plus size={15}/></button>
    </div>
    {error && <p role="alert">{error}</p>}
    <div className="row rule"><small>常用</small>{libraryTags.filter(tag => !tags.includes(tag)).map(tag => <button className="suggest" onClick={() => add(tag)} key={tag}>+ {tag}</button>)}</div>
  </Surface>
}

const priceBins = [3, 5, 11, 15, 19, 13, 9, 7, 4, 2]
export function PriceRange() {
  const [low, setLow] = useState(20)
  const [high, setHigh] = useState(80)
  const matches = priceBins.reduce((sum, n, i) => sum + (i * 10 >= low && i * 10 < high ? n : 0), 0)
  return <Surface title="价格区间" accessory={<small>{matches} 件商品</small>}>
    <div className="price">¥{low} – ¥{high}</div>
    <style>{`.tdx .bins{height:76px;display:flex;gap:3px;align-items:flex-end}.tdx .bins span{flex:1;border-radius:2px 2px 0 0}.tdx .dual{position:relative;height:28px;margin:0 9px}.tdx .dual-track{position:absolute;top:12px;left:0;right:0;height:4px;border-radius:4px;background:var(--line)}.tdx .dual-track i{position:absolute;background:var(--blue);height:100%}.tdx .dual input{position:absolute;left:-9px;width:calc(100% + 18px);height:100%;margin:0;pointer-events:none;appearance:none;background:transparent}.tdx .dual input::-webkit-slider-thumb{appearance:none;pointer-events:auto;cursor:ew-resize;width:18px;height:18px;background:var(--paper);border:3px solid var(--blue);border-radius:50%}.tdx .dual input::-moz-range-thumb{pointer-events:auto;cursor:ew-resize;width:13px;height:13px;background:var(--paper);border:3px solid var(--blue);border-radius:50%}`}</style>
    <div className="bins" aria-hidden="true">{priceBins.map((n, i) => <span key={i} style={{ height: n * 3.6, background: i * 10 >= low && i * 10 < high ? 'var(--blue)' : 'var(--line)' }}/>)}</div>
    <div className="dual"><div className="dual-track"><i style={{ left: low + '%', right: (100 - high) + '%' }}/></div>
      <input type="range" aria-label="最低价格" min={0} max={100} step={10} value={low} onChange={e => setLow(Math.min(+e.target.value, high - 10))}/>
      <input type="range" aria-label="最高价格" min={0} max={100} step={10} value={high} onChange={e => setHigh(Math.max(+e.target.value, low + 10))}/>
    </div>
    <div className="spread quiet mono"><small>¥0</small><small>¥50</small><small>¥100</small></div>
  </Surface>
}

const hours = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18']
const quarters = ['00', '15', '30', '45']
export function ReminderTime() {
  const [saved, setSaved] = useState(['09', '30'])
  const [draft, setDraft] = useState<string[] | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() { setDraft(null); trigger.current?.focus() }
  return <Surface title="工作日提醒" accessory={<Clock3 size={18} className="blue"/>}>
    <div onKeyDown={e => {
      if (draft && e.key === 'Escape') { e.preventDefault(); close() }
    }}>
      <div className="spread"><span>提醒时间</span><button className="action mono" ref={trigger} aria-expanded={!!draft} onClick={() => setDraft(draft ? null : [...saved])}>{saved.join(':')} <ChevronDown size={14}/></button></div>
      {draft && <div className="box" style={{ marginTop: 10 }}>
        <style>{`.tdx .times{display:grid;grid-template-columns:1fr 1fr;text-align:center}.tdx .times>div+div{border-left:1px solid var(--line)}.tdx .times .scroll{height:112px;overflow:auto}.tdx .times button{display:block;width:100%;padding:5px;border-radius:2px}.tdx .times button[aria-pressed=true]{background:var(--tint);color:var(--blue);font-weight:600}`}</style>
        <div className="times">{[hours, quarters].map((values, col) => <div key={col}><small>{col === 0 ? '小时' : '分钟'}</small>
          <div className="scroll" ref={el => { if (el && !el.dataset.positioned) { el.scrollTop = Math.max(0, values.indexOf(draft[col]) - 1) * 30; el.dataset.positioned = '1' } }}>
            {values.map(v => <button key={v} aria-label={v + (col === 0 ? '时' : '分')} aria-pressed={draft[col] === v} onClick={() => setDraft(col ? [draft[0], v] : [v, draft[1]])}>{v}</button>)}
          </div></div>)}</div>
        <div className="tools"><button className="action" onClick={close}>取消</button><button className="main" onClick={() => { setSaved(draft); close() }}>确定</button></div>
      </div>}
    </div>
    <p className="rule quiet">每周一至周五 · {saved.join(':')}</p>
  </Surface>
}

const directory = [
  ['C', '陈默', '陈雨'], ['H', '韩星', '何川'], ['L', '李杉', '林青'],
  ['W', '王澜', '吴越'], ['Z', '张扬', '周宁'],
]
export function ContactIndex() {
  const [active, setActive] = useState('C')
  const [contact, setContact] = useState('')
  const list = useRef<HTMLDivElement>(null)
  function jump(letter: string) {
    const group = list.current?.querySelector<HTMLElement>(`[data-letter="${letter}"]`)
    if (group && list.current) list.current.scrollTop = group.offsetTop
  }
  return <Surface mobile title="选择联系人" accessory={<span className="blue" aria-live="polite">{contact}</span>}>
    <style>{`.tdx .directory{display:grid;grid-template-columns:minmax(0,1fr) 34px;gap:6px}.tdx .contact-scroll{height:200px;position:relative;overflow:auto;overscroll-behavior:contain}.tdx .contact-scroll section:last-child{min-height:100%}.tdx .contact-letter{position:sticky;top:0;background:var(--soft);padding:3px 8px;font-size:12px;color:var(--muted)}.tdx .index-rail{display:flex;flex-direction:column;align-items:center;justify-content:center}.tdx .index-rail button{width:32px;height:32px;color:var(--blue);font-size:12px;font-weight:600}.tdx .index-rail button[aria-current=true]{background:var(--blue);color:var(--paper);border-radius:50%}`}</style>
    <div className="directory"><div className="contact-scroll" ref={list} onScroll={e => {
      const box = e.currentTarget
      const groups = Array.from(box.querySelectorAll<HTMLElement>('[data-letter]'))
      setActive(groups.filter(group => group.offsetTop <= box.scrollTop + 1).pop()?.dataset.letter || 'C')
    }}>
      {directory.map(([letter, ...people]) => <section key={letter} data-letter={letter}><div className="contact-letter">{letter}</div>
        {people.map(person => <button className="cell" key={person} aria-pressed={person === contact} onClick={() => setContact(person)}>
          <span className="tile" style={{ width: 30, height: 30, marginLeft: 6 }}>{person[0]}</span><span className="grow">{person}</span>{person === contact && <Check size={16} className="blue"/>}
        </button>)}</section>)}
    </div><nav className="index-rail" aria-label="姓氏索引">{directory.map(([letter]) => <button key={letter} aria-current={letter === active} onClick={() => jump(letter)}>{letter}</button>)}</nav></div>
  </Surface>
}

// The same horizontal gesture drives a reveal in the inbox and paging in the swiper.
function useHorizontalSwipe(onSwipe: (direction: number) => void) {
  const origin = useRef<{ x: number; y: number; id: number } | null>(null)
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (!e.isPrimary || e.button !== 0) return
      origin.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      const start = origin.current
      origin.current = null
      if (start?.id !== e.pointerId) return
      const dx = e.clientX - start.x
      if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(e.clientY - start.y)) onSwipe(Math.sign(dx))
    },
    onPointerCancel() { origin.current = null },
  }
}

const notices = [
  { title: '设计周刊', detail: '十二月组件更新', time: '09:41' },
  { title: '会议助手', detail: '产品评审 · 今天 14:00', time: '09:30' },
  { title: '文件动态', detail: '图标资源已更新', time: '昨天' },
]
function InboxRow({ index, read, open, reveal, mark, archive }: {
  index: number; read: boolean; open: boolean; reveal: (open: boolean) => void; mark: () => void; archive: () => void
}) {
  const gesture = useHorizontalSwipe(dir => reveal(dir < 0))
  const notice = notices[index]
  const Icon = read ? MailOpen : Mail
  return <div className="swipe-wrap">
    {open && <div className="swipe-actions"><button onClick={mark}>{read ? '未读' : '已读'}</button><button onClick={archive}>归档</button></div>}
    <div className="inbox-row" style={{ transform: open ? 'translateX(-104px)' : undefined }} {...gesture}>
      <span className="tile"><Icon size={18}/></span>
      <div className="grow"><strong style={{ fontWeight: read ? 400 : 650 }}>{notice.title}</strong><p className="quiet">{notice.detail}</p></div>
      <div className="grid"><small>{notice.time}</small><button className="square" aria-label={notice.title + '操作'} aria-expanded={open} onClick={() => reveal(!open)}><MoreHorizontal size={15}/></button></div>
    </div>
  </div>
}
export function SwipeInbox() {
  const [open, setOpen] = useState<number | null>(null)
  const [read, setRead] = useState([2])
  const [archived, setArchived] = useState<number[]>([])
  return <Surface mobile title="收件箱" accessory={<small>{notices.filter((_, i) => !read.includes(i) && !archived.includes(i)).length} 条未读</small>}>
    <style>{`.tdx .swipe-wrap{position:relative;overflow:hidden;border-bottom:1px solid var(--line)}.tdx .inbox-row{touch-action:pan-y;display:flex;align-items:center;gap:10px;padding:8px 2px;background:var(--paper);position:relative;transition:transform .18s}.tdx .inbox-row .grid{gap:1px;justify-items:end}.tdx .inbox-row p{font-size:12px}.tdx .swipe-actions{position:absolute;inset:0 0 0 auto;display:flex}.tdx .swipe-actions button{width:52px;background:#0052d9;color:#fff}.tdx .swipe-actions button+button{background:#535b68}`}</style>
    {notices.map((notice, i) => !archived.includes(i) && <InboxRow key={notice.title} index={i} open={open === i} read={read.includes(i)}
      reveal={show => setOpen(show ? i : null)} mark={() => { setRead(read.includes(i) ? read.filter(n => n !== i) : [...read, i]); setOpen(null) }}
      archive={() => { setArchived([...archived, i]); setOpen(null) }}/>)}
    {archived.length > 0 && <div className="spread rule"><small><Archive size={14}/> 已归档 {archived.length} 条</small><button className="action" onClick={() => setArchived(archived.slice(0, -1))}>撤销归档</button></div>}
  </Surface>
}

const orderItems = [
  { name: '燕麦拿铁', spec: '大杯 · 热', price: 28, stock: 5 },
  { name: '冰美式', spec: '标准杯 · 少冰', price: 18, stock: 3 },
]
export function OrderStepper() {
  const [counts, setCounts] = useState([1, 1])
  function update(index: number, diff: number) {
    setCounts(prev => prev.map((n, i) => i === index ? Math.max(0, Math.min(orderItems[i].stock, n + diff)) : n))
  }
  const total = orderItems.reduce((sum, item, i) => sum + item.price * counts[i], 0)
  return <Surface mobile title="已选商品" accessory={<Coffee size={20} className="quiet"/>}>
    <style>{`.tdx .order{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;flex-wrap:wrap}.tdx .quantity{display:inline-flex;align-items:center;gap:2px;border-radius:4px;overflow:hidden;background:var(--soft)}.tdx .quantity button{width:36px;height:36px}.tdx .quantity output{min-width:26px;text-align:center;font-variant-numeric:tabular-nums}`}</style>
    {orderItems.map((item, i) => <div key={item.name} className="order">
      <div><strong>{item.name}</strong><p><small>{item.spec}</small></p><span>¥{item.price}</span></div>
      <div className="quantity"><button aria-label={'减少' + item.name} disabled={!counts[i]} onClick={() => update(i, -1)}><Minus size={15}/></button>
        <output aria-label={item.name + '数量'}>{counts[i]}</output><button aria-label={'增加' + item.name} disabled={counts[i] >= item.stock} onClick={() => update(i, 1)}><Plus size={15}/></button></div>
    </div>)}
    <div className="spread rule"><span>共 {counts[0] + counts[1]} 件</span><strong className="price">合计 ¥{total.toFixed(2)}</strong></div>
  </Surface>
}

const ratingNames = ['很不满意', '不满意', '一般', '满意', '非常满意']
export function ServiceRating() {
  const ratingGroup = useId()
  const [rating, setRating] = useState(4)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)
  return <Surface mobile title="服务评价" accessory={<small>在线客服</small>}>
    <style>{`.tdx .stars{display:flex;align-items:center;gap:3px}.tdx .star{position:relative;flex:0 1 39px;min-width:0;aspect-ratio:1;color:var(--line)}.tdx .star>svg,.tdx .star-ink svg{width:100%;height:100%;fill:currentColor;stroke-width:1}.tdx .star-ink{position:absolute;inset:0;color:light-dark(#e69800,#ffbb38);pointer-events:none}.tdx .star input{position:absolute;appearance:none;width:50%;height:100%;margin:0;top:0;cursor:pointer;border-radius:3px}.tdx .rating-value{font-size:26px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.tdx .review-note{white-space:pre-wrap;overflow-wrap:anywhere}`}</style>
    <div className="spread"><span className="rating-value">{rating.toFixed(1)} <small>/ 5</small></span><span>{ratingNames[Math.ceil(rating) - 1]}</span></div>
    <div className="stars" role="radiogroup" aria-label="服务评分">{ratingNames.map((_, i) => <div className="star" key={i}>
      <Star/><span className="star-ink" style={{ clipPath: `inset(0 ${100 - Math.max(0, Math.min(1, rating - i)) * 100}% 0 0)` }}><Star/></span>
      {[0.5, 1].map((part, half) => <input aria-label={i + part + '星'} key={part} type="radio" name={ratingGroup} disabled={submitted} value={i + part}
        style={{ left: half * 50 + '%' }} checked={rating === i + part} onChange={() => setRating(i + part)}/>)}
    </div>)}</div>
    {submitted ? <div className="spread rule"><div><strong><Check size={15}/> 已评价</strong><p className="review-note">{note}</p></div><button className="action" onClick={() => setSubmitted(false)}>修改评价</button></div>
      : <><textarea className="field" aria-label="评价内容" placeholder="补充评价（选填）" rows={2} maxLength={200} value={note} onChange={e => setNote(e.target.value)}/><div className="tools"><button className="main" onClick={() => setSubmitted(true)}>提交评价</button></div></>}
  </Surface>
}

const gallery = [
  { photo: portoRiverCover, title: '杜罗河畔', detail: '河岸步行路线' },
  { photo: portoFacadeCover, title: '老城立面', detail: '街区建筑手记' },
  { photo: portoDiningCover, title: '街角餐桌', detail: '午间探店记录' },
]
export function TravelSwiper() {
  const [page, setPage] = useState(0)
  function step(delta: number) { setPage(prev => (prev + delta + gallery.length) % gallery.length) }
  const gesture = useHorizontalSwipe(dir => step(-dir))
  return <Surface mobile title="波尔图旅行相册" accessory={<small className="mono">{page + 1} / {gallery.length}</small>}>
    <style>{`.tdx .slides{overflow:hidden;border-radius:7px;touch-action:pan-y}.tdx .slides>div{display:flex;transition:transform .25s ease-out}.tdx .slides figure{flex:0 0 100%;min-width:0;position:relative}.tdx .slides img{display:block;width:100%;height:clamp(155px,48cqi,280px);object-fit:cover;user-select:none}.tdx .slides figcaption{position:absolute;inset:auto 0 0;padding:28px 14px 10px;color:white;background:linear-gradient(transparent,#000a);font-weight:600;font-size:17px}.tdx .dots{display:flex;justify-content:center}.tdx .dots button{display:grid;place-items:center;width:25px;height:34px}.tdx .dots i{width:6px;height:6px;border-radius:4px;background:var(--line)}.tdx .dots [aria-pressed=true] i{width:18px;background:var(--blue)}`}</style>
    <div className="slides" {...gesture}><div style={{ transform: `translateX(-${100 * page}%)` }}>
      {gallery.map((place, i) => <figure key={place.title} aria-hidden={page !== i}><img draggable={false} src={place.photo} alt={place.detail}/><figcaption>{place.title}</figcaption></figure>)}
    </div></div>
    <div className="spread" style={{ marginTop: 6 }}><button className="square" aria-label="上一张" onClick={() => step(-1)}><ChevronLeft size={16}/></button>
      <div className="dots">{gallery.map((place, i) => <button key={place.title} aria-label={place.title} aria-pressed={page === i} onClick={() => setPage(i)}><i/></button>)}</div>
      <button className="square" aria-label="下一张" onClick={() => step(1)}><ChevronRight size={16}/></button>
    </div>
  </Surface>
}
