import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

export function checkExportFile(destination, bytes) {
  const stat = fs.lstatSync(destination, { throwIfNoEntry: false })
  let issue
  if (!stat) issue = 'missing'
  else if (!stat.isFile()) issue = 'wrong-type'
  else if (stat.size !== bytes.length || !fs.readFileSync(destination).equals(bytes)) issue = 'different'
  return { ok: !issue, issues: issue ? [{ file: path.basename(destination), issue }] : [] }
}

export function publishExportFile(destination, bytes) {
  const directory = path.dirname(destination)
  fs.mkdirSync(directory, { recursive: true })
  const temporary = path.join(directory, '.' + randomUUID() + '.tmp')
  try {
    fs.writeFileSync(temporary, bytes, { flag: 'wx' })
    // Publish complete bytes only if another exporter has not claimed the name.
    fs.linkSync(temporary, destination)
  } finally {
    fs.rmSync(temporary, { force: true })
  }
}
