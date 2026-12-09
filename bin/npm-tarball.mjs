import fs from 'node:fs'
import { gunzipSync, gzipSync } from 'node:zlib'

// Kit paths are generated locally. Store their directory in the USTAR prefix
// so a media hash or component basename has the whole 100-byte name field.
function tarHeader(file, size, directory) {
  const parts = file.split('/')
  const name = parts.pop()
  const prefix = ['package', ...parts].join('/')
  if (Buffer.byteLength(name) > 100 || Buffer.byteLength(prefix) > 155) {
    throw new Error(`Kit path exceeds the USTAR header limit: ${file}`)
  }
  const header = Buffer.alloc(512)
  header.write(name)
  header.write(directory ? '0000755' : '0000644', 100)
  header.write('0000000', 108) // uid
  header.write('0000000', 116) // gid
  header.write(size.toString(8).padStart(11, '0'), 124)
  header.write('00000000000', 136) // fixed mtime for reproducible archives
  header.fill(0x20, 148, 156)
  header.write(directory ? '5' : '0', 156)
  header.write('ustar\0' + '00', 257)
  header.write(prefix, 345)
  const checksum = header.reduce((sum, value) => sum + value, 0)
  header.write(checksum.toString(8).padStart(6, '0') + '\0 ', 148)
  return header
}

export function createNpmTarball() {
  const blocks = []
  function append(file, content, directory) {
    const bytes = Buffer.from(content)
    const header = tarHeader(file, bytes.length, directory)
    blocks.push(header, bytes, Buffer.alloc((512 - bytes.length % 512) % 512))
  }
  return {
    mkdir: file => append(file, '', true),
    write: (file, content) => append(file, content, false),
    finish: () => gzipSync(Buffer.concat([...blocks, Buffer.alloc(1024)])),
  }
}

// The writer emits one USTAR dialect. Rebuild each header before trusting its
// path, type or size so the verifier and the installer see the same entries.
export function readKitTarball(archive) {
  const limit = 128 * 1024 * 1024
  if (fs.statSync(archive).size > limit) throw new Error('Kit tarball exceeds the 128 MiB verification limit.')
  const tar = gunzipSync(fs.readFileSync(archive), { maxOutputLength: limit })
  const entries = new Map()
  let offset = 0
  while (offset + 512 <= tar.length) {
    const header = tar.subarray(offset, offset + 512)
    if (header.every(byte => byte === 0)) {
      if (tar.length !== offset + 1024 || !tar.subarray(offset + 512).every(byte => byte === 0)) break
      return entries
    }
    const name = header.toString('utf8', 0, 100).replace(/\0+$/, '')
    const prefix = header.toString('utf8', 345, 500).replace(/\0+$/, '')
    const parts = prefix.split('/')
    const top = parts.shift()
    parts.push(name)
    if (top !== 'package' || !parts.every(part => /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(part))) {
      throw new Error('Invalid kit tarball path.')
    }
    const file = parts.join('/')
    const size = Number.parseInt(header.toString('ascii', 124, 135), 8)
    const directory = header[156] === 53 // USTAR directory type "5"
    if (!Number.isSafeInteger(size) || (directory && size !== 0) || !tarHeader(file, size, directory).equals(header)) {
      throw new Error(`Invalid export-kit tarball header: ${file}`)
    }
    if (entries.has(file)) throw new Error(`Duplicate kit tarball entry: ${file}`)
    const start = offset + 512
    offset = start + Math.ceil(size / 512) * 512
    if (offset > tar.length || !tar.subarray(start + size, offset).every(byte => byte === 0)) break
    entries.set(file, directory ? null : tar.subarray(start, start + size))
  }
  throw new Error('Truncated or invalid export-kit tarball.')
}

export function checkTarballEntries(entries, emit) {
  const remaining = new Set(entries.keys())
  const issues = []
  function compare(file, expected) {
    if (!remaining.delete(file)) issues.push({ file, issue: 'missing' })
    else {
      const actual = entries.get(file)
      if ((expected === null) !== (actual === null)) issues.push({ file, issue: 'wrong-type' })
      else if (actual && !actual.equals(Buffer.from(expected))) issues.push({ file, issue: 'different' })
    }
  }
  const summary = emit({ mkdir: file => compare(file, null), write: compare })
  for (const file of remaining) issues.push({ file, issue: 'unexpected' })
  issues.sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : 0)
  return { ...summary, issues, ok: !issues.length }
}
