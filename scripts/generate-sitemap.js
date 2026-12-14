import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pagesDir = path.join(root, 'data', 'pages')
const outputDirs = [path.join(root, 'public'), path.join(root, '.output', 'public')]
const siteUrl = 'https://voicr.pro'
const today = new Date().toISOString().split('T')[0]

const locales = fs.readdirSync(pagesDir)
  .filter(filename => /^[a-z]{2}\.json$/.test(filename))
  .map(filename => filename.slice(0, -5))
  .sort()

const urls = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  ...locales.map(locale => ({ path: `/${locale}/`, priority: '0.9', changefreq: 'weekly' })),
  { path: '/privacy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms/', priority: '0.3', changefreq: 'yearly' },
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${siteUrl}${url.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>
`

for (const dir of outputDirs) {
  if (fs.existsSync(dir)) fs.writeFileSync(path.join(dir, 'sitemap.xml'), xml)
}

console.log(`Generated sitemap.xml with ${urls.length} URLs`)
