import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Get __dirname in ES module scope
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Custom plugin to bump service worker cache version on build
const bumpServiceWorker = () => {
  return {
    name: 'bump-service-worker',
    closeBundle() {
      const swPath = path.resolve(__dirname, 'dist/sw.js')
      if (fs.existsSync(swPath)) {
        let content = fs.readFileSync(swPath, 'utf8')
        // Replace cache version with current timestamp to force update in client browsers
        const uniqueCacheName = `hks-cache-${Date.now()}`;
        content = content.replace(/const CACHE_NAME = '[^']+'/g, `const CACHE_NAME = '${uniqueCacheName}'`)
        fs.writeFileSync(swPath, content, 'utf8')
        console.log(`\n[Vite Plugin] Bumped Service Worker cache version to: ${uniqueCacheName}\n`)
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), bumpServiceWorker()],
  base: './',
})
