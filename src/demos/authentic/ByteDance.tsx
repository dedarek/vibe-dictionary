import { useEffect, useState, type ReactNode } from 'react'
import {
  AudioLines, BarChart3, CalendarDays, Check, CheckCheck, CheckCircle2,
  CircleCheck, ClipboardCheck, Columns3, FileText, Filter, Grid2X2, History,
  MessageCircle, Mic, Search, SmilePlus, Table2, Target, Timer, Vote,
} from 'lucide-react'

// Feishu branding uses classic #3370FF; interface text and actions follow the Open Platform typography guide.
const larkStyles = `
.lk-case{color-scheme:light;--sheet:light-dark(#fff,#242529);--ink:light-dark(#1f2329,#ebebeb);--sub:light-dark(#646a73,#b0b4bd);--line:light-dark(#dee0e3,#45474e);--fill:light-dark(#f5f6f7,#2e3035);--blue:light-dark(#1456f0,#80a7ff);--wash:light-dark(#eaf1ff,#233454);--green:light-dark(#20794b,#79d69b);--mint:light-dark(#e4f5eb,#223e30);--violet:light-dark(#6944bd,#c5a5ff);--lilac:light-dark(#f0eafa,#39304a);--amber:light-dark(#985309,#ffc67b);--sand:light-dark(#fff1d7,#493722);container-type:inline-size;width:100%;min-width:0;color:var(--ink);background:var(--sheet);border:1px solid var(--line);border-radius:12px;font:14px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;text-align:start;overflow-wrap:anywhere}
.dark .lk-case,[data-theme=dark] .lk-case{color-scheme:dark}
.lk-case *,.lk-case{box-sizing:border-box}
.lk-case :where(h2,h3,p,dl,dd,blockquote,fieldset){margin:0}
.lk-case h2{font-size:clamp(18px,4.7cqi,24px);line-height:1.35;font-weight:600;letter-spacing:-.02em}
.lk-case h3{font-size:16px;font-weight:600}
.lk-case button,.lk-case input,.lk-case select,.lk-case textarea{font:inherit;color:inherit}
.lk-case button,.lk-case select{cursor:pointer}
.lk-case button:disabled{opacity:.45;cursor:default}
.lk-case :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.lk-case svg{flex:none}
.lk-head,.lk-row,.lk-actions,.lk-person{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.lk-head{padding:12px 16px;border-bottom:1px solid var(--line);font-weight:600;gap:10px}
.lk-head .lk-sub{font-weight:400;margin-inline-start:auto}
.lk-app,.lk-avatar{display:inline-grid;place-items:center;flex:none;color:white}
.lk-app{width:30px;height:30px;border-radius:8px;background:#3370ff}
.lk-avatar{width:26px;height:26px;border-radius:50%;font-size:12px;font-weight:600}
.lk-pad{padding:clamp(14px,4.7cqi,24px)}
.lk-stack{display:grid;gap:14px;min-width:0}
.lk-between{justify-content:space-between}
.lk-sub{color:var(--sub);font-size:12px}
.lk-case small{font-size:12px}
.lk-btn,.lk-icon,.lk-tab,.lk-option,.lk-field{border-radius:6px;border:1px solid var(--line);background:var(--sheet);min-height:34px}
.lk-btn,.lk-icon,.lk-tab,.lk-option{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:5px 11px}
.lk-case .lk-icon{padding:5px 8px}
.lk-case :where(.lk-btn,.lk-icon,.lk-tab,.lk-option):hover:enabled{background:var(--fill)}
.lk-case .lk-primary{background:#1456f0;color:white;border-color:transparent}
.lk-case .lk-primary:hover:enabled{background:#245bdb}
.lk-case [aria-pressed=true]:is(.lk-btn,.lk-icon,.lk-option){background:var(--wash);color:var(--blue);border-color:var(--blue)}
.lk-actions{justify-content:flex-end}
.lk-field{min-width:0;max-width:100%;padding:6px 10px}
.lk-case textarea{width:100%;resize:vertical}
.lk-tabs{display:flex;align-items:stretch;gap:12px;flex-wrap:wrap;border-bottom:1px solid var(--line)}
.lk-tab{border:0;border-bottom:2px solid transparent;border-radius:0;color:var(--sub);padding:6px 4px}
.lk-tab[aria-pressed=true]{color:var(--blue);border-color:var(--blue)}
.lk-tag{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:5px;font-size:12px;font-weight:550}
.lk-blue{background:var(--wash);color:var(--blue)}
.lk-purple{background:var(--lilac);color:var(--violet)}
.lk-green{background:var(--mint);color:var(--green)}
.lk-gold{background:var(--sand);color:var(--amber)}
.lk-rule{border-top:1px solid var(--line);padding-top:12px}
.lk-facts{display:grid;grid-template-columns:max-content 1fr;gap:9px 18px}
.lk-facts dt{color:var(--sub)}
.lk-table{width:100%;border-collapse:collapse;font-size:13px}
.lk-table td,.lk-table th{padding:9px 6px;border:1px solid var(--line);text-align:start}
.lk-table th{font-weight:500;color:var(--sub);background:var(--fill)}
.lk-table select{max-width:100%;min-width:0;border:0;cursor:pointer}
.lk-board,.lk-covers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lk-lane,.lk-cover{border-radius:7px;padding:9px;background:var(--fill)}
.lk-ticket{display:grid;gap:6px;padding:9px;margin-top:8px;background:var(--sheet);border:1px solid var(--line);border-radius:5px}
.lk-art{height:52px;overflow:hidden;display:grid;place-items:center;border-radius:4px;margin-bottom:8px}
.lk-bar{height:8px;background:var(--fill);overflow:hidden;border-radius:8px}
.lk-bar span{display:block;height:100%;border-radius:inherit;background:#3370ff}
.lk-chart{display:grid;grid-template-columns:4em 1fr 2em;align-items:center;column-gap:10px;row-gap:13px;font-variant-numeric:tabular-nums}
.lk-chart .lk-bar{height:14px;border-radius:3px}
.lk-case .lk-number{font-size:32px;font-weight:600;line-height:1.1;font-variant-numeric:tabular-nums}
.lk-bubble{background:var(--fill);padding:10px 13px;border-radius:3px 12px 12px 12px;justify-self:start}
.lk-tint{background:var(--wash);border-radius:7px;padding:12px}
.lk-reply{padding-inline-start:12px;border-left:2px solid var(--line)}
.lk-case mark{background:var(--sand);color:var(--ink);border-bottom:2px solid var(--amber)}
.lk-schedule{display:grid;grid-template-columns:4em repeat(4,minmax(0,1fr));gap:4px;align-items:center;font-variant-numeric:tabular-nums}
.lk-slot{min-height:32px;display:grid;place-items:center;border-radius:4px;background:var(--fill);font-size:12px;color:var(--sub)}
.lk-slot[data-busy=true]{background:var(--lilac);color:var(--violet);border-inline-start:3px solid var(--violet)}
.lk-slot[data-selected=true]{background:var(--wash);color:var(--blue);box-shadow:inset 0 0 0 1px var(--blue)}
.lk-strip{display:flex;gap:3px;min-height:28px;align-items:stretch}
.lk-strip button{border:1px solid transparent;border-radius:4px;padding:0}
.lk-strip button[aria-pressed=true]{outline:2px solid var(--blue);outline-offset:1px}
.lk-clock{font-size:clamp(46px,14cqi,72px);line-height:1.1;letter-spacing:-.045em;font-weight:550;font-variant-numeric:tabular-nums}
.lk-option{justify-content:flex-start;width:100%}
.lk-case input[type=range]{width:100%;accent-color:#3370ff}
@container(max-width:430px){.lk-board,.lk-covers{grid-template-columns:1fr}.lk-cover{display:flex;align-items:center;gap:10px}.lk-art{width:54px;margin:0}.lk-cover .lk-sub{margin-inline-start:auto}.lk-art{flex:none}}
@media(pointer:coarse){.lk-case :where(.lk-btn,.lk-icon,.lk-tab,.lk-option,.lk-field,.lk-strip button){min-height:44px}}
`

