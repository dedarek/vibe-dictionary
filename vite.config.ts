import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PREFS_FILE = path.resolve(__dirname, 'vibe-library.json')

function readPrefs() {
  try {
    if (fs.existsSync(PREFS_FILE)) {
      const data = JSON.parse(fs.readFileSync(PREFS_FILE, 'utf8'))
      return {
        version: 1,
        updatedAt: data.updatedAt || new Date().toISOString(),
        favorites: Array.isArray(data.favorites) ? data.favorites.filter(Number.isInteger) : [],
        deleted: Array.isArray(data.deleted) ? data.deleted.filter(Number.isInteger) : [],
      }
    }
  } catch {
    // fallback
  }
  return { version: 1, updatedAt: new Date().toISOString(), favorites: [], deleted: [] }
}

function preferencesApiPlugin(): Plugin {
  return {
    name: 'vibe-library-preferences-api',
    configureServer(server) {
      server.middlewares.use('/api/preferences', (req, res) => {
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(readPrefs()))
          return
        }
        if (req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => {
            body += chunk
          })
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body || '{}')
              const next = {
                version: 1,
                updatedAt: new Date().toISOString(),
                favorites: Array.isArray(parsed.favorites)
                  ? Array.from(new Set(parsed.favorites.filter(Number.isInteger)))
                  : [],
                deleted: Array.isArray(parsed.deleted)
                  ? Array.from(new Set(parsed.deleted.filter(Number.isInteger)))
                  : [],
              }
              fs.writeFileSync(PREFS_FILE, JSON.stringify(next, null, 2) + '\n', 'utf8')
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(next))
            } catch {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid JSON payload' }))
            }
          })
          return
        }
        res.statusCode = 405
        res.end()
      })
    },
  }
}

export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/vibe-dictionary/' : '/',
  plugins: [react(), tailwindcss(), preferencesApiPlugin()],
  build: {
    rollupOptions: {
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
