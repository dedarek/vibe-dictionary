import path from 'node:path'

// Rollup provides a fresh module graph for each build, including watch rebuilds.
const sharedByEntry = new WeakMap()
const esm = '/lucide-react/dist/esm/'

function sharedGlyphs(entry, getModuleInfo) {
  const consumers = new Map()
  for (const importer of entry.importers) {
    for (const node of getModuleInfo(importer).ast?.body ?? []) {
      if (node.type !== 'ImportDeclaration' || node.source.value !== 'lucide-react') continue
      for (const specifier of node.specifiers) {
        if (specifier.type !== 'ImportSpecifier') continue
        const name = specifier.imported.name
        if (!consumers.has(name)) consumers.set(name, new Set())
        consumers.get(name).add(importer)
      }
    }
  }
  const shared = new Set()
  for (const [source, aliases] of Object.entries(entry.exportedBindings)) {
    // Aliases such as Sidebar and PanelLeft render the same glyph.
    const users = new Set(aliases.flatMap(name => [...(consumers.get(name) ?? [])]))
    if (users.size > 1) shared.add(path.posix.join(path.posix.dirname(entry.id), source))
  }
  return shared
}

export function lucideChunk(id, { getModuleInfo }) {
  if (!id.includes(esm)) return
  if (!id.includes(esm + 'icons/')) return 'icons'

  const barrel = getModuleInfo(id).importers.find(file => file.endsWith(esm + 'lucide-react.js'))
  if (!barrel) return
  const entry = getModuleInfo(barrel)
  if (!sharedByEntry.has(entry)) sharedByEntry.set(entry, sharedGlyphs(entry, getModuleInfo))
  // Rollup places the remaining glyphs with their consumers.
  if (sharedByEntry.get(entry).has(id)) return 'icons'
}
