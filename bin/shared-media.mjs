import { createHash } from 'node:crypto'

const extensions = new Map([
  ['image/jpeg', 'jpg'], ['image/png', 'png'], ['image/svg+xml', 'svg'], ['image/webp', 'webp'],
])
const mimeByExtension = new Map([...extensions].map(([mime, extension]) => [extension, mime]))

export function mediaMimeType(file) {
  return mimeByExtension.get(file.slice(file.lastIndexOf('.') + 1))
}

// Only rewrite the image accessors emitted by generate-snippets. Leave other
// string literals (including examples of data URIs) in the component alone.
const accessor = /^(\/\/ Embedded [^\r\n]+\nfunction vibeImage\d+\(\) \{\n  return )"data:([^;"]+);base64,([A-Za-z0-9+/]+=*)";\n\}/gm

export function withSharedMedia(source, mediaBase = '..') {
  const media = new Map()
  const code = source.replace(accessor, (_, prefix, mime, base64) => {
    const extension = extensions.get(mime)
    if (!extension) throw new Error(`Unsupported embedded media type: ${mime}`)
    const bytes = Buffer.from(base64, 'base64')
    const digest = createHash('sha256').update(bytes).digest('hex')
    const file = `media/${digest}.${extension}`
    media.set(file, bytes)
    return prefix + `new URL("${mediaBase}/${file}", import.meta.url).href;\n}`
  })
  return { code, media }
}
