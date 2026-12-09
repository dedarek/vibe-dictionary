import { createHash } from 'node:crypto'
import fs from 'node:fs'
import { allComponentNotices } from './component-notices.mjs'

export const integrityFile = 'src/data/asset-integrity.json'
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')

export function readIntegrityManifest(file, slugs) {
  const index = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (!index || typeof index !== 'object' || Array.isArray(index) ||
      !Object.values(index).every(value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value))) {
    throw new Error('Invalid SHA-256 integrity manifest.')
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