function LarkCase({ title, icon, color, context, children }: {
  title: string; icon: ReactNode; color: string; context: string; children: ReactNode
}) {
  return <section className="lk-case w-full" aria-label={title} lang="zh-CN">
    <style href="lark-case-tokens" precedence="study-family">{larkStyles}</style>
    <header className="lk-head"><span className="lk-app" style={{ background: color }}>{icon}</span>{title}<span className="lk-sub">{context}</span></header>
    <div className="lk-pad lk-stack">{children}</div>
  </section>
}

function Person({ name }: { name: string }) {
  const colors: Record<string, string> = { 林遥: '#7262b7', 陈默: '#367f85', 你: '#386fb0' }
  return <span className="lk-person"><span aria-hidden="true" className="lk-avatar" style={{ background: colors[name] }}>{name.slice(-1)}</span>{name}</span>
}

const stages = ['待采集', '制作中', '已归档']
const stageColors = ['lk-gold', 'lk-blue', 'lk-green']
// Miniature peak envelopes for the four field recordings, in gallery order.
const coverPeaks = [
  [2, 3, 4, 7, 12, 16, 18, 15, 12, 13, 10, 8, 9, 7, 6, 4, 5, 3, 2, 1],
  [2, 3, 6, 4, 7, 10, 7, 11, 14, 11, 16, 13, 17, 15, 12, 8, 9, 5, 3, 2],
  [4, 9, 5, 13, 8, 15, 11, 5, 8, 17, 9, 6, 12, 7, 14, 12, 5, 8, 4, 3],
  [2, 3, 15, 8, 4, 2, 2, 16, 7, 3, 2, 2, 12, 6, 3, 2, 8, 4, 2, 1],
]
const recordings = [
  { title: '渡口汽笛', owner: '林遥', site: '江岸', minutes: 18, stage: 0 },
  { title: '夜班轮渡', owner: '陈默', site: '江岸', minutes: 12, stage: 1 },
  { title: '市集晨声', owner: '林遥', site: '老城', minutes: 24, stage: 2 },
  { title: '巷口修鞋铺', owner: '陈默', site: '老城', minutes: 8, stage: 1 },
]

