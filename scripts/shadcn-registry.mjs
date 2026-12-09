import { createRegistryItemReader, registryEntry } from '../bin/shadcn-item.mjs'

export function shadcnRegistry(root, effects) {
  const entries = new Map(effects.map(asset => [asset.slug, registryEntry(asset)]))
  if (entries.has('registry')) throw new Error('The slug "registry" is reserved for the shadcn index.')
  const index = {
    $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'vibe-dictionary',
    homepage: 'https://dedarek.github.io/vibe-dictionary/', items: [...entries.values()],
  }
  const item = createRegistryItemReader(root)

  return {
    name: 'vibe-shadcn-registry',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'r/registry.json', source: JSON.stringify(index) })
      for (const entry of entries.values()) {
        this.emitFile({ type: 'asset', fileName: 'r/' + entry.name + '.json', source: JSON.stringify(item(entry)) })
      }
    },
    configureServer(server) {
      server.middlewares.use(server.config.base + 'r', (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next()
        const pathname = req.url.split('?')[0]
        const slug = /^\/([a-z0-9-]+)\.json$/.exec(pathname)?.[1]
        const entry = entries.get(slug)
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        if (slug !== 'registry' && !entry) {
          res.statusCode = 404
          return res.end(JSON.stringify({ error: 'Unknown registry item.' }))
        }
        const payload = entry ? item(entry) : index
        res.end(req.method === 'HEAD' ? undefined : JSON.stringify(payload))
      })
    },
  }
}
