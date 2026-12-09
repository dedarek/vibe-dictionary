import fs from 'node:fs'
import path from 'node:path'
import { embeddedAsset } from './embedded-asset.mjs'
import { groupSnippetDependencies } from '../bin/dependency-filter.mjs'
import { integrityFile, sha256 } from '../bin/asset-integrity.mjs'
import { allComponentNotices } from '../bin/component-notices.mjs'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import postcss from 'postcss'
import { Scanner } from '@tailwindcss/oxide'
import { __unstable__loadDesignSystem as loadDesignSystem } from 'tailwindcss'

const root = fileURLToPath(new URL('../', import.meta.url))
const args = process.argv.slice(2)
if (args.length && !(args.length === 1 && args[0] === '--check')) {
  throw new Error('Usage: node scripts/generate-snippets.mjs [--check]')
}
const checkOnly = args[0] === '--check'
const read = (file) => fs.readFileSync(path.resolve(root, file), 'utf8')
const catalog = JSON.parse(read('src/data/catalog.json'))
const configPath = path.join(root, 'tsconfig.app.json')
const config = ts.readConfigFile(configPath, ts.sys.readFile)
const { fileNames, options } = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
const program = ts.createProgram(fileNames, options)
const checker = program.getTypeChecker()
const source = (file) => program.getSourceFile(path.join(root, file))
const isRepoSource = (file) => path.resolve(file.fileName).startsWith(path.join(root, 'src') + path.sep)
const hasModifier = (node, kind) => node.modifiers?.some((modifier) => modifier.kind === kind)
const pascalCase = (slug) => slug.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join('')

function objectInitializer(file, name) {
  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement)) continue
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText() === name && declaration.initializer) return declaration.initializer
    }
  }
  throw new Error(`Missing ${name} in ${file.fileName}`)
}

const cli = ts.createSourceFile('bin/vibe-dict.mjs', read('bin/vibe-dict.mjs'), ts.ScriptTarget.Latest, true)
const boardMap = new Map(objectInitializer(cli, 'BOARDUI_SOURCE_MAP').properties.map(
  (entry) => [Number(entry.name.text), entry.initializer.text],
))
const boardComponents = new Map()
for (const file of program.getSourceFiles()) {
  if (!path.resolve(file.fileName).startsWith(path.join(root, 'src/boardui/components') + path.sep)) continue
  if (!file.fileName.endsWith('.tsx')) continue
  const slug = path.basename(file.fileName, '.tsx')
  const matches = boardComponents.get(slug) ?? []
  matches.push(file)
  boardComponents.set(slug, matches)
}

