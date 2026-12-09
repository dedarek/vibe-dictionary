import { storedEntry, zipFileParts } from '../../bin/zip-format.mjs'

export { zipFileParts }

const encoder = new TextEncoder()

export function storedText(filename: string, text: string) {
  return storedEntry(filename, encoder.encode(text))
}

export function zipTextFiles(entries: [string, string][]) {
  return zipFileParts(entries.map(([filename, text]) => storedText(filename, text)))
}