// Lark Help Center • Approval user guide (374839901090), quick approval via bot message.
export function LarkApproval() {
  const [action, setAction] = useState('')
  const [result, setResult] = useState('')
  const [note, setNote] = useState('')
  return <LarkCase title="飞书审批" icon={<ClipboardCheck size={19} />} color="#3370ff" context="审批机器人">
    <div className="lk-row lk-between"><h2>外出采集申请</h2><span role="status" className={'lk-tag ' + (result === '已通过' ? 'lk-green' : result ? 'lk-gold' : 'lk-blue')}>{result || '待你审批'}</span></div>
    <dl className="lk-facts"><dt>申请人</dt><dd><Person name="林遥" /></dd><dt>外出时间</dt><dd>12 月 11 日 · 08:00–12:00</dd><dt>事由</dt><dd>前往江岸渡口，录制首班船汽笛。</dd></dl>
    {result ? <div className="lk-rule"><b>审批记录</b><p>你 · {result}</p>{note && <blockquote>{note}</blockquote>}</div> :
      action ? <form className="lk-stack lk-rule" onSubmit={e => { e.preventDefault(); setResult(action === '同意' ? '已通过' : '已拒绝') }}>
        <label>{action}申请<textarea className="lk-field" rows={2} placeholder="审批意见（选填）" value={note} onChange={e => setNote(e.target.value)} /></label>
        <div className="lk-actions"><button className="lk-btn" type="button" onClick={() => { setAction(''); setNote('') }}>取消</button><button className="lk-btn lk-primary">确认{action}</button></div>
      </form> : <div className="lk-actions lk-rule"><button className="lk-btn" onClick={() => setAction('拒绝')}>拒绝</button><button className="lk-btn lk-primary" onClick={() => setAction('同意')}>同意</button></div>}
  </LarkCase>
}

