import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, readComponentSnippet } from '../bin/add-component.mjs'

const schema = 'https://ui.shadcn.com/schema/'
const hostPackages = new Set(['react', 'react-dom', 'tailwindcss'])

export function shadcnRegistry(root, effects) {
  const entries = new Map(effects.map(({ slug, name, description, category, brands = [] }) => [
    slug, { name: slug, type: 'registry:component', title: name, description, categories: [category, ...brands] },
  ]))
  if (entries.has('registry')) throw new Error('The slug "registry" is reserved for the shadcn index.')
  const index = {
    $schema: schema + 'registry.json', name: 'vibe-dictionary',
    homepage: 'https://dedarek.github.io/vibe-dictionary/', items: [...entries.values()],
  }
  const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

  function notice(source, filename) {
    const file = 'vibe/licenses/' + filename
    return { type: 'registry:file', path: file, target: '@components/' + file, content: fs.readFileSync(path.join(root, source), 'utf8') }
  }
  const mit = notice('LICENSE', 'vibe-dictionary-MIT.txt')
  const boardMit = notice('src/boardui/LICENSE', 'BoardUI-MIT.txt')
  const tokenApache = notice('src/boardui/components/base/token-input/LICENSE', 'token-input-Apache-2.0.txt')

  function item(entry) {
    const { code, componentName, dependencies, sourceType } = readComponentSnippet(root, entry.name)
    const file = 'vibe/' + componentBasename(entry.name) + '.tsx'
    const files = [{ type: entry.type, path: file, target: '@components/' + file, content: code }, mit]
    if (sourceType === 'boardui') files.push(boardMit)
    if (entry.name === 'token-input') files.push(tokenApache)
    return {
      $schema: schema + 'registry-item.json', ...entry, files,
      dependencies: dependencies.filter(dep => !hostPackages.has(dep)).map(dep => {
        const range = devDependencies[dep]
        if (!range) throw new Error(`Missing dependency range for ${dep} in ${entry.name}`)
        return dep + '@' + range
      }),
      docs: `Import the named export ${componentName} from ${file} under your components alias.`,
    }
  }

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
