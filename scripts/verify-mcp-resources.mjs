import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

export function checkMcpResources({ effects, project, nested, run, installedSnippets }) {
  const prefs = path.join(project, 'resource-library.json')
  const select = (favorites, deleted) => fs.writeFileSync(prefs, JSON.stringify({ favorites, deleted }))
  function session(messages) {
    const lines = messages.map(([method, params], id) => JSON.stringify({ jsonrpc: '2.0', id, method, params }))
    const output = run('vibe-dict-mcp.mjs', [], lines.join('\n') + '\n', nested, prefs)
    const replies = output.trimEnd().split('\n').map(line => JSON.parse(line))
    assert.deepEqual(replies.map(r => r.id), messages.map((_, i) => i))
    return replies
  }
  const call = (method, params) => session([[method, params]])[0]
  const rules = 'vibe://project/rules.md'
  const uriFor = slug => `vibe://components/${slug}.tsx`
  const read = uri => ['resources/read', { uri }]
  const slugs = effects.map(asset => asset.slug)
  select(slugs, [])
  const [template] = call('resources/templates/list').result.resourceTemplates
  assert.equal(template.uriTemplate, uriFor('{slug}'))
  const listed = []
  let cursor
  let firstPage
  do {
    const page = call('resources/list', { cursor }).result
    assert.ok(page.resources.length > 0 && page.resources.length <= 50)
    assert.ok(page.resources.every(resource => resource.name && !('text' in resource)))
    firstPage ??= page
    listed.push(...page.resources.map(r => r.uri))
    cursor = page.nextCursor
    assert.ok(listed.length <= slugs.length + 1)
  } while (cursor)
  assert.deepEqual(listed, [rules, ...slugs.map(uriFor)])
  if (firstPage.nextCursor) {
    const anchor = effects[firstPage.resources.length - 2]
    select(slugs, [anchor.slug])
    const next = call('resources/list', { cursor: firstPage.nextCursor }).result
    assert.equal(next.resources[0].uri, listed[firstPage.resources.length])
  }

  select([], [])
  assert.deepEqual(call('resources/list').result.resources.map(r => r.uri), [rules])
  for (let start = 0; start < slugs.length; start += 4) {
    const batch = slugs.slice(start, start + 4)
    const replies = session(batch.map(slug => read(uriFor(slug))))
    for (const [i, slug] of batch.entries()) {
      const snippet = JSON.parse(fs.readFileSync(path.join(installedSnippets, slug + '.json'), 'utf8'))
      assert.deepEqual(replies[i].result.contents, [{ uri: uriFor(slug), mimeType: template.mimeType, text: snippet.code }])
    }
  }

  const apple = 'case-apple-control-center'
  select([apple], [])
  const [before, ban, after, blocked, current] = session([
    ['resources/list'], ['tools/call', { name: 'ban_asset', arguments: { slug: apple } }],
    ['resources/list'], read(uriFor(apple)), read(rules),
  ])
  assert.deepEqual(before.result.resources.map(r => r.uri), [rules, uriFor(apple)])
  assert.ok(!ban.result.isError)
  assert.deepEqual(after.result.resources.map(r => r.uri), [rules])
  assert.equal(blocked.error.code, -32002)
  const compact = run('vibe-dict.mjs', ['prompt', '--compact'], undefined, nested, prefs)
  assert.deepEqual(current.result.contents, [{ uri: rules, mimeType: 'text/markdown', text: compact }])

  select(slugs, effects.map(asset => asset.id))
  assert.deepEqual(call('resources/list').result.resources.map(r => r.uri), [rules])
  for (const reply of session(slugs.map(slug => read(uriFor(slug))))) {
    assert.equal(reply.error.code, -32002)
    assert.ok(!reply.result)
  }
  for (const [method, params, code] of [
    ['resources/list', { cursor: 'unknown' }, -32602],
    ['resources/templates/list', { cursor: 'unknown' }, -32602],
    ['resources/read', {}, -32602],
    ['resources/read', { uri: 'file:///package.json' }, -32002],
  ]) assert.equal(call(method, params).error.code, code)
  fs.writeFileSync(prefs, '{')
  const [invalid, ping] = session([read(rules), ['ping']])
  assert.equal(invalid.error.code, -32603)
  assert.deepEqual(ping.result, {})
  console.log(`MCP resources matched all ${slugs.length} packaged sources, compact rules, favorite pagination and project bans.`)
}
