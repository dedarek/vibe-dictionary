const TAG_SYNONYMS = {
  forms: '表单',
  form: '表单',
  input: '表单',
  inputs: '表单',
  motion: '动效',
  animation: '动效',
  spring: '动效',
  navigation: '导航',
  nav: '导航',
  cards: '卡片',
  card: '卡片',
  bento: '布局',
  layout: '布局',
  grid: '布局',
  glass: '玻璃质感',
  translucency: '玻璃质感',
  slider: '滑块',
  sliders: '滑块',
  range: '滑块',
  text: '排版',
  typography: '排版',
  charts: '数据图表',
  chart: '数据图表',
  ai: 'AI 智能体',
  agent: 'AI 智能体',
  chat: 'AI 智能体',
  feedback: '反馈',
  toast: '反馈',
  alert: '反馈',
  alerts: '反馈',
  switch: '控件',
  toggle: '控件',
  button: '控件',
  buttons: '控件',
  table: '表格筛选',
  filter: '表格筛选',
  filters: '表格筛选',
  status: '状态',
  badge: '状态',
  badges: '状态',
  code: '代码/CLI',
  cli: '代码/CLI',
  image: '图片媒体',
  media: '图片媒体',
  '交互手感': '交互手感',
  '视觉风格': '视觉风格',
  '光影质感': '光影质感',
  '鼠标交互': '鼠标交互',
  'UX 原理': 'UX 原理',
  '原版源码': '原版源码',
}

export function normalizeTag(raw) {
  const key = raw.trim().toLowerCase()
  return Object.hasOwn(TAG_SYNONYMS, key) ? TAG_SYNONYMS[key] : raw.trim()
}

const brandAliases = new Map([
  ['apple', '苹果'], ['google', '谷歌'], ['tencent', '腾讯'], ['aws', '亚马逊云'],
])

// The gallery, CLI and MCP all search the same catalog fields and display tags.
export function createCatalogSearch(categories) {
  const categoryLabels = new Map(categories.map(c => [c.id, [c.title, c.subtitle].join(' ')]))
  const documents = new WeakMap()
  function documentFor(asset) {
    if (!documents.has(asset)) {
      const tags = asset.tags ?? []
      const brands = asset.brands ?? []
      const fields = [
        asset.slug, asset.name, asset.description, asset.interactionHint, asset.vibePrompt,
        asset.category, categoryLabels.get(asset.category), ...(asset.aliases ?? []),
        ...brands, ...brands.map(brand => brandAliases.get(brand)), ...tags, ...tags.map(normalizeTag),
      ]
      documents.set(asset, fields.join('\n').normalize('NFKC').toLowerCase())
    }
    return documents.get(asset)
  }

  return function matchQuery(query = '') {
    const text = query.normalize('NFKC').trim().toLowerCase()
    if (!text) return () => true
    const terms = text.split(/\s+/u)
    return asset => terms.every(term => {
      if (/^#\d+$/.test(term)) return Number(term.slice(1)) === asset.id
      return term === String(asset.id) || documentFor(asset).includes(term)
    })
  }
}
