import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'
import { fileURLToPath } from 'url'

// Get __dirname in ES module scope
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const getGitBuild = () => {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA.slice(0, 7)

  try {
    return execFileSync('git', ['rev-parse', '--short=7', 'HEAD'], {
      cwd: __dirname,
      encoding: 'utf8'
    }).trim()
  } catch {
    return 'local'
  }
}

// Custom plugin to bump service worker cache version and inject assets on build
const bumpServiceWorker = () => {
  return {
    name: 'bump-service-worker',
    closeBundle() {
      const swPath = path.resolve(__dirname, 'dist/sw.js')
      if (fs.existsSync(swPath)) {
        let content = fs.readFileSync(swPath, 'utf8')
        
        // Find compiled assets in dist/assets
        const assetsDir = path.resolve(__dirname, 'dist/assets')
        let assetFiles = []
        if (fs.existsSync(assetsDir)) {
          const files = fs.readdirSync(assetsDir)
          // Prepend assets/ to filenames
          assetFiles = files.map(file => `assets/${file}`)
        }
        
        // Replace cache version with current timestamp to force update in client browsers
        const uniqueCacheName = `hks-cache-${Date.now()}`;
        content = content.replace(/const CACHE_NAME = '[^']+'/g, `const CACHE_NAME = '${uniqueCacheName}'`)
        
        // Dynamically insert files into ASSETS_TO_CACHE
        const assetsToPrecache = [
          './',
          'index.html',
          'manifest.json',
          'icons/icon.svg',
          'icons/icon-192.png',
          'icons/icon-512.png',
          'data/sandhis.json',
          ...assetFiles
        ]
        
        const assetsString = JSON.stringify(assetsToPrecache, null, 2)
        content = content.replace(/const ASSETS_TO_CACHE = \[[^\]]*\];/g, `const ASSETS_TO_CACHE = ${assetsString};`)
        
        fs.writeFileSync(swPath, content, 'utf8')
        console.log(`\n[Vite Plugin] Bumped SW cache to: ${uniqueCacheName} and precached ${assetFiles.length} assets.\n`)
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), bumpServiceWorker()],
  define: {
    __GIT_BUILD__: JSON.stringify(getGitBuild())
  },
  base: './',
})
