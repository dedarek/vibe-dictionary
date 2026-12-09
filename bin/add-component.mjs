import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { snippetIssue } from './doctor.mjs'

export const defaultComponentDirectory = 'src/components/vibe'

export function componentBasename(slug) {
  return slug.split('-').map(word => word.replace(/^\d*[a-z]/, prefix => prefix.toUpperCase())).join('')
}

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

export function addComponent(root, asset, args) {
  const { out, dryRun, force } = addOptions(args)
  const snippet = readComponentSnippet(root, asset.slug)
  const code = Buffer.from(snippet.code)
  const basename = componentBasename(asset.slug)
  const directory = path.resolve(out)
  const destination = path.join(directory, basename + '.tsx')
  const report = {
    slug: asset.slug, destination, dryRun, componentName: snippet.componentName,
    importStatement: `import { ${snippet.componentName} } from './${basename}'`,
    dependencies: snippet.dependencies,
  }
  let { action, mode } = inspect(destination, code, force)
  if (dryRun || action === 'skip' || action === 'conflict') return { ...report, action }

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
    return { ...report, action }
  } finally {
    fs.rmSync(temporary, { force: true })
  }
}
