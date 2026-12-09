#!/usr/bin/env node
import fs from 'node:fs'
import { addComponent, addComponents, parseAddArgs } from './add-component.mjs'
import { auditComponents, parseAuditArgs, printAudit } from './audit-components.mjs'
import { readShortlist } from './shortlist.mjs'
import { assetFields, assetStatus, queryAssets, statuses } from './catalog-query.mjs'
import { createCatalogSearch } from './catalog-search.mjs'
import { createCurationStore, normalizeSelection } from './curation.mjs'
import { applyBatch, selectionChanges } from './curation-batch.mjs'
import { compactRules, selectedAssets, selectedProjectAssets } from './curation-rules.mjs'
import { diagnose } from './doctor.mjs'
import { manifestDependencies, printPackageDependencies } from './dependency-filter.mjs'
import { checkKit, exportKit, exportKitArchive, inspectKit, verifyKit } from './export-kit.mjs'
import { exportShadcn } from './export-shadcn.mjs'
import { listPresets, usePreset } from './presets.mjs'
import { syncRules } from './sync-rules.mjs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CATALOG_PATH = path.join(ROOT, 'src', 'data', 'catalog.json')
const curationCommands = ['favorite', 'unfavorite', 'delete', 'restore']

const BOARDUI_SOURCE_MAP = {
  71: 'src/boardui/components/base/drawer/drawer.tsx',
  73: 'src/boardui/components/base/command-palette/command-palette.tsx',
  152: 'src/boardui/components/base/accordion/accordion.tsx',
  153: 'src/boardui/components/base/announcement/announcement.tsx',
  154: 'src/boardui/components/base/avatar/avatar.tsx',
  155: 'src/boardui/components/base/breadcrumb/breadcrumb.tsx',
  156: 'src/boardui/components/base/buttons/button.tsx',
  157: 'src/boardui/components/base/buttons/button-group.tsx',
  158: 'src/boardui/components/base/carousel/carousel.tsx',
  159: 'src/boardui/components/base/checkbox/checkbox.tsx',
  160: 'src/boardui/components/base/badges/chip.tsx',
  161: 'src/boardui/components/base/buttons/close-button.tsx',
  162: 'src/boardui/components/base/token-input/token-input.tsx',
  163: 'src/boardui/components/base/context-menu/context-menu.tsx',
  164: 'src/boardui/components/base/color-picker/color-picker.tsx',
  165: 'src/boardui/components/base/combobox/combobox.tsx',
  166: 'src/boardui/components/base/date-picker/date-calendar.tsx',
  167: 'src/boardui/components/base/date-picker/date-picker.tsx',
  168: 'src/boardui/components/base/divider/divider.tsx',
  169: 'src/boardui/components/base/dropdown/dropdown.tsx',
  170: 'src/boardui/components/base/file-upload/file-upload.tsx',
  171: 'src/boardui/components/base/buttons/icon-button.tsx',
  172: 'src/boardui/components/base/input/input.tsx',
  173: 'src/boardui/components/base/input-otp/input-otp.tsx',
  174: 'src/boardui/components/base/buttons/link-button.tsx',
  175: 'src/boardui/components/base/meter/meter.tsx',
  176: 'src/boardui/components/base/modal/modal.tsx',
  177: 'src/boardui/components/base/notification/notification.tsx',
  178: 'src/boardui/components/base/number-field/number-field.tsx',
  179: 'src/boardui/components/base/pagination/pagination.tsx',
  180: 'src/boardui/components/base/popover/popover.tsx',
  181: 'src/boardui/components/base/progress/progress.tsx',
  182: 'src/boardui/components/base/radio/radio.tsx',
  183: 'src/boardui/components/base/segmented-control/segmented-control.tsx',
  184: 'src/boardui/components/base/search-field/search-field.tsx',
  185: 'src/boardui/components/base/select/select.tsx',
  186: 'src/boardui/components/base/skeleton/skeleton.tsx',
  187: 'src/boardui/components/base/slider/slider.tsx',
  188: 'src/boardui/components/base/social-button/social-button.tsx',
  189: 'src/boardui/components/base/spinner/spinner.tsx',
  190: 'src/boardui/components/base/switch/switch.tsx',
  191: 'src/boardui/components/base/table/table.tsx',
  192: 'src/boardui/components/base/tabs/tabs.tsx',
  193: 'src/boardui/components/base/tag-group/tag-group.tsx',
  194: 'src/boardui/components/base/textarea/textarea.tsx',
  195: 'src/boardui/components/base/time-field/time-field.tsx',
  196: 'src/boardui/components/base/toast/toast.tsx',
  197: 'src/boardui/components/base/tree-view/tree-view.tsx',
  198: 'src/boardui/components/base/tooltip/tooltip.tsx',
  199: 'src/boardui/components/application/agent-thinking/agent-thinking.tsx',
  200: 'src/boardui/components/application/composer-loader/composer-loader.tsx',
  209: 'src/boardui/components/application/auth/auth-card.tsx',
  211: 'src/boardui/components/application/data-grid/data-grid.tsx',
  212: 'src/boardui/components/application/data-table/data-table.tsx',
  213: 'src/boardui/components/application/notification-center/notification-center.tsx',
  214: 'src/boardui/components/application/settings/settings-modal.tsx',
  215: 'src/boardui/components/application/dashboard/dashboard-sidebar.tsx',
  216: 'src/boardui/components/application/dashboard/stat-cards.tsx',
  217: 'src/boardui/components/application/dashboard/revenue-chart-card.tsx',
  235: 'src/boardui/components/application/agent-chat/agent-chat.tsx',
}

