import fs from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { groupSnippetDependencies } from './dependency-filter.mjs'
import { snippetIssue } from './component-source.mjs'
import { createCurationStore } from './curation.mjs'
import { allComponentNotices } from './component-notices.mjs'
import { integrityFile, readIntegrityManifest, sha256 } from './asset-integrity.mjs'

export { snippetIssue }

// These identifiers connect CLI lookups, curation entries and the snippet filenames.
export function catalogIssues(effects) {
  if (!Array.isArray(effects) || !effects.length) return ['Expected a non-empty effects array.']
  const issues = []
  const ids = new Set()
  const slugs = new Set()
  for (const [index, asset] of effects.entries()) {
    const { id, slug } = asset ?? {}
    if (!Number.isSafeInteger(id) || id < 1) issues.push(`Invalid catalog ID at effects[${index}].`)
    else if (ids.has(id)) issues.push(`Duplicate catalog ID: ${id}`)
    if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      issues.push(`Invalid catalog slug at effects[${index}].`)
    } else if (slugs.has(slug)) issues.push(`Duplicate catalog slug: ${slug}`)
    ids.add(id)
    slugs.add(slug)
  }
  return issues
}

export function diagnose(root) {
  const catalogFile = path.join(root, 'src/data/catalog.json')
  const snippetsDir = path.join(root, 'public/snippets')
  const issues = []
  const report = { catalogFile, assets: null, snippetsDir, validSnippets: null, preferencesFile: null, usingEmptyDefaults: false, issues }
  const requirements = new Map()
  let bySlug
  try {
    const catalog = JSON.parse(fs.readFileSync(catalogFile, 'utf8'))
    const errors = catalogIssues(catalog?.effects)
    for (const message of errors) issues.push({ area: 'catalog', path: catalogFile, message })
    if (!errors.length) {
      bySlug = new Map(catalog.effects.map(asset => [asset.slug, asset]))
      report.assets = bySlug.size
    }
  } catch (error) {
    issues.push({ area: 'catalog', path: catalogFile, message: error.message })
  }

  const manifest = path.join(root, integrityFile)
  let digests
  try {
    digests = readIntegrityManifest(manifest, bySlug?.keys())
  } catch (error) {
    issues.push({ area: 'integrity', path: manifest, message: error.message })
  }

  function checkDigest(file, bytes) {
    if (digests && digests[file] !== sha256(bytes)) throw new Error('SHA-256 differs from the packaged integrity manifest.')
  }
  for (const { source } of allComponentNotices) {
    const file = path.join(root, source)
    try {
      checkDigest(source, fs.readFileSync(file))
    } catch (error) {
      issues.push({ area: 'notices', path: file, message: error.message })
    }
  }
  try {
    const files = fs.readdirSync(snippetsDir).filter(name => name.endsWith('.json'))
    const missing = new Set(bySlug?.keys())
    report.validSnippets = 0
    for (const name of files) {
      const file = path.join(snippetsDir, name)
      const slug = name.slice(0, -5)
      if (bySlug && !missing.delete(slug)) {
        issues.push({ area: 'snippets', path: file, message: 'Orphan snippet.' })
        continue
      }
      try {
        const bytes = fs.readFileSync(file)
        const snippet = JSON.parse(bytes.toString('utf8'))
        const message = snippetIssue(snippet, slug)
        if (message) issues.push({ area: 'snippets', path: file, message })
        else {
          requirements.set(slug, { slug, dependencies: snippet.dependencies })
          checkDigest('public/snippets/' + name, bytes)
          if (digests) report.validSnippets++
        }
      } catch (error) {
        issues.push({ area: 'snippets', path: file, message: error.message })
      }
    }
    for (const slug of missing) {
      issues.push({ area: 'snippets', path: path.join(snippetsDir, slug + '.json'), message: 'Missing snippet.' })
    }
  } catch (error) {
    issues.push({ area: 'snippets', path: snippetsDir, message: error.message })
  }

  if (bySlug && requirements.size === bySlug.size) {
    const file = path.join(root, 'src/data/snippet-dependencies.json')
    try {
      const index = JSON.parse(fs.readFileSync(file, 'utf8'))
      const expected = groupSnippetDependencies(Array.from(bySlug.keys(), slug => requirements.get(slug)))
      if (!isDeepStrictEqual(index, expected)) throw new Error('Stale snippet dependency index.')
    } catch (error) {
      issues.push({ area: 'snippets', path: file, message: error.message })
    }
  }

  try {
    const store = createCurationStore(root, bySlug ?? new Map())
    report.preferencesFile = store.preferencesFile()
    const { favorites, deleted } = store.read(report.preferencesFile)
    report.usingEmptyDefaults = !fs.existsSync(report.preferencesFile)
    if (bySlug) {
      const ids = new Set(Array.from(bySlug.values(), asset => asset.id))
      for (const [field, entries] of Object.entries({ favorites, deleted })) {
        for (const entry of entries) {
          if (!ids.has(entry)) issues.push({ area: 'preferences', path: report.preferencesFile, message: `Unknown asset in ${field}: ${entry}` })
        }
      }
    }
  } catch (error) {
    issues.push({ area: 'preferences', path: report.preferencesFile ?? error.path, message: error.message })
  }
  return { ok: issues.length === 0, ...report }
}
