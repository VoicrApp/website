// Publishes a Markdown edition of every page at the page's own URL + `/index.md`,
// plus /llms-full.txt. Runs after `nuxt generate`, writing only into the build
// output — nothing generated here belongs in the source tree.
//
// Homepages are rendered from data/pages/*.json with a small set of generic rules,
// so a new section in the JSON shows up in the Markdown without touching this file.
// The two legal pages have no JSON source; their content genuinely lives in the Vue
// template, so those are parsed out of the SFC.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pagesDir = path.join(root, 'data', 'pages')
const siteUrl = 'https://voicr.pro'

// The app's update feed. Its version and download link replace `{version}` in the page
// copy and the "Latest version" line of llms.txt, so both follow every release.
const feed = JSON.parse(fs.readFileSync(path.join(root, 'public', 'version.json'), 'utf8'))

// Build tooling moves its output around depending on the deploy target, so look for
// it rather than hardcoding a path that would only fail in CI after a long build.
function findOutputDir() {
  const candidates = ['.output/public', 'dist', '.nuxt/dist/client']
  for (const candidate of candidates) {
    const dir = path.join(root, candidate)
    if (fs.existsSync(path.join(dir, 'index.html'))) return dir
  }
  throw new Error(
    `No build output found (looked for index.html in: ${candidates.join(', ')}).\n` +
    'Run `nuxt generate` before this script.',
  )
}

// ---------------------------------------------------------------------------
// Generic renderer over the PageContent tree
// ---------------------------------------------------------------------------

// Keys whose only job is to be looked at or clicked. Everything not listed here is
// rendered, so new content survives; new *interface* keys need adding to this list.
const INTERFACE_KEYS = new Set([
  'meta',           // becomes frontmatter
  'footer',         // navigation
  'eyebrow', 'badges', 'icon', 'label',
  'ctaLabel', 'buttonLabel', 'linkLabel', 'sourceLabel',
  'screenshotAlt', 'links', 'href', 'copyright', 'id',
])

// Prose fields, emitted in this order as paragraphs under the section heading.
// `note` trails the step list, the way it reads on the page.
const LEAD_PROSE_KEYS = ['subtitle', 'body', 'description', 'text', 'ctaNote']
const TRAIL_PROSE_KEYS = ['note']
const PROSE_KEYS = [...LEAD_PROSE_KEYS, ...TRAIL_PROSE_KEYS]

// Keys consumed by the heading itself.
const HEADING_KEYS = new Set(['title', 'headline', 'headlineAccent'])

// Headings for sections whose source carries no human-readable title.
const SECTION_LABELS = {}

function headingFor(key, section) {
  const composed = [section.headline, section.headlineAccent].filter(Boolean).join(' ').trim()
  return composed || section.title || SECTION_LABELS[key] || null
}

function renderSection(key, section, level) {
  const lines = []
  const heading = headingFor(key, section)
  if (heading) lines.push(`${'#'.repeat(Math.min(level, 6))} ${heading}`, '')

  const prose = keys => {
    for (const proseKey of keys) {
      const value = section[proseKey]
      if (typeof value === 'string' && value.trim()) lines.push(value.trim(), '')
    }
  }

  prose(LEAD_PROSE_KEYS)

  if (Array.isArray(section.steps) && section.steps.length) {
    for (const step of section.steps) lines.push(`- ${step}`)
    lines.push('')
  }

  prose(TRAIL_PROSE_KEYS)

  for (const item of section.items ?? []) {
    lines.push(...renderSection(null, { ...item, title: item.title || item.label }, level + 1))
  }

  // Anything the rules above have not consumed — i.e. a section shape added later.
  for (const [childKey, value] of Object.entries(section)) {
    if (INTERFACE_KEYS.has(childKey) || HEADING_KEYS.has(childKey)) continue
    if (PROSE_KEYS.includes(childKey) || childKey === 'items' || childKey === 'steps') continue
    if (Array.isArray(value)) {
      const strings = value.filter(entry => typeof entry === 'string')
      if (strings.length) lines.push(...strings.map(entry => `- ${entry}`), '')
      for (const entry of value) {
        if (entry && typeof entry === 'object') lines.push(...renderSection(null, entry, level + 1))
      }
    } else if (value && typeof value === 'object') {
      lines.push(...renderSection(childKey, value, level + 1))
    }
  }

  return lines
}

function renderPage(content) {
  const lines = []
  for (const [key, section] of Object.entries(content)) {
    if (INTERFACE_KEYS.has(key) || !section || typeof section !== 'object') continue
    lines.push(...renderSection(key, section, key === 'shell' ? 1 : 2))
  }
  return lines
}