const demos = new Map(objectInitializer(source('src/demos/DemoRegistry.tsx'), 'DEMO_MAP').properties.map(
  (entry) => [Number(entry.name.text), entry.initializer],
))
const unwrapObj = (node) => (ts.isSatisfiesExpression(node) || ts.isAsExpression(node) ? unwrapObj(node.expression) : node)
const slugDemos = new Map([
  ...unwrapObj(objectInitializer(source('src/demos/CommunityDemoRegistry.tsx'), 'COMMUNITY_DEMO_MAP')).properties,
  ...unwrapObj(objectInitializer(source('src/demos/BigTechAuthenticRegistry.tsx'), 'demos')).properties,
].filter((entry) => ts.isPropertyAssignment(entry) && entry.name).map((entry) => [
  entry.name.text ?? entry.name.getText().replace(/^['"]|['"]$/g, ''),
  entry.initializer,
]))
const boardPreviews = objectInitializer(
  source('src/boardui/components/application/docs/component-previews-free.tsx'), 'FREE_COMPONENT_PREVIEWS',
)

function resolved(symbol) {
  return symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
}

function entryFor({ id, slug }) {
  const mapped = boardMap.get(id)
  const matches = boardComponents.get(slug) ?? []
  if (matches.length > 1 && !mapped) throw new Error(`Ambiguous BoardUI source for ${slug}`)
  const file = (mapped && source(mapped)) || matches[0]

  if (file) {
    const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(file))
    const components = exports.filter((symbol) => {
      if (!/^[A-Z][a-z]/.test(symbol.name)) return false
      return Boolean(resolved(symbol)?.flags & (ts.SymbolFlags.Function | ts.SymbolFlags.Variable))
    })
    const expected = (slug === 'progress' ? 'ProgressBar' : pascalCase(path.basename(file.fileName, '.tsx'))).toLowerCase()
    const primary = components.find((symbol) => symbol.name.toLowerCase() === expected) ?? components[0]
    if (!primary) throw new Error(`No component in ${file.fileName}`)
    return { componentName: primary.name, sourceType: 'boardui', exports }
  }

  const registration = demos.get(id) ?? slugDemos.get(slug)
  const selector = registration && ts.isCallExpression(registration) && registration.arguments[0]
  if (selector && ts.isStringLiteral(selector)) {
    const preview = checker.getTypeAtLocation(boardPreviews).getProperty(selector.text)?.valueDeclaration
    if (!preview) throw new Error(`Missing BoardUI preview for ${slug}`)
    if (ts.isArrowFunction(preview.initializer)) {
      return { componentName: pascalCase(slug), sourceType: 'boardui', preview: preview.initializer }
    }
    return {
      componentName: preview.initializer.getText(),
      sourceType: 'boardui',
      exports: [checker.getSymbolAtLocation(preview.initializer)],
    }
  }

  if (!selector || !ts.isArrowFunction(selector)) throw new Error(`Missing demo selector for ${slug}`)
  const symbol = checker.getSymbolAtLocation(selector.body)
  if (!symbol) throw new Error(`No registered source for ${id} (${slug})`)
  return { componentName: symbol.name, sourceType: 'demo', exports: [symbol] }
}

function topLevelStatement(node) {
  while (node.parent && !ts.isSourceFile(node.parent)) node = node.parent
  return node
}

function importBinding(declaration) {
  if (!declaration) return null
  if (ts.isImportClause(declaration)) return { clause: declaration, kind: 'default' }
  if (ts.isNamespaceImport(declaration)) return { clause: declaration.parent, kind: 'namespace' }
  if (ts.isImportSpecifier(declaration)) {
    return { clause: declaration.parent.parent, kind: 'named', imported: (declaration.propertyName ?? declaration.name).text }
  }
  return null
}

function collect(entry) {
  const units = new Set()
  const imports = new Map()
  const exports = new Map()
  const bindings = new Map()
  const shorthand = new Map()
  const qualified = new Map()
  const names = new Map()
  const usedNames = new Map()
  const fileDependencies = new Map()

  function orderFiles() {
    const files = new Set()
    const visited = new Set()
    function place(file) {
      if (visited.has(file)) return
      visited.add(file)
      for (const dependency of fileDependencies.get(file) ?? []) place(dependency)
      files.add(file)
    }
    for (const unit of units) place(unit.getSourceFile())
    return files
  }

  function allocate(symbol, base) {
    if (!names.has(symbol)) {
      let name = base
      let suffix = 2
      while ((usedNames.has(name) && usedNames.get(name) !== symbol)
        || checker.resolveName(name, undefined, ts.SymbolFlags.Value | ts.SymbolFlags.Type, false)) {
        name = base + suffix++
      }
      usedNames.set(name, symbol)
      names.set(symbol, name)
    }
    return names.get(symbol)
  }

  function includeImport(symbol, binding) {
    const isType = binding.clause.isTypeOnly || symbol.declarations[0].isTypeOnly
    let specifier = binding.clause.parent.moduleSpecifier.text
    let alias = symbol
    while (specifier.startsWith('.') || specifier.startsWith('@/')) {
      alias = checker.getImmediateAliasedSymbol(alias)
      if (!alias) throw new Error(`Could not resolve package import for ${symbol.name}`)
      const external = importBinding(alias.declarations?.[0])
      if (external) {
        binding = external
        specifier = external.clause.parent.moduleSpecifier.text
      }
    }
    const key = JSON.stringify([specifier, binding.kind, binding.imported, isType])
    if (imports.has(key)) return imports.get(key)
    const name = allocate(symbol, symbol.name)
    imports.set(key, { ...binding, specifier, isType, name })
    return imports.get(key)
  }

  function includeSymbol(symbol, fromFile) {
    if (!symbol) return null
    const target = resolved(symbol)
    const declaration = symbol.declarations?.[0]
    const binding = importBinding(declaration)
    const local = target?.declarations?.filter((item) => isRepoSource(item.getSourceFile())) ?? []

    if (binding && !local.length) return includeImport(symbol, binding).name
    for (const item of local) {
      const statement = topLevelStatement(item)
      if (statement === item || (ts.isVariableDeclaration(item) && statement.declarationList === item.parent)) {
        if (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement) || ts.isExpressionStatement(statement)) continue
        const file = item.getSourceFile()
        if (fromFile && file !== fromFile) {
          const dependencies = fileDependencies.get(fromFile) ?? new Set()
          dependencies.add(file)
          fileDependencies.set(fromFile, dependencies)
        }
        const name = allocate(target, target.name === 'default' ? item.name.text : target.name)
        includeUnit(statement)
        return name
      }
    }
    return null
  }

  function visit(node) {
    if (ts.isPropertyAccessExpression(node) || ts.isQualifiedName(node)) {
      const left = ts.isPropertyAccessExpression(node) ? node.expression : node.left
      const member = ts.isPropertyAccessExpression(node) ? node.name : node.right
      const binding = importBinding(checker.getSymbolAtLocation(left)?.declarations?.[0])
      if (binding?.kind === 'namespace') {
        const name = includeSymbol(checker.getSymbolAtLocation(member), node.getSourceFile())
        if (name) {
          qualified.set(node, name)
          return
        }
      }
    }
    if (ts.isShorthandPropertyAssignment(node)) {
      const name = includeSymbol(checker.getShorthandAssignmentValueSymbol(node), node.getSourceFile())
      if (name && name !== node.name.text) shorthand.set(node.name, name)
    } else if (ts.isIdentifier(node)) {
      const symbol = checker.getSymbolAtLocation(node)
      const name = includeSymbol(symbol, node.getSourceFile())
      if (name && name !== node.text) bindings.set(node, name)
    }
    ts.forEachChild(node, visit)
  }

  function includeUnit(statement) {
    if (units.has(statement)) return
    units.add(statement)
    visit(statement)
    if (ts.isFunctionDeclaration(statement) && statement.name) {
      const symbol = checker.getSymbolAtLocation(statement.name)
      for (const sibling of statement.getSourceFile().statements) {
        if (!ts.isExpressionStatement(sibling) || !ts.isBinaryExpression(sibling.expression)) continue
        const { left, operatorToken } = sibling.expression
        if (operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isPropertyAccessExpression(left)
          && checker.getSymbolAtLocation(left.expression) === symbol) includeUnit(sibling)
      }
    }
  }

  // Give public names priority when two inlined files declare the same helper.
  for (const symbol of entry.exports ?? []) {
    const target = resolved(symbol)
    if (target?.declarations?.some((node) => isRepoSource(node.getSourceFile()))) {
      allocate(target, symbol.name)
    }
  }
  for (const symbol of entry.exports ?? []) {
    // A direct export from a package, such as TreeViewCollection.
    const alias = symbol.declarations?.find(ts.isExportSpecifier)
    const origin = alias && checker.getExportSpecifierLocalTargetSymbol(alias)
    const binding = importBinding(origin?.declarations?.[0])
    const specifier = alias?.parent.parent.moduleSpecifier?.text ?? binding?.clause.parent.moduleSpecifier.text
    const reexport = specifier && !specifier.startsWith('.') && !specifier.startsWith('@/')
    if (reexport) {
      exports.set(symbol.name, { specifier, imported: binding?.imported ?? (alias.propertyName ?? alias.name).text, isType: alias.isTypeOnly })
    } else {
      const name = includeSymbol(symbol)
      if (!name) throw new Error(`Could not resolve export ${symbol.name} for ${entry.componentName}`)
      exports.set(symbol.name, { name, isType: !(resolved(symbol).flags & ts.SymbolFlags.Value) })
    }
  }
  if (entry.preview) visit(entry.preview)

  return { units, files: orderFiles(), imports: [...imports.values()], exports, bindings, shorthand, qualified }
}

