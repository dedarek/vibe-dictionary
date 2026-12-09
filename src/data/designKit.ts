import license from '../../LICENSE?raw'
import boardLicense from '../boardui/LICENSE?raw'
import tokenLicense from '../boardui/components/base/token-input/LICENSE?raw'
import { selectedAssets } from '../../bin/curation-rules.mjs'
import { kitComponent, kitDocuments } from '../../bin/kit-format.mjs'
import { getSnippet } from '../snippets'
import { EFFECTS, type EffectItem } from './effects'
import { storedText, zipFileParts } from './zipTextFile'

async function compressedText(filename: string, text: string, signal: AbortSignal) {
  signal.throwIfAborted()
  const entry = storedText(filename, text)
  if (!entry.size || typeof CompressionStream === 'undefined') return entry
  let deflate: CompressionStream
  try {
    deflate = new CompressionStream('deflate-raw')
  } catch (error) {
    // Some browsers support gzip and zlib-wrapped deflate only.
    if (error instanceof TypeError) return entry
    throw error
  }
  const compressed = new Blob([entry.data]).stream().pipeThrough(deflate, { signal })
  const data = new Uint8Array(await new Response(compressed).arrayBuffer())
  signal.throwIfAborted()
  return data.byteLength < entry.size ? { ...entry, data, method: 8 } : entry
}

export async function exportDesignKit(favorites: ReadonlySet<string>, deleted: ReadonlySet<string>, signal: AbortSignal) {
  const chosen = selectedAssets(EFFECTS, favorites, deleted, 'slug')
  const preferred: EffectItem[] = chosen.preferred
  signal.throwIfAborted()
  const entries = [storedText('components/', '')]
  const components: ReturnType<typeof kitComponent>[] = []
  // Bound simultaneous source requests while keeping catalog order in the manifest.
  for (let i = 0; i < preferred.length; i += 6) {
    const batch = preferred.slice(i, i + 6)
    const files = await Promise.all(batch.map(async asset => {
      const snippet = await getSnippet(asset.slug, signal)
      const component = kitComponent(asset, snippet)
      return { component, entry: await compressedText(component.file, snippet.code, signal) }
    }))
    for (const file of files) {
      components.push(file.component)
      entries.push(file.entry)
    }
  }
  signal.throwIfAborted()
  const { documents } = kitDocuments(chosen, components)
  const textFiles: Record<string, string> = {
    ...documents, LICENSE: license,
    'licenses/BoardUI-MIT.txt': boardLicense, 'licenses/token-input-Apache-2.0.txt': tokenLicense,
  }
  for (const [filename, text] of Object.entries(textFiles)) {
    entries.push(await compressedText(filename, text, signal))
  }
  signal.throwIfAborted()
  return new File(zipFileParts(entries), 'vibe-design-kit.zip', { type: 'application/zip' })
}
