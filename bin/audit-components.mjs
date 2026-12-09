import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, defaultComponentDirectory, readComponentSnippet } from './add-component.mjs'
import { assetStatus } from './catalog-query.mjs'
import { withSharedMedia } from './shared-media.mjs'

function compareSource(directory, file, expected) {
  const actual = fs.readFileSync(path.join(directory, file))
  if (actual.equals(Buffer.from(expected))) return { source: 'identical' }

  const shared = withSharedMedia(expected)
  if (!shared.media.size || !actual.equals(Buffer.from(shared.code))) return { source: 'different' }
  const mediaIssues = []
  for (const [asset, bytes] of shared.media) {
    const target = path.join(directory, '..', asset)
    const stat = fs.lstatSync(target, { throwIfNoEntry: false })
    if (!stat) mediaIssues.push({ file: asset, issue: 'missing' })
    else if (!stat.isFile() || !fs.readFileSync(target).equals(bytes)) mediaIssues.push({ file: asset, issue: 'different' })
  }
  return { source: 'identical', ...(mediaIssues.length && { mediaIssues }) }
}

export function auditComponents(root, effects, library, args) {
  let directory = path.resolve(defaultComponentDirectory)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--json') continue
    if (args[i] !== '--out' || !args[i + 1] || args[i + 1].startsWith('--')) {
      throw new Error('用法: vibe-dict audit [--out <dir>] [--json]')
    }
    directory = path.resolve(args[++i])
  }

  const entries = new Map(fs.readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.name.endsWith('.tsx'))
    .map(entry => [entry.name, entry]))
  const components = []
  for (const asset of effects) {
    const file = componentBasename(asset.slug) + '.tsx'
    const entry = entries.get(file)
    if (!entry) continue
    entries.delete(file)
    const identity = { slug: asset.slug, file, status: assetStatus(asset, library) }
    try {
      if (!entry.isFile()) throw new Error('目标不是普通文件')
      const expected = readComponentSnippet(root, asset.slug)
      components.push({ ...identity, ...compareSource(directory, file, expected.code) })
    } catch (error) {
      components.push({ ...identity, source: 'unavailable', error: error.message })
    }
  }
  const ok = components.every(item => item.source === 'identical' && !item.mediaIssues && item.status !== 'deleted')
  return { ok, directory, preferencesFile: library.preferencesFile, components, unrecognized: [...entries.keys()].sort() }
}

export function printAudit(report) {
  console.log(`组件目录: ${report.directory}\n偏好文件: ${report.preferencesFile}`)
  const sourceLabels = { identical: '源码一致', different: '源码有差异', unavailable: '无法比对' }
  for (const item of report.components) {
    if (item.source === 'identical' && !item.mediaIssues && item.status !== 'deleted') continue
    console.log(`${item.file}: ${sourceLabels[item.source]}${item.status === 'deleted' ? ' · 已拉黑' : ''}${item.error ? ' · ' + item.error : ''}`)
    for (const media of item.mediaIssues ?? []) console.log(`  ${media.file}: ${media.issue === 'missing' ? '缺少图片' : '图片有差异'}`)
  }
  for (const file of report.unrecognized) console.log(`未识别的 TSX: ${file}`)
  console.log(`已识别 ${report.components.length} 个组件 · ${report.ok ? '检查通过' : '需要复核'}`)
}