// Base grid, grouped kanban and gallery project the same record set (130848487749, 364163852421).
export function LarkBaseViews() {
  const [view, setView] = useState('表格')
  const [records, setRecords] = useState(recordings)
  const views = [{ name: '表格', Icon: Table2 }, { name: '看板', Icon: Columns3 }, { name: '画册', Icon: Grid2X2 }]
  return <LarkCase title="多维表格" icon={<Table2 size={19} />} color="#7563d6" context="城市声音地图">
    <h2>采集清单</h2>
    <div className="lk-tabs">{views.map(({ name, Icon }) => <button key={name} className="lk-tab" aria-pressed={view === name} onClick={() => setView(name)}><Icon size={15} />{name}</button>)}</div>
    {view === '表格' ? <table className="lk-table"><thead><tr><th>声音名称</th><th>状态</th><th>负责人</th></tr></thead><tbody>{records.map((item, i) => <tr key={item.title}><td>{item.title}</td><td>
      <select aria-label={item.title + '状态'} className={'lk-tag ' + stageColors[item.stage]} value={item.stage}
        onChange={e => setRecords(records.map((row, index) => index === i ? { ...row, stage: Number(e.target.value) } : row))}>
        {stages.map((name, index) => <option key={name} value={index}>{name}</option>)}</select></td><td>{item.owner}</td></tr>)}</tbody></table>
      : view === '看板' ? <div className="lk-board">{stages.map((stage, index) => {
        const group = records.filter(item => item.stage === index)
        return <div className="lk-lane" key={stage}><span className={'lk-tag ' + stageColors[index]}>{stage} · {group.length}</span>
          {group.map(item => <div className="lk-ticket" key={item.title}><b>{item.title}</b><small className="lk-sub">{item.owner}</small></div>)}</div>
      })}</div> : <div className="lk-covers">{records.map((item, index) => <div className="lk-cover" key={item.title}>
        <div className={'lk-art ' + stageColors[item.stage]}><svg width="100%" height="44" viewBox="0 0 100 40" aria-hidden="true">
          {coverPeaks[index].map((peak, bar) => <rect key={bar} x={bar * 5 + 1} y={20 - peak} width="3" height={peak * 2} rx="1.5" fill="currentColor" />)}
        </svg></div><b>{item.title}</b><div className="lk-sub">{stages[item.stage]} · {item.site}</div>
      </div>)}</div>}
  </LarkCase>
}

// Base dashboard tile slicer applied to both chart blocks (629607822428).
export function LarkBaseSlicer() {
  const [site, setSite] = useState('全部')
  const rows = recordings.filter(item => site === '全部' || site === item.site)
  const sums = ['林遥', '陈默'].map(name => ({ name, minutes: rows.filter(item => item.owner === name).reduce((n, item) => n + item.minutes, 0) }))
  const total = sums.reduce((n, row) => n + row.minutes, 0)
  return <LarkCase title="多维表格仪表盘" icon={<BarChart3 size={19} />} color="#7563d6" context="城市声音地图">
    <div className="lk-row"><Filter size={15} /><b>采集地点</b>{['全部', '江岸', '老城'].map(label => <button className="lk-btn" key={label} aria-pressed={site === label} onClick={() => setSite(label)}>{label}</button>)}</div>
    <div className="lk-tint lk-stack"><span>素材总时长</span><p><b className="lk-number">{total}</b> 分钟</p></div>
    <h3>各采集员录音时长</h3><div className="lk-chart">{sums.map(({ name, minutes }) => <div key={name} style={{ display: 'contents' }}><span>{name}</span><div className="lk-bar"><span style={{ width: (minutes / 50 * 100) + '%' }} /></div><b>{minutes}</b></div>)}</div>
  </LarkCase>
}

// Lark OKR • update a key result's measured progress and status (854393465133).
export function LarkOkr() {
  const [saved, setSaved] = useState({ value: 6, status: '进展正常', note: '完成江岸片区首轮采集。' })
  const [draft, setDraft] = useState(saved)
  const [editing, setEditing] = useState(false)
  return <LarkCase title="飞书 OKR" icon={<Target size={19} />} color="#3370ff" context="第四季度 · 林遥">
    <div className="lk-row"><span className="lk-tag lk-blue">O1</span><h2>绘制城市声音地图</h2></div>
    <div className="lk-row"><b className="lk-sub">KR1</b><span>完成 10 个采样点的现场录音</span></div>
    <div className="lk-row lk-between"><span><b className="lk-number">{saved.value * 10}</b> %</span><span className={'lk-tag ' + (saved.status === '进展正常' ? 'lk-green' : 'lk-gold')}>{saved.status}</span></div>
    <div className="lk-bar"><span style={{ width: saved.value * 10 + '%' }} /></div>
    {editing ? <form className="lk-stack lk-rule" onSubmit={e => { e.preventDefault(); setSaved(draft); setEditing(false) }}>
      <label>已采样 {draft.value} / 10 个点<input type="range" min="0" max="10" value={draft.value} onChange={e => setDraft({ ...draft, value: Number(e.target.value) })} /></label>
      <label className="lk-row">状态<select className="lk-field" value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}>{['进展正常', '有风险', '已延期'].map(s => <option key={s}>{s}</option>)}</select></label>
      <textarea className="lk-field" aria-label="进展说明" rows={2} value={draft.note} onChange={e => setDraft({ ...draft, note: e.target.value })} />
      <div className="lk-actions"><button className="lk-btn" type="button" onClick={() => setEditing(false)}>取消</button><button className="lk-btn lk-primary">保存进展</button></div>
    </form> : <div className="lk-row lk-between"><span>{saved.note}</span><button className="lk-btn" onClick={() => { setDraft(saved); setEditing(true) }}>更新进展</button></div>}
  </LarkCase>
}

