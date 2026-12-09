import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, snippetIssue } from './component-source.mjs'
import { componentNotices } from './component-notices.mjs'
import { integrityFile, readIntegrityManifest, readVerifiedAsset } from './asset-integrity.mjs'
import { withSharedMedia } from './shared-media.mjs'

export { componentBasename }

export const defaultComponentDirectory = 'src/components/vibe'

export function readComponentSnippet(root, slug, digests) {
  const file = `public/snippets/${slug}.json`
  const bytes = readVerifiedAsset(root, file, digests)
  const snippet = JSON.parse(bytes.toString('utf8'))
  const issue = snippetIssue(snippet, slug)
  if (issue) throw new Error(`${slug}: ${issue}`)
  return snippet
}

export function parseAddArgs(args) {
  const options = { out: defaultComponentDirectory, dryRun: false, force: false, targets: [] }
  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--from':
        if (options.from || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error('--from 需要一个 JSON 文件路径或 -')
        options.from = args[++i]
        break
      case '--out':
        if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error('--out 需要指定目录')
        options.out = args[++i]
        break
      case '--force': options.force = true; break
      case '--favorites': options.favorites = true; break
      case '--shared-media': options.sharedMedia = true; break
      case '--dry-run': options.dryRun = true; break
      case '--json': break
      default:
        if (args[i].startsWith('-')) throw new Error(`未知 add 参数: ${args[i]}`)
        options.targets.push(args[i])
    }
  }
  if (options.from) {
    if (options.favorites || options.targets.length) throw new Error('--from 与 --favorites 或位置参数不能同时使用')
    const rows = JSON.parse(fs.readFileSync(options.from === '-' ? 0 : options.from, 'utf8'))
    if (!Array.isArray(rows)) throw new Error('--from 需要 list --fields slug 输出的 JSON 数组')
    options.targets = rows.map((row, index) => {
      if (typeof row?.slug !== 'string' || !row.slug.trim()) throw new Error(`--from: 第 ${index + 1} 项缺少有效 slug`)
      return row.slug
    })
  } else {
    if (options.favorites && options.targets.length) throw new Error('--favorites 与指定组件不能同时使用')
    if (!options.favorites && !options.targets.length) throw new Error('请指定要安装的组件 ID、slug、--from 或 --favorites')
  }
  return options
}

function inspect(file, code, force) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false })
  if (!stat) return { action: 'create' }
  if (!stat.isFile()) throw new Error(`目标不是普通文件: ${file}`)
  if (fs.readFileSync(file).equals(code)) return { action: 'skip' }
  return { action: force ? 'replace' : 'conflict', mode: stat.mode }
}

function publish({ destination, bytes, action, mode }, force) {
  const directory = path.dirname(destination)
  fs.mkdirSync(directory, { recursive: true })
  const temporary = path.join(directory, '.' + randomUUID() + '.tmp')
  const fd = fs.openSync(temporary, 'wx')
  try {
    try {
      fs.writeFileSync(fd, bytes)
    } finally {
      fs.closeSync(fd)
    }
    if (action === 'create') {
      // Publish complete bytes only if the name is still free.
      try {
        fs.linkSync(temporary, destination)
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
        const current = inspect(destination, bytes, force)
        if (current.action === 'create') throw new Error(`目标文件已变动，请重试: ${destination}`)
        action = current.action
        mode = current.mode
      }
    }
    if (action === 'replace') {
      fs.chmodSync(temporary, mode & 0o777)
      fs.renameSync(temporary, destination)
    }
    return action
  } finally {
    fs.rmSync(temporary, { force: true })
  }
}

export function addComponents(root, assets, { out, dryRun, force, sharedMedia }) {
  const directory = path.resolve(out)
  const digests = assets.length ? readIntegrityManifest(path.join(root, integrityFile)) : null
  const images = new Map()
  const requiredNotices = new Set()
  function checkDirectory(name) {
    const target = path.join(directory, name)
    const stat = fs.lstatSync(target, { throwIfNoEntry: false })
    if (stat && !stat.isDirectory()) throw new Error(`目标不是普通目录: ${target}`)
  }
  function plan(file, bytes) {
    const destination = path.join(directory, file)
    return { file, destination, bytes, ...inspect(destination, bytes, force) }
  }

  // Inspect the entire selection before publishing even its first image.
  const components = assets.map(asset => {
    const snippet = readComponentSnippet(root, asset.slug, digests)
    for (const notice of componentNotices(snippet)) requiredNotices.add(notice)
    const basename = componentBasename(asset.slug)
    const { code, media } = sharedMedia ? withSharedMedia(snippet.code, '.') : { code: snippet.code }
    if (media?.size && !images.size) checkDirectory('media')
    for (const [file, bytes] of media ?? []) {
      if (!images.has(file)) images.set(file, plan(file, bytes))
    }
    const source = plan(basename + '.tsx', Buffer.from(code))
    return {
      source, slug: asset.slug, componentName: snippet.componentName,
      importStatement: `import { ${snippet.componentName} } from './${basename}'`,
      dependencies: snippet.dependencies,
    }
  })

  if (requiredNotices.size) checkDirectory('licenses')
  const notices = Array.from(requiredNotices, ({ file, source }) => plan(file, readVerifiedAsset(root, source, digests)))

  // Publish shared files first so every published TSX has its notices and images. A retry
  // after interruption reuses complete files via the same single-file installer.
  const files = [...notices, ...images.values(), ...components.map(component => component.source)]
  let ok = files.every(file => file.action !== 'conflict')
  if (!dryRun) {
    for (const file of files) {
      if (file.action !== 'create' && file.action !== 'replace') continue
      file.action = ok ? publish(file, force) : 'blocked'
      if (file.action === 'conflict') ok = false
    }
  }
  return {
    ok, directory, dryRun,
    components: components.map(({ source, ...metadata }) => ({ ...metadata, destination: source.destination, action: source.action })),
    dependencies: [...new Set(components.flatMap(component => component.dependencies))].sort(),
    notices: notices.map(({ file, action }) => ({ file, action })),
    ...(sharedMedia && { media: Array.from(images.values(), ({ file, action }) => ({ file, action })) }),
  }
}

export function addComponent(root, asset, options) {
  const { components: [component], dryRun, notices, media, ok } = addComponents(root, [asset], options)
  const report = { ...component, dryRun, notices, ...(media && { media }) }
  if (!ok && component.action !== 'conflict') {
    report.sourceAction = component.action
    report.action = 'conflict'
  }
  return report
}
