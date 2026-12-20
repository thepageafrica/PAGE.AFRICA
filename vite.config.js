import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { legacyRoutes } from './src/pages/page-africa/routes.js'
import { renderSeo, seoPaths, siteUrl } from './src/pages/page-africa/seo.js'

const preview = process.env.VERCEL_ENV === 'preview'

function staticRouteEntries() {
  return {
    name: 'static-route-entries',
    transformIndexHtml(html, context) {
      if (!context.server) return html
      const path = new URL(context.originalUrl ?? context.path, 'http://localhost').pathname
      return html.replace('<title>PAGE Africa</title>', renderSeo(path, true))
    },
    async writeBundle({ dir }) {
      const output = resolve(dir)
      const entry = join(output, 'index.html')
      const template = await readFile(entry, 'utf8')
      const paths = [...seoPaths, ...Object.keys(legacyRoutes).filter(path => path !== '/index.html')]
      await Promise.all(paths.map(async path => {
        const filename = join(output, path.slice(1), path.endsWith('.html') ? '' : 'index.html')
        await mkdir(dirname(filename), { recursive: true })
        await writeFile(filename, template.replace('<title>PAGE Africa</title>', renderSeo(path, preview)))
      }))
      const urls = seoPaths.map(path => '<url><loc>' + siteUrl + (path || '/') + '</loc></url>')
      await writeFile(join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n')
      await writeFile(join(output, 'robots.txt'), preview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n')
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), staticRouteEntries()] })