function loadCatalog() {
  return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'))
}

function resolveEffect(catalog, target) {
  if (!target) return null
  const num = Number(target)
  if (Number.isInteger(num)) {
    return catalog.effects.find((e) => e.id === num) || null
  }
  const q = target.toLowerCase()
  return (
    catalog.effects.find(
      (e) => e.slug.toLowerCase() === q || e.name.toLowerCase() === q
    ) || null
  )
}

function resolveTargets(catalog, targets) {
  const assets = new Set()
  for (const target of targets) {
    const asset = resolveEffect(catalog, target)
    if (!asset) throw new Error(`未找到词条: ${target}`)
    assets.add(asset)
  }
  return [...assets]
}

function printHelp() {
  console.log(`vibe-dict — 个人设计系统与 AI 素材库 CLI (共 ${loadCatalog().effects.length} 个资产)

用法:
  vibe-dict init                       在当前项目创建 vibe-library.json（保留已有偏好）
  vibe-dict list [--favorites | --status <${statuses.join('|')}>] [--brand <name>] [--tag <tag>] [--category <id>] [--search <q>] [--offset <n>] [--limit <n>] [--json]
                [--count-by brand|category|tag] 统计匹配资产的筛选值，按数量排序后分页
                [--package-json <file>] 仅列出所需包名均已在该清单中声明的组件
                [--fields <字段,...>] 以 JSON 返回所选字段，可选 ${assetFields.join(',')}
  vibe-dict prompt [--favorites | --compact]   输出设计规范，--compact 与画廊导出的规则一致
  vibe-dict sync-rules <file> [--check] [--json]  同步 Markdown 或 .cursorrules 中的设计规则段落
  vibe-dict export-skill [output-file] 导出可挂载到任意 Agent 的 SKILL.md 约束文件
  vibe-dict export-kit <dir|file.zip|file.tgz> [--zip|--tarball] [--from <file|->] [--package] [--package-name <name>] [--lazy] [--component-styles] [--shared-media] [--check] [--json] 导出所选组件、生成本地 npm 包或核对设计包
  vibe-dict verify-kit <dir|file.zip|file.tgz> [--from <file|->] [--json]   在接收项目核对设计包内容、禁用项及所选组件顺序
  vibe-dict export-shadcn <file.json> [--from <file|->] [--check] [--json] 导出或核对所选组件的 shadcn 安装文件
  vibe-dict export-shadcn <dir> --registry [--from <file|->] [--check] [--json] 导出或核对可按组件安装的静态 shadcn 注册表
  vibe-dict add <id-or-slug... | --favorites | --from <file|-> | --kit <dir|file.zip|file.tgz> [--from <file|->]> [--out <dir>] [--package-json <file>] [--shared-media] [--dry-run] [--force] [--json]
                                       安装组件并列出导入语句和依赖（默认 ./src/components/vibe）
  vibe-dict show <id-or-slug>           查看单个资产详情与 Prompt
  vibe-dict stats [--json]              查看总数 / 允许数 / 收藏数 / 黑名单数
  vibe-dict preset list [--json]        列出画廊风格预设
  vibe-dict preset preview <id> [--json] 查看当前项目将发生的状态变化
  vibe-dict preset apply <id> [--expect <revision>] [--json] 用预设替换当前词典的收藏和黑名单
  vibe-dict doctor [--json]             检查资产目录、源码包、许可文件与当前项目偏好
  vibe-dict audit [--out <dir>] [--require-kit <dir|file.zip|file.tgz>] [--require-from <file|->] [--require-favorites] [--exact] [--require-notices] [--package-json <file>] [--json]
                                       检查已安装组件、许可和依赖；--exact 也检查指定清单以外的顶层 TSX
  vibe-dict diff <library.json|-> [--json]  对比项目与目标策展，生成可应用的变更清单
  vibe-dict curate <file|-> [--print-undo] [--json]    从 JSON 文件或标准输入一次设置多个资产的状态
  vibe-dict favorite <id-or-slug...>    收藏效果
  vibe-dict unfavorite <id-or-slug...>  取消收藏
  vibe-dict delete <id-or-slug...>      删除并拉黑效果（Agent 严禁使用）
  vibe-dict restore <id-or-slug...>     从黑名单恢复
                                       以上四条命令均可用 --from <file|-> 读取 slug 清单。用 --dry-run --json 预览，再交给 curate。
                                       执行时可用 --print-undo 输出撤销清单，交给 curate 即可恢复本次更改。
`)
}

