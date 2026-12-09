import { createHash } from 'node:crypto'
import { deflateRawSync } from 'node:zlib'
import fs from 'node:fs'
import { isBuiltin } from 'node:module'
import path from 'node:path'
import { readComponentSnippet } from './add-component.mjs'
import { integrityFile, readIntegrityManifest, readVerifiedAsset } from './asset-integrity.mjs'
import { checkArchiveEntries, checkExportDirectory } from './check-export.mjs'
import { checkExportFile, publishExportFile } from './export-file.mjs'
import { createNpmTarball, readKitTarball } from './npm-tarball.mjs'
import { readKitZip } from './read-kit-zip.mjs'
import { storedEntry, zipFileParts } from './zip-format.mjs'
import { hostPackages } from './component-source.mjs'
import { selectedProjectAssets } from './curation-rules.mjs'
import { normalizeSelection } from './curation.mjs'
import { kitComponent, kitDocuments } from './kit-format.mjs'
import { withSharedMedia } from './shared-media.mjs'

const notices = [
  ['LICENSE', 'LICENSE'],
  ['src/boardui/LICENSE', 'licenses/BoardUI-MIT.txt'],
  ['src/boardui/components/base/token-input/LICENSE', 'licenses/token-input-Apache-2.0.txt'],
]

const defaultPackageName = '@vibe-dictionary/kit'

function packageManifest(root, name, components, packages, { lazy, componentStyles }) {
  if (packages.includes(name)) throw new Error(`--package-name 与所选组件的依赖重名: ${name}`)
  const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  const dependencies = {}
  const peerDependencies = {}
  for (const name of packages) {
    const range = devDependencies[name]
    if (!range) throw new Error(`Missing package version for ${name}`)
    const target = hostPackages.has(name) ? peerDependencies : dependencies
    target[name] = range
  }
  return {
    name, private: true, type: 'module',
    exports: {
      ...Object.fromEntries(components.map(({ slug, file }) => ['./' + slug, './' + file])),
      './tailwind.css': './tailwind.css',
      ...(componentStyles && components.length > 0 && { './styles/*.css': './styles/*.css' }),
      ...(lazy && { './react/lazy': './lazy.ts' }),
    },
    files: ['components', 'media', 'tailwind.css', 'manifest.json', 'vibe-library.json', 'AGENTS.md', 'licenses', 'LICENSE',
      ...(lazy ? ['lazy.ts'] : []), ...(componentStyles && components.length ? ['styles'] : [])],
    dependencies, peerDependencies,
  }
}