function renderImports(imports) {
  const groups = new Map()
  for (const item of imports) {
    const group = groups.get(item.specifier) ?? []
    group.push(item)
    groups.set(item.specifier, group)
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b, 'en')).flatMap(([specifier, group]) => {
    const from = ` from ${JSON.stringify(specifier)};`
    const defaults = group.filter((item) => item.kind === 'default')
    const namespace = group.filter((item) => item.kind === 'namespace')
    const named = group.filter((item) => item.kind === 'named')
    const lines = namespace.map((item) => `import ${item.isType ? 'type ' : ''}* as ${item.name}${from}`)
    const valueDefault = defaults.find((item) => !item.isType)
    const allType = !valueDefault && named.every((item) => item.isType)
    if (named.length) {
      const parts = named.map((item) => {
        const name = item.imported === item.name ? item.name : `${item.imported} as ${item.name}`
        return item.isType && !allType ? `type ${name}` : name
      })
      lines.push(`import ${allType ? 'type ' : ''}${valueDefault ? valueDefault.name + ', ' : ''}{ ${parts.join(', ')} }${from}`)
    }
    for (const item of defaults) {
      if (item !== valueDefault || !named.length) lines.push(`import ${item.isType ? 'type ' : ''}${item.name}${from}`)
    }
    return lines
  }).join('\n')
}

