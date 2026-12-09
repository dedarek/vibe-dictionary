import { useId, useState } from 'react'
import {
  Bell, BellOff, Check, ChevronRight, CircleDot, Coffee, MoreHorizontal, Pin, Search,
  Users,
} from 'lucide-react'
import { createStudy, IconButton, Tag, Toggle, LocalSheet } from './Study'

const TencentStudy = createStudy('tencent', `
.bt-study[data-family="tencent"] {
  --font: "Tencent Sans", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  --surface: light-dark(#fff, #242424);
  --soft: light-dark(#f3f3f3, #303030); --ink: light-dark(#181818, #f3f3f3);
  --muted: light-dark(#5e5e5e, #bcbcbc); --line: light-dark(#dcdcdc, #505050);
  --accent: light-dark(#0052d9, #4582e6); --on-accent: light-dark(#fff, #10131a);
  --selected: light-dark(#ecf2fe, #253858); --selected-ink: light-dark(#003cab, #c4d9ff);
  --good: light-dark(#008858, #56d6a4); --radius: 6px; --control: 3px;
}

.bt-tdesign .bt-table th { background: var(--soft); }
.bt-tdesign .bt-table th, .bt-tdesign .bt-table td { padding: 9px 8px; }
.bt-tdesign .bt-tag { border: 0; background: var(--selected); color: var(--selected-ink); }
.bt-tdesign .bt-tag.bt-good { color: var(--good); background: color-mix(in srgb, var(--good) 10%, var(--surface)); }
.bt-tdesign .bt-tag.bt-warning { color: var(--warning); background: color-mix(in srgb, var(--warning) 10%, var(--surface)); }
.bt-tdesign .bt-button { font-weight: 500; }
.bt-steps { display: grid; gap: 8px; }
.bt-step { display: grid; grid-template-columns: 25px minmax(0, 1fr); align-items: start; gap: 8px; position: relative; }
.bt-step:not(:last-child)::before { content: ''; position: absolute; inset: 24px auto -8px 11px; width: 1px; background: var(--line); }
.bt-step[data-state="done"]::before { background: var(--accent); }
.bt-marker { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); }
.bt-step[data-state="current"] .bt-marker { color: var(--on-accent); background: var(--accent); border-color: var(--accent); }
.bt-step[data-state="done"] .bt-marker { color: var(--accent); background: var(--selected); border-color: transparent; }
.bt-step > div { min-width: 0; }
.bt-step .bt-button { width: 100%; justify-content: space-between; min-height: 26px; padding: 3px 5px; }
.bt-step[data-state="current"] .bt-button > span:first-child { color: var(--accent); font-weight: 650; }
.bt-step .bt-button .bt-muted { font-size: 12px; }
.bt-step p { padding-inline: 5px; font-size: 13px; }

.bt-monitor-value { font-size: 27px; line-height: 1; letter-spacing: -.045em; }
.bt-spark { display: block; width: 100%; height: 78px; color: var(--accent); border-block-end: 1px solid var(--line); background: repeating-linear-gradient(0deg, transparent 0 calc(33.33% - 1px), var(--line) calc(33.33% - 1px) 33.33%); }
`)

