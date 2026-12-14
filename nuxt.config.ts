// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // No page uses useAsyncData/useFetch, so every prerendered _payload.json is an
  // empty stub. Generating them only adds ~2 extra crawler requests per route,
  // which intermittently 500 under prerender load (a different few each build).
  // Disabling extraction removes that failure surface and loses no data.
  experimental: {
    payloadExtraction: false,
  },

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  app: {
    head: {
      title: 'Voicr',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        { name: 'msvalidate.01', content: '746C121764388AE4294BDA8704D5D0D7' },
      ],
      script: [
        {
          src: 'https://plausible.io/js/pa-rKjIZ0UUfhW8s1eafFIcr.js',
          async: true,
          defer: true,
        },
        {
          innerHTML: "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()",
        },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'preload',
          as: 'style',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@900&family=Roboto:wght@300;400;500;700&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@900&family=Roboto:wght@300;400;500;700&display=swap',
          media: 'print',
          onload: "this.media='all'",
        },
      ],
      noscript: [
        {
          children: '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@900&family=Roboto:wght@300;400;500;700&display=swap">',
        },
      ],
    },
  },

  css: [
    '~/assets/css/variables.css',
    '~/assets/css/global.css',
  ],
})