const studioCss = postcss.parse(read('src/index.css'))
const boardCssText = read('src/boardui/styles/theme.css') + '\n' + read('src/boardui/styles/typography.css')
const boardCss = postcss.parse(boardCssText)
const defaultTheme = fs.readFileSync(fileURLToPath(import.meta.resolve('tailwindcss/theme.css')), 'utf8')
const variants = studioCss.nodes.filter(node => node.type === 'atrule' && node.name === 'custom-variant')
const galleryTheme = [defaultTheme, ...variants.map(node => node.toString() + ';')].join('\n')
const [defaultDesign, boardDesign] = await Promise.all([
  loadDesignSystem(galleryTheme),
  loadDesignSystem(galleryTheme + '\n' + boardCssText),
])
const scanner = new Scanner({})
const styleVariables = new Map()
const boardStyleRules = []
for (const node of boardCss.nodes) {
  if (node.type === 'rule') boardStyleRules.push(node)
  if (node.type === 'atrule' && node.name === 'theme' && node.params !== 'inline') {
    boardStyleRules.push(postcss.rule({ selector: ':root' }).append(
      node.nodes.filter((child) => child.type === 'decl').map((child) => child.clone()),
    ))
  }
}
for (const rule of boardStyleRules) {
  rule.walkDecls(/^--/, (declaration) => {
    const values = styleVariables.get(declaration.prop) ?? []
    values.push(declaration.value)
    styleVariables.set(declaration.prop, values)
  })
}

function snippetCss(code, sourceType) {
  const candidates = [...new Set(scanner.getCandidatesWithPositions({ content: code, extension: 'tsx' })
    .map(({ candidate }) => candidate))].sort()
  const studioRules = studioCss.nodes.filter((node) => node.type === 'rule' && node.selector.startsWith('.')
    && candidates.some((candidate) => node.selector.split(/[:\s]/)[0] === '.' + candidate))
  // An arbitrary Tailwind animation can refer directly to a gallery keyframe.
  const animations = candidates.filter(name => name.includes('animate-[') || name.includes('[animation'))
  const animationReferences = [...defaultDesign.candidatesToCss(animations), ...studioRules].join('\n')
  const animationRules = studioCss.nodes.filter((node) => node.type === 'atrule'
    && ((node.name === 'keyframes' && animationReferences.includes(node.params))
      || (node.name === 'property' && code.includes(node.params))))
  const css = [...animationRules, ...studioRules].map((node) => node.toString())

  if (sourceType === 'boardui') {
    // Tailwind resolves equal-specificity variants by emission order. For example,
    // a hovered secondary button must keep its active or disabled surface.
    const ordered = boardDesign.getClassOrder(candidates)
      .filter(([, order]) => order !== null)
      .sort((a, b) => Number(a[1] - b[1]))
      .map(([candidate]) => candidate)
    const defaults = defaultDesign.candidatesToCss(ordered)
    const utilities = boardDesign.candidatesToCss(ordered).filter((rule, index) => rule && rule !== defaults[index])
    const needed = new Set()
    function includeVariables(text) {
      for (const name of text.match(/--[\w-]+/g) ?? []) {
        if (needed.has(name) || !styleVariables.has(name)) continue
        needed.add(name)
        for (const value of styleVariables.get(name)) includeVariables(value)
      }
    }
    includeVariables(utilities.join('\n') + '\n' + code)
    const variables = boardStyleRules.map((rule) => {
      const declarations = rule.nodes.filter((node) => node.type === 'decl' && needed.has(node.prop))
      return declarations.length
        ? `${rule.selector} {\n${declarations.map((node) => `  ${node.prop}: ${node.value};`).join('\n')}\n}`
        : ''
    }).filter(Boolean)
    css.push(...variables, ...utilities)
  }
  return css.join('\n\n')
}