const WeChatStudy = createStudy('wechat', `
.bt-study[data-family="wechat"] {
  --font: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  --surface: light-dark(#fff, #191919);
  --soft: light-dark(#f7f7f7, #242424); --ink: light-dark(#191919, #ededed);
  --muted: light-dark(#666, #aaa); --line: light-dark(#dedede, #383838);
  --accent: #07c160; --on-accent: #082617;
  --selected: light-dark(#e6f8ef, #173729); --selected-ink: light-dark(#006b34, #75e0a6);
  --radius: 8px; --control: 8px;
}

.bt-sheet-stage { isolation: isolate; position: relative; display: grid; padding: 0; overflow: hidden; background: var(--soft); }
.bt-sheet-stage > * { grid-area: 1 / 1; min-width: 0; }
.bt-sheet {
  z-index: 1; align-self: end; margin-top: 52px;
  background: var(--surface); border-radius: 16px 16px 0 0; box-shadow: 0 -4px 20px #0002;
  animation: bt-sheet-in 180ms ease-out;
}
.bt-sheet h3 { padding: 13px 16px; text-align: center; color: var(--muted); font-weight: 500; }
.bt-scrim { position: absolute; inset: 0; border: 0; background: #0006; cursor: pointer; }
@keyframes bt-sheet-in { from { transform: translateY(20px); opacity: .4; } }
.bt-sheet .bt-cell { background: var(--surface); border-block-start: 1px solid var(--line); text-align: center; }
.bt-sheet .bt-cell:hover { background: var(--soft); }
.bt-sheet .bt-cell:last-child { border-block-start: 6px solid var(--soft); }

.bt-weui-cells { background: var(--surface); }
.bt-weui-cells .bt-cell, .bt-sheet .bt-cell { min-height: 51px; padding-inline: 15px; }
.bt-weui-cells .bt-avatar { border-radius: 7px; background: #07c160; color: #062d18; }
.bt-weui-action { color: var(--selected-ink); }
.bt-mini-header { min-height: 50px; padding: 7px 10px; gap: 5px; background: var(--surface); }
.bt-mini-service { width: calc(100% - 16px); padding: 13px 12px; margin: 6px 8px 8px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); text-align: start; }
.bt-mini-service .bt-avatar { border-radius: 9px; }
.bt-pickup { border: 0; padding: 0 13px 13px; }
.bt-pickup .bt-button[aria-pressed="true"] { color: var(--selected-ink); }
.bt-pickup .bt-primary { font-weight: 700; }
.bt-capsule { gap: 0; border: 1px solid var(--line); border-radius: 999px; padding: 1px 3px; }
.bt-capsule .bt-button { border-radius: 999px; min-height: 30px; width: 31px; }
.bt-capsule > span { width: 1px; height: 16px; background: var(--line); }
.bt-sheet::before { content: ''; display: block; width: 28px; height: 3px; margin: 6px auto 0; border-radius: 99px; background: var(--line); }
`)

const tencentTasks = [
  { name: '控制台视觉检查', owner: '陈宁', status: '进行中' },
  { name: '监控告警配置', owner: '顾晨', status: '已完成' },
  { name: '权限变更复核', owner: '周宁', status: '待处理' },
]

export function TencentTDesignToolbar() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [filter, setFilter] = useState({ name: '', status: '' })
  const visible = tencentTasks.filter(item => item.name.includes(filter.name) && (!filter.status || item.status === filter.status))

  return (
    <TencentStudy>
      <section className="bt-panel bt-stack bt-tdesign">
        <h2>任务列表</h2>
        <form className="bt-row bt-toolbar" onSubmit={event => { event.preventDefault(); setFilter({ name: name.trim(), status }) }}>
          <input type="search" className="bt-field" aria-label="任务名称" placeholder="任务名称" value={name} onChange={event => setName(event.target.value)} />
          <select className="bt-select" aria-label="任务状态" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">全部状态</option><option>进行中</option><option>已完成</option><option>待处理</option>
          </select>
          <button type="submit" className="bt-button bt-primary"><Search size={15} />查询</button>
          <button type="button" className="bt-button" onClick={() => { setName(''); setStatus(''); setFilter({ name: '', status: '' }) }}>重置</button>
        </form>
        <div className="bt-table-wrap">
          <table className="bt-table">
            <thead><tr><th scope="col">任务</th><th scope="col">负责人</th><th scope="col">状态</th></tr></thead>
            <tbody>
              {visible.map(item => (
                <tr key={item.name}><td>{item.name}</td><td>{item.owner}</td><td><Tag tone={item.status === '已完成' ? 'good' : item.status === '待处理' ? 'warning' : undefined}><span className="bt-dot" />{item.status}</Tag></td></tr>
              ))}
              {!visible.length && <tr><td colSpan={3}>没有匹配的任务</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </TencentStudy>
  )
}

const approvalSteps = [
  { title: '提交申请', detail: '陈宁 · 申请访问报表工作区' },
  { title: '部门审批', detail: '数据产品部 · 确认访问范围' },
  { title: '安全复核', detail: '安全团队 · 复核权限与到期时间' },
  { title: '完成', detail: '审批通过后，申请人可访问报表工作区。' },
]

