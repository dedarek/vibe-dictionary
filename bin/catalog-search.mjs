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
  ['microsoft', '微软 VS Code'], ['alibaba', '阿里巴巴 蚂蚁 Ant Design'], ['github', 'GitHub Primer'],
])

const normalize = value => value.normalize('NFKC').toLowerCase().trim().replace(/\s+/gu, ' ')

export function createCatalogSearch(categories) {
  const categoryLabels = new Map(categories.map(c => [c.id, [c.title, c.subtitle].join(' ')]))
  const documents = new WeakMap()

  function documentFor(asset) {
    if (!documents.has(asset)) {
      const tags = asset.tags ?? []
      const brands = asset.brands ?? []
      const names = [asset.slug, asset.name, ...(asset.aliases ?? [])].map(normalize)
      const labels = [asset.category, categoryLabels.get(asset.category), ...brands,
        ...brands.map(brand => brandAliases.get(brand)), ...tags, ...tags.map(normalizeTag)]
      documents.set(asset, {
        names, identity: names.join('\n'),
        labels: normalize(labels.join('\n')),
        text: normalize([asset.description, asset.interactionHint, asset.vibePrompt].join('\n')),
      })
    }
    return documents.get(asset)
  }

  return function searchAssets(assets, query = '') {
    const phrase = normalize(query)
    if (!phrase) return assets
    const terms = [...new Set(phrase.split(' '))]
    const ranked = []
    for (const asset of assets) {
      const doc = documentFor(asset)
      let identityHits = 0
      let labelHits = 0
      const matches = terms.every(term => {
        if (/^#\d+$/.test(term)) return Number(term.slice(1)) === asset.id
        if (term === String(asset.id) || doc.identity.includes(term)) identityHits++
        else if (doc.labels.includes(term)) labelHits++
        else return doc.text.includes(term)
        return true
      })
      if (!matches) continue
      let exact = 0
      if (phrase === doc.names[0] || phrase === String(asset.id)) exact = 3
      else if (doc.names.includes(phrase)) exact = 2
      else if (doc.identity.includes(phrase)) exact = 1
      ranked.push({ asset, exact, identityHits, labelHits })
    }
    // Stable sort keeps catalog order for equally relevant results.
    ranked.sort((a, b) => b.exact - a.exact || b.identityHits - a.identityHits || b.labelHits - a.labelHits)
    return ranked.map(row => row.asset)
  }
}
