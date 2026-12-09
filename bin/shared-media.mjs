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
const accessor = /^(\/\/ Embedded [^\r\n]+\n)(function (vibeImage\d+)\(\) \{\n  return )"data:([^;"]+);base64,([A-Za-z0-9+/]+=*)";\n\}/gm

export function withSharedMedia(source, mediaBase = '..', { staticImports = false } = {}) {
  const media = new Map()
  const code = source.replace(accessor, (_, comment, accessorBody, name, mime, base64) => {
    const extension = extensions.get(mime)
    if (!extension) throw new Error(`Unsupported embedded media type: ${mime}`)
    const bytes = Buffer.from(base64, 'base64')
    const digest = createHash('sha256').update(bytes).digest('hex')
    const file = `media/${digest}.${extension}`
    media.set(file, bytes)
    const specifier = JSON.stringify(`${mediaBase}/${file}`)
    if (staticImports) {
      // A dependency pre-bundle can relocate the TSX. Let the bundler resolve
      // each image at the import site before moving the component.
      let binding = name + 'Url'
      while (source.includes(binding)) binding += '_'
      return `import ${binding} from ${specifier};\n${accessorBody}${binding};\n}`
    }
    return comment + accessorBody + `new URL(${specifier}, import.meta.url).href;\n}`
  })
  return { code, media }
}
