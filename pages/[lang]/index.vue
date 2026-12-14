<script setup lang="ts">
import type { PageContent } from '~/data/pages/types'
import { HOMEPAGE_LOCALES } from '~/composables/useSeo'

const route = useRoute()
const lang = route.params.lang as string

if (!(HOMEPAGE_LOCALES as readonly string[]).includes(lang)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

const contentData = await import(`../../data/pages/${lang}.json`)
const content = (contentData.default || contentData) as PageContent

useSeo({
  title: content.meta.title,
  description: content.meta.description || undefined,
  lang,
  hreflangHomepage: true,
})

provideContent(content)
</script>

<template>
  <LandingShell />
</template>
