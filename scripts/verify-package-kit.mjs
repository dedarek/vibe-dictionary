import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { build, createServer } from 'vite'

export async function checkPackageInstall(root, directory, app, tarball) {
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
  assert.ok(files.some(file => file.startsWith('media/')))
  assert.ok(files.includes('licenses/BoardUI-MIT.txt') && files.includes('AGENTS.md'))
  assert.ok(!files.includes('components/BentoGrid.tsx'))
  fs.writeFileSync(path.join(app, 'package.json'), '{"name":"kit-consumer","private":true,"type":"module"}')
  npm(['install', '--ignore-scripts', '--no-audit', '--no-fund', tarball, ...dependencies.map(name => './' + name)])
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
  ].join('\n'))
  fs.writeFileSync(path.join(app, 'app.css'), [
    '@import "tailwindcss" source(none);',
    '@import "@vibe-dictionary/kit/tailwind.css";',
    '@custom-variant dark (&:where(.dark, .dark *));',
  ].join('\n'))
  const { output } = await build({
    root: app, configFile: false, envFile: false, logLevel: 'silent', base: '/consumer/',
    plugins: [tailwindcss()], esbuild: { jsx: 'automatic' },
    build: {
      write: false, assetsInlineLimit: 0,
      rollupOptions: { input: path.join(app, 'main.ts'), preserveEntrySignatures: 'strict' },
    },
  })
  const entry = output.find(item => item.isEntry)
  assert.deepEqual(entry.exports.sort(), ['AppleControlCenter', 'DuotoneDemo'])
  const css = output.find(item => item.fileName.endsWith('.css')).source
  assert.match(css, /\.object-top\b/, 'Tailwind did not scan the installed TSX')
  assert.match(css, /bg-zinc-950/, 'Missing dark surface from the installed component')
  const image = output.find(item => item.fileName.endsWith('.webp'))
  assert.ok(image && entry.code.includes('/consumer/' + image.fileName), 'Unable to resolve the installed shared image')
  const server = await createServer({
    root: app, configFile: false, envFile: false, logLevel: 'silent', esbuild: { jsx: 'automatic' },
    optimizeDeps: { exclude: [kit.name] },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  })
  try {
    const main = await server.transformRequest('/main.ts')
    const file = '/node_modules/@vibe-dictionary/kit/components/Duotone.tsx'
    assert.ok(main.code.includes(file), 'Dev import did not resolve to the installed component')
    const demo = await server.transformRequest(file)
    const media = files.find(file => file.startsWith('media/'))
    assert.ok(demo.code.includes('/node_modules/@vibe-dictionary/kit/' + media), 'Missing installed dev image URL')
  } finally {
    await server.close()
  }
  console.log('Direct offline npm tarball installed Apple Control Center and Duotone. Slug imports, ban exclusion, Tailwind and shared media passed consumer checks.')
}