export function TencentApprovalStepper() {
  const [current, setCurrent] = useState(1)
  const [open, setOpen] = useState<number | null>(1)

  return (
    <TencentStudy>
      <section className="bt-panel bt-stack bt-tdesign">
        <h2>访问申请</h2>
        <ol className="bt-steps">
          {approvalSteps.map((step, index) => {
            const state = index < current ? 'done' : index === current ? 'current' : 'pending'
            const label = state === 'done' ? '已完成' : state === 'current' ? '进行中' : '待处理'
            return (
              <li className="bt-step" key={step.title} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                <span className="bt-marker" aria-hidden="true">{state === 'done' ? <Check size={14} /> : index + 1}</span>
                <div>
                  <button type="button" className="bt-button bt-quiet" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
                    <span>{step.title}</span><span className="bt-muted">{label}</span>
                  </button>
                  {open === index && <p className="bt-muted">{step.detail}</p>}
                </div>
              </li>
            )
          })}
        </ol>
        <div>
          {current === approvalSteps.length
            ? <button type="button" className="bt-button" onClick={() => { setCurrent(1); setOpen(1) }}>重置审批</button>
            : <button type="button" className="bt-button bt-primary" onClick={() => { setCurrent(current + 1); setOpen(Math.min(current + 1, approvalSteps.length - 1)) }}>通过当前步骤</button>}
        </div>
      </section>
    </TencentStudy>
  )
}

export function TencentWeUiActionSheet() {
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [muted, setMuted] = useState(false)
  const close = () => setOpen(false)

  return (
    <WeChatStudy>
      <LocalSheet title="会话操作" open={open} close={close} content={
        <div className="bt-list bt-weui-cells">
          <div className="bt-cell bt-row"><span className="bt-avatar"><Users size={16} /></span><h2>设计协作群</h2></div>
          <div className="bt-cell bt-row bt-between"><span className="bt-row"><Pin size={16} />置顶聊天</span><span className={pinned ? 'bt-weui-action' : 'bt-muted'}>{pinned ? '已开启' : '已关闭'}</span></div>
          <div className="bt-cell bt-row bt-between"><span className="bt-row">{muted ? <BellOff size={16} /> : <Bell size={16} />}消息免打扰</span><span className={muted ? 'bt-weui-action' : 'bt-muted'}>{muted ? '已开启' : '已关闭'}</span></div>
          <button type="button" className="bt-cell bt-row bt-between bt-weui-action" aria-haspopup="dialog" onClick={() => setOpen(true)}>会话操作<ChevronRight size={16} /></button>
        </div>
      }>
        <button type="button" className="bt-cell" onClick={() => { setPinned(!pinned); close() }}>{pinned ? '取消置顶聊天' : '置顶聊天'}</button>
        <button type="button" className="bt-cell" onClick={() => { setMuted(!muted); close() }}>{muted ? '关闭消息免打扰' : '开启消息免打扰'}</button>
        <button type="button" className="bt-cell" onClick={close}>取消</button>
      </LocalSheet>
    </WeChatStudy>
  )
}

const pickupTimes = ['11:30', '12:00', '12:30']