function emitKit(root, chosen, options, { mkdir, write: writeFile }) {
  // Older callers pass the shared-media flag as the fifth argument.
  const { sharedMedia, packageName = defaultPackageName } = typeof options === 'boolean' ? { sharedMedia: options } : options
  const npmPackage = options.npmPackage || options.packageName !== undefined || options.lazy || options.componentStyles
  const portableName = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/
  if (npmPackage && (!portableName.test(packageName) || packageName.length > 214
    || ['node_modules', 'favicon.ico'].includes(packageName) || isBuiltin(packageName))) {
    throw new Error('--package-name 需要小写 npm 包名，例如 studio-ui 或 @studio/controls')
  }
  const digests = readIntegrityManifest(path.join(root, integrityFile))
  const digest = npmPackage ? createHash('sha256') : null
  function write(file, bytes) {
    // Frame paths and contents so identical packs receive the same npm version.
    digest?.update(file + '\0' + Buffer.byteLength(bytes) + '\0').update(bytes)
    writeFile(file, bytes)
  }
  mkdir('components')
  const writtenMedia = new Set()
  const components = chosen.preferred.map(asset => {
    const snippet = readComponentSnippet(root, asset.slug, digests)
    const component = kitComponent(asset, snippet)
    let code = snippet.code
    if (sharedMedia) {
      const shared = withSharedMedia(code, '..', { staticImports: npmPackage })
      code = shared.code
      component.media = [...shared.media.keys()]
      for (const [asset, bytes] of shared.media) {
        if (writtenMedia.has(asset)) continue
        if (!writtenMedia.size) mkdir('media')
        write(asset, bytes)
        if (npmPackage) write(asset + '.d.ts', 'declare const url: string;\nexport default url;\n')
        writtenMedia.add(asset)
      }
    }
    write(component.file, code)
    return component
  })
  const { documents, dependencies } = kitDocuments(chosen, components)
  for (const [file, text] of Object.entries(documents)) write(file, text)
  mkdir('licenses')
  for (const [source, target] of notices) write(target, readVerifiedAsset(root, source, digests))
  let packageVersion
  if (npmPackage) {
    write('tailwind.css', components.length ? '@source "./components";\n' : '/* No favorite components. */\n')
    if (options.componentStyles && components.length) {
      mkdir('styles')
      for (const { slug, file } of components) {
        write(`styles/${slug}.css`, `@source "../${file}";\n`)
      }
    }
    if (options.lazy) {
      const loaders = components.map(({ slug, componentName }) => {
        const specifier = JSON.stringify(packageName + '/' + slug)
        return `  ${JSON.stringify(slug)}: () => import(${specifier}).then(module => ({ default: module.${componentName} })),`
      })
      write('lazy.ts', ['export const componentLoaders = {', ...loaders, '} as const', ''].join('\n'))
    }
    const manifest = packageManifest(root, packageName, components, dependencies, options)
    const revision = digest.update(JSON.stringify(manifest)).digest('hex').slice(0, 16)
    packageVersion = '0.0.0-kit-' + revision
    writeFile('package.json', JSON.stringify({ ...manifest, version: packageVersion }, null, 2) + '\n')
  }
  return { components: components.length, banned: chosen.banned.length, dependencies,
    ...(sharedMedia && { mediaFiles: writtenMedia.size }), ...(npmPackage && { packageName, packageVersion }) }
}

function kitSelection(effects, library, shortlist) {
  const chosen = selectedProjectAssets(effects, library)
  if (!shortlist) return chosen
  const banned = shortlist.find(asset => library.deleted.has(asset.id))
  if (banned) throw new Error(`拒绝导出: ${banned.slug} 已被用户拉黑`)
  return { preferred: shortlist, banned: chosen.banned }
}

function createKitZip() {
  const entries = []
  return {
    mkdir: file => entries.push(storedEntry(file + '/', Buffer.alloc(0))),
    write(file, content) {
      const entry = storedEntry(file, Buffer.from(content))
      const compressed = deflateRawSync(entry.data)
      entries.push(compressed.length < entry.size ? { ...entry, method: 8, data: compressed } : entry)
    },
    finish: () => Buffer.concat(zipFileParts(entries)),
  }
}