// ---------------------------------------------------------------------------
// Document assembly
// ---------------------------------------------------------------------------

function yamlString(value) {
  return `"${String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
}

function buildDocument({ title, description, url, locale, type, bodyLines }) {
  const frontmatter = [
    '---',
    `title: ${yamlString(title)}`,
    ...(description ? [`description: ${yamlString(description)}`] : []),
    `url: ${url}`,
    `locale: ${locale}`,
    `type: ${type}`,
    '---',
    '',
  ]

  const footer = [
    '---',
    '',
    `*Markdown edition of <${url}>, published for AI agents and other automated ` +
    `readers. Index of every page: <${siteUrl}/llms.txt>.*`,
    '',
  ]

  return tidy([...frontmatter, ...bodyLines, '', ...footer])
}

// Collapse blank-line runs and trim trailing space, so the document reads cleanly
// whatever combination of rules produced it.
function tidy(lines) {
  const out = []
  for (const line of lines) {
    const trimmed = line.replace(/\s+$/, '')
    if (!trimmed && !out.length) continue
    if (!trimmed && !out[out.length - 1]) continue
    out.push(trimmed)
  }
  while (out.length && !out[out.length - 1]) out.pop()
  return `${out.join('\n')}\n`
}

// ---------------------------------------------------------------------------
// Legal pages: content lives in the Vue template, so parse it from there
// ---------------------------------------------------------------------------

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'",
  '&nbsp;': ' ', '&mdash;': '—', '&ndash;': '–', '&hellip;': '…',
}

function decodeEntities(text) {
  return text.replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp|mdash|ndash|hellip);/g, m => ENTITIES[m])
}

function inlineToMarkdown(html) {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<NuxtLink[^>]*\bto="([^"]*)"[^>]*>([\s\S]*?)<\/NuxtLink>/gi,
        (_, href, text) => `[${text.trim()}](${href})`)
      .replace(/<a[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
        (_, href, text) => `[${text.trim()}](${href})`)
      .replace(/<(strong|b)>([\s\S]*?)<\/\1>/gi, (_, __, text) => `**${text.trim()}**`)
      .replace(/<(em|i)>([\s\S]*?)<\/\1>/gi, (_, __, text) => (text.trim() ? `*${text.trim()}*` : '')),
  )
}

function templateToMarkdown(html) {
  let text = inlineToMarkdown(html)

  text = text
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, inner) => `\n\n## ${inner.trim()}\n\n`)
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, inner) => `\n\n### ${inner.trim()}\n\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => `\n- ${inner.trim()}`)
    .replace(/<\/(ul|ol)>/gi, '\n\n')
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => `\n\n${inner.trim()}\n\n`)
    .replace(/<\/?(section|div|ul|ol|dl|header|article)[^>]*>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')

  // Each block is a single logical line; collapse the wrapping the template used.
  const blocks = text.split(/\n{2,}/)
    .map(block => block.split('\n').map(line => line.replace(/\s+/g, ' ').trim())
      .filter(Boolean).join('\n'))
    .filter(Boolean)

  const lines = []
  for (const block of blocks) {
    lines.push(...block.split('\n'))
    lines.push('')
  }
  return lines
}

function readLegalPage(file) {
  const source = fs.readFileSync(path.join(root, 'pages', file), 'utf8')

  const openTag = source.match(/<LegalPageShell([\s\S]*?)>/)
  const template = source.match(/<LegalPageShell[\s\S]*?>([\s\S]*)<\/LegalPageShell>/)
  if (!openTag || !template) throw new Error(`${file}: no <LegalPageShell> content found`)

  const prop = name => (openTag[1].match(new RegExp(`\\b${name}="([^"]*)"`)) ?? [])[1] ?? ''
  const seo = name => (source.match(new RegExp(`${name}:\\s*'([^']*)'`)) ?? [])[1] ?? ''

  const bodyLines = templateToMarkdown(template[1])
  const heading = prop('title')
  const subtitle = prop('subtitle')
  const updatedAt = prop('updated-at')

  return {
    seoTitle: seo('title') || heading,
    description: seo('description'),
    bodyLines: [
      `# ${heading}`,
      '',
      ...(subtitle ? [subtitle, ''] : []),
      ...(updatedAt ? [`Last updated ${updatedAt}`, ''] : []),
      ...bodyLines,
    ],
  }
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const outputDir = findOutputDir()

const locales = fs.readdirSync(pagesDir)
  .filter(filename => /^[a-z]{2}\.json$/.test(filename))
  .map(filename => filename.slice(0, -5))
  .sort()

