import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, defaultComponentDirectory, readComponentSnippet } from './add-component.mjs'
import { assetStatus } from './catalog-query.mjs'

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
      const matches = fs.readFileSync(path.join(directory, file)).equals(Buffer.from(expected.code))
      components.push({ ...identity, source: matches ? 'identical' : 'different' })
    } catch (error) {
      components.push({ ...identity, source: 'unavailable', error: error.message })
    }
  }
  const ok = components.every(item => item.source === 'identical' && item.status !== 'deleted')
  return { ok, directory, preferencesFile: library.preferencesFile, components, unrecognized: [...entries.keys()].sort() }
}

export function printAudit(report) {
  console.log(`组件目录: ${report.directory}\n偏好文件: ${report.preferencesFile}`)
  const sourceLabels = { identical: '源码一致', different: '源码有差异', unavailable: '无法比对' }
  for (const item of report.components) {
    if (item.source === 'identical' && item.status !== 'deleted') continue
    console.log(`${item.file}: ${sourceLabels[item.source]}${item.status === 'deleted' ? ' · 已拉黑' : ''}${item.error ? ' · ' + item.error : ''}`)
  }
  for (const file of report.unrecognized) console.log(`未识别的 TSX: ${file}`)
  console.log(`已识别 ${report.components.length} 个组件 · ${report.ok ? '检查通过' : '需要复核'}`)
}
