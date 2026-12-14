# voicr.pro

The website of [Voicr](https://voicr.pro), a free, open-source dictation app for the Mac. The app lives at [VoicrApp/voicr](https://github.com/VoicrApp/voicr).

The site is a static [Nuxt](https://nuxt.com) build: one landing page in 26 languages, a privacy policy and terms. It is hosted on Cloudflare Pages.

## Run it locally

You need Node.js 24 (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run generate   # static build in .output/public, plus sitemap.xml and the llms.txt files
```

## Where things are

| Path | What it holds |
|------|---------------|
| `pages/` | Routes: `/`, `/{lang}/`, `/privacy/`, `/terms/` |
| `components/` | The landing page sections and the footer |
| `data/pages/index.json` | English copy of the landing page |
| `data/pages/{lang}.json` | The same copy in each other language; the shape is in `data/pages/types.ts` |
| `composables/` | Content loading (`useContent`), the release feed (`useRelease`) and SEO tags (`useSeo`) |
| `public/version.json` | The update feed the app reads, and the source of the download buttons, the version shown on the page and the "Latest version" line of `llms.txt`. The app's release workflow opens a pull request here for every release; don't edit it by hand |
| `public/_headers` | Security headers for Cloudflare Pages |
| `scripts/` | Sitemap, `llms.txt` and Markdown editions (run by `generate`), and an IndexNow ping (`npm run indexnow`) |

## Translations

Fixes to a translation are welcome. Edit `data/pages/{lang}.json`, keep the keys as they are, and run `npm run generate` to check the page builds. To add a language, copy `index.json`, translate it, and add the locale to `HOMEPAGE_LOCALES` in `composables/useSeo.ts` and to the list in `components/SiteFooter.vue`.

## Contributing

Open an issue or a pull request. Every pull request is built by CI, and `main` deploys to voicr.pro once it is merged. Commits carry a DCO sign-off (`git commit -s`), as in the [app repository](https://github.com/VoicrApp/voicr/blob/master/CONTRIBUTING.md).

Security issues: see `SECURITY.md`.

## License

The code is under the [MIT License](LICENSE). The Voicr name, logo, icons, screenshots and the voicr.pro domain are not covered by it: see [TRADEMARKS.md](TRADEMARKS.md).
