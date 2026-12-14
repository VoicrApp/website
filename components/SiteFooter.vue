<script setup lang="ts">
import { HOMEPAGE_LOCALES } from '~/composables/useSeo'

const { footer } = useContent()
const route = useRoute()

const locales: Array<{ lang: string; native: string }> = [
  { lang: 'en', native: 'English' },
  { lang: 'fr', native: 'Français' },
  { lang: 'de', native: 'Deutsch' },
  { lang: 'es', native: 'Español' },
  { lang: 'pt', native: 'Português' },
  { lang: 'it', native: 'Italiano' },
  { lang: 'nl', native: 'Nederlands' },
  { lang: 'sv', native: 'Svenska' },
  { lang: 'da', native: 'Dansk' },
  { lang: 'no', native: 'Norsk' },
  { lang: 'fi', native: 'Suomi' },
  { lang: 'pl', native: 'Polski' },
  { lang: 'cs', native: 'Čeština' },
  { lang: 'ro', native: 'Română' },
  { lang: 'hu', native: 'Magyar' },
  { lang: 'tr', native: 'Türkçe' },
  { lang: 'id', native: 'Indonesia' },
  { lang: 'ru', native: 'Русский' },
  { lang: 'uk', native: 'Українська' },
  { lang: 'el', native: 'Ελληνικά' },
  { lang: 'ja', native: '日本語' },
  { lang: 'ko', native: '한국어' },
  { lang: 'zh', native: '中文' },
  { lang: 'hi', native: 'हिन्दी' },
  { lang: 'th', native: 'ไทย' },
  { lang: 'vi', native: 'Tiếng Việt' },
]

const currentLang = computed(() => {
  const lang = route.params.lang as string | undefined
  return lang && (HOMEPAGE_LOCALES as readonly string[]).includes(lang) ? lang : 'en'
})

const supportEmail = 'mailto:a@shelestov.com'
const sourceUrl = SOURCE_URL
</script>

<template>
  <footer class="site-footer">
    <nav class="footer-links" aria-label="Legal">
      <template v-for="link in footer.links" :key="link.label">
        <a v-if="link.href === '#'" :href="supportEmail">{{ link.label }}</a>
        <NuxtLink v-else :to="link.href">{{ link.label }}</NuxtLink>
      </template>
      <a :href="sourceUrl">GitHub</a>
    </nav>

    <nav class="footer-langs" aria-label="Language">
      <NuxtLink
        v-for="locale in locales"
        :key="locale.lang"
        :to="locale.lang === 'en' ? '/' : `/${locale.lang}/`"
        :class="{ active: locale.lang === currentLang }"
        :hreflang="locale.lang"
      >{{ locale.native }}</NuxtLink>
    </nav>

    <p>{{ footer.copyright }}</p>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 1;
  padding: 32px 52px 28px;
  border-top: 1px solid rgba(22, 36, 26, 0.08);
  background: #f1f4ef;
  color: rgba(18, 25, 20, 0.56);
  text-align: center;
}

.footer-links,
.footer-langs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 20px;
}

.footer-links {
  margin-bottom: 24px;
}

.footer-langs {
  padding: 18px 0;
  margin-bottom: 20px;
  border-block: 1px solid rgba(22, 36, 26, 0.08);
}

a {
  color: inherit;
  font-size: 12px;
  letter-spacing: 0.03em;
  text-decoration: none;
}

a:hover,
a.active {
  color: #121512;
}

p {
  font-size: 12px;
  letter-spacing: 0.04em;
}

@media (max-width: 640px) {
  .site-footer {
    padding-inline: 24px;
  }
}
</style>
