import { Fragment, useEffect, useId, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import {
  ArrowDown, Bell, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardList, DoorOpen, FileText, Folder, FolderOpen, Layers, LogOut, MonitorUp,
  Pause, Pencil, Play, Redo2, RefreshCw, RotateCcw, Square, Timer, Undo2, Users, Vote,
} from 'lucide-react'

const panelCss = `
.tx4{width:100%;min-width:0;box-sizing:border-box;container-type:inline-size;color-scheme:light;--paper:light-dark(#fff,#242424);--fg:light-dark(#181818,#ececec);--muted:light-dark(#61656c,#afb2b9);--line:light-dark(#dcdfe5,#47494f);--soft:light-dark(#f5f6f8,#303136);--blue:light-dark(#0052d9,#8ab4ff);--tint:light-dark(#ecf2fe,#243958);background:var(--paper);color:var(--fg);font:14px/1.5 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;text-align:start;border:1px solid var(--line);border-radius:6px;padding:clamp(14px,4%,24px);font-variant-numeric:tabular-nums}
.tx4.meeting{border-radius:12px;--blue:light-dark(#1765db,#8dbaff)}
.dark .tx4,[data-theme=dark] .tx4{color-scheme:dark}
.tx4 *{box-sizing:border-box}.tx4 :is(h3,p,figure){margin:0}.tx4 svg{flex-shrink:0}
.tx4 header,.tx4 .row,.tx4 .spread,.tx4 .actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tx4 header,.tx4 .spread{justify-content:space-between}.tx4 header{margin-bottom:16px}.tx4 .actions{justify-content:flex-end;margin-top:14px}
.tx4 h3{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:600}.tx4 h3 svg{color:var(--blue)}
.tx4 small,.tx4 .muted{color:var(--muted)}.tx4 small{font-size:12px}
.tx4 :is(button,input,select){font:inherit;color:inherit}.tx4 button,.tx4 select,.tx4 input[type=text]{border:1px solid var(--line);background:var(--paper);border-radius:4px;padding:6px 10px;max-width:100%;min-width:0}
.tx4 button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px}
.tx4 button:hover:enabled{border-color:var(--blue);color:var(--blue)}.tx4 button:disabled{opacity:.42;cursor:default}
.tx4 button.primary,.tx4 button.primary:hover:enabled{color:white;background:#0052d9;border-color:#0052d9}.tx4.meeting button.primary{background:#1765db;border-color:#1765db}
.tx4 button[aria-pressed=true]{color:var(--blue);background:var(--tint);border-color:var(--blue)}.tx4 button.icon{width:36px;padding:5px}
.tx4 :focus-visible{outline:2px solid var(--blue);outline-offset:2px}.tx4 input{accent-color:var(--blue)}
.tx4 .item{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.tx4 .grow{flex:1;min-width:0;overflow-wrap:anywhere}
.tx4 .tile{display:grid;place-items:center;width:36px;height:36px;flex:none;border-radius:8px;background:var(--tint);color:var(--blue)}
.tx4 .tabs{display:flex;gap:4px;margin-bottom:10px;border-bottom:1px solid var(--line)}
.tx4 .tabs button{border:0;border-radius:0;border-bottom:2px solid transparent;background:none}
.tx4 .tabs button[aria-pressed=true]{border-color:var(--blue)}
.tx4 .inset{background:var(--soft);border-radius:6px;padding:12px}.tx4 .stack{display:grid;gap:10px}.tx4 .end{text-align:end}
@media(pointer:coarse){.tx4 button{min-height:44px}}
`

function Panel({ title, icon, aside, meeting, children }: {
  title: string; icon: ReactNode; aside?: ReactNode; meeting?: boolean; children: ReactNode
}) {
  return <section className={'tx4 w-full' + (meeting ? ' meeting' : '')} aria-label={title} lang="zh-CN">
    <style>{panelCss}</style><header><h3>{icon}{title}</h3>{aside}</header>{children}
  </section>
}

// Tencent Meeting · participant-selected breakout rooms (support/topic/1600).
const rooms = [
  { name: '体验设计', members: ['林夕', '许言'] },
  { name: '用户研究', members: ['周岚'] },
  { name: '产品策略', members: ['王越', '顾然'] },
]

export function BreakoutRooms() {
  const [current, setCurrent] = useState<number | null>(null)
  const [expanded, setExpanded] = useState<number | null>(0)
  return <Panel meeting title="分组讨论" icon={<Users size={20}/>} aside={<small>参会者自选分组</small>}>
    {rooms.map((room, i) => <div key={room.name} style={{borderBottom:'1px solid var(--line)',padding:'8px 0'}}>
      <div className="spread">
        <button aria-expanded={expanded === i} onClick={() => setExpanded(expanded === i ? null : i)}
          style={{border:0,paddingInline:0}}>{expanded === i ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}
          {room.name}<small>{room.members.length + Number(current === i)} 人</small></button>
        {current === i ? <small style={{color:'var(--blue)'}}><Check size={14}/> 已加入</small> :
          <button aria-label={'加入' + room.name} onClick={() => { setCurrent(i); setExpanded(i) }}>加入</button>}
      </div>
      {expanded === i && <p className="muted" style={{padding:'4px 0 6px 23px'}}>{[...room.members, ...(current === i ? ['我'] : [])].join('、')}</p>}
    </div>)}
    <div className="actions"><span role="status" className="grow">{current === null ? '主会场' : rooms[current].name + '讨论组'}</span>
      {current !== null && <button onClick={() => setCurrent(null)}><LogOut size={15}/>返回主会场</button>}</div>
  </Panel>
}

// Tencent Meeting · host starts, ends and publishes a poll (support/topic/382).
const pollChoices = ['工作日上午', '工作日下午', '周五傍晚']
export function MeetingPoll() {
  const [stage, setStage] = useState<'draft'|'open'|'ended'|'published'>('draft')
  const [choice, setChoice] = useState<number | null>(null)
  const [ballot, setBallot] = useState<number | null>(null)
  const group = useId()
  const total = 5 + Number(ballot !== null)
  return <Panel meeting title="会议投票" icon={<Vote size={20}/>} aside={<small>{({draft:'待发起',open:'投票中',ended:'已结束',published:'结果已公布'})[stage]}</small>}>
    <h3 style={{fontSize:16}}>下次评审安排在哪个时段？</h3>
    <small>单选 · 匿名投票</small>
    <div className="stack" style={{marginTop:12}}>
      {pollChoices.map((text, i) => {
        if (stage === 'published' || stage === 'ended') {
          const count = [3, 2, 0][i] + Number(ballot === i)
          return <div key={text}><div className="spread"><span>{text}</span><small>{count} 票 · {Math.round(100 * count / total)}%</small></div>
            <div style={{background:'var(--soft)',height:6,borderRadius:3}}><div style={{background:'var(--blue)',width:100*count/total+'%',height:'100%',borderRadius:3}}/></div></div>
        }
        return <label className="inset row" key={text}><input type="radio" name={group} disabled={stage !== 'open' || ballot !== null}
          checked={choice === i} onChange={() => setChoice(i)}/>{text}</label>
      })}
    </div>
    <div className="actions">
      {stage === 'draft' && <button className="primary" onClick={() => setStage('open')}>发起投票</button>}
      {stage === 'open' && <><button onClick={() => setStage('ended')}>结束投票</button><button className="primary" disabled={choice === null || ballot !== null}
        onClick={() => setBallot(choice)}>{ballot !== null ? '已提交' : '提交选票'}</button></>}
      {stage === 'ended' && <><small className="grow">仅主持人可见</small><button className="primary" onClick={() => setStage('published')}>公布结果</button></>}
      {stage === 'published' && <><small className="grow">{total} 人已投票</small><button onClick={() => { setStage('draft'); setChoice(null); setBallot(null) }}>重新发起</button></>}
    </div>
  </Panel>
}

// Tencent Meeting · private count-up timer during screen sharing (support/topic/1588).
export function SpeakerTimer() {
  const [since, setSince] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [now, setNow] = useState(0)
  const [reminder, setReminder] = useState(false)
  useEffect(() => {
    if (since === null) return
    const tick = window.setInterval(() => setNow(performance.now()), 150)
    return () => clearInterval(tick)
  }, [since])
  const seconds = Math.floor((elapsed + (since === null ? 0 : now - since)) / 1000)
  const digits = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
  function toggle() {
    const time = performance.now()
    if (since === null) { setNow(time); setSince(time) }
    else { setElapsed(elapsed + time - since); setSince(null) }
  }
  return <Panel meeting title="计时器" icon={<Timer size={20}/>} aside={<small>仅自己可见</small>}>
    <div className="inset"><div className="row"><MonitorUp size={16}/><small>林夕正在共享屏幕</small></div>
      <div style={{textAlign:'center',font:'500 clamp(32px,11cqi,58px)/1.6 ui-monospace,monospace',letterSpacing:'.02em'}} role="timer">{digits}</div>
      <div className="row" style={{justifyContent:'center'}}><button className="icon" aria-label="重置计时" title="重置计时" onClick={() => {setElapsed(0);setSince(null);setReminder(false)}}><RotateCcw size={16}/></button>
        <button className="primary" onClick={toggle}>{since === null ? <Play size={15}/> : <Pause size={15}/>}
          {since !== null ? '暂停' : elapsed ? '继续' : '开始'}</button></div>
    </div>
    <div className="actions">{reminder && <small role="status">已私密提醒林夕</small>}
      <button onClick={() => setReminder(true)}><Bell size={15}/>提醒共享者注意时间</button></div>
  </Panel>
}

// Tencent Meeting · annotation tools on a shared board (support/topic/1631).
type Mark = { tool: 'pen'|'rect'; points: [number, number][]; color: string }
function BoardMark({ mark }: { mark: Mark }) {
  const first = mark.points[0], last = mark.points[mark.points.length - 1]
  if (mark.tool === 'rect') return <rect x={Math.min(first[0],last[0])} y={Math.min(first[1],last[1])}
    width={Math.max(1,Math.abs(last[0]-first[0]))} height={Math.max(1,Math.abs(last[1]-first[1]))} rx="3" fill="none" stroke={mark.color} strokeWidth="3"/>
  if (mark.points.length === 1) return <circle cx={first[0]} cy={first[1]} r="2" fill={mark.color}/>
  return <polyline points={mark.points.map(p => p.join(',')).join(' ')} strokeWidth="3.5" stroke={mark.color} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
}
export function MeetingWhiteboard() {
  const [marks, setMarks] = useState<Mark[]>([
    { tool:'pen', points:[[28,57],[57,54],[86,56],[114,52]], color:'#4585ed' },
  ])
  const [undone, setUndone] = useState<Mark[]>([])
  const [tool, setTool] = useState<Mark['tool']>('pen')
  const [color, setColor] = useState('#4585ed')
  const [draft, setDraft] = useState<Mark | null>(null)
  const pointer = useRef<number | null>(null)
  const point = (e: PointerEvent<SVGSVGElement>): [number, number] => {
    const rect = e.currentTarget.getBoundingClientRect()
    return [Math.round(320 * (e.clientX-rect.left)/rect.width), Math.round(142 * (e.clientY-rect.top)/rect.height)]
  }
  function finish(e: PointerEvent<SVGSVGElement>) {
    if (pointer.current !== e.pointerId || !draft) return
    const end = point(e), last = draft.points[draft.points.length - 1]
    setMarks([...marks, end[0] === last[0] && end[1] === last[1] ? draft : {...draft,points:[...draft.points,end]}])
    setUndone([]); setDraft(null); pointer.current = null
  }
  return <Panel meeting title="共享白板" icon={<Pencil size={19}/>} aside={<small>互动批注</small>}>
    <svg viewBox="0 0 320 142" preserveAspectRatio="none" role="img" aria-label="在方案草图上拖动以批注" style={{display:'block',width:'100%',height:'clamp(140px,40cqi,210px)',background:'var(--soft)',borderRadius:6,touchAction:'none',cursor:'crosshair'}}
      onPointerDown={e => {
        if (pointer.current !== null || e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId); pointer.current = e.pointerId
        setDraft({tool,color,points:[point(e)]})
      }} onPointerMove={e => { if (pointer.current === e.pointerId) { const next = point(e); setDraft(prev => prev && {...prev,points:[...prev.points,next]}) } }}
      onPointerUp={finish} onLostPointerCapture={() => {pointer.current=null;setDraft(null)}}>
      <text x="26" y="46" fontSize="20" fontWeight="600" fill="var(--fg)">方案草图</text>
      <g fill="var(--paper)" stroke="var(--line)"><rect x="26" y="83" width="83" height="32" rx="5"/><rect x="190" y="83" width="94" height="32" rx="5"/></g>
      <path d="M116 99 H180 m-6 -5 6 5 -6 5" fill="none" stroke="var(--muted)"/>
      <g fill="var(--fg)" fontSize="13" textAnchor="middle"><text x="68" y="104">问题</text><text x="237" y="104">验证</text></g>
      {marks.map((mark,i) => <BoardMark key={i} mark={mark}/>)}{draft && <BoardMark mark={draft}/>}
    </svg>
    <div className="row" style={{marginTop:10}}>
      <button className="icon" title="画笔" aria-label="画笔" aria-pressed={tool==='pen'} onClick={() => setTool('pen')}><Pencil size={16}/></button>
      <button className="icon" title="矩形" aria-label="矩形" aria-pressed={tool==='rect'} onClick={() => setTool('rect')}><Square size={16}/></button>
      <select aria-label="笔迹颜色" value={color} onChange={e=>setColor(e.target.value)}><option value="#4585ed">蓝色</option><option value="#d85866">红色</option></select>
      <button className="icon" title="撤销" aria-label="撤销" disabled={!marks.length} onClick={() => {setUndone([...undone,marks[marks.length-1]]);setMarks(marks.slice(0,-1))}}><Undo2 size={16}/></button>
      <button className="icon" title="重做" aria-label="重做" disabled={!undone.length} onClick={() => {setMarks([...marks,undone[undone.length-1]]);setUndone(undone.slice(0,-1))}}><Redo2 size={16}/></button>
    </div>
  </Panel>
}

const attendees = ['林夕','许言','顾然']
export function WaitingRoom() {
  const [inside, setInside] = useState<string[]>([])
  const [waiting, setWaiting] = useState(true)
  const outside = attendees.filter(name => !inside.includes(name))
  const visible = waiting ? outside : ['周岚', ...inside]
  return <Panel meeting title="管理成员" icon={<DoorOpen size={20}/>} aside={<small>设计评审会</small>}>
    <div className="tabs"><button aria-pressed={!waiting} onClick={() => setWaiting(false)}>会中 ({inside.length+1})</button>
      <button aria-pressed={waiting} onClick={() => setWaiting(true)}>等候中 ({outside.length})</button></div>
    {visible.map(name => <div className="item" key={name}><span className="tile">{name[0]}</span><span className="grow">{name}</span>
      {name === '周岚' ? <small>主持人 · 我</small> :
        <button aria-label={(waiting?'准入':'移入等候室')+name} onClick={() => setInside(waiting ? [...inside,name] : inside.filter(n=>n!==name))}>{waiting?'准入':'移入等候室'}</button>}
    </div>)}
    {waiting && (outside.length ? <div className="actions"><button className="primary" onClick={() => setInside([...attendees])}>全部准入</button></div>
      : <p role="status" className="inset">当前无人等候</p>)}
  </Panel>
}

// TDesign Watermark · repeated and single text marks over a document.
export function DocumentWatermark() {
  const [text, setText] = useState('内部评审')
  const [repeat, setRepeat] = useState(true)
  const [angle, setAngle] = useState(-22)
  const pattern = useId().replace(/:/g,'')
  return <Panel title="文档水印" icon={<FileText size={20}/>}>
    <div className="inset" style={{position:'relative',overflow:'hidden',padding:'20px 16px',borderLeft:'3px solid var(--blue)'}}>
      <small>产品设计部 · Q2</small><h3 style={{marginBlock:'4px 12px'}}>体验研究简报</h3>
      <p>访谈覆盖三个工作场景。团队将在下一轮原型测试中验证搜索与协作流程。</p>
      <svg aria-label={'水印：'+text} style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'}} fill="var(--fg)" opacity=".19">
        <defs><pattern id={pattern} patternUnits="userSpaceOnUse" width="132" height="62">
          <text x="66" y="31" textAnchor="middle" transform={'rotate('+angle+' 66 31)'} fontSize="14">{text}</text>
        </pattern></defs>
        {repeat ? <rect width="100%" height="100%" fill={'url(#'+pattern+')'}/> :
          <svg x="50%" y="50%" overflow="visible"><text textAnchor="middle" transform={'rotate('+angle+')'} fontSize="20">{text}</text></svg>}
      </svg>
    </div>
    <div className="stack" style={{marginTop:14}}><label className="spread">水印文字<input type="text" maxLength={12} style={{width:'min(64%,15em)'}} value={text} onChange={e=>setText(e.target.value)}/></label>
      <label className="spread">旋转角度 <span className="row"><input type="range" min="-45" max="45" value={angle} onChange={e=>setAngle(+e.target.value)}/>
        <output style={{minWidth:'3em',textAlign:'end'}}>{angle}°</output></span></label>
      <label className="spread">平铺水印<input type="checkbox" checked={repeat} onChange={e=>setRepeat(e.target.checked)}/></label>
    </div>
  </Panel>
}

// TDesign EnhancedTable · inline-editable leaves in a tree table.
const workGroups = [
  { name:'设计', tasks:['交互原型','视觉规范'] },
  { name:'开发', tasks:['客户端','服务端'] },
]
export function EffortTreeTable() {
  const [hours, setHours] = useState<Record<string,number>>({'交互原型':16,'视觉规范':8,'客户端':24,'服务端':32})
  const [expanded, setExpanded] = useState(['设计'])
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const valid = /^\d{1,3}$/.test(draft)
  function save() {
    if (valid && editing) { setHours({...hours,[editing]:Number(draft)});setEditing(null) }
  }
  return <Panel title="项目工时" icon={<Layers size={19}/>} aside={<small>小时</small>}>
    <style>{`.tx4 .effort{border-collapse:collapse;width:100%}.tx4 .effort :is(td,th){padding:7px 9px;border-bottom:1px solid var(--line)}.tx4 .effort th{background:var(--soft);font-weight:500;color:var(--muted)}.tx4 .effort td:first-child{width:52%}.tx4 .effort button{padding:3px 6px}.tx4 .effort .branch{border:0;background:none;padding-inline:0}.tx4 .effort input{width:4em;background:var(--paper);border:1px solid var(--blue);border-radius:3px;padding:4px}`}</style>
    <table className="effort"><thead><tr><th scope="col" style={{textAlign:'start'}}>工作项</th><th scope="col" className="end">预估工时</th></tr></thead><tbody>
      {workGroups.map(({name,tasks}) => {
        const open = expanded.includes(name)
        return <Fragment key={name}><tr><td><button className="branch" aria-expanded={open} onClick={()=>{
          setExpanded(open ? expanded.filter(n=>n!==name) : [...expanded,name])
          if (open && editing && tasks.includes(editing)) setEditing(null)
        }}>{open?<ChevronDown size={14}/>:<ChevronRight size={14}/>} {open?<FolderOpen size={16}/>:<Folder size={16}/>} {name}</button></td>
          <td className="end">{tasks.reduce((sum,t)=>sum+hours[t],0)}</td></tr>
          {open && tasks.map(task=><tr key={task}><td style={{paddingInlineStart:32}}>{task}</td><td className="end">
            {editing===task ? <div className="row" style={{justifyContent:'end',gap:4}}><input autoFocus type="text" inputMode="numeric" aria-label={task+'工时'} value={draft} maxLength={3}
              onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')save();if(e.key==='Escape')setEditing(null)}}/>
              <button disabled={!valid} aria-label="保存工时" onClick={save}><Check size={14}/></button></div> :
              <button className="branch" aria-label={'编辑'+task+'工时'} onClick={()=>{setEditing(task);setDraft(String(hours[task]))}}>{hours[task]} <Pencil size={12}/></button>}
          </td></tr>)}</Fragment>
      })}
    </tbody><tfoot><tr><td>合计</td><td className="end"><strong>{Object.values(hours).reduce((a,b)=>a+b,0)}</strong></td></tr></tfoot></table>
  </Panel>
}

const reportSteps = [
  {name:'回收情况',help:'已回收份数包含有效和待核验问卷。'},
  {name:'有效率',help:'通过核验的问卷占全部回收问卷的比例。'},
  {name:'样本来源',help:'按受访者进入问卷的渠道汇总。'},
]
export function ReportGuide() {
  const [step,setStep] = useState<number | null>(0)
  const launch = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  function close() { setStep(null);launch.current?.focus() }
  function move(index: number) {
    if (index===reportSteps.length) { close();return }
    setStep(index)
    requestAnimationFrame(()=>next.current?.focus({preventScroll:true}))
  }
  const results = [<strong>128 份</strong>,<strong>93.8%</strong>,<span>邀请链接 96 · 二维码 32</span>]
  return <Panel title="问卷分析" icon={<ClipboardList size={20}/>} aside={<button ref={launch} onClick={()=>move(0)}><CircleHelp size={15}/>报表导览</button>}>
    <div className="stack" onKeyDown={e=>{if(e.key==='Escape' && step!==null)close()}}>
      {reportSteps.map(({name,help},i)=><div key={name}>
        <div className="inset spread" style={{position:'relative',outline:step===i?'2px solid var(--blue)':undefined,opacity:step!==null && step!==i ? .65 : 1}}>
          <span>{name}</span>{results[i]}
        </div>
        {step===i && <div role="group" aria-label={name+'导览'} style={{background:'var(--paper)',border:'1px solid var(--line)',borderRadius:5,padding:12,marginTop:8,boxShadow:'0 4px 14px #0001'}}>
          <p>{help}</p><div className="actions" style={{gap:5}}><small className="grow">{i+1} / {reportSteps.length}</small>
            <button onClick={close}>跳过</button>{i>0 && <button onClick={()=>move(i-1)}>上一步</button>}
            <button className="primary" ref={next} onClick={()=>move(i+1)}>{i===2?'完成':'下一步'}</button></div>
        </div>}
      </div>)}
    </div>
  </Panel>
}

// TDesign Mobile Calendar · range endpoints can lie in separate months.
const travelMonth = 1 // February 2027 is the first bookable month in this sample.
const dayMs = 86400000
const dateKey = (month:number,day:number) => Date.UTC(2027,month,day)/dayMs
const shortDay = (day:number) => {const d=new Date(day*dayMs);return (d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日'}
export function TravelRange() {
  const [month,setMonth] = useState(travelMonth)
  const [start,setStart] = useState(dateKey(travelMonth,23))
  const [end,setEnd] = useState<number | null>(dateKey(travelMonth,26))
  const [confirmed,setConfirmed] = useState(false)
  const length = new Date(Date.UTC(2027,month+1,0)).getUTCDate()
  const offset = new Date(Date.UTC(2027,month,1)).getUTCDay()
  function select(day:number) {
    if (end!==null || day<=start) {setStart(day);setEnd(null)}
    else setEnd(day)
  }
  return <Panel title="出差日期" icon={<CalendarDays size={20}/>} aside={<small>2027 年</small>}>
    {confirmed && end!==null ? <div className="inset spread"><span>{shortDay(start)} — {shortDay(end)}<br/><small>共 {end-start+1} 天</small></span>
      <button onClick={()=>setConfirmed(false)}>更改日期</button></div> : <>
      <div className="spread"><button className="icon" aria-label="上个月" disabled={month===travelMonth} onClick={()=>setMonth(month-1)}><ChevronLeft size={16}/></button>
        <strong>{month+1} 月</strong><button className="icon" aria-label="下个月" disabled={month===travelMonth+2} onClick={()=>setMonth(month+1)}><ChevronRight size={16}/></button></div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,minmax(0,1fr))',rowGap:4,textAlign:'center',marginBlock:12}}>
        {Array.from('日一二三四五六').map(d=><small key={d}>{d}</small>)}
        {Array.from({length:offset},(_,i)=><span key={'blank'+i}/>)}
        {Array.from({length},(_,i)=>{
          const d=dateKey(month,i+1), endpoint=d===start||d===end, within=end!==null && d>start && d<end
          return <button key={d} aria-label={shortDay(d)} aria-pressed={endpoint||within} onClick={()=>select(d)}
            style={{display:'flex',flexDirection:'column',gap:0,padding:'2px 0',minHeight:39,border:0,borderRadius:endpoint?4:0,
              background:endpoint?'#0052d9':within?'var(--tint)':'transparent',color:endpoint?'white':within?'var(--blue)':'var(--fg)'}}>
            {i+1}{endpoint&&<span style={{fontSize:9,lineHeight:1}}>{d===start?'开始':'结束'}</span>}</button>
        })}
      </div><div className="spread"><small role="status">{shortDay(start)} — {end===null?'选择结束日期':shortDay(end)}</small>
        <button className="primary" disabled={end===null} onClick={()=>setConfirmed(true)}>确定{end!==null?' · '+(end-start+1)+' 天':''}</button></div>
    </>}
  </Panel>
}

// TDesign Mobile PullDownRefresh · pull, release, loading and refreshed states.
const releases = [
  ['09:12','线框稿归档','体验设计'],['10:25','访谈纪要更新','用户研究'],['11:08','图标库同步','视觉规范'],
  ['13:40','交互原型更新','体验设计'],['14:26','组件验收完成','组件库'],['16:05','移动端规范发布','设计系统'],
]
export function RefreshFeed() {
  const [count,setCount] = useState(3)
  const [distance,setDistance] = useState(0)
  const [busy,setBusy] = useState(false)
  const [message,setMessage] = useState('')
  const drag = useRef<{y:number;id:number} | null>(null)
  const timeout = useRef<number | undefined>(undefined)
  useEffect(()=>()=>clearTimeout(timeout.current),[])
  function refresh() {
    if (timeout.current!==undefined) return
    setBusy(true);setDistance(0)
    timeout.current=window.setTimeout(()=>{
      setMessage(count<releases.length?'已更新 1 条动态':'已是最新')
      setCount(Math.min(releases.length,count+1));setBusy(false);timeout.current=undefined
    },450)
  }
  function distanceFrom(y:number) {return drag.current ? Math.min(70,Math.max(0,(y-drag.current.y)*.6)) : 0}
  return <Panel title="项目动态" icon={<ClipboardList size={20}/>} aside={<button className="icon" title="刷新动态" aria-label="刷新动态" disabled={busy} onClick={refresh}><RefreshCw size={16}/></button>}>
    <div aria-busy={busy} style={{touchAction:'pan-x',userSelect:'none'}} onPointerDown={e=>{
      if(busy || e.button!==0 || drag.current)return
      drag.current={y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)
    }} onPointerMove={e=>{if(drag.current?.id===e.pointerId)setDistance(distanceFrom(e.clientY))}}
      onPointerUp={e=>{if(drag.current?.id!==e.pointerId)return
        if(distanceFrom(e.clientY)>=44)refresh()
        drag.current=null;setDistance(0)
      }} onLostPointerCapture={()=>{drag.current=null;setDistance(0)}}>
      <div role="status" className="row muted" style={{justifyContent:'center',height:busy?44:Math.max(distance,26),fontSize:12}}>
        <ArrowDown size={14} style={{transform:distance>=44?'rotate(180deg)':undefined}}/>{busy?'正在刷新…':distance>=44?'释放刷新':distance>0?'下拉刷新':message||'下拉刷新'}
      </div>
      {releases.slice(count-3,count).reverse().map(([time,title,group])=><div key={time} className="item"><span className="tile"><FileText size={17}/></span>
        <div className="grow"><strong>{title}</strong><br/><small>{group}</small></div><small>{time}</small></div>)}
    </div>
  </Panel>
}