function printExportIssues(issues) {
  const labels = { missing: '缺失', different: '内容有差异', unexpected: '多余', 'wrong-type': '类型不符' }
  for (const { file, issue } of issues) console.log(`${labels[issue]} · ${file}`)
}

function printCurationPlan(changes, preferencesFile, json) {
  const rows = changes.map(({ asset, from, to }) => ({ slug: asset.slug, from, to }))
  if (json) console.log(JSON.stringify({ changes: rows }, null, 2))
  else {
    for (const row of rows) console.log(`${row.slug}: ${row.from} → ${row.to}`)
    console.log(`共 ${rows.length} 项差异 · ${preferencesFile}`)
  }
}

function printKitVerification(report, json) {
  if (json) console.log(JSON.stringify(report, null, 2))
  else {
    printExportIssues(report.issues)
    if (report.selectionMismatch) {
      const { position, expected, actual } = report.selectionMismatch
      console.log(`清单第 ${position} 项不同 · 预期 ${expected ?? '（清单结束）'} · 实际 ${actual ?? '（清单结束）'}`)
    }
    for (const slug of report.bannedSlugs) console.log(`接收项目已禁用: ${slug}`)
    console.log(`${report.components} 个组件 · ${report.ok ? '核对通过' : '核对失败'} · ${report.archive ?? report.directory}`)
  }
}

function shortlistArgument(values) {
  if (values && (values.length !== 1 || !values[0])) throw new Error('--from 需要一份 JSON 清单或 -')
  return values?.[0]
}

function parseListArgs(args) {
  const string = { type: 'string' }
  const flag = { type: 'boolean' }
  const { values, tokens } = parseArgs({ args, tokens: true, options: {
    status: string, brand: string, tag: string, category: string, search: string, fields: string,
    'count-by': string, 'package-json': string, offset: string, limit: string,
    favorites: flag, json: flag,
  } })
  const seen = new Set()
  for (const token of tokens) {
    if (token.kind !== 'option' || token.value === undefined) continue
    if (!token.value.trim()) throw new Error(`--${token.name} 需要非空参数`)
    if (seen.has(token.name)) throw new Error(`--${token.name} 只接受一个值`)
    seen.add(token.name)
  }
  function pageOption(name, minimum) {
    const raw = values[name]
    if (raw === undefined) return undefined
    const value = Number(raw)
    if (!/^\d+$/.test(raw) || !Number.isSafeInteger(value) || value < minimum) {
      throw new Error(`--${name} 需要大于或等于 ${minimum} 的整数`)
    }
    return value
  }
  if (values.status && !statuses.includes(values.status)) throw new Error('--status 可选值为 ' + statuses.join(', '))
  if (values.status && values.favorites) throw new Error('--status 与 --favorites 只能选择一种')
  return {
    status: values.status ?? (values.favorites ? 'favorite' : 'allowed'),
    includeStatus: values.status !== undefined,
    brand: values.brand, tag: values.tag, category: values.category, query: values.search,
    fields: values.fields?.split(',').map(field => field.trim()),
    countBy: values['count-by'], offset: pageOption('offset', 0), limit: pageOption('limit', 1),
    availableDependencies: values['package-json'] && manifestDependencies(values['package-json']),
  }
}

