import assert from 'node:assert/strict'

export function checkMcpPrompts({ effects, session, compactRules }) {
  const get = (name, args) => ['prompts/get', { name, arguments: args }]
  const prompt = get('design-system')
  const brief = slug => get('implement-component', { slug })
  const ref = { type: 'ref/prompt', name: 'implement-component' }
  const complete = (value, target = ref) => ['completion/complete', { ref: target, argument: { name: 'slug', value } }]
  const [rules, list, all] = session([prompt, ['prompts/list'], complete('')]).map(reply => reply.result)
  assert.deepEqual(list.prompts.map(item => item.name), ['design-system', 'implement-component'])
  assert.deepEqual(list.prompts[1].arguments.map(({ name, required }) => ({ name, required })), [{ name: 'slug', required: true }])
  assert.deepEqual(rules.messages, [{ role: 'user', content: { type: 'text', text: compactRules } }])
  assert.deepEqual(all.completion, {
    values: effects.slice(0, 100).map(asset => asset.slug), total: effects.length, hasMore: effects.length > 100,
  })
  const briefs = session(effects.map(asset => brief(asset.slug)))
  for (const [i, asset] of effects.entries()) {
    const [message] = briefs[i].result.messages
    assert.equal(message.role, 'user')
    assert.equal(message.content.type, 'text')
    for (const field of [asset.vibePrompt, asset.interactionHint, `vibe://components/${asset.slug}.tsx`]) {
      assert.ok(message.content.text.includes(field), asset.slug)
    }
  }

  const slug = 'case-apple-control-center'
  const asset = effects.find(asset => asset.slug === slug)
  const search = complete('#' + asset.id)
  const source = { type: 'ref/resource', uri: 'vibe://components/{slug}.tsx' }
  const [found, resource, ban, hidden, blocked, updatedRules] = session([
    search, complete(slug, source), ['tools/call', { name: 'ban_asset', arguments: { slug } }],
    search, brief(slug), prompt,
  ])
  assert.deepEqual(found.result.completion, { values: [slug], total: 1, hasMore: false })
  assert.equal(resource.result.completion.values[0], slug)
  assert.ok(!ban.result.isError)
  assert.deepEqual(hidden.result.completion, { values: [], total: 0, hasMore: false })
  assert.equal(blocked.error.code, -32602)
  assert.ok(updatedRules.result.messages[0].content.text.includes('NEVER USE ' + asset.name))
  for (const reply of session([
    ['prompts/list', { cursor: 'invalid' }], get('unknown'), get('implement-component'),
    brief(''), brief(123), brief('unknown'), get('design-system', { slug }), get('design-system', null),
    complete(null), complete(slug, { type: 'ref/prompt', name: 'unknown' }),
  ])) assert.equal(reply.error.code, -32602)
  console.log(`Native MCP prompts matched CLI rules and all ${effects.length} component briefs. A live ban removed the slug from completion and blocked the saved prompt.`)
}
