import license from '../../LICENSE?raw'
import boardLicense from '../boardui/LICENSE?raw'
import tokenLicense from '../boardui/components/base/token-input/LICENSE?raw'
import { selectedAssets } from '../../bin/curation-rules.mjs'
import { kitComponent, kitDocuments } from '../../bin/kit-format.mjs'
import { getSnippet } from '../snippets'
import { EFFECTS, type EffectItem } from './effects'
import { zipTextFiles } from './zipTextFile'

export async function exportDesignKit(favorites: ReadonlySet<string>, deleted: ReadonlySet<string>, signal: AbortSignal) {
  const chosen = selectedAssets(EFFECTS, favorites, deleted, 'slug')
  const preferred: EffectItem[] = chosen.preferred
  const entries: [string, string][] = [['components/', '']]
  const components: ReturnType<typeof kitComponent>[] = []
  // Bound simultaneous source requests while keeping catalog order in the manifest.
  for (let i = 0; i < preferred.length; i += 6) {
    const batch = preferred.slice(i, i + 6)
    const snippets = await Promise.all(batch.map(asset => getSnippet(asset.slug, signal)))
    for (const [index, snippet] of snippets.entries()) {
      const component = kitComponent(batch[index], snippet)
      components.push(component)
      entries.push([component.file, snippet.code])
    }
  }
  signal.throwIfAborted()
  const { documents } = kitDocuments(chosen, components)
  entries.push(...Object.entries<string>(documents), ['LICENSE', license],
    ['licenses/BoardUI-MIT.txt', boardLicense], ['licenses/token-input-Apache-2.0.txt', tokenLicense])
  return new File(zipTextFiles(entries), 'vibe-design-kit.zip', { type: 'application/zip' })
}
