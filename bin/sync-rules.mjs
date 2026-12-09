import fs from 'node:fs'
import path from 'node:path'
import { compactRules, selectedProjectAssets } from './curation-rules.mjs'

const begin = '<!-- vibe-dict:begin -->'
const end = '<!-- vibe-dict:end -->'

// Instruction files can include the markers as examples in fenced code.
function scanMarkdown(body) {
  const markers = []
  let fence = ''
  let hasRulesHeading = false
  for (const match of body.matchAll(/^[^\r\n]+/gm)) {
    const line = match[0]
    const delimiter = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      if (delimiter?.[1].startsWith(fence) && !delimiter[2].trim()) fence = ''
    } else if (delimiter && !(delimiter[1][0] === '`' && delimiter[2].includes('`'))) {
      fence = delimiter[1]
    } else if (line === begin || line === end) {
      markers.push(match)
    } else if (line === '# Vibe Dictionary design rules') {
      hasRulesHeading = true
    }
  }
  return { markers, hasRulesHeading, fence }
}

function mergeRules(original, rules) {
  const bom = original.startsWith('\uFEFF') ? '\uFEFF' : ''
  const body = original.slice(bom.length)
  const eol = body.match(/\r?\n/)?.[0] ?? '\n'
  const block = begin + eol + rules.replaceAll('\n', eol) + end
  const { markers, hasRulesHeading, fence } = scanMarkdown(body)
  if (markers.length) {
    if (markers.length !== 2 || markers[0][0] !== begin || markers[1][0] !== end) {
      throw new Error('Expected one ordered pair of vibe-dict markers. Check the marked section.')
    }
    return bom + body.slice(0, markers[0].index) + block + body.slice(markers[1].index + end.length)
  }
  // Adopt an unedited gallery/CLI export. A stale or manually merged copy
  // needs explicit boundaries so that old bans cannot survive a later sync.
  const normalized = body.replaceAll('\r\n', '\n')
  if (normalized === rules || normalized === rules.trimEnd()) return bom + block + (body.endsWith('\n') ? eol : '')
  if (hasRulesHeading) {
    throw new Error(`Mark the existing design rules with ${begin} and ${end} on separate lines, then sync again.`)
  }
  if (fence) throw new Error('Close the Markdown code fence before appending design rules.')
  const separator = !body || body.endsWith(eol + eol) ? '' : body.endsWith('\n') ? eol : eol + eol
  return original + separator + block + eol
}

function readTarget(file) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false })
  if (!stat) return { text: '', stat }
  if (!stat.isFile()) throw new Error(`Expected a regular rules file: ${file}`)
  const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(fs.readFileSync(file))
  if (text.includes('\0')) throw new Error(`Expected UTF-8 text: ${file}`)
  return { text, stat }
}

export function syncRules(effects, store, output, check) {
  const destination = path.resolve(output)
  if (path.extname(destination).toLowerCase() !== '.md' && path.basename(destination) !== '.cursorrules') {
    throw new Error('Use a Markdown file or .cursorrules as the destination.')
  }
  const file = fs.lstatSync(destination, { throwIfNoEntry: false })?.isSymbolicLink()
    ? fs.realpathSync(destination) : destination

  function plan() {
    const library = store.read()
    const { text, stat } = readTarget(file)
    const prefs = stat && fs.statSync(library.preferencesFile, { throwIfNoEntry: false })
    if (prefs && prefs.dev === stat.dev && prefs.ino === stat.ino) {
      throw new Error('Choose a rules file separate from project preferences.')
    }
    const rules = compactRules(selectedProjectAssets(effects, library))
    const merged = mergeRules(text, rules)
    const action = merged === text ? 'unchanged' : stat ? 'update' : 'create'
    return { text, stat, merged, report: { destination, preferencesFile: library.preferencesFile, action, check } }
  }

  const initial = plan()
  if (check || initial.report.action === 'unchanged') return initial.report
  fs.mkdirSync(path.dirname(file), { recursive: true })
  // The sibling lock holds the complete staged document. Re-read both the
  // preferences and the destination after acquiring it.
  const lock = file + '.vibe-dict.lock'
  const fd = fs.openSync(lock, 'wx', 0o600)
  let renamed = false
  try {
    const { text, stat, merged, report } = plan()
    if (report.action === 'unchanged') return report
    fs.writeFileSync(fd, merged)
    fs.fchmodSync(fd, stat ? stat.mode & 0o777 : 0o666 & ~process.umask())
    if (stat) {
      const current = readTarget(file)
      if (current.text !== text || current.stat?.ino !== stat.ino || current.stat.mode !== stat.mode) {
        throw new Error(`Rules file changed during sync. Retry: ${file}`)
      }
      fs.renameSync(lock, file)
      renamed = true
    } else {
      fs.linkSync(lock, file)
    }
    return report
  } finally {
    fs.closeSync(fd)
    if (!renamed) fs.unlinkSync(lock)
  }
}
