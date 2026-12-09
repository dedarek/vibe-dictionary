import { useState, type ReactNode } from 'react'
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
  Plus,
  X,
} from 'lucide-react'

const antStyles = `
.ant5-case {color-scheme:light;--ant-paper:light-dark(#fff,#141414);--ant-fill:light-dark(#fafafa,#1d1d1d);--ant-line:light-dark(#d9d9d9,#424242);--ant-ink:light-dark(#262626,#e8e8e8);--ant-muted:light-dark(#595959,#aaa);--ant-blue:light-dark(#1677ff,#3c89e8);--ant-link:light-dark(#0958d9,#69b1ff);--ant-tint:light-dark(#e6f4ff,#111d2c);box-sizing:border-box;container-type:inline-size;width:100%;min-width:0;padding:16px;border:1px solid var(--ant-line);border-radius:8px;background:var(--ant-paper);color:var(--ant-ink);font:14px/1.57 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif}
.dark .ant5-case,[data-theme=dark] .ant5-case {color-scheme:dark}
.ant5-case h3 {font-size:16px;font-weight:600;line-height:1.5;margin:0 0 14px}
.ant5-case button,.ant5-case input {font:inherit;color:inherit}
.ant5-case button {cursor:pointer}
.ant5-case button:disabled {opacity:.45;cursor:default}
.ant5-case :focus-visible {outline:2px solid var(--ant-blue);outline-offset:2px}
.ant5-case .an-button,.ant5-case .an-page {border:1px solid var(--ant-line);background:var(--ant-paper);border-radius:6px;padding:3px 10px;line-height:24px}
.ant5-case .an-button:hover:not(:disabled),.ant5-case .an-page:hover:not(:disabled) {border-color:var(--ant-blue);color:var(--ant-link)}
.ant5-case .an-primary {background:var(--ant-blue);border-color:var(--ant-blue);color:white}
.ant5-case .an-button.an-primary:hover {color:white;filter:brightness(.95)}
.ant5-case .an-transfer {display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:7px;align-items:center}
.ant5-case .an-list {min-width:0;align-self:stretch;border:1px solid var(--ant-line);border-radius:6px;overflow:hidden}
.ant5-case .an-list header {display:flex;align-items:center;gap:5px;background:var(--ant-fill);font-weight:550;border-bottom:1px solid var(--ant-line);padding:7px}
.ant5-case .an-list label {display:flex;align-items:center;gap:5px;padding:5px 7px;cursor:pointer}
.ant5-case .an-list label:hover {background:var(--ant-tint)}
.ant5-case input[type=checkbox] {accent-color:var(--ant-blue)}
.ant5-case .an-arrows {display:grid;gap:4px}
.ant5-case .an-arrows button:enabled {color:#fff;background:var(--ant-blue);border-color:var(--ant-blue)}
.ant5-case .an-arrows button {display:grid;place-items:center;padding:4px}
.ant5-case .an-steps {display:flex;margin:0 0 16px;padding:0;list-style:none;gap:4px}
.ant5-case .an-steps li {display:flex;flex:1;gap:5px;align-items:center;color:var(--ant-muted);font-size:13px}
.ant5-case .an-steps li:not(:last-child)::after {content:"";flex:1;border-top:1px solid var(--ant-line)}
.ant5-case .an-steps b {display:grid;place-items:center;width:24px;height:24px;border-radius:100%;background:var(--ant-fill);box-shadow:inset 0 0 0 1px var(--ant-line);font-weight:400}
.ant5-case .an-steps [aria-current=step] b {background:var(--ant-blue);color:white;box-shadow:none}
.ant5-case .an-steps [data-done=true] b {background:var(--ant-tint);color:var(--ant-link);box-shadow:none}
.ant5-case .an-row {display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.ant5-case .an-field {border:1px solid var(--ant-line);border-radius:6px;padding:4px 9px;background:var(--ant-paper);width:100%;min-width:0}
.ant5-case footer {display:flex;align-items:center;gap:8px;justify-content:flex-end;margin-top:14px}
.ant5-case .an-tree {display:flex;align-items:center;gap:6px;text-align:left;padding:4px 7px;width:100%;border-radius:4px}
.ant5-case .an-tree:hover {background:var(--ant-fill)}
.ant5-case .an-tree[aria-pressed=true] {background:var(--ant-tint);color:var(--ant-link)}
.ant5-case .an-tags {display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.ant5-case .an-tag {display:inline-flex;align-items:center;gap:4px;font-size:12px;border:1px solid var(--ant-line);background:var(--ant-fill);border-radius:4px;padding:2px 6px}
.ant5-case .an-tag button {display:inline-flex;padding:2px}
.ant5-case .an-tags .an-add {border-style:dashed;cursor:pointer;background:var(--ant-paper)}
.ant5-case .an-preview {background:var(--ant-fill);padding:9px 11px;border-radius:5px;margin-top:10px;overflow-wrap:anywhere}
.ant5-case table {width:100%;border-collapse:collapse;font-size:13px}
.ant5-case th,.ant5-case td {padding:7px 9px;text-align:left;border-bottom:1px solid var(--ant-line)}
.ant5-case th {background:var(--ant-fill);font-weight:600}
.ant5-case .an-page {display:inline-grid;place-items:center;min-width:28px;padding:0;border-color:transparent}
.ant5-case .an-page[aria-current=page] {border-color:var(--ant-blue);color:var(--ant-link)}
@container(max-width:270px){.ant5-case .an-transfer {grid-template-columns:1fr}.ant5-case .an-arrows {display:flex;justify-content:center}.ant5-case .an-arrows svg {transform:rotate(90deg)}}
`
function AntPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="ant5-case w-full" aria-label={title} lang="zh-CN">
      <style href="vibe-ant-design-5" precedence="default">
        {antStyles}
      </style>
      <h3>{title}</h3>
      {children}
    </section>
  )
}

