<script setup lang="ts">
import contentData from '../data/pages/index.json'
import type { PageContent } from '~/data/pages/types'

const content = contentData as PageContent

useSeo({
  title: content.meta.title,
  description: content.meta.description || undefined,
  lang: 'en',
  hreflangHomepage: true,
})

provideContent(content)
</script>

<template>
  <LandingShell />
</template>