function parseExportArgs([command, output, ...args]) {
  const kit = command === 'export-kit'
  if (!output || output.startsWith('--')) {
    const target = kit ? '<dir|file.zip|file.tgz> [--zip|--tarball] [--package] [--package-name <name>] [--lazy] [--component-styles] [--shared-media]' : '<file.json|dir> [--registry]'
    throw new Error(`用法: vibe-dict ${command} ${target} [--from <file|->] [--check] [--json]`)
  }
  const flag = { type: 'boolean' }
  const { values } = parseArgs({
    args,
    options: {
      from: { type: 'string', multiple: true }, check: flag, json: flag,
      ...(kit ? { zip: flag, tarball: flag, package: flag, lazy: flag, 'component-styles': flag, 'package-name': { type: 'string', multiple: true }, 'shared-media': flag } : { registry: flag }),
    },
  })
  if (values.zip && values.tarball) throw new Error('--zip 与 --tarball 只能选择一种')
  const names = values['package-name']
  if (names && names.length !== 1) throw new Error('--package-name 只接受一个 npm 包名')
  return { ...values, output, from: shortlistArgument(values.from), packageName: names?.[0] }
}

function main(args) {
  const cmd = args[0]

  if (!cmd || cmd === '--help' || cmd === '-h') {
    printHelp()
    return 0
  }

  const hasFlag = (flag) => args.includes(flag)

  if (cmd === 'doctor') {
    const report = diagnose(ROOT)
    if (hasFlag('--json')) {
      console.log(JSON.stringify(report, null, 2))
    } else {
      console.log(`资产目录: ${report.catalogFile}（${report.assets ?? '读取失败'}）`)
      console.log(`有效源码文件: ${report.validSnippets ?? '读取失败'} — ${report.snippetsDir}`)
      console.log(`偏好文件: ${report.preferencesFile ?? '路径解析失败'}${report.usingEmptyDefaults ? '（使用空偏好）' : ''}`)
      for (const issue of report.issues) console.log(`[${issue.area}] ${issue.path}: ${issue.message}`)
      if (report.issues.some(issue => ['snippets', 'notices', 'integrity'].includes(issue.area))) {
        console.log('离线安装损坏时，请从原始安装包重新安装。')
      }
      console.log(report.ok ? '检查通过' : `发现 ${report.issues.length} 个问题`)
    }
    return report.ok ? 0 : 1
  }

  const catalog = loadCatalog()
  const bySlug = new Map(catalog.effects.map(effect => [effect.slug, effect]))
  const store = createCurationStore(ROOT, bySlug)

  if (cmd === 'preset') {
    const [action, id, ...rest] = args.slice(1).filter(arg => arg !== '--json')
    if (action === 'list' && !id) {
      const presets = listPresets()
      if (hasFlag('--json')) console.log(JSON.stringify(presets, null, 2))
      else for (const preset of presets) console.log(`${preset.id} · ${preset.name}（收藏 ${preset.favorites.length}，拉黑 ${preset.deleted.length}）`)
      return 0
    }
    const guarded = action === 'apply' && rest.length === 2 && rest[0] === '--expect' && /^[a-f0-9]{64}$/.test(rest[1])
    if (!['preview', 'apply'].includes(action) || !id || (rest.length && !guarded)) {
      throw new Error('用法: vibe-dict preset list | preview <id> | apply <id> [--expect <revision>] [--json]')
    }
    const report = usePreset(store, catalog.effects, id, { preview: action === 'preview', expectedRevision: rest[1] })
    if (hasFlag('--json')) console.log(JSON.stringify(report, null, 2))
    else {
      for (const row of report.changes) console.log(`${row.slug}: ${row.from} → ${row.to}`)
      console.log(`${report.preview ? '将更改' : '已更改'} ${report.changes.length} 项 · ${report.preferencesFile}`)
      if (report.preview) console.log(`应用本次预览: vibe-dict preset apply ${id} --expect ${report.revision}`)
    }
    return 0
  }

  if (cmd === 'init') {
    const { created, preferencesFile } = store.init()
    console.log(`${created ? '已创建' : '已存在'}: ${preferencesFile}`)
    return 0
  }

  if (cmd === 'diff') {
    const [, file, ...flags] = args
    if (!file || file.startsWith('--') || flags.some(flag => flag !== '--json')) {
      throw new Error('用法: vibe-dict diff <library.json|-> [--json]')
    }
    const data = JSON.parse(fs.readFileSync(file === '-' ? 0 : file, 'utf8'))
    const target = normalizeSelection(data, bySlug, file)
    const knownIds = new Set(catalog.effects.map(asset => asset.id))
    for (const [field, ids] of Object.entries(target)) {
      for (const id of ids) {
        if (!knownIds.has(id)) throw new Error(`${file}: unknown asset in ${field}: ${id}`)
      }
    }
    const current = store.read()
    const changes = selectionChanges(catalog.effects, current, asset => assetStatus(asset, target))
    printCurationPlan(changes, current.preferencesFile, hasFlag('--json'))
    return 0
  }

  if (cmd === 'curate') {
    const [, file, ...flags] = args
    if (!file || file.startsWith('--') || flags.some(flag => !['--json', '--print-undo'].includes(flag))) {
      throw new Error('用法: vibe-dict curate <file|-> [--print-undo] [--json]')
    }
    const input = fs.readFileSync(file === '-' ? 0 : file, 'utf8')
    const report = store.curate(JSON.parse(input), hasFlag('--print-undo'))
    if (report.undo) console.log(JSON.stringify(report.undo, null, 2))
    else if (hasFlag('--json')) console.log(JSON.stringify(report))
    else console.log(`已更改 ${report.changed} 项，${report.unchanged} 项已是目标状态 · ${report.preferencesFile}`)
    return 0
  }

  if (curationCommands.includes(cmd)) {
    const { positionals, values } = parseArgs({ args: args.slice(1), allowPositionals: true,
      options: { from: { type: 'string', multiple: true }, 'dry-run': { type: 'boolean' }, 'print-undo': { type: 'boolean' }, json: { type: 'boolean' } } })
    if (values['dry-run'] && values['print-undo']) throw new Error('--print-undo 仅用于实际写入，不能与 --dry-run 同用')
    const from = shortlistArgument(values.from)
    if (from && positionals.length) throw new Error('--from 与位置参数不能同时使用')
    if (!from && !positionals.length) throw new Error(`用法: vibe-dict ${cmd} <id-or-slug... | --from <file|->> [--dry-run] [--json]`)
    const assets = from ? readShortlist(from, bySlug) : resolveTargets(catalog, positionals)
    function changesFor(library) {
      return selectionChanges(assets, library, (_asset, from) => {
        if (cmd === 'favorite') return 'favorite'
        if (cmd === 'delete') return 'deleted'
        if (cmd === 'unfavorite' && from === 'favorite') return 'allowed'
        if (cmd === 'restore' && from === 'deleted') return 'allowed'
        return from
      })
    }
    if (values['dry-run']) {
      const current = store.read()
      printCurationPlan(changesFor(current), current.preferencesFile, values.json)
      return 0
    }
    const saved = store.update(library => {
      const changes = changesFor(library)
      const result = applyBatch(library, changes, values['print-undo'])
      return { ...result, unchanged: assets.length - changes.length,
        favorites: library.favorites.size, banned: library.deleted.size }
    }, result => result.changed > 0)
    if (saved.undo) console.log(JSON.stringify(saved.undo, null, 2))
    else if (values.json) console.log(JSON.stringify(saved))
    else {
      const [first] = assets
      const target = assets.length === 1 ? `#${first.id} ${first.name}` : `${saved.changed} 项，${saved.unchanged} 项保持原状`
      console.log(`已更新 ${target} (${cmd}) → favorites=${saved.favorites}, banned=${saved.banned}`)
    }
    return 0
  }

  if (cmd === 'sync-rules') {
    const [, output, ...flags] = args
    if (!output || output.startsWith('--') || flags.some(flag => !['--check', '--json'].includes(flag))) {
      throw new Error('用法: vibe-dict sync-rules <file> [--check] [--json]')
    }
    const report = syncRules(catalog.effects, store, output, hasFlag('--check'))
    if (hasFlag('--json')) console.log(JSON.stringify(report, null, 2))
    else {
      const labels = report.check ? { create: '缺少文件', update: '待同步' } : { create: '已创建', update: '已同步' }
      console.log(`${labels[report.action] ?? '规则已是最新'} · ${report.destination}`)
    }
    return report.check && report.action !== 'unchanged' ? 1 : 0
  }

  if (cmd === 'verify-kit') {
    const { positionals, values } = parseArgs({ args: args.slice(1), allowPositionals: true,
      options: { from: { type: 'string', multiple: true }, json: { type: 'boolean' } } })
    if (positionals.length !== 1) throw new Error('用法: vibe-dict verify-kit <dir|file.zip|file.tgz> [--from <file|->] [--json]')
    const from = shortlistArgument(values.from)
    const shortlist = from && readShortlist(from, bySlug)
    const report = verifyKit(ROOT, catalog.effects, store.read(), positionals[0], shortlist)
    printKitVerification(report, values.json)
    return report.ok ? 0 : 1
  }
  // Finish reading a piped shortlist before looking up current project bans.
  const addOptions = cmd === 'add' ? parseAddArgs(args.slice(1)) : undefined
  const auditOptions = cmd === 'audit' ? parseAuditArgs(args.slice(1)) : undefined
  const exportOptions = cmd === 'export-kit' || cmd === 'export-shadcn' ? parseExportArgs(args) : undefined
  const from = addOptions?.from ?? auditOptions?.from ?? exportOptions?.from
  const shortlist = from && readShortlist(from, bySlug)
  const library = store.read()
  let selection = shortlist
  const receivedKit = addOptions?.kit ?? auditOptions?.kit
  if (receivedKit) {
    const { report, assets } = inspectKit(ROOT, catalog.effects, library, receivedKit, shortlist)
    if (!report.ok) {
      printKitVerification(report, hasFlag('--json'))
      return 1
    }
    selection = assets
  }
  if (cmd === 'export-kit') {
    const { output, check } = exportOptions
    const operation = exportOptions.zip || exportOptions.tarball ? exportKitArchive : check ? checkKit : exportKit
    const report = operation(ROOT, catalog.effects, library, output, {
      sharedMedia: exportOptions['shared-media'], npmPackage: exportOptions.package,
      packageName: exportOptions.packageName, lazy: exportOptions.lazy, componentStyles: exportOptions['component-styles'],
      tarball: exportOptions.tarball, shortlist, check,
    })
    if (hasFlag('--json')) console.log(JSON.stringify(report, null, 2))
    else if (check) {
      printExportIssues(report.issues)
      console.log(`${report.ok ? '设计包与当前策展一致' : '设计包需要同步'} · ${report.archive ?? report.directory}`)
    } else {
      const media = report.mediaFiles === undefined ? '' : `，共享图片 ${report.mediaFiles} 份`
      console.log(`已导出 ${report.components} 个组件和 ${report.banned} 项禁用规则${media} → ${report.archive ?? report.directory}`)
      if (report.packageName) console.log(`npm 包: ${report.packageName}@${report.packageVersion}`)
    }
    return check && !report.ok ? 1 : 0
  }
  if (cmd === 'export-shadcn') {
    const { output, registry, check } = exportOptions
    const report = exportShadcn(ROOT, catalog.effects, library, output, { registry, check, shortlist })
    if (hasFlag('--json')) console.log(JSON.stringify(report, null, 2))
    else if (check) {
      printExportIssues(report.issues)
      console.log(`${report.ok ? 'shadcn 导出与当前选择一致' : 'shadcn 导出需要同步'} · ${report.destination}`)
    } else if (report.indexFile) console.log(`已导出 ${report.components} 个独立组件条目 · 索引: ${report.indexFile}`)
    else console.log(`已导出 ${report.components} 个组件 → ${report.destination}`)
    return check && !report.ok ? 1 : 0
  }
  if (cmd === 'audit') {
    const report = auditComponents(ROOT, catalog.effects, library, auditOptions, selection)
    if (hasFlag('--json')) console.log(JSON.stringify(report, null, 2))
    else printAudit(report)
    return report.ok ? 0 : 1
  }
  const { data, favorites: favSet, deleted: delSet, preferencesFile } = library
  if (cmd === 'prompt' && hasFlag('--compact')) {
    process.stdout.write(compactRules(selectedAssets(catalog.effects, favSet, delSet)))
    return 0
  }
  const allowedEffects = catalog.effects.filter((e) => !delSet.has(e.id))
  const bannedEffects = catalog.effects.filter((e) => delSet.has(e.id))

  if (cmd === 'stats') {
    const favAllowed = allowedEffects.filter((e) => favSet.has(e.id))
    const out = {
      total: catalog.effects.length,
      allowed: allowedEffects.length,
      favorites: favAllowed.length,
      banned: bannedEffects.length,
      updatedAt: data.updatedAt || new Date().toISOString(),
      preferencesFile,
    }
    if (hasFlag('--json')) {
      console.log(JSON.stringify(out, null, 2))
    } else {
      console.log(
        `总资产: ${out.total} | 允许使用: ${out.allowed} | ★ 已收藏: ${out.favorites} | ✕ 已拉黑: ${out.banned}`
      )
      console.log(`偏好文件: ${preferencesFile}`)
    }
    return 0
  }

  if (cmd === 'list') {
    const { includeStatus, ...filters } = parseListArgs(args.slice(1))
    const items = queryAssets(catalog.effects, library, filters, createCatalogSearch(catalog.categories))

    if (filters.countBy !== undefined) {
      if (hasFlag('--json')) console.log(JSON.stringify(items, null, 2))
      else {
        for (const { value, count } of items.values) console.log(`${value}\t${count}`)
        console.log(`共 ${items.totalAssets} 项资产 · ${items.totalValues} 个筛选值 · ${items.withoutValue} 项未标注`)
      }
    } else if (filters.fields) {
      console.log(JSON.stringify(items, null, 2))
    } else if (hasFlag('--json')) {
      console.log(
        JSON.stringify(
          items.map((e) => ({
            ...e, favorite: favSet.has(e.id),
            status: includeStatus ? assetStatus(e, library) : undefined,
          })),
          null,
          2
        )
      )
    } else {
      for (const e of items) {
        const marker = delSet.has(e.id) ? '✕ ' : favSet.has(e.id) ? '★ ' : '  '
        console.log(`${marker}#${String(e.id).padStart(3, '0')} [${e.category}] ${e.name} — ${e.description}`)
      }
      console.log(`\n共 ${items.length} 项`)
    }
    return 0
  }

  if (cmd === 'prompt') {
    const onlyFavs = hasFlag('--favorites')
    const favItems = allowedEffects.filter((e) => favSet.has(e.id))
    const otherAllowed = allowedEffects.filter((e) => !favSet.has(e.id))

    console.log(`# User Personal Design System (via vibe-dict)\n`)
    console.log(
      `- Total: ${catalog.effects.length} | Allowed: ${allowedEffects.length} | ★ Favorites: ${favItems.length} | ✕ Banned: ${bannedEffects.length}\n`
    )

    console.log(`## ★ Favorites (优先采用，体现用户核心审美)`)
    if (favItems.length === 0) {
      console.log(`(暂无已收藏效果)\n`)
    } else {
      for (const e of favItems) {
        console.log(`- **#${e.id} ${e.name}** (\`${e.slug}\`): ${e.description}\n  - Spec: ${e.vibePrompt}`)
      }
      console.log('')
    }

    if (!onlyFavs) {
      console.log(`## ✓ Allowed (允许使用的设计资产)`)
      for (const e of otherAllowed) {
        console.log(`- #${e.id} ${e.name} (\`${e.slug}\`): ${e.description}`)
      }
      console.log('')
    }

    console.log(`## ✕ Banned / Deleted (严禁使用 — NEVER USE)`)
    if (bannedEffects.length === 0) {
      console.log(`(暂无拉黑项)`)
    } else {
      for (const e of bannedEffects) {
        console.log(`- NEVER USE #${e.id} ${e.name} (\`${e.slug}\`)`)
      }
    }
    return 0
  }

  if (cmd === 'export-skill') {
    const skillMd = `---
name: vibe-dict-design-system
description: Enforce the user's curated Personal Design System from vibe-dict when building any UI, component, page, or animation.
---

# Personal Design System Constraint (\`vibe-dict\`)

Before writing any frontend/UI code, you MUST query the user's curated design library:

1. Run \`vibe-dict prompt --compact\` in your shell to inspect:
   - **★ Favorites**: Prioritize these visual styles, motion patterns, UX principles, and components first.
   - **✓ Allowed**: Other catalog assets are permitted by default. Search them with \`vibe-dict list --search "<terms>"\`.
   - **✕ Banned / NEVER USE**: Strictly forbidden effects and patterns. Never generate or suggest them.
2. When you need a curated UI component's real source code (especially BoardUI-backed components), run:
   \`\`\`bash
   vibe-dict add <slug> --out ./src/components/vibe
   \`\`\`
   and import/compose the copied source rather than inventing unstyled markup from scratch.
3. Keep typography, spacing, and tactile interactions aligned with the user's favorited items in \`vibe-dict list --favorites --json\`.
`
    const outPath = args[1] && !args[1].startsWith('--') ? path.resolve(process.cwd(), args[1]) : null
    if (outPath) {
      fs.mkdirSync(path.dirname(outPath), { recursive: true })
      fs.writeFileSync(outPath, skillMd, 'utf8')
      console.log(`已导出 SKILL.md 到: ${outPath}`)
    } else {
      console.log(skillMd)
    }
    return 0
  }

  if (cmd === 'add') {
    const options = addOptions
    const assets = options.favorites ? selectedProjectAssets(catalog.effects, library).preferred : selection ?? resolveTargets(catalog, options.targets)
    for (const eff of assets) {
      if (delSet.has(eff.id)) throw new Error(`拒绝安装: #${eff.id} ${eff.name} 已被用户拉黑删除`)
    }
    const batch = options.favorites || selection !== undefined || options.targets.length > 1
    const report = batch ? addComponents(ROOT, assets, options) : addComponent(ROOT, assets[0], options)
    const ok = report.ok ?? (report.action !== 'conflict')
    if (hasFlag('--json')) {
      console.log(JSON.stringify(report, null, 2))
    } else {
      const labels = { create: '新建', replace: '替换', skip: '内容一致，跳过', conflict: '文件冲突', blocked: '跳过写入' }
      const components = batch ? report.components : [report]
      if (batch) console.log(`${options.favorites ? '收藏组件' : '所选组件'}: ${components.length} · ${report.directory}`)
      for (const item of components) {
        console.log(`${report.dryRun ? '预览' : '安装'} · ${labels[item.sourceAction ?? item.action]}: ${item.destination}`)
        if (ok) console.log(item.importStatement)
      }
      for (const { file, action } of [...report.notices, ...(report.media ?? [])]) console.log(`  ${file} · ${labels[action]}`)
      if (report.packageJson) printPackageDependencies(report)
      if (!ok && !report.missingDependencies?.length) console.error('目标文件内容不同。指定 --force 可替换文件。')
      if (ok && components.length) console.log(`依赖: ${report.dependencies.join(', ')}`)
    }
    return ok ? 0 : 1
  }

  if (cmd === 'show') {
    const eff = resolveEffect(catalog, args[1])
    if (!eff) {
      console.error(`未找到词条: ${args[1]}`)
      return 1
    }
    const sourceFile = BOARDUI_SOURCE_MAP[eff.id]
    console.log(
      JSON.stringify(
        {
          ...eff,
          favorite: favSet.has(eff.id),
          deleted: delSet.has(eff.id),
          sourceFile: sourceFile && fs.existsSync(path.join(ROOT, sourceFile)) ? sourceFile : null,
          snippetFile: `public/snippets/${eff.slug}.json`,
        },
        null,
        2
      )
    )
    return 0
  }

  console.error(`未知命令: ${cmd}`)
  printHelp()
  return 1
}

// Let Node drain stdout when a pipe reads a large catalog or prompt.
try {
  process.exitCode = main(process.argv.slice(2))
} catch (error) {
  if ([...curationCommands, 'add', 'audit', 'curate', 'diff', 'export-kit', 'export-shadcn', 'verify-kit', 'preset', 'sync-rules'].includes(process.argv[2]) && process.argv.slice(3).includes('--json')) console.log(JSON.stringify({ error: error.message }))
  else console.error(error.message)
  process.exitCode = 1
}