export function exportKitArchive(root, effects, library, output, options = {}) {
  const archive = path.resolve(output)
  const extension = options.tarball ? '.tgz' : '.zip'
  if (path.extname(archive).toLowerCase() !== extension) throw new Error(`压缩包文件名需要以 ${extension} 结尾`)
  if (!options.check && fs.lstatSync(archive, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${archive}`)

  const writer = options.tarball ? createNpmTarball() : createKitZip()
  const chosen = kitSelection(effects, library, options.shortlist)
  const summary = emitKit(root, chosen, { ...options, npmPackage: options.tarball || options.npmPackage }, writer)
  const bytes = writer.finish()
  const report = { archive, ...summary, bytes: bytes.length }
  if (options.check) return { ...report, preferencesFile: library.preferencesFile, ...checkExportFile(archive, bytes) }
  publishExportFile(archive, bytes)
  return report
}

export { exportKitArchive as exportKitZip }

export function checkKit(root, effects, library, output, options = {}) {
  const directory = path.resolve(output)
  const chosen = kitSelection(effects, library, options.shortlist)
  const report = checkExportDirectory(directory, target => emitKit(root, chosen, options, target))
  return { directory, preferencesFile: library.preferencesFile, ...report }
}

// Regenerate both representations from trusted catalog assets and compare them
// with the received files using the selection and format declared by the kit.
export function verifyKit(root, effects, library, output, shortlist) {
  return inspectKit(root, effects, library, output, shortlist).report
}

export function inspectKit(root, effects, library, output, shortlist) {
  const location = path.resolve(output)
  const stat = fs.lstatSync(location, { throwIfNoEntry: false })
  const extension = path.extname(location).toLowerCase()
  let entries
  if (stat?.isFile() && extension === '.tgz') entries = readKitTarball(location)
  else if (stat?.isFile() && extension === '.zip') entries = readKitZip(location)
  else if (!stat?.isDirectory()) throw new Error(`请指定设计包目录、.zip 或 .tgz: ${location}`)
  function metadata(name, optional = false) {
    const file = path.join(location, name)
    let bytes
    if (entries) bytes = entries.get(name)
    else {
      const stat = fs.lstatSync(file, { throwIfNoEntry: false })
      if (stat) bytes = stat.isFile() ? fs.readFileSync(file) : null
    }
    if (bytes === undefined && optional) return
    if (!Buffer.isBuffer(bytes)) throw new Error(`缺少设计包元数据或文件类型不符: ${file}`)
    try {
      const data = JSON.parse(bytes.toString('utf8'))
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('需要 JSON 对象')
      return data
    } catch (error) {
      throw new Error(`${file}: ${error.message}`, { cause: error })
    }
  }
  const bySlug = new Map(effects.map(asset => [asset.slug, asset]))
  const selection = normalizeSelection(metadata('vibe-library.json'), bySlug, path.join(location, 'vibe-library.json'))
  const chosen = selectedProjectAssets(effects, selection)
  // A ranked shortlist can use a different order from the catalog.
  const byId = new Map(chosen.preferred.map(asset => [asset.id, asset]))
  chosen.preferred = Array.from(selection.favorites, id => byId.get(id))
  const manifest = metadata('manifest.json')
  if (!Array.isArray(manifest.components)) throw new Error('manifest.json: 缺少组件列表')
  const pkg = metadata('package.json', !entries || extension !== '.tgz')
  if (pkg && typeof pkg.name !== 'string') throw new Error('package.json: 缺少 npm 包名')
  const options = {
    sharedMedia: manifest.components.some(component => Array.isArray(component?.media)),
    npmPackage: !!pkg, packageName: pkg?.name,
    lazy: Object.hasOwn(pkg?.exports ?? {}, './react/lazy'),
    componentStyles: Object.hasOwn(pkg?.exports ?? {}, './styles/*.css'),
  }
  const emit = target => emitKit(root, chosen, options, target)
  const report = entries ? checkArchiveEntries(entries, emit) : checkExportDirectory(location, emit)
  const bannedSlugs = chosen.preferred.filter(asset => library.deleted.has(asset.id)).map(asset => asset.slug)
  const result = { ...(entries ? { archive: location } : { directory: location }), preferencesFile: library.preferencesFile, ...report, bannedSlugs, ok: report.ok && !bannedSlugs.length }
  if (shortlist) {
    result.selectionMismatch = null
    for (let i = 0; i < Math.max(shortlist.length, chosen.preferred.length); i++) {
      const expected = shortlist[i]?.slug ?? null
      const actual = chosen.preferred[i]?.slug ?? null
      if (expected !== actual) {
        result.selectionMismatch = { position: i + 1, expected, actual }
        result.ok = false
        break
      }
    }
  }
  return { report: result, assets: result.ok ? chosen.preferred : [] }
}

export function exportKit(root, effects, library, output, options = {}) {
  const directory = path.resolve(output)
  if (fs.lstatSync(directory, { throwIfNoEntry: false })) throw new Error(`目标路径已存在: ${directory}`)

  const chosen = kitSelection(effects, library, options.shortlist)
  const parent = path.dirname(directory)
  fs.mkdirSync(parent, { recursive: true })
  const staged = fs.mkdtempSync(path.join(parent, '.vibe-kit-'))
  try {
    const summary = emitKit(root, chosen, options, {
      mkdir: file => fs.mkdirSync(path.join(staged, file)),
      write: (file, bytes) => fs.writeFileSync(path.join(staged, file), bytes, { flag: 'wx' }),
    })
    fs.renameSync(staged, directory)
    return { directory, ...summary }
  } finally {
    fs.rmSync(staged, { recursive: true, force: true })
  }
}
