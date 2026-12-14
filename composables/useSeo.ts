export const SITE_URL = 'https://voicr.pro'
export const SITE_NAME = 'Voicr'

export const HOMEPAGE_LOCALES = [
  'cs', 'da', 'de', 'el', 'es', 'fi', 'fr', 'hi', 'hu', 'id',
  'it', 'ja', 'ko', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sv',
  'th', 'tr', 'uk', 'vi', 'zh',
] as const

const OG_LOCALE_MAP: Record<string, string> = {
  en: 'en_US',
  cs: 'cs_CZ',
  da: 'da_DK',
  de: 'de_DE',
  el: 'el_GR',
  es: 'es_ES',
  fi: 'fi_FI',
  fr: 'fr_FR',
  hi: 'hi_IN',
  hu: 'hu_HU',
  id: 'id_ID',
  it: 'it_IT',
  ja: 'ja_JP',
  ko: 'ko_KR',
  nl: 'nl_NL',
  no: 'nb_NO',
  pl: 'pl_PL',
  pt: 'pt_PT',
  ro: 'ro_RO',
  ru: 'ru_RU',
  sv: 'sv_SE',
  th: 'th_TH',
  tr: 'tr_TR',
  uk: 'uk_UA',
  vi: 'vi_VN',
  zh: 'zh_CN',
}

interface SeoOptions {
  title: string
  description?: string
  lang?: string
  noindex?: boolean
  hreflangHomepage?: boolean
}

function normalizePath(routePath: string): string {
  const path = routePath.split(/[?#]/)[0] || '/'
  return path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`
}

function canonicalFor(routePath: string): string {
  return `${SITE_URL}${normalizePath(routePath)}`
}

// The Markdown edition of this page, written by scripts/generate-llm-markdown.js.
// Every URL here is directory-style, so the convention is `<url>index.md`.
function markdownFor(routePath: string): string {
  return `${SITE_URL}${normalizePath(routePath)}index.md`
}

export function useSeo(options: SeoOptions) {
  const route = useRoute()
  const canonical = canonicalFor(route.path)
  const lang = options.lang ?? 'en'

  const meta: Array<{ name?: string; property?: string; content: string }> = [
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: OG_LOCALE_MAP[lang] ?? 'en_US' },
    { property: 'og:title', content: options.title },
    { property: 'og:url', content: canonical },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: options.title },
  ]

  if (options.description) {
    meta.push(
      { name: 'description', content: options.description },
      { property: 'og:description', content: options.description },
      { name: 'twitter:description', content: options.description },
    )
  }
  if (options.noindex) meta.push({ name: 'robots', content: 'noindex, nofollow' })

  const link: Array<{ rel: string; href: string; hreflang?: string; type?: string; title?: string }> = [
    { rel: 'canonical', href: canonical },
    // Point agents at the Markdown edition and the site index, on every page.
    { rel: 'alternate', type: 'text/markdown', href: markdownFor(route.path), title: 'Markdown version' },
    { rel: 'describedby', href: `${SITE_URL}/llms.txt` },
  ]

  if (options.hreflangHomepage) {
    link.push({ rel: 'alternate', hreflang: 'en', href: `${SITE_URL}/` })
    for (const locale of HOMEPAGE_LOCALES) {
      link.push({ rel: 'alternate', hreflang: locale, href: `${SITE_URL}/${locale}/` })
    }
    link.push({ rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}/` })
  }

  useHead({
    title: options.title,
    htmlAttrs: { lang },
    meta,
    link,
  })
}
