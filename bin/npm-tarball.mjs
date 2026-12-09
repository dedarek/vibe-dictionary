import { gzipSync } from 'node:zlib'

// Kit paths are generated locally. Store their directory in the USTAR prefix
// so a media hash or component basename has the whole 100-byte name field.
export function createNpmTarball() {
  const blocks = []
  function append(file, content, directory) {
    const parts = file.split('/')
    const name = parts.pop()
    const prefix = ['package', ...parts].join('/')
    if (Buffer.byteLength(name) > 100 || Buffer.byteLength(prefix) > 155) {
      throw new Error(`Kit path exceeds the USTAR header limit: ${file}`)
    }
    const bytes = Buffer.from(content)
    const header = Buffer.alloc(512)
    header.write(name)
    header.write(directory ? '0000755' : '0000644', 100)
    header.write('0000000', 108) // uid
    header.write('0000000', 116) // gid
    header.write(bytes.length.toString(8).padStart(11, '0'), 124)
    header.write('00000000000', 136) // fixed mtime for reproducible archives
    header.fill(0x20, 148, 156)
    header.write(directory ? '5' : '0', 156)
    header.write('ustar\0' + '00', 257)
    header.write(prefix, 345)
    const checksum = header.reduce((sum, value) => sum + value, 0)
    header.write(checksum.toString(8).padStart(6, '0') + '\0 ', 148)
    blocks.push(header, bytes, Buffer.alloc((512 - bytes.length % 512) % 512))
  }
  return {
    mkdir: file => append(file, '', true),
    write: (file, content) => append(file, content, false),
    finish: () => gzipSync(Buffer.concat([...blocks, Buffer.alloc(1024)])),
  }
}
