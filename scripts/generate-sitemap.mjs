import { writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
const base = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').trim().replace(/\/$/, '')
if (base && /^https:\/\//.test(base)) {
  const paths = ['/', '/about', '/services', '/work', '/industries', '/contact', '/privacy']
  const entries = paths.map(path => `  <url><loc>${base}${path}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`)
  console.log('Generated sitemap.xml')
} else {
  console.log('Skipped sitemap.xml: set VITE_SITE_URL to the verified production domain.')
}
