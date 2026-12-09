import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

export function checkDependencyFilter({ effects, installedSnippets, nested, cliList, mcpRows, mcp }) {
  const rows = effects.map(({ slug }) => {
    const { dependencies } = JSON.parse(fs.readFileSync(path.join(installedSnippets, slug + '.json'), 'utf8'))
    return { slug, dependencies }
  })
  const stacks = new Set(rows.map(row => JSON.stringify(row.dependencies)))
  const file = path.join(nested, 'consumer manifest.json')
  const slugs = rows => rows.map(row => row.slug)
  const fields = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']

  // Search the installed archive with the TSX directory physically unavailable.
  const parked = installedSnippets + '.parked'
  fs.renameSync(installedSnippets, parked)
  try {
    assert.deepEqual(cliList('--fields', 'slug,dependencies'), rows)
    assert.deepEqual(mcpRows('list_assets', { fields: ['slug', 'dependencies'] }), rows)
    for (const stack of stacks) {
      const names = JSON.parse(stack)
      const manifest = {}
      names.forEach((name, i) => {
        const field = fields[i % fields.length]
        manifest[field] ??= {}
        manifest[field][name] = '*'
      })
      fs.writeFileSync(file, JSON.stringify(manifest))
      const expected = slugs(rows.filter(row => row.dependencies.every(name => names.includes(name))))
      assert.deepEqual(slugs(cliList('--package-json', path.basename(file))), expected)
      assert.deepEqual(slugs(mcpRows('list_assets', { availableDependencies: names, status: 'allowed' })), expected)
    }
    const names = ['react', 'tailwindcss', 'lucide-react']
    fs.writeFileSync(file, JSON.stringify({ dependencies: Object.fromEntries(names.map(name => [name, '*'])) }))
    const args = ['--package-json', file, '--search', 'slider']
    const filters = { availableDependencies: names, query: 'slider', status: 'allowed' }
    const allowed = new Set(slugs(rows.filter(row => row.dependencies.every(name => names.includes(name)))))
    const ranked = slugs(cliList('--search', 'slider')).filter(slug => allowed.has(slug))
    assert.ok(ranked.length > 2)
    assert.deepEqual(slugs(cliList(...args, '--offset', '1', '--limit', '2')), ranked.slice(1, 3))
    assert.deepEqual(slugs(mcpRows('search_assets', { ...filters, offset: 1, limit: 2 })), ranked.slice(1, 3))
    const counts = cliList(...args, '--count-by', 'brand')
    assert.equal(counts.totalAssets, ranked.length)
    assert.deepEqual(mcpRows('search_assets', { ...filters, countBy: 'brand' }), counts)

    fs.writeFileSync(file, '{}')
    assert.deepEqual(cliList('--package-json', file), [])
    assert.deepEqual(mcpRows('list_assets', { availableDependencies: [] }), [])
    for (const invalid of ['react', null, [null], ['  ']]) {
      assert.equal(mcp('list_assets', { availableDependencies: invalid }).isError, true)
    }
    fs.writeFileSync(file, '{"dependencies":["react"]}')
    assert.throws(() => cliList('--package-json', file), /dependencies.*object/)
    assert.throws(() => cliList('--package-json'), /--package-json/)
    assert.throws(() => cliList('--package-json', file + '.missing'), /ENOENT/)
  } finally {
    fs.renameSync(parked, installedSnippets)
  }
  console.log(`Offline CLI and MCP matched snippet requirements for all ${stacks.size} dependency combinations across ${rows.length} assets.`)
}
