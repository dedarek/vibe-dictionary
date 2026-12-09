import { createRegistryItemReader, registryIndex } from '../bin/shadcn-item.mjs'

export function shadcnRegistry(root, effects) {
  const index = registryIndex(effects)
  const entries = new Map(index.items.map(entry => [entry.name, entry]))

  return {
    name: 'vibe-shadcn-registry',
    generateBundle() {
      const item = createRegistryItemReader(root)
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
        // Each dev request sees the latest generated manifest and license files.
        const payload = entry ? createRegistryItemReader(root)(entry) : index
        res.end(req.method === 'HEAD' ? undefined : JSON.stringify(payload))
      })
    },
  }
}
