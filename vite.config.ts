import { defineConfig } from 'vite'
import path from 'path'
import fs from 'fs'

// Static multi-page site: every .html file in the project root is a page.
const pages = Object.fromEntries(
  fs.readdirSync(__dirname)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace(/\.html$/, ''), path.resolve(__dirname, f)])
)

export default defineConfig({
  publicDir: 'public',
  build: {
    rollupOptions: { input: pages },
  },
})
