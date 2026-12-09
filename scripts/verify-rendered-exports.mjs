import assert from 'node:assert/strict'
import fs from 'node:fs'
import postcss from 'postcss'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { embeddedAsset } from './embedded-asset.mjs'

// React preloads gallery images by URL. The standalone copy embeds the same
// asset, so React omits its preload. Keep the image attributes in the comparison.
const mediaPath = String.raw`/(?:images|avatars|brand|ai-chat|templates|carousel)/[\w-]+\.(?:jpg|png|webp|svg)`
const localPreload = new RegExp(`<link rel="preload" as="image" href="${mediaPath}"/>`, 'g')
const localMedia = new RegExp(mediaPath, 'g')
const galleryCss = postcss.parse(fs.readFileSync(new URL('../src/index.css', import.meta.url), 'utf8'))
const keyframes = galleryCss.nodes.filter(node => node.type === 'atrule' && node.name === 'keyframes')

export function renderExport(slug, component) {
  const html = renderToStaticMarkup(createElement(component))
  // Standalone TSX carries the gallery's global utility styles in this tag.
  // Keep all styles rendered by the original component, including brand tokens.
  const utilitySheet = new RegExp(`<style data-precedence="low" data-href="vibe-dict-${slug}">[\\s\\S]*?</style>`)
  const stylesheet = html.match(utilitySheet)?.[0] ?? ''
  const classes = new Set([...html.matchAll(/ class="([^"]*)"/g)].flatMap(match => match[1].split(/\s+/)))
  const utilities = galleryCss.nodes.filter(node => node.type === 'rule' && classes.has(/^\.([\w-]+)/.exec(node.selector)?.[1]))
  for (const rule of utilities) {
    assert.ok(stylesheet.includes(rule.toString()), `${slug}: missing rendered gallery rule ${rule.selector}`)
  }
  const animations = [...classes].filter(name => name.includes('animate-[') || name.includes('[animation'))
  const references = [...animations, ...utilities.map(rule => rule.toString())].join('\n')
  for (const rule of keyframes) {
    if (references.includes(rule.params)) {
      assert.ok(stylesheet.includes(rule.toString()), `${slug}: missing rendered @keyframes ${rule.params}`)
    }
  }
  return html.replace(utilitySheet, '')
}

export function checkRenderParity(slug, component, actual) {
  const expected = renderToStaticMarkup(createElement(component))
    .replace(localPreload, '').replace(localMedia, url => embeddedAsset(url))
  assert.ok(expected, `Empty gallery render: ${slug}`)
  if (actual === expected) return
  let i = 0
  while (actual[i] === expected[i]) i++
  // Keep CI failures readable even if the first difference is inside a data URI.
  throw new Error(`${slug}: initial markup differs at offset ${i}.\nGallery: ${expected.slice(i, i + 100)}\nExport:  ${actual.slice(i, i + 100)}`)
}