const written = []

function write(routePath, markdown) {
  const target = path.join(outputDir, routePath.replace(/^\//, ''), 'index.md')
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, markdown)
  written.push({ routePath, target, bytes: Buffer.byteLength(markdown) })
}

// Homepages: English at /, each locale at /{lang}/.
for (const locale of ['index', ...locales]) {
  const content = JSON.parse(
    fs.readFileSync(path.join(pagesDir, `${locale}.json`), 'utf8').replaceAll('{version}', feed.versionName),
  )
  const lang = locale === 'index' ? 'en' : locale
  const routePath = locale === 'index' ? '/' : `/${locale}/`
  write(routePath, buildDocument({
    title: content.meta.title,
    description: content.meta.description,
    url: `${siteUrl}${routePath}`,
    locale: lang,
    type: 'homepage',
    bodyLines: renderPage(content),
  }))
}

// Legal pages: English only, no localized variants exist.
for (const [routePath, file] of [['/privacy/', 'privacy.vue'], ['/terms/', 'terms.vue']]) {
  const page = readLegalPage(file)
  const markdown = buildDocument({
    title: page.seoTitle,
    description: page.description,
    url: `${siteUrl}${routePath}`,
    locale: 'en',
    type: 'legal',
    bodyLines: page.bodyLines,
  })
  // Scraped content silently shrinks when the markup changes, so say so loudly.
  if (markdown.length < 2000) {
    console.warn(`WARNING: ${routePath}index.md is only ${markdown.length} bytes — ` +
      `${file} markup may have changed in a way the parser does not handle.`)
  }
  write(routePath, markdown)
}

// llms-full.txt: primary language only. Every locale would multiply the size for a
// fraction of the value.
const englishRoutes = ['/', '/privacy/', '/terms/']
const full = [
  '# Voicr — full text',
  '',
  'Every English page of voicr.pro concatenated, for readers that would rather make',
  `one request than several. Per-page Markdown: <${siteUrl}/llms.txt>.`,
  '',
]
for (const routePath of englishRoutes) {
  const entry = written.find(item => item.routePath === routePath)
  full.push('', '='.repeat(72), '', fs.readFileSync(entry.target, 'utf8'))
}
const fullText = `${full.join('\n').replace(/\n{3,}/g, '\n\n')}\n`
fs.writeFileSync(path.join(outputDir, 'llms-full.txt'), fullText)

// llms.txt is copied from public/; point its "Latest version" line at the feed.
const llmsPath = path.join(outputDir, 'llms.txt')
const llms = fs.readFileSync(llmsPath, 'utf8')
const latestLine = /^- Latest version: .*$/m
if (latestLine.test(llms)) {
  fs.writeFileSync(llmsPath, llms.replace(latestLine,
    `- Latest version: [Voicr ${feed.versionName}](${feed.downloadURL})`))
} else {
  console.warn('WARNING: public/llms.txt has no "- Latest version:" line to update.')
  process.exitCode = 1
}

// Report: coverage against the sitemap, and the size reduction that is the point.
const sitemapPath = path.join(outputDir, 'sitemap.xml')
let coverage = ''
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8')
  const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => match[1].replace(siteUrl, ''))
  const missing = sitemapPaths.filter(p => !written.some(item => item.routePath === p))
  const extra = written.filter(item => !sitemapPaths.includes(item.routePath))
  if (missing.length || extra.length) {
    console.warn(`WARNING: coverage is not one-to-one with sitemap.xml.` +
      (missing.length ? ` Missing .md: ${missing.join(', ')}.` : '') +
      (extra.length ? ` Orphan .md: ${extra.map(item => item.routePath).join(', ')}.` : ''))
    process.exitCode = 1
  }
  coverage = ` (sitemap lists ${sitemapPaths.length})`
}

const htmlBytes = written.reduce((total, item) => {
  const html = item.target.replace(/index\.md$/, 'index.html')
  return total + (fs.existsSync(html) ? fs.statSync(html).size : 0)
}, 0)
const mdBytes = written.reduce((total, item) => total + item.bytes, 0)
const saved = htmlBytes ? Math.round((1 - mdBytes / htmlBytes) * 100) : 0

console.log(`Generated ${written.length} Markdown editions${coverage} + llms-full.txt in ${path.relative(root, outputDir)}`)
console.log(`  ${(htmlBytes / 1024).toFixed(0)} KB HTML -> ${(mdBytes / 1024).toFixed(0)} KB Markdown (${saved}% smaller)`)
