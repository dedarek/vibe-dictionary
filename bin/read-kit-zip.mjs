import fs from 'node:fs'
import { inflateRawSync } from 'node:zlib'
import { storedEntry, zipFileParts } from './zip-format.mjs'

export function readKitZip(archive) {
  const limit = 128 * 1024 * 1024
  if (fs.statSync(archive).size > limit) throw new Error('Kit ZIP exceeds the 128 MiB verification limit.')
  const zip = fs.readFileSync(archive)
  const entries = new Map()
  const records = []
  let totalSize = 0
  let offset = 0
  while (offset + 30 <= zip.length && zip.readUInt32LE(offset) === 0x04034b50) {
    const method = zip.readUInt16LE(offset + 8)
    const size = zip.readUInt32LE(offset + 22)
    const packedSize = zip.readUInt32LE(offset + 18)
    const start = offset + 30 + zip.readUInt16LE(offset + 26)
    const end = start + packedSize
    totalSize += size
    if (totalSize > limit) throw new Error('Expanded kit ZIP exceeds the 128 MiB verification limit.')
    if (end > zip.length || records.length >= 0xffff - 1) throw new Error('Invalid kit ZIP entry bounds.')
    const filename = zip.toString('latin1', offset + 30, start)
    const directory = filename.endsWith('/')
    const file = directory ? filename.slice(0, -1) : filename
    if (!file.split('/').every(part => /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(part))) {
      throw new Error('Invalid kit ZIP path.')
    }
    if (entries.has(file)) throw new Error(`Duplicate kit ZIP entry: ${file}`)
    if ((method !== 0 && method !== 8) || (directory && (size || method)) || (method === 0 && packedSize !== size)) {
      throw new Error(`Invalid kit ZIP entry: ${file}`)
    }
    const data = zip.subarray(start, end)
    let bytes = data
    if (method === 8) {
      const { buffer, engine } = inflateRawSync(data, {
        info: true, maxOutputLength: Math.max(1, size), chunkSize: Math.max(64, Math.min(size, 16 * 1024)),
      })
      if (engine.bytesWritten !== packedSize) throw new Error(`Invalid deflate stream: ${file}`)
      bytes = buffer
    }
    if (bytes.length !== size) throw new Error(`Incorrect kit ZIP entry size: ${file}`)
    records.push({ ...storedEntry(filename, bytes), method, data })
    entries.set(file, directory ? null : bytes)
    offset = end
  }

  // The gallery and CLI share the same ZIP writer. Rebuild the headers around
  // the original compressed streams to check the CRCs, index, offsets and end
  // record without depending on a particular compressor's output.
  offset = 0
  for (const part of zipFileParts(records)) {
    const expected = Buffer.from(part.buffer, part.byteOffset, part.byteLength)
    if (!expected.equals(zip.subarray(offset, offset + part.byteLength))) throw new Error('Invalid kit ZIP headers or checksum.')
    offset += part.byteLength
  }
  if (offset !== zip.length) throw new Error('Unexpected data after kit ZIP.')

  // The gallery stores license files without an explicit licenses/ entry.
  for (const { filename } of records) {
    const slash = filename.lastIndexOf('/')
    if (slash >= 0 && !filename.endsWith('/')) {
      const parent = filename.slice(0, slash)
      if (!entries.has(parent)) entries.set(parent, null)
    }
  }
  return entries
}