export function TencentWechatCapsule() {
  const [sheet, setSheet] = useState<'menu' | 'pickup' | null>(null)
  const [active, setActive] = useState(true)
  const [favorite, setFavorite] = useState(false)
  const [time, setTime] = useState('')
  const [booked, setBooked] = useState('')
  const close = () => setSheet(null)

  function openPickup() {
    setTime(booked || pickupTimes[0])
    setSheet('pickup')
  }

  return (
    <WeChatStudy>
      {active ? (
        <LocalSheet title={sheet === 'menu' ? '小程序菜单' : '预约取餐'} open={sheet !== null} close={close} content={
          <div>
            <div className="bt-mini-header bt-row bt-between">
              <h3>街角咖啡</h3>
              <div className="bt-capsule bt-row" role="group" aria-label="小程序控制">
                <IconButton label="小程序菜单" onClick={() => setSheet('menu')}><MoreHorizontal size={18} /></IconButton>
                <span aria-hidden="true" />
                <IconButton label="关闭小程序" onClick={() => setActive(false)}><CircleDot size={15} /></IconButton>
              </div>
            </div>
            <button type="button" className="bt-mini-service bt-row bt-between" aria-haspopup="dialog" onClick={openPickup}>
              <span className="bt-row"><span className="bt-avatar"><Coffee size={18} /></span>预约取餐</span>
              <span className="bt-row bt-muted">{booked}<ChevronRight size={16} /></span>
            </button>
            {favorite && <div className="bt-cell"><Tag tone="good">已添加到我的小程序</Tag></div>}
          </div>
        }>
          {sheet === 'menu' ? (
            <>
              <button type="button" className="bt-cell" onClick={() => { setFavorite(!favorite); close() }}>{favorite ? '从我的小程序移除' : '添加到我的小程序'}</button>
              <button type="button" className="bt-cell" onClick={openPickup}>预约取餐</button>
              <button type="button" className="bt-cell" onClick={close}>取消</button>
            </>
          ) : (
            <div className="bt-stack bt-pickup">
              <div className="bt-row" role="group" aria-label="取餐时间">
                {pickupTimes.map(item => <Toggle key={item} active={time === item} onClick={() => setTime(item)}>{item}</Toggle>)}
              </div>
              <button type="button" className="bt-button bt-primary" onClick={() => { setBooked(time); close() }}>确认取餐时间</button>
              <button type="button" className="bt-button bt-quiet" onClick={close}>取消</button>
            </div>
          )}
        </LocalSheet>
      ) : <div className="bt-panel"><button type="button" className="bt-button bt-primary" onClick={() => setActive(true)}>打开街角咖啡</button></div>}
    </WeChatStudy>
  )
}

const metrics = {
  CPU: { unit: '%', '1 小时': [29, 37, 28, 31, 53, 49, 58, 46, 43, 57, 54, 48], '24 小时': [58, 52, 67, 59, 41, 25, 28, 30, 43, 51, 47, 42] },
  QPS: { unit: ' req/s', '1 小时': [135, 148, 182, 177, 196, 256, 223, 238, 210, 242, 272, 260], '24 小时': [175, 181, 143, 157, 224, 256, 232, 212, 241, 289, 308, 266] },
}
const metricWindows = ['1 小时', '24 小时'] as const

export function TencentCloudMonitor() {
  const [metric, setMetric] = useState<keyof typeof metrics>('CPU')
  const [period, setPeriod] = useState<(typeof metricWindows)[number]>('1 小时')
  const chartFill = useId()
  const samples = metrics[metric][period]
  const current = samples[samples.length - 1]
  const ceiling = metric === 'CPU' ? 100 : 350
  const points = samples.map((value, index) => `${index * 240 / (samples.length - 1)},${70 - value * 65 / ceiling}`).join(' ')

  return (
    <TencentStudy>
      <section className="bt-panel bt-stack">
        <div className="bt-row bt-between"><h2>实例监控</h2><Tag tone="good"><span className="bt-dot" />运行正常</Tag></div>
        <div className="bt-row bt-between">
          <div className="bt-row" aria-label="监控指标" role="group">
            {(['CPU', 'QPS'] as const).map(item => <Toggle key={item} active={metric === item} onClick={() => setMetric(item)}>{item}</Toggle>)}
          </div>
          <select className="bt-select" aria-label="时间范围" value={period} onChange={event => setPeriod(event.target.value === '24 小时' ? '24 小时' : '1 小时')}>
            {metricWindows.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
        <strong className="bt-number bt-monitor-value" aria-live="polite">{current}{metrics[metric].unit}</strong>
        <svg className="bt-spark" viewBox="0 0 240 72" preserveAspectRatio="none" role="img" aria-label={`${metric} · ${period} · ${samples.join(', ')}`}>
          <defs><linearGradient id={chartFill} x1="0" x2="0" y1="0" y2="1"><stop stopColor="currentColor" stopOpacity=".22" /><stop offset="1" stopColor="currentColor" stopOpacity=".02" /></linearGradient></defs>
          <polygon points={`0,72 ${points} 240,72`} fill={`url(#${chartFill})`} />
          <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </section>
    </TencentStudy>
  )
}
