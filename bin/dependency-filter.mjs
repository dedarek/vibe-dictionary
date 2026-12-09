import fs from 'node:fs'
import path from 'node:path'

export function groupSnippetDependencies(snippets) {
  const groups = new Map()
  for (const { slug, dependencies } of snippets) {
    const key = JSON.stringify(dependencies)
    if (!groups.has(key)) groups.set(key, { dependencies, slugs: [] })
    groups.get(key).slugs.push(slug)
  }
  return [...groups.values()]
}

export function manifestDependencies(file) {
  const manifest = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    throw new Error(`Expected a package.json object in ${file}.`)
  }
  const names = new Set()
  for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    if (!Object.hasOwn(manifest, field)) continue
    const entries = manifest[field]
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) {
      throw new Error(`Expected ${field} to be an object in ${file}.`)
    }
    for (const name of Object.keys(entries)) names.add(name)
  }
  return [...names]
}

export function checkPackageDependencies(root, packageJson, components) {
  const declared = new Set(manifestDependencies(packageJson))
  const requiredBy = new Map()
  for (const { slug, dependencies } of components) {
    for (const name of dependencies) {
      if (declared.has(name)) continue
      if (!requiredBy.has(name)) requiredBy.set(name, [])
      requiredBy.get(name).push(slug)
    }
  }
  const { devDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  const missingDependencies = [...requiredBy.keys()].sort().map(name => ({
    name, catalogRange: devDependencies[name], requiredBy: requiredBy.get(name),
  }))
  return { packageJson, missingDependencies }
}

export function printPackageDependencies({ packageJson, missingDependencies }) {
  console.log(`依赖清单: ${packageJson}`)
  for (const dep of missingDependencies) {
    console.log(`缺少声明 ${dep.name}@${dep.catalogRange} · ${dep.requiredBy.join(', ')}`)
  }
}

let groups
let bySlug

function dependencyGroups() {
  groups ??= JSON.parse(fs.readFileSync(new URL('../src/data/snippet-dependencies.json', import.meta.url), 'utf8'))
  return groups
}

export function dependenciesForSlug(slug) {
  if (!bySlug) {
    const index = new Map()
    for (const group of dependencyGroups()) {
      for (const member of group.slugs) index.set(member, group.dependencies)
    }
    bySlug = index
  }
  if (!bySlug.has(slug)) throw new Error(`Missing dependency index entry for ${slug}. Run vibe-dict doctor.`)
  return bySlug.get(slug)
}

export function matchingDependencySlugs(names) {
  if (!Array.isArray(names) || !names.every(name => typeof name === 'string' && name.trim())) {
    throw new Error('availableDependencies must be an array of non-empty package names.')
  }
  const available = new Set(names.map(name => name.trim()))
  const slugs = new Set()
  for (const group of dependencyGroups()) {
    if (group.dependencies.every(name => available.has(name))) {
      for (const slug of group.slugs) slugs.add(slug)
    }
  }
  return slugs
}
