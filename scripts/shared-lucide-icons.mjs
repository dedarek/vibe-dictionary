import path from 'node:path'

// Rollup provides a fresh module graph for each build, including watch rebuilds.
const sharedByEntry = new WeakMap()
const esm = '/lucide-react/dist/esm/'

function firstViewModules({ getModuleIds, getModuleInfo }) {
  const modules = new Set()
  function visit(id) {
    if (modules.has(id)) return
    modules.add(id)
    for (const dependency of getModuleInfo(id)?.importedIds ?? []) visit(dependency)
  }
  // The default Apple gallery mounts the authentic cases and preloads the
  // nearby Bento Grid card. Include their static imports, never dynamic packs.
  for (const id of getModuleIds()) {
    if (getModuleInfo(id).isEntry || id.endsWith('/src/demos/BigTechAuthenticCasesDemos.tsx')
      || id.endsWith('/src/demos/VisualStyleDemos.tsx')) visit(id)
  }
  return modules
}

function sharedGlyphs(entry, graph) {
  const firstView = firstViewModules(graph)
  const consumers = new Map()
  for (const importer of entry.importers) {
    for (const node of graph.getModuleInfo(importer).ast?.body ?? []) {
      if (node.type !== 'ImportDeclaration' || node.source.value !== 'lucide-react') continue
      for (const specifier of node.specifiers) {
        if (specifier.type !== 'ImportSpecifier') continue
        const name = specifier.imported.name
        if (!consumers.has(name)) consumers.set(name, new Set())
        consumers.get(name).add(importer)
      }
    }
  }
  const shared = new Map()
  for (const [source, aliases] of Object.entries(entry.exportedBindings)) {
    // Aliases such as Sidebar and PanelLeft render the same glyph.
    const users = new Set(aliases.flatMap(name => [...(consumers.get(name) ?? [])]))
    if (users.size < 2) continue
    const chunk = [...users].some(id => firstView.has(id)) ? 'icons' : 'icons-demos'
    shared.set(path.posix.join(path.posix.dirname(entry.id), source), chunk)
  }
  return shared
}

export function lucideChunk(id, graph) {
  if (!id.includes(esm)) return
  if (!id.includes(esm + 'icons/')) return 'icons'

  const barrel = graph.getModuleInfo(id).importers.find(file => file.endsWith(esm + 'lucide-react.js'))
  if (!barrel) return
  const entry = graph.getModuleInfo(barrel)
  if (!sharedByEntry.has(entry)) sharedByEntry.set(entry, sharedGlyphs(entry, graph))
  // Rollup places single-consumer glyphs with their components.
  return sharedByEntry.get(entry).get(id)
}
