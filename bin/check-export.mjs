import fs from 'node:fs'
import path from 'node:path'

export function checkExportDirectory(directory, emit) {
  const issues = []
  const directories = new Set()
  const remaining = new Map()

  // Enumerate only expected, real directories. One issue identifies an entire
  // missing or replaced subtree, including a symlink at the export root.
  function inspect(file, isDirectory) {
    const entry = remaining.get(file)
    remaining.delete(file)
    if (!entry) issues.push({ file, issue: 'missing' })
    else if (!(isDirectory ? entry.isDirectory() : entry.isFile())) issues.push({ file, issue: 'wrong-type' })
    else return true
    return false
  }
  function mkdir(file) {
    if (file !== '.' && !directories.has(path.posix.dirname(file))) return
    if (!inspect(file, true)) return
    directories.add(file)
    for (const entry of fs.readdirSync(path.join(directory, file), { withFileTypes: true })) {
      remaining.set(path.posix.join(file, entry.name), entry)
    }
  }
  function write(file, bytes) {
    if (!directories.has(path.posix.dirname(file)) || !inspect(file, false)) return
    if (!fs.readFileSync(path.join(directory, file)).equals(Buffer.from(bytes))) issues.push({ file, issue: 'different' })
  }

  remaining.set('.', fs.lstatSync(directory, { throwIfNoEntry: false }))
  mkdir('.')
  const summary = emit({ mkdir, write })
  for (const file of remaining.keys()) issues.push({ file, issue: 'unexpected' })
  issues.sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : 0)
  return { ...summary, ok: !issues.length, issues }
}
