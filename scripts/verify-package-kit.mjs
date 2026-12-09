import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { build, createServer } from 'vite'

export async function checkPackageInstall(root, directory, app, tarball, layoutTarball) {
  fs.mkdirSync(app)
  const cli = process.env.npm_execpath
  const npm = args => execFileSync(cli ? process.execPath : 'npm', cli ? [cli, ...args] : args, {
    cwd: app, encoding: 'utf8', stdio: 'pipe', timeout: 60_000,
    env: { ...process.env, npm_config_cache: path.join(app, 'npm-cache'), npm_config_offline: 'true' },
  })
  // Supply real dependency tarballs from the checkout so npm resolves the
  // kit's declared ranges in an empty cache without contacting the registry.
  const packages = ['react', 'tailwindcss', 'lucide-react'].map(name => path.join(root, 'node_modules', name))
  const [kit] = JSON.parse(npm(['pack', '--ignore-scripts', '--json', directory]))
  const dependencies = npm(['pack', '--ignore-scripts', '--silent', ...packages]).trim().split(/\r?\n/)
  const files = kit.files.map(file => file.path)
  assert.ok(files.includes('components/CaseAppleControlCenter.tsx'))
  assert.ok(files.includes('components/Duotone.tsx'))
  assert.ok(files.includes('lazy.ts'))
  assert.ok(files.some(file => file.startsWith('media/')))
  assert.ok(files.includes('licenses/BoardUI-MIT.txt') && files.includes('AGENTS.md'))
  assert.ok(!files.includes('components/BentoGrid.tsx'))
  fs.writeFileSync(path.join(app, 'package.json'), '{"name":"kit-consumer","private":true,"type":"module"}')
  npm(['install', '--ignore-scripts', '--no-audit', '--no-fund', tarball, layoutTarball, ...dependencies.map(name => './' + name)])
  const installed = path.join(app, 'node_modules', kit.name)
  for (const file of files) {
    assert.deepEqual(fs.readFileSync(path.join(installed, file)), fs.readFileSync(path.join(directory, file)), file)
  }
  execFileSync(process.execPath, ['--input-type=module', '-e',
    'import assert from "node:assert/strict"; assert.throws(() => import.meta.resolve("@vibe-dictionary/kit/bento-grid"), {code:"ERR_PACKAGE_PATH_NOT_EXPORTED"})',
  ], { cwd: app })
  fs.writeFileSync(path.join(app, 'main.ts'), [
    'import "./app.css"',
    'export { AppleControlCenter } from "@vibe-dictionary/kit/case-apple-control-center"',
    'export { DuotoneDemo } from "@vibe-dictionary/kit/duotone"',
    'export { BentoGridDemo } from "@studio/layout/bento-grid"',
  ].join('\n'))
  fs.writeFileSync(path.join(app, 'app.css'), [
    '@import "tailwindcss" source(none);',
    '@import "@vibe-dictionary/kit/tailwind.css";',
    '@import "@studio/layout/tailwind.css";',
    '@custom-variant dark (&:where(.dark, .dark *));',
  ].join('\n'))
  fs.writeFileSync(path.join(app, 'lazy.ts'), [
    'import { lazy } from "react"',
    'import { componentLoaders } from "@vibe-dictionary/kit/react/lazy"',
    'export const ControlCenter = lazy(componentLoaders["case-apple-control-center"])',
    'export const Duotone = lazy(componentLoaders.duotone)',
    '// @ts-expect-error Bento Grid belongs to the other kit.',
    'type Missing = typeof componentLoaders["bento-grid"]',
    'export { componentLoaders }',
  ].join('\n'))
  // Type-check a consumer that imports TSX without global Vite image declarations.
  fs.symlinkSync(path.join(root, 'node_modules/@types'), path.join(app, 'node_modules/@types'), 'junction')
  execFileSync(process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '--noEmit', '--strict',
    '--skipLibCheck', '--target', 'ES2022', '--module', 'ESNext', '--moduleResolution', 'bundler',
    '--jsx', 'react-jsx', '--types', 'react', 'main.ts', 'lazy.ts'], { cwd: app, stdio: 'pipe' })
  const { output } = await build({
    root: app, configFile: false, envFile: false, logLevel: 'silent', base: '/consumer/',
    plugins: [tailwindcss()], esbuild: { jsx: 'automatic' },
    build: {
      write: false, assetsInlineLimit: 0,
      rollupOptions: { input: path.join(app, 'main.ts'), preserveEntrySignatures: 'strict' },
    },
  })
  const entry = output.find(item => item.isEntry)
  assert.deepEqual(entry.exports.sort(), ['AppleControlCenter', 'BentoGridDemo', 'DuotoneDemo'])
  const css = output.find(item => item.fileName.endsWith('.css')).source
  assert.match(css, /\.object-top\b/, 'Tailwind did not scan the installed TSX')
  assert.match(css, /\.grid-rows-3\b/, 'Tailwind did not scan Bento Grid in the named kit')
  assert.match(css, /bg-zinc-950/, 'Missing dark surface from the installed component')
  const image = output.find(item => item.fileName.endsWith('.webp'))
  assert.ok(image && entry.code.includes('/consumer/' + image.fileName), 'Unable to resolve the installed shared image')
  const media = files.find(file => file.endsWith('.webp'))
  assert.deepEqual(Buffer.from(image.source), fs.readFileSync(path.join(installed, media)))

  // Build a route that knows both slugs but imports only the loader table.
  const lazyBuild = await build({
    root: app, configFile: false, envFile: false, logLevel: 'silent', esbuild: { jsx: 'automatic' },
    build: { write: false, assetsInlineLimit: 0,
      rollupOptions: { input: path.join(app, 'lazy.ts'), preserveEntrySignatures: 'strict' } },
  })
  const chunks = lazyBuild.output.filter(item => item.type === 'chunk')
  const byFile = new Map(chunks.map(chunk => [chunk.fileName, chunk]))
  const startup = new Set([chunks.find(chunk => chunk.isEntry)])
  for (const chunk of startup) {
    for (const file of chunk.imports) startup.add(byFile.get(file))
  }
  assert.ok([...startup].every(chunk => chunk.moduleIds.every(id => !id.endsWith('.tsx'))))
  const targets = new Set([...startup].flatMap(chunk => chunk.dynamicImports))
  const deferredModules = [...targets].map(file => byFile.get(file).moduleIds
    .filter(id => id.endsWith('.tsx')).map(id => path.basename(id)))
  assert.deepEqual(deferredModules.sort(), [['CaseAppleControlCenter.tsx'], ['Duotone.tsx']])

  // A team's JS package can re-export the TSX. Vite relocates the component
  // into its dependency cache when pre-bundling that JavaScript entry.
  const facade = path.join(app, 'node_modules/team-ui')
  fs.mkdirSync(facade)
  fs.writeFileSync(path.join(facade, 'package.json'), JSON.stringify({ name: 'team-ui', type: 'module', exports: './index.js' }))
  fs.writeFileSync(path.join(facade, 'index.js'), 'export { DuotoneDemo } from "@vibe-dictionary/kit/duotone"')
  fs.writeFileSync(path.join(app, 'dev.ts'), 'export { DuotoneDemo } from "team-ui"')
  const server = await createServer({
    root: app, configFile: false, envFile: false, logLevel: 'silent', esbuild: { jsx: 'automatic' },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    ssr: { noExternal: ['@vibe-dictionary/kit'] },
  })
  try {
    const lazy = await server.ssrLoadModule('/lazy.ts')
    const eager = await server.ssrLoadModule('/node_modules/@vibe-dictionary/kit/components/CaseAppleControlCenter.tsx')
    assert.equal((await lazy.componentLoaders['case-apple-control-center']()).default, eager.AppleControlCenter)
    const duotone = await server.ssrLoadModule('/node_modules/@vibe-dictionary/kit/components/Duotone.tsx')
    assert.equal((await lazy.componentLoaders.duotone()).default, duotone.DuotoneDemo)
    console.log('Installed lazy loaders resolved both named components. The production route deferred each TSX in a separate dynamic chunk.')
    const main = await server.transformRequest('/dev.ts')
    const optimized = main.code.match(/from "([^"]*\/\.vite\/deps\/team-ui\.js[^"]*)"/)
    assert.ok(optimized, 'Expected Vite to pre-bundle the consuming package')
    await server.waitForRequestsIdle()
    const demo = await server.transformRequest(optimized[1])
    const assetUrl = '/node_modules/@vibe-dictionary/kit/' + media
    assert.ok(demo.code.includes(assetUrl + '?import'), 'Optimized component lost its installed image path')
    const asset = await server.transformRequest(assetUrl + '?import')
    assert.ok(asset.code.includes(JSON.stringify(assetUrl)), 'Missing Vite dev image URL')
    assert.deepEqual(fs.readFileSync(path.join(app, assetUrl)), Buffer.from(image.source))
  } finally {
    await server.close()
  }
  console.log('Two offline npm kits passed strict TSX imports and Tailwind compilation in one app. Production subpath and default Vite pre-bundling preserved image bytes.')
}
