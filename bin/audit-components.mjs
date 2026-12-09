import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, defaultComponentDirectory, readComponentSnippet } from './add-component.mjs'
import { assetStatus } from './catalog-query.mjs'
import { selectedProjectAssets } from './curation-rules.mjs'
import { manifestDependencies } from './dependency-filter.mjs'
import { withSharedMedia } from './shared-media.mjs'

function compareSource(directory, file, expected) {
  const actual = fs.readFileSync(path.join(directory, file))
  if (actual.equals(Buffer.from(expected))) return { source: 'identical' }

  // Individual installs keep media inside --out. Kits share it beside components/.
  for (const mediaBase of ['.', '..']) {
    if (!actual.includes(`new URL("${mediaBase}/media/`)) continue
    const shared = withSharedMedia(expected, mediaBase)
    if (!shared.media.size || !actual.equals(Buffer.from(shared.code))) continue
    const mediaIssues = []
    for (const [asset, bytes] of shared.media) {
      const target = path.join(directory, mediaBase, asset)
      const stat = fs.lstatSync(target, { throwIfNoEntry: false })
      if (!stat) mediaIssues.push({ file: asset, issue: 'missing' })
      else if (!stat.isFile() || !fs.readFileSync(target).equals(bytes)) mediaIssues.push({ file: asset, issue: 'different' })
    }
    return { source: 'identical', ...(mediaIssues.length && { mediaIssues }) }
  }
  return { source: 'different' }
}

export function auditComponents(root, effects, library, args) {
  let directory = path.resolve(defaultComponentDirectory)
  let packageJson
  const requireFavorites = args.includes('--require-favorites')
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--json' || args[i] === '--require-favorites') continue
    const option = args[i]
    if (!['--out', '--package-json'].includes(option) || !args[i + 1] || args[i + 1].startsWith('--')) {
      throw new Error('用法: vibe-dict audit [--require-favorites] [--out <dir>] [--package-json <file>] [--json]')
    }
    const target = path.resolve(args[++i])
    if (option === '--out') directory = target
    else packageJson = target
  }

  const declared = packageJson && new Set(manifestDependencies(packageJson))
  const requiredBy = new Map()
  const preferred = requireFavorites ? selectedProjectAssets(effects, library).preferred : null
  // An empty favorites install can legitimately leave the output directory absent.
  const files = requireFavorites && !fs.lstatSync(directory, { throwIfNoEntry: false })
    ? [] : fs.readdirSync(directory, { withFileTypes: true })
  const entries = new Map(files
    .filter(entry => entry.name.endsWith('.tsx'))
    .map(entry => [entry.name, entry]))
  const missingFavorites = preferred?.map(({ slug }) => ({ slug, file: componentBasename(slug) + '.tsx' }))
    .filter(({ file }) => !entries.has(file))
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
      if (declared) {
        for (const name of expected.dependencies) {
          if (declared.has(name)) continue
          if (!requiredBy.has(name)) requiredBy.set(name, [])
          requiredBy.get(name).push(asset.slug)
        }
      }
      components.push({ ...identity, ...compareSource(directory, file, expected.code) })
    } catch (error) {
      components.push({ ...identity, source: 'unavailable', error: error.message })
    }
  }
  const ok = !missingFavorites?.length && requiredBy.size === 0 && components.every(item => item.source === 'identical' && !item.mediaIssues && item.status !== 'deleted')
  const report = { ok, directory, preferencesFile: library.preferencesFile, components, unrecognized: [...entries.keys()].sort() }
  if (requireFavorites) report.missingFavorites = missingFavorites
  if (packageJson) {
    const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
    report.packageJson = packageJson
    report.missingDependencies = [...requiredBy.keys()].sort().map(name => ({
      name, catalogRange: devDependencies[name], requiredBy: requiredBy.get(name),
    }))
  }
  return report
}

export function printAudit(report) {
  console.log(`组件目录: ${report.directory}\n偏好文件: ${report.preferencesFile}`)
  const sourceLabels = { identical: '源码一致', different: '源码有差异', unavailable: '无法比对' }
  for (const item of report.missingFavorites ?? []) console.log(`缺少收藏组件: ${item.file} · ${item.slug}`)
  for (const item of report.components) {
    if (item.source === 'identical' && !item.mediaIssues && item.status !== 'deleted') continue
    console.log(`${item.file}: ${sourceLabels[item.source]}${item.status === 'deleted' ? ' · 已拉黑' : ''}${item.error ? ' · ' + item.error : ''}`)
    for (const media of item.mediaIssues ?? []) console.log(`  ${media.file}: ${media.issue === 'missing' ? '缺少图片' : '图片有差异'}`)
  }
  for (const file of report.unrecognized) console.log(`未识别的 TSX: ${file}`)
  if (report.packageJson) {
    console.log(`依赖清单: ${report.packageJson}`)
    for (const dep of report.missingDependencies) {
      console.log(`缺少声明 ${dep.name}@${dep.catalogRange} · ${dep.requiredBy.join(', ')}`)
    }
  }
  console.log(`已识别 ${report.components.length} 个组件 · ${report.ok ? '检查通过' : '需要复核'}`)
}