function render(entry, slug) {
  const { units, files, imports, exports, bindings, shorthand, qualified } = collect(entry)
  const assetNames = new Map()
  const publicByLocal = new Map([...exports].filter(([name, value]) => name === value.name))
  const publicLocals = new Set([...exports.values()].map(({ name }) => name))
  const stylesName = 'VibeSnippetStyles'

  function renderNode(rootNode, css) {
    const file = rootNode.getSourceFile()
    const start = ts.isStatement(rootNode) ? rootNode.getFullStart() : rootNode.getStart()
    const edits = []
    const replace = (node, value) => edits.push([node.getStart(), node.end, value])
    const insert = (index, value) => edits.push([index, index, value])

    function walk(node, renderStyles = false) {
      if (qualified.has(node)) {
        replace(node, qualified.get(node))
        return
      }
      if (ts.isIdentifier(node)) {
        if (shorthand.has(node)) replace(node, `${node.text}: ${shorthand.get(node)}`)
        else if (bindings.has(node)) replace(node, bindings.get(node))
      }
      // A Vite public asset may include the deployment base in the gallery.
      // The exported component instead carries the same image wherever it runs.
      const baseAsset = ts.isTemplateExpression(node) && !node.head.text && node.templateSpans.length === 1
        && node.templateSpans[0].expression.getText() === 'import.meta.env.BASE_URL'
      if (ts.isStringLiteral(node) || baseAsset) {
        const literal = baseAsset ? '/' + node.templateSpans[0].literal.text : node.text
        const url = literal.match(/\/(?:images|avatars|brand|ai-chat|templates|carousel)\/[\w-]+\.(?:jpg|png|webp|svg)/)?.[0]
        if (url) {
          if (!assetNames.has(url)) assetNames.set(url, `vibeImage${assetNames.size + 1}`)
          const asset = assetNames.get(url) + '()'
          const value = url === literal ? asset : JSON.stringify(literal).replace(url, `" + ${asset} + "`)
          replace(node, ts.isJsxAttribute(node.parent) ? `{${value}}` : value)
        }
      }
      if (renderStyles && ts.isReturnStatement(node) && node.expression && node.expression.kind !== ts.SyntaxKind.NullKeyword) {
        insert(node.expression.getStart(), `<><${stylesName} />{`)
        insert(node.expression.end, '}</>')
      }
      ts.forEachChild(node, (child) => walk(child, renderStyles && !ts.isFunctionLike(child)))
    }

    const declaration = ts.isVariableStatement(rootNode) ? rootNode.declarationList.declarations[0] : rootNode
    const local = declaration.name && (bindings.get(declaration.name) ?? declaration.name.getText())
    for (const modifier of rootNode.modifiers ?? []) {
      if (modifier.kind === ts.SyntaxKind.DefaultKeyword
        || (modifier.kind === ts.SyntaxKind.ExportKeyword && !publicByLocal.has(local))) {
        const end = modifier.end + (/\s/.test(file.text[modifier.end]) ? 1 : 0)
        edits.push([modifier.getStart(), end, ''])
      }
    }
    if (local && publicByLocal.has(local) && !hasModifier(rootNode, ts.SyntaxKind.ExportKeyword)) {
      insert(rootNode.getStart(), 'export ')
    }

    if (css && ts.isFunctionDeclaration(rootNode) && publicLocals.has(local)
      && /^[A-Z]/.test(local) && rootNode.body) {
      // Keep all props, generics and component implementation intact.
      ts.forEachChild(rootNode, (child) => {
        walk(child, child === rootNode.body)
      })
    } else if (css && (rootNode === entry.preview || local === entry.componentName)) {
      const callback = rootNode === entry.preview ? rootNode : declaration.initializer?.arguments?.[0]
      if (callback && ts.isArrowFunction(callback)) {
        walk(rootNode)
        if (ts.isBlock(callback.body)) {
          // Visit return expressions once more, only to insert the stylesheet.
          function addStyles(node) {
            if (ts.isReturnStatement(node) && node.expression) {
              insert(node.expression.getStart(), `<><${stylesName} />{`)
              insert(node.expression.end, '}</>')
            }
            ts.forEachChild(node, (child) => { if (!ts.isFunctionLike(child)) addStyles(child) })
          }
          addStyles(callback.body)
        } else {
          insert(callback.body.getStart(), `<><${stylesName} />{`)
          insert(callback.body.end, '}</>')
        }
      } else {
        walk(rootNode)
      }
    } else {
      walk(rootNode)
    }

    let text = file.text.slice(start, rootNode.end)
    for (const [from, to, value] of edits.sort((a, b) => b[0] - a[0] || b[1] - a[1])) {
      text = text.slice(0, from - start) + value + text.slice(to - start)
    }
    return text.trim()
  }

  function renderBody(css) {
    const parts = []
    for (const file of files) {
      for (const statement of file.statements) {
        if (units.has(statement)) parts.push(renderNode(statement, css))
      }
    }
    if (entry.preview) parts.push(`export const ${entry.componentName} = ${renderNode(entry.preview, css)};`)
    for (const [name, value] of exports) {
      const local = value.name ?? value.imported
      const alias = local === name ? name : `${local} as ${name}`
      if (value.specifier) {
        parts.push(`export ${value.isType ? 'type ' : ''}{ ${alias} } from ${JSON.stringify(value.specifier)};`)
      } else if (name !== local) {
        parts.push(`export ${value.isType ? 'type ' : ''}{ ${alias} };`)
      }
    }
    return parts.join('\n\n')
  }

  const css = snippetCss(renderBody(''), entry.sourceType)
  const dependencies = [...new Set(['react', 'tailwindcss', ...imports.map(({ specifier }) => specifier),
    ...[...exports.values()].map(({ specifier }) => specifier).filter(Boolean),
  ].map((specifier) => specifier.split('/').slice(0, specifier.startsWith('@') ? 2 : 1).join('/')))].sort()

  const chunks = ['"use client";', renderImports(imports), renderBody(css)]
  if (entry.sourceType === 'boardui') chunks[0] += '\n\n// Component source vendored from BoardUI (MIT).'
  if (css) {
    const template = css.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${')
    chunks.push(`function ${stylesName}() {\n  return <style href="vibe-dict-${slug}" precedence="low">{\`${template}\`}</style>;\n}`)
  }
  for (const [url, name] of assetNames) {
    chunks.push(`// Embedded ${path.basename(url)}\nfunction ${name}() {\n  return "${embeddedAsset(url)}";\n}`)
  }
  return { slug, componentName: entry.componentName, sourceType: entry.sourceType, dependencies, code: chunks.filter(Boolean).join('\n\n') + '\n' }
}

const snippets = Object.fromEntries(catalog.effects.map((effect) => {
  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(effect.slug)) throw new Error('Invalid filename slug')
    return [effect.slug, render(entryFor(effect), effect.slug)]
  } catch (error) {
    throw new Error(`Failed to generate ${effect.slug}: ${error.message}`, { cause: error })
  }
}))
if (Object.keys(snippets).length !== catalog.effects.length) throw new Error('Duplicate catalog slug')
const outputDir = path.join(root, 'public/snippets')
if (!checkOnly) fs.mkdirSync(outputDir, { recursive: true })
const differences = []
const digests = Object.fromEntries(allComponentNotices.map(({ source }) =>
  [source, sha256(fs.readFileSync(path.join(root, source)))]))
