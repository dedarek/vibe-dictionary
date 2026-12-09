import { shadcnRegistry } from './scripts/shadcn-registry.mjs'
import { createCurationStore } from './bin/curation.mjs'
import { applyChange, InvalidChange, CurationConflict } from './src/data/curationChanges'
import type { EffectItem } from './src/data/effects'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const catalog = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'src/data/catalog.json'), 'utf8'))
const assets = catalog.effects as { id: number; slug: string }[]
const knownIds = new Set(assets.map(asset => asset.id))

// Keep route metadata in one cacheable module shared by the gallery and iframe.
// Both queries refer to the real JSON file, so edits invalidate them together.
function catalogViewsPlugin(): Plugin {
  return {
    name: 'vibe-catalog-views',
    enforce: 'pre',
    transform(json, id) {
      const preview = id.endsWith('/src/data/catalog.json?preview-index')
      if (!preview && !id.endsWith('/src/data/catalog.json?gallery-details')) return
      const { categories, effects } = JSON.parse(json) as { categories: unknown; effects: EffectItem[] }
      if (preview) return JSON.stringify(effects.map(({ id, slug, name, category }) => ({ id, slug, name, category })))
      const details = effects.map(({ id, slug, name, category, ...detail }) => detail)
      return JSON.stringify({ categories, details })
    },
  }
}

function preferencesApiPlugin(): Plugin {
  const store = createCurationStore(__dirname, new Map(assets.map(asset => [asset.slug, asset])))
  function selection({ favorites, deleted }: { favorites: Set<number>; deleted: Set<number> }) {
    return { favorites: [...favorites].filter(id => knownIds.has(id)), deleted: [...deleted].filter(id => knownIds.has(id)) }
  }

  return {
    name: 'vibe-library-preferences-api',
    configureServer(server) {
      server.middlewares.use('/api/preferences', async (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Cache-Control', 'no-store')
        try {
          if (req.method === 'GET') {
            const library = store.read()
            res.end(JSON.stringify({ version: library.data.version ?? 1, updatedAt: library.data.updatedAt, ...selection(library) }))
            return
          }
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.setHeader('Allow', 'GET, POST')
            res.end()
            return
          }
          if (req.headers['content-type']?.split(';')[0] !== 'application/json') {
            res.statusCode = 415
            res.end(JSON.stringify({ error: '请使用 JSON 提交策展更改。' }))
            return
          }
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(Buffer.from(chunk))
          const change = JSON.parse(Buffer.concat(chunks).toString('utf8'))
          const { saved } = store.update(library => {
            const current = selection(library)
            const saved = applyChange(current, change, knownIds)
            // Entries from newer catalog versions stay in the project file.
            for (const field of ['favorites', 'deleted'] as const) {
              for (const id of current[field]) library[field].delete(id)
              for (const id of saved[field]) library[field].add(id)
            }
            return { saved }
          })
          res.end(JSON.stringify(saved))
        } catch (error) {
          if (error instanceof CurationConflict) {
            res.statusCode = 409
            res.end(JSON.stringify({ error: error.message, current: error.current }))
            return
          }
          res.statusCode = error instanceof SyntaxError || error instanceof InvalidChange ? 400 : 500
          res.end(JSON.stringify({ error: error instanceof Error ? error.message : '无法读取或保存策展文件。' }))
        }
      })
    },
  }
}

export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/vibe-dictionary/' : '/',
  plugins: [react(), tailwindcss(), catalogViewsPlugin(), preferencesApiPlugin(), shadcnRegistry(__dirname, assets)],
  build: {
    rollupOptions: {
      input: { gallery: path.resolve(__dirname, 'index.html'), preview: path.resolve(__dirname, 'preview.html') },
      output: {
        // Share icons across demo packs without a separate HTTP request per glyph.
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (id.includes('/node_modules/lucide-react/')) return 'icons'
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src/boardui'),
      'next/image': path.resolve(__dirname, 'src/boardui/shims/next-image.tsx'),
      'next/link': path.resolve(__dirname, 'src/boardui/shims/next-link.tsx'),
      'next/navigation': path.resolve(__dirname, 'src/boardui/shims/next-navigation.ts'),
      '@ai-sdk/react': path.resolve(__dirname, 'src/boardui/shims/ai-sdk-react.ts'),
      ai: path.resolve(__dirname, 'src/boardui/shims/ai.ts'),
    },
  },
  server: {
    watch: {
      ignored: ['**/vibe-library.json'],
    },
  },
})