const regions = ['杭州', '上海', '北京', '深圳']
export function AntTransfer() {
  const [target, setTarget] = useState(['上海'])
  const [checked, setChecked] = useState<string[]>([])
  function move(right: boolean) {
    const moving = checked.filter((name) => target.includes(name) !== right)
    setTarget(right ? [...target, ...moving] : target.filter((name) => !moving.includes(name)))
    setChecked(checked.filter((name) => !moving.includes(name)))
  }
  function list(right: boolean) {
    const names = regions.filter((name) => target.includes(name) === right)
    const selected = names.filter((name) => checked.includes(name)).length
    return (
      <div className="an-list">
        <header>
          <input
            type="checkbox"
            aria-label={right ? '全选已选区域' : '全选可选区域'}
            disabled={!names.length}
            checked={selected > 0 && selected === names.length}
            ref={(input) => {
              if (input) input.indeterminate = selected > 0 && selected < names.length
            }}
            onChange={(e) =>
              setChecked(
                e.target.checked
                  ? [...new Set([...checked, ...names])]
                  : checked.filter((name) => !names.includes(name)),
              )
            }
          />
          {right ? '已选' : '可选'} · {selected ? selected + '/' : ''}
          {names.length}
        </header>
        {names.map((name) => (
          <label key={name}>
            <input
              type="checkbox"
              checked={checked.includes(name)}
              onChange={(e) =>
                setChecked(e.target.checked ? [...checked, name] : checked.filter((item) => item !== name))
              }
            />
            {name}
          </label>
        ))}
      </div>
    )
  }
  return (
    <AntPanel title="部署区域">
      <div className="an-transfer">
        {list(false)}
        <div className="an-arrows">
          {[true, false].map((right) => (
            <button
              type="button"
              key={String(right)}
              className="an-button"
              aria-label={right ? '加入已选区域' : '移回可选区域'}
              disabled={!checked.some((name) => target.includes(name) !== right)}
              onClick={() => move(right)}
            >
              {right ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>
          ))}
        </div>
        {list(true)}
      </div>
    </AntPanel>
  )
}

export function AntSteps() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('工作台')
  return (
    <AntPanel title="创建项目">
      <ol className="an-steps">
        {['填写', '确认', '完成'].map((label, i) => (
          <li key={label} aria-current={i === step ? 'step' : undefined} data-done={i < step}>
            <b>{i < step ? <Check size={13} /> : i + 1}</b>
            {label}
          </li>
        ))}
      </ol>
      {step === 0 ? (
        <label>
          项目名称
          <input className="an-field" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
      ) : (
        <div className="an-preview">
          {step === 1 ? '项目名称' : '已创建'} · <strong>{name.trim()}</strong>
        </div>
      )}
      <footer>
        {step === 1 && (
          <button type="button" className="an-button" onClick={() => setStep(0)}>
            上一步
          </button>
        )}
        <button
          type="button"
          className="an-button an-primary"
          disabled={!name.trim()}
          onClick={() => {
            if (step === 2) setName('')
            setStep((step + 1) % 3)
          }}
        >
          {['下一步', '创建', '新建项目'][step]}
        </button>
      </footer>
    </AntPanel>
  )
}

