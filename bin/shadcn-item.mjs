import fs from 'node:fs'
import path from 'node:path'
import { componentBasename, readComponentSnippet } from './add-component.mjs'
import { hostPackages } from './component-source.mjs'

export const registryItemSchema = 'https://ui.shadcn.com/schema/registry-item.json'

export function registryEntry({ slug, name, description, category, brands = [] }) {
  return { name: slug, type: 'registry:component', title: name, description, categories: [category, ...brands] }
}

export function registryIndex(effects, name = 'vibe-dictionary') {
  const items = effects.map(registryEntry)
  const names = new Set(['registry'])
  for (const item of items) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.name) || names.has(item.name)) {
      throw new Error(`Invalid or reserved registry filename: ${item.name}.json`)
    }
    names.add(item.name)
  }
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json', name,
    homepage: 'https://dedarek.github.io/vibe-dictionary/', items,
  }
}

export function createRegistryItemReader(root) {
  const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))

  function notice(source, filename) {
    const file = 'vibe/licenses/' + filename
    return { type: 'registry:file', path: file, target: '@components/' + file, content: fs.readFileSync(path.join(root, source), 'utf8') }
  }
  const mit = notice('LICENSE', 'vibe-dictionary-MIT.txt')
  const boardMit = notice('src/boardui/LICENSE', 'BoardUI-MIT.txt')
  const tokenApache = notice('src/boardui/components/base/token-input/LICENSE', 'token-input-Apache-2.0.txt')

  return function readItem(entry) {
    const { code, componentName, dependencies, sourceType } = readComponentSnippet(root, entry.name)
    const file = 'vibe/' + componentBasename(entry.name) + '.tsx'
    const files = [{ type: entry.type, path: file, target: '@components/' + file, content: code }, mit]
    if (sourceType === 'boardui') files.push(boardMit)
    if (entry.name === 'token-input') files.push(tokenApache)
    return {
      $schema: registryItemSchema, ...entry, files,
      dependencies: dependencies.filter(dep => !hostPackages.has(dep)).map(dep => {
        const range = devDependencies[dep]
        if (!range) throw new Error(`Missing dependency range for ${dep} in ${entry.name}`)
        return dep + '@' + range
      }),
      docs: `Import the named export ${componentName} from ${file} under your components alias.`,
    }
  }
}
