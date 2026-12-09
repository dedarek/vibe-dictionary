const encoder = new TextEncoder()

export function storedText(filename: string, text: string) {
  const data = encoder.encode(text)
  let crc = 0xffffffff
  for (const byte of data) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
  }
  return { filename, data, size: data.byteLength, crc: ~crc, method: 0 }
}

export function zipTextFiles(entries: [string, string][]) {
  return zipFileParts(entries.map(([filename, text]) => storedText(filename, text)))
}

// Local and central headers use the CRC and length of the original UTF-8
// text. Offsets use the bytes actually written to the archive.
export function zipFileParts(entries: ReturnType<typeof storedText>[]) {
  const files: BlobPart[] = []
  const central: BlobPart[] = []
  let offset = 0
  let centralBytes = 0

  for (const { filename, data, size, crc, method } of entries) {
    const name = encoder.encode(filename)

    const local = new DataView(new ArrayBuffer(30))
    local.setUint32(0, 0x04034b50, true)
    local.setUint16(4, 20, true)
    local.setUint16(6, 0x800, true) // UTF-8 filename
    local.setUint16(8, method, true)
    local.setUint16(12, 33, true) // DOS date 1980-01-01
    local.setUint32(14, crc, true)
    local.setUint32(18, data.length, true)
    local.setUint32(22, size, true)
    local.setUint16(26, name.length, true)
    files.push(local.buffer, name, data)

    const directory = new DataView(new ArrayBuffer(46))
    directory.setUint32(0, 0x02014b50, true)
    directory.setUint16(4, 20, true)
    new Uint8Array(directory.buffer, 6, 26).set(new Uint8Array(local.buffer, 4, 26))
    if (filename.endsWith('/')) directory.setUint32(38, 0x10, true)
    directory.setUint32(42, offset, true)
    central.push(directory.buffer, name)
    offset += local.byteLength + name.length + data.length
    centralBytes += directory.byteLength + name.length
  }

  const end = new DataView(new ArrayBuffer(22))
  end.setUint32(0, 0x06054b50, true)
  end.setUint16(8, entries.length, true)
  end.setUint16(10, entries.length, true)
  end.setUint32(12, centralBytes, true)
  end.setUint32(16, offset, true)
  return [...files, ...central, end.buffer]
}