const documents = [
  { name: '设计规范', files: ['颜色.md', '间距.md'] },
  { name: '产品文档', files: ['发布计划.md', '更新记录.md'] },
]
export function AntDirectory() {
  const [expanded, setExpanded] = useState(['设计规范'])
  const [selected, setSelected] = useState('设计规范 / 颜色.md')
  return (
    <AntPanel title="文档目录">
      {documents.map(({ name, files }) => {
        const open = expanded.includes(name)
        return (
          <div key={name}>
            <button
              type="button"
              className="an-tree"
              aria-expanded={open}
              onClick={() => setExpanded(open ? expanded.filter((n) => n !== name) : [...expanded, name])}
            >
              {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}{' '}
              {open ? <FolderOpen size={16} /> : <Folder size={16} />} {name}
            </button>
            {open &&
              files.map((file) => (
                <button
                  type="button"
                  className="an-tree"
                  key={file}
                  style={{ paddingInlineStart: 36 }}
                  aria-pressed={selected === name + ' / ' + file}
                  onClick={() => setSelected(name + ' / ' + file)}
                >
                  <FileText size={14} />
                  {file}
                </button>
              ))}
          </div>
        )
      })}
      <div className="an-preview">
        <output>{selected}</output>
      </div>
    </AntPanel>
  )
}

export function AntEditableTags() {
  const [tags, setTags] = useState(['设计', '组件库', '前端'])
  const [draft, setDraft] = useState<string | null>(null)
  const valid = !!draft?.trim() && !tags.includes(draft.trim())
  return (
    <AntPanel title="项目标签">
      <div className="an-tags">
        {tags.map((tag) => (
          <span className="an-tag" key={tag}>
            {tag}
            <button
              type="button"
              aria-label={'移除' + tag}
              onClick={() => setTags(tags.filter((item) => item !== tag))}
            >
              <X size={12} />
            </button>
          </span>
        ))}
        {draft === null ? (
          <button type="button" className="an-tag an-add" onClick={() => setDraft('')}>
            <Plus size={12} />
            新标签
          </button>
        ) : (
          <form
            className="an-row"
            onSubmit={(e) => {
              e.preventDefault()
              if (valid && draft !== null) {
                setTags([...tags, draft.trim()])
                setDraft(null)
              }
            }}
          >
            <input
              autoFocus
              className="an-field"
              style={{ width: 90 }}
              aria-label="标签名称"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.stopPropagation()
                  setDraft(null)
                }
              }}
            />
            <button className="an-tag" disabled={!valid}>
              添加
            </button>
            <button type="button" className="an-tag" onClick={() => setDraft(null)}>
              取消
            </button>
          </form>
        )}
      </div>
    </AntPanel>
  )
}

const deliveries = [
  ['杭州', '已送达'],
  ['上海', '运输中'],
  ['深圳', '待揽收'],
  ['苏州', '已送达'],
  ['北京', '运输中'],
  ['成都', '已送达'],
]
export function AntPagination() {
  const [page, setPage] = useState(1)
  const size = 2
  const pages = Math.ceil(deliveries.length / size)
  const start = (page - 1) * size
  return (
    <AntPanel title="发运记录">
      <table>
        <thead>
          <tr>
            <th>单号</th>
            <th>目的地</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {deliveries.slice(start, start + size).map(([city, status], i) => (
            <tr key={city}>
              <td>{'SF' + (7201 + start + i)}</td>
              <td>{city}</td>
              <td>{status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer>
        <button
          type="button"
          className="an-page"
          aria-label="上一页"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft size={14} />
        </button>
        {Array.from({ length: pages }, (_, i) => (
          <button
            type="button"
            key={i}
            className="an-page"
            aria-label={'第' + (i + 1) + '页'}
            aria-current={page === i + 1 ? 'page' : undefined}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          type="button"
          className="an-page"
          aria-label="下一页"
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight size={14} />
        </button>
      </footer>
    </AntPanel>
  )
}
