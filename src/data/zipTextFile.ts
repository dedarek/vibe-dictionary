// A single stored ZIP entry preserves leading dots that browsers strip from downloads.
export function zipTextFile(filename: string, text: string) {
  const encoder = new TextEncoder()
  const name = encoder.encode(filename)
  const data = encoder.encode(text)
  let crc = 0xffffffff
  for (const byte of data) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
  }

  const local = new DataView(new ArrayBuffer(30))
  local.setUint32(0, 0x04034b50, true)
  local.setUint16(4, 20, true) // ZIP 2.0
  local.setUint16(6, 0x800, true) // UTF-8 filename
  local.setUint16(12, 33, true) // DOS date 1980-01-01
  local.setUint32(14, ~crc, true)
  local.setUint32(18, data.length, true)
  local.setUint32(22, data.length, true)
  local.setUint16(26, name.length, true)

  const directory = new DataView(new ArrayBuffer(46))
  directory.setUint32(0, 0x02014b50, true)
  directory.setUint16(4, 20, true)
  // Version through extra-field length have the same layout in both headers.
  new Uint8Array(directory.buffer, 6, 26).set(new Uint8Array(local.buffer, 4, 26))

  const end = new DataView(new ArrayBuffer(22))
  end.setUint32(0, 0x06054b50, true)
  end.setUint16(8, 1, true)
  end.setUint16(10, 1, true)
  end.setUint32(12, directory.byteLength + name.length, true)
  end.setUint32(16, local.byteLength + name.length + data.length, true)
  return [local.buffer, name, data, directory.buffer, name, end.buffer]
}