// Messenger displays the names under each emoji; repeating a reaction recalls it (360023722813).
const reactionOptions = [
  { icon: '👍', label: '赞', others: ['陈默'] },
  { icon: '🎉', label: '庆祝', others: ['许澄'] },
  { icon: '👌', label: '收到', others: [] },
  { icon: '❤️', label: '喜欢', others: [] },
]
export function LarkReactions() {
  const [mine, setMine] = useState<string[]>([])
  const [picking, setPicking] = useState(false)
  function toggle(label: string) {
    setMine(current => current.includes(label) ? current.filter(item => item !== label) : [...current, label])
    setPicking(false)
  }
  return <LarkCase title="声音采集小组" icon={<MessageCircle size={19} />} color="#3370ff" context="群聊 · 4 人">
    <div className="lk-row"><Person name="林遥" /><small className="lk-sub">09:41</small></div>
    <p className="lk-bubble">渡口的环境音剪好了，最后一声汽笛保留了完整的回响。</p>
    <div className="lk-row">{reactionOptions.map(({ icon, label, others }) => {
      const active = mine.includes(label)
      const names = active ? [...others, '你'] : others
      return names.length > 0 && <button className="lk-btn" key={label} aria-label={label + '：' + names.join('、')} aria-pressed={active} onClick={() => toggle(label)}>
        <span aria-hidden="true">{icon}</span>{names.join('、')}
      </button>
    })}<button className="lk-icon" aria-label="添加表情回复" aria-expanded={picking} onClick={() => setPicking(!picking)}><SmilePlus size={17} /></button></div>
    {picking && <div className="lk-row lk-rule">{reactionOptions.map(({ icon, label }) => <button className="lk-btn" key={label} aria-pressed={mine.includes(label)} onClick={() => toggle(label)}>{icon} {label}</button>)}</div>}
  </LarkCase>
}

const meetingTimes = ['09:00', '09:30', '10:00', '10:30']
const availability = [{ name: '林遥', busy: [0] }, { name: '陈默', busy: [2] }]
// Calendar • Check availability and share meeting invitations (360038979214).
export function LarkCalendar() {
  const [selected, setSelected] = useState(1)
  const [booked, setBooked] = useState<number | null>(null)
  const [editing, setEditing] = useState(true)
  return <LarkCase title="飞书日历" icon={<CalendarDays size={19} />} color="#3370ff" context="12 月 11 日 · 周五">
    <h2>录音素材复听</h2><div className="lk-row lk-between"><b>参与人忙闲</b><span className="lk-sub">30 分钟 · GMT+8</span></div>
    <div className="lk-schedule"><span />{meetingTimes.map(time => <small className="lk-sub" key={time}>{time}</small>)}
      {availability.map(person => <div style={{ display: 'contents' }} key={person.name}><span>{person.name}</span>{meetingTimes.map((time, i) =>
        <span className="lk-slot" key={time} data-busy={person.busy.includes(i)} data-selected={i === selected}>
          {person.busy.includes(i) ? '忙碌' : i === booked ? '复听' : '空闲'}
        </span>)}</div>)}
    </div>
    {editing ? <><div className="lk-row"><span>可约时段</span>{meetingTimes.map((time, i) => availability.every(p => !p.busy.includes(i)) &&
      <button key={time} className="lk-btn" aria-pressed={i === selected} onClick={() => setSelected(i)}>{time}</button>)}</div>
      <div className="lk-actions">{booked !== null && <button className="lk-btn" onClick={() => { setSelected(booked); setEditing(false) }}>取消</button>}
        <button className="lk-btn lk-primary" onClick={() => { setBooked(selected); setEditing(false) }}>{booked === null ? '创建日程' : '保存更改'}</button></div></> :
      <div className="lk-row lk-between lk-rule"><span role="status"><Check size={14} style={{ display: 'inline' }} /> 已安排 · {meetingTimes[selected]}</span><button className="lk-btn" onClick={() => setEditing(true)}>更改时间</button></div>}
  </LarkCase>
}

