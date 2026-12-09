#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CATALOG_PATH = path.join(ROOT, 'src', 'data', 'catalog.json')
const PREFS_PATH = path.join(ROOT, 'vibe-library.json')

function loadCatalog() {
  return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'))
}

function loadPrefs() {
  try {
    if (fs.existsSync(PREFS_PATH)) {
      const data = JSON.parse(fs.readFileSync(PREFS_PATH, 'utf8'))
      return {
        version: 1,
        updatedAt: data.updatedAt || new Date().toISOString(),
        favorites: Array.isArray(data.favorites) ? data.favorites.filter(Number.isInteger) : [],
        deleted: Array.isArray(data.deleted) ? data.deleted.filter(Number.isInteger) : [],
      }
    }
  } catch {
    // ignore
  }
  return { version: 1, updatedAt: new Date().toISOString(), favorites: [], deleted: [] }
}

function savePrefs(prefs) {
  const next = {
    version: 1,
    updatedAt: new Date().toISOString(),
    favorites: Array.from(new Set(prefs.favorites)).sort((a, b) => a - b),
    deleted: Array.from(new Set(prefs.deleted)).sort((a, b) => a - b),
  }
  fs.writeFileSync(PREFS_PATH, JSON.stringify(next, null, 2) + '\n', 'utf8')
  return next
}

function resolveEffect(catalog, target) {
  if (!target) return null
  const num = Number(target)
  if (Number.isInteger(num)) {
    return catalog.effects.find((e) => e.id === num) || null
  }
  const q = target.toLowerCase()
  return (
    catalog.effects.find(
      (e) => e.slug.toLowerCase() === q || e.name.toLowerCase() === q
    ) || null
  )
}

function printHelp() {
  console.log(`vibe-dict — 设计素材库 CLI (共 ${loadCatalog().effects.length} 个效果)

用法:
  vibe-dict list [--favorites] [--category <id>] [--search <q>] [--json]
  vibe-dict prompt [--favorites]        输出给 AI 读取的「喜爱 + 允许」设计规范
  vibe-dict show <id-or-slug>           查看单个效果详情与 Prompt
  vibe-dict stats [--json]              查看总数 / 允许数 / 收藏数 / 已删除数
  vibe-dict favorite <id-or-slug>       收藏效果
  vibe-dict unfavorite <id-or-slug>     取消收藏
  vibe-dict delete <id-or-slug>         删除效果（不再允许 AI 使用）
  vibe-dict restore <id-or-slug>        恢复已删除的效果
`)
}

const args = process.argv.slice(2)
const cmd = args[0]

if (!cmd || cmd === '--help' || cmd === '-h') {
  printHelp()
  process.exit(0)
}

const hasFlag = (flag) => args.includes(flag)
const getOpt = (opt) => {
  const idx = args.indexOf(opt)
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null
}

const catalog = loadCatalog()
const prefs = loadPrefs()
const favSet = new Set(prefs.favorites)
const delSet = new Set(prefs.deleted)
const allowedEffects = catalog.effects.filter((e) => !delSet.has(e.id))

if (cmd === 'stats') {
  const favAllowed = allowedEffects.filter((e) => favSet.has(e.id))
  const out = {
    total: catalog.effects.length,
    allowed: allowedEffects.length,
    favorites: favAllowed.length,
    deleted: delSet.size,
    updatedAt: prefs.updatedAt,
    preferencesFile: PREFS_PATH,
  }
  if (hasFlag('--json')) {
    console.log(JSON.stringify(out, null, 2))
  } else {
    console.log(
      `总词条: ${out.total} | 允许使用: ${out.allowed} | ★ 已收藏: ${out.favorites} | 已删除: ${out.deleted}`
    )
    console.log(`偏好文件: ${PREFS_PATH}`)
  }
  process.exit(0)
}

if (cmd === 'list') {
  let items = allowedEffects
  if (hasFlag('--favorites')) items = items.filter((e) => favSet.has(e.id))
  const cat = getOpt('--category')
  if (cat) items = items.filter((e) => e.category === cat)
  const search = getOpt('--search')
  if (search) {
    const q = search.toLowerCase()
    items = items.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.aliases && e.aliases.some((a) => a.toLowerCase().includes(q)))
    )
  }

  if (hasFlag('--json')) {
    console.log(
      JSON.stringify(
        items.map((e) => ({ ...e, favorite: favSet.has(e.id) })),
        null,
        2
      )
    )
  } else {
    for (const e of items) {
      const star = favSet.has(e.id) ? '★ ' : '  '
      console.log(`${star}#${String(e.id).padStart(3, '0')} [${e.category}] ${e.name} — ${e.description}`)
    }
    console.log(`\n共 ${items.length} 项`)
  }
  process.exit(0)
}

if (cmd === 'prompt') {
  const onlyFavs = hasFlag('--favorites')
  const favItems = allowedEffects.filter((e) => favSet.has(e.id))
  const otherAllowed = allowedEffects.filter((e) => !favSet.has(e.id))

  console.log(`# User Design & UI/UX Asset Library Preferences\n`)
  console.log(`- Total catalog: ${catalog.effects.length} | Allowed: ${allowedEffects.length} | Favorites (★): ${favItems.length} | Excluded/Deleted: ${delSet.size}\n`)

  console.log(`## ★ 喜爱且优先采用的设计效果 (Favorites: ${favItems.length})`)
  if (favItems.length === 0) {
    console.log(`(暂无已收藏效果)\n`)
  } else {
    for (const e of favItems) {
      console.log(`- **#${e.id} ${e.name}**: ${e.description}\n  - Prompt: ${e.vibePrompt}`)
    }
    console.log('')
  }

  if (!onlyFavs) {
    console.log(`## ✓ 允许使用的设计效果 (Allowed: ${otherAllowed.length})`)
    for (const e of otherAllowed) {
      console.log(`- #${e.id} ${e.name}: ${e.description}`)
    }
  }
  process.exit(0)
}

if (cmd === 'show') {
  const eff = resolveEffect(catalog, args[1])
  if (!eff) {
    console.error(`未找到词条: ${args[1]}`)
    process.exit(1)
  }
  console.log(
    JSON.stringify(
      { ...eff, favorite: favSet.has(eff.id), deleted: delSet.has(eff.id) },
      null,
      2
    )
  )
  process.exit(0)
}

if (cmd === 'favorite' || cmd === 'unfavorite' || cmd === 'delete' || cmd === 'restore') {
  const eff = resolveEffect(catalog, args[1])
  if (!eff) {
    console.error(`未找到词条: ${args[1]}`)
    process.exit(1)
  }
  if (cmd === 'favorite') {
    prefs.favorites.push(eff.id)
    prefs.deleted = prefs.deleted.filter((x) => x !== eff.id)
  } else if (cmd === 'unfavorite') {
    prefs.favorites = prefs.favorites.filter((x) => x !== eff.id)
  } else if (cmd === 'delete') {
    prefs.deleted.push(eff.id)
    prefs.favorites = prefs.favorites.filter((x) => x !== eff.id)
  } else if (cmd === 'restore') {
    prefs.deleted = prefs.deleted.filter((x) => x !== eff.id)
  }
  const saved = savePrefs(prefs)
  console.log(`已更新 #${eff.id} ${eff.name} (${cmd}) → favorites=${saved.favorites.length}, deleted=${saved.deleted.length}`)
  process.exit(0)
}

console.error(`未知命令: ${cmd}`)
printHelp()
process.exit(1)
