import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, snippetIssue } from './component-source.mjs'
import { withSharedMedia } from './shared-media.mjs'

export { componentBasename }

export const defaultComponentDirectory = 'src/components/vibe'

export function readComponentSnippet(root, slug) {
  const snippet = JSON.parse(fs.readFileSync(path.join(root, 'public/snippets', slug + '.json'), 'utf8'))
  const issue = snippetIssue(snippet, slug)
  if (issue) throw new Error(`${slug}: ${issue}`)
  return snippet
}

function addOptions(args) {
  const options = { out: defaultComponentDirectory, dryRun: false, force: false }
  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--out':
        if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error('--out 需要指定目录')
        options.out = args[++i]
        break
      case '--force': options.force = true; break
      case '--shared-media': options.sharedMedia = true; break
      case '--dry-run': options.dryRun = true; break
      case '--json': break
      default: throw new Error(`未知 add 参数: ${args[i]}`)
    }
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

function publish(destination, code, force, { action, mode }) {
  if (action === 'skip' || action === 'conflict') return action
  const directory = path.dirname(destination)
  fs.mkdirSync(directory, { recursive: true })
  const temporary = path.join(directory, '.' + randomUUID() + '.tmp')
  const fd = fs.openSync(temporary, 'wx')
  try {
    try {
      fs.writeFileSync(fd, code)
    } finally {
      fs.closeSync(fd)
    }
    if (action === 'create') {
      // Publish complete bytes only if the name is still free.
      try {
        fs.linkSync(temporary, destination)
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
        const current = inspect(destination, code, force)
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

export function addComponent(root, asset, args) {
  const { out, dryRun, force, sharedMedia } = addOptions(args)
  const snippet = readComponentSnippet(root, asset.slug)
  const basename = componentBasename(asset.slug)
  const directory = path.resolve(out)
  const destination = path.join(directory, basename + '.tsx')
  const { code, media } = sharedMedia ? withSharedMedia(snippet.code, '.') : snippet
  const source = Buffer.from(code)
  const component = inspect(destination, source, force)
  const report = {
    slug: asset.slug, destination, dryRun, componentName: snippet.componentName,
    importStatement: `import { ${snippet.componentName} } from './${basename}'`,
    dependencies: snippet.dependencies, action: component.action,
  }
  if (sharedMedia) {
    if (media.size) {
      const mediaDir = path.join(directory, 'media')
      const stat = fs.lstatSync(mediaDir, { throwIfNoEntry: false })
      if (stat && !stat.isDirectory()) throw new Error(`图片目标不是普通目录: ${mediaDir}`)
    }
    const images = Array.from(media, ([file, bytes]) => {
      const target = path.join(directory, file)
      return { file, target, bytes, plan: inspect(target, bytes, force) }
    })
    report.media = images.map(({ file, plan }) => ({ file, action: plan.action }))
    if (images.some(({ plan }) => plan.action === 'conflict')) report.action = 'conflict'
    if (dryRun) return report
    // Publish complete, content-addressed images before making the TSX visible.
    // Concurrent installs can reuse them, including after an interrupted install.
    for (const [index, { target, bytes, plan }] of images.entries()) {
      if (report.action === 'conflict') {
        if (['create', 'replace'].includes(plan.action)) report.media[index].action = 'blocked'
        continue
      }
      const action = publish(target, bytes, force, plan)
      report.media[index].action = action
      if (action === 'conflict') report.action = 'conflict'
    }
  }
  if (!dryRun && report.action !== 'conflict') report.action = publish(destination, source, force, component)
  return report
}