// Docs • Resolve and hide a selection comment; reopen it from history (680083197034).
export function LarkDocThread() {
  const [resolved, setResolved] = useState(false)
  const [history, setHistory] = useState(false)
  const [draft, setDraft] = useState('')
  const [replies, setReplies] = useState<string[]>([])
  return <LarkCase title="飞书文档" icon={<FileText size={19} />} color="#3370ff" context="编辑部">
    <div className="lk-row lk-between"><h2>声音地图 · 编辑手记</h2><button className="lk-icon" aria-label="评论历史" aria-pressed={history} onClick={() => setHistory(!history)}><History size={16} /></button></div>
    <p>我们沿着江岸行走，录下{resolved ? '城市醒来的第一声' : <mark>城市醒来的第一声</mark>}，也录下了人们等待的间隙。</p>
    {history && <b className="lk-row lk-rule"><History size={15} />评论历史</b>}
    {(!resolved || history) && <aside className="lk-stack lk-rule">
      <div className="lk-row lk-between"><Person name="陈默" />{resolved ? <button className="lk-btn" onClick={() => { setResolved(false); setHistory(false) }}>重新打开</button> :
        <button className="lk-icon" aria-label="解决评论" onClick={() => { setResolved(true); setHistory(false) }}><CheckCircle2 size={17} /></button>}</div>
      <div className="lk-reply"><small className="lk-sub">城市醒来的第一声</small><p>这里指的是第一班轮渡吗？</p></div>
      {replies.map((reply, i) => <div key={i} className="lk-reply"><small className="lk-sub">你</small><p>{reply}</p></div>)}
      {!resolved && <form className="lk-row" onSubmit={e => { e.preventDefault(); if (draft.trim()) { setReplies([...replies, draft.trim()]); setDraft('') } }}>
        <input className="lk-field" style={{ flex: '1 1 120px' }} placeholder="回复陈默…" aria-label="评论回复" value={draft} onChange={e => setDraft(e.target.value)} />
        <button className="lk-btn lk-primary" disabled={!draft.trim()}>回复</button></form>}
    </aside>}
    {resolved && !history && <p role="status" className="lk-row lk-sub"><CircleCheck size={15} />评论已解决</p>}
  </LarkCase>
}

const transcript = [
  { who: '林遥', start: 0, end: 14, text: '先听渡口的汽笛。这里保留了江面的回响。' },
  { who: '陈默', start: 14, end: 32, text: '市集那段有两层人声，留作地图首页的环境音。' },
  { who: '林遥', start: 32, end: 50, text: '渡口和市集之间，用轮渡靠岸时的水声衔接。' },
]
function clockText(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
}
// Minutes • Search the transcript and navigate by speaker timeline (735200985222).
export function LarkMinutes() {
  const [active, setActive] = useState(0)
  const [query, setQuery] = useState('')
  const needle = query.trim()
  const matches = transcript.filter(cue => cue.text.includes(needle))
  return <LarkCase title="飞书妙记" icon={<AudioLines size={19} />} color="#288b88" context="会议记录">
    <h2>声音地图 · 初剪复听</h2>
    <div className="lk-tint lk-stack"><div className="lk-row lk-between"><span className="lk-row"><Mic size={15} />{transcript[active].who}</span><b>{clockText(transcript[active].start)} / 00:50</b></div>
      <div className="lk-strip" aria-label="发言人时间轴">{transcript.map((cue, i) => <button key={cue.start}
        style={{ flex: cue.end - cue.start, background: cue.who === '林遥' ? '#81bac0' : '#9b8bd8' }} aria-label={cue.who + ' ' + clockText(cue.start)}
        aria-pressed={active === i} onClick={() => setActive(i)} />)}</div><p>{transcript[active].text}</p></div>
    <label className="lk-row"><Search size={16} /><input className="lk-field" type="search" style={{ flex: 1 }} aria-label="搜索文字记录" placeholder="搜索文字记录" value={query} onChange={e => setQuery(e.target.value)} /></label>
    <div className="lk-stack">{matches.map(cue => <button className="lk-option" key={cue.start} aria-pressed={transcript[active] === cue}
      onClick={() => setActive(transcript.indexOf(cue))}><span style={{ textAlign: 'start' }}><small className="lk-sub">{cue.who} · {clockText(cue.start)}</small><br />
        {needle ? cue.text.split(needle).map((part, i) => <span key={i}>{i > 0 && <mark>{needle}</mark>}{part}</span>) : cue.text}</span></button>)}
      {!matches.length && <p className="lk-sub" role="status">没有匹配的文字记录</p>}</div>
  </LarkCase>
}