for (const snippet of Object.values(snippets)) {
  const file = path.join(outputDir, snippet.slug + '.json')
  const json = Buffer.from(JSON.stringify(snippet, null, 2) + '\n')
  digests[`public/snippets/${snippet.slug}.json`] = sha256(json)
  const exists = fs.existsSync(file)
  if (exists && fs.readFileSync(file).equals(json)) continue
  if (checkOnly) differences.push(`${exists ? 'Stale' : 'Missing'} snippet: ${snippet.slug}.json`)
  else fs.writeFileSync(file, json)
}
const dependencyGroups = groupSnippetDependencies(catalog.effects.map(({ slug }) => snippets[slug]))
for (const [relative, data] of [['src/data/snippet-dependencies.json', dependencyGroups], [integrityFile, digests]]) {
  const file = path.join(root, relative)
  const json = JSON.stringify(data, null, 2) + '\n'
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === json) continue
  if (checkOnly) differences.push(`Missing or stale ${relative}.`)
  else fs.writeFileSync(file, json)
}
for (const file of fs.existsSync(outputDir) ? fs.readdirSync(outputDir, { withFileTypes: true }) : []) {
  if (file.isFile() && file.name.endsWith('.json') && !Object.hasOwn(snippets, file.name.slice(0, -5))) {
    if (checkOnly) differences.push(`Orphan snippet: ${file.name}`)
    else fs.unlinkSync(path.join(outputDir, file.name))
  }
}
if (differences.length) {
  console.error(differences.join('\n'))
  console.error('Run node scripts/generate-snippets.mjs to sync the exports.')
  process.exit(1)
}
const boardCount = Object.values(snippets).filter(({ sourceType }) => sourceType === 'boardui').length
console.log(`${checkOnly ? 'Verified' : 'Generated'} ${catalog.effects.length} snippets (${boardCount} BoardUI, ${catalog.effects.length - boardCount} studio demos)`)
