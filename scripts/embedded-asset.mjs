import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const mimeTypes = { '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' }
const assets = new Map()

export function embeddedAsset(url) {
  if (!assets.has(url)) {
    const file = path.join(root, 'public', url)
    let mime = mimeTypes[path.extname(url)]
    let bytes = fs.readFileSync(file)
    if (bytes.length > 16_384 && mime !== 'image/svg+xml') {
      // Reuse the reviewed preview only while it matches this exact source image.
      const digest = createHash('sha256').update(bytes).digest('hex')
      const preview = path.join(root, 'scripts/snippet-media', `${path.basename(file)}.${digest}.webp`)
      if (fs.existsSync(preview)) {
        bytes = fs.readFileSync(preview)
        mime = 'image/webp'
      }
    }
    assets.set(url, `data:${mime};base64,${bytes.toString('base64')}`)
  }
  return assets.get(url)
}
