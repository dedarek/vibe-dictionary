import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { allComponentNotices } from './component-notices.mjs'

export const integrityFile = 'src/data/asset-integrity.json'
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')

export function verifyAssetDigest(index, file, bytes) {
  if (!Object.hasOwn(index, file)) throw new Error(`${integrityFile}: missing digest for ${file}.`)
  if (index[file] !== sha256(bytes)) throw new Error(`${file}: SHA-256 differs from the packaged integrity manifest.`)
}

export function readIntegrityManifest(file, slugs) {
  const contents = fs.readFileSync(file, 'utf8')
  let index
  try {
    index = JSON.parse(contents)
  } catch (error) {
    throw new Error(`${file}: ${error.message}`, { cause: error })
  }
  if (!index || typeof index !== 'object' || Array.isArray(index) ||
      !Object.values(index).every(value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value))) {
    throw new Error(`${file}: invalid SHA-256 integrity manifest.`)
  }
  if (slugs) {
    const expected = [
      ...allComponentNotices.map(notice => notice.source),
      ...Array.from(slugs, slug => `public/snippets/${slug}.json`),
    ]
    if (expected.length !== Object.keys(index).length || expected.some(file => !Object.hasOwn(index, file))) {
      throw new Error('Integrity manifest entries differ from the packaged catalog and notices.')
    }
  }
  return index
}

export function readVerifiedAsset(root, file, digests = readIntegrityManifest(path.join(root, integrityFile))) {
  const bytes = fs.readFileSync(path.join(root, file))
  verifyAssetDigest(digests, file, bytes)
  return bytes
}