// Meetings countdown presets, extension and confirmed early end (763546529558).
export function LarkCountdown() {
  const [duration, setDuration] = useState(5)
  const [deadline, setDeadline] = useState<number | null>(null)
  const [startedAt, setStartedAt] = useState(0)
  const [now, setNow] = useState(0)
  const [ending, setEnding] = useState(false)
  const seconds = deadline === null ? duration * 60 : Math.max(0, Math.ceil((deadline - now) / 1000))
  const running = deadline !== null && seconds > 0
  useEffect(() => {
    if (!running) return
    const interval = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(interval)
  }, [running])
  function start() {
    const time = Date.now()
    setNow(time); setStartedAt(time); setDeadline(time + duration * 60000); setEnding(false)
  }
  return <LarkCase title="会议倒计时" icon={<Timer size={19} />} color="#3370ff" context="声音地图评审会">
    <span className="lk-sub">{deadline === null ? '设置时长' : running ? '所有参会人可见' : '倒计时已结束'}</span>
    <div className="lk-clock" role="timer">{clockText(seconds)}</div>
    {deadline === null ? <><div className="lk-row">{[5, 10, 15, 30].map(n => <button key={n} className="lk-btn" aria-pressed={n === duration} onClick={() => setDuration(n)}>{n} 分钟</button>)}</div>
      <div className="lk-actions"><button className="lk-btn lk-primary" onClick={start}>开始倒计时</button></div></> :
      !running ? <div className="lk-actions"><button className="lk-btn" onClick={() => setDeadline(null)}>重设倒计时</button></div> :
      ending ? <div className="lk-stack lk-rule"><b>为所有参会人结束倒计时？</b><div className="lk-actions"><button className="lk-btn" onClick={() => setEnding(false)}>取消</button>
        <button className="lk-btn lk-primary" onClick={() => { setDeadline(now); setEnding(false) }}>确认结束</button></div></div> :
      <div className="lk-row lk-between"><div className="lk-row"><span>延长</span>{[1, 3, 5, 10].map(n => <button className="lk-btn" key={n} disabled={deadline + n * 60000 > startedAt + 86400000}
        onClick={() => setDeadline(deadline + n * 60000)}>+{n} 分钟</button>)}</div><button className="lk-btn" onClick={() => setEnding(true)}>结束</button></div>}
  </LarkCase>
}

const destinations = [{ name: '江岸渡口', votes: 3 }, { name: '老城早市', votes: 2 }, { name: '北站月台', votes: 1 }]
// Messenger • A submitted group-chat ballot is final and reveals the results (360048488144).
export function LarkChatPoll() {
  const [choice, setChoice] = useState('')
  const [voted, setVoted] = useState(false)
  const total = destinations.reduce((n, option) => n + option.votes, 0) + Number(voted)
  return <LarkCase title="投票助手" icon={<Vote size={19} />} color="#408b72" context="声音采集小组">
    <div className="lk-stack"><span className="lk-sub">匿名投票 · 单选</span><h2>下一期先听哪处现场？</h2></div>
    {voted ? <div className="lk-stack">{destinations.map(option => {
      const selected = option.name === choice
      const count = option.votes + Number(selected)
      const percent = Math.round(100 * count / total)
      return <div key={option.name}><div className="lk-row lk-between"><span className="lk-row">{option.name}{selected && <CheckCheck size={15} aria-label="我的选择" />}</span><small>{count} 票 · {percent}%</small></div>
        <div className="lk-bar"><span style={{ width: percent + '%', background: selected ? '#3370ff' : '#a1b8de' }} /></div></div>
    })}<p role="status" className="lk-sub">{total} 人已投票 · 已提交</p></div> :
      <form className="lk-stack" onSubmit={e => { e.preventDefault(); if (choice) setVoted(true) }}>
        {destinations.map(option => <label className="lk-option" key={option.name}><input type="radio" name="destination" checked={choice === option.name} onChange={() => setChoice(option.name)} />{option.name}</label>)}
        <div className="lk-actions"><button className="lk-btn lk-primary" disabled={!choice}>提交投票</button></div></form>}
  </LarkCase>
}
