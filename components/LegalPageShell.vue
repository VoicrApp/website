<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  updatedAt: string
  highlights: Array<{
    label: string
    value: string
  }>
}>()
</script>

<template>
  <div class="legal-page">
    <main>
      <header class="legal-header">
        <div class="header-glow header-glow-left" aria-hidden="true" />
        <div class="header-glow header-glow-right" aria-hidden="true" />

        <div class="header-inner">
          <div class="hero-back-wrap">
            <NuxtLink to="/" class="hero-back-link">
              <span aria-hidden="true">←</span>
              Back to Voicr
            </NuxtLink>
          </div>
          <p class="eyebrow"><i aria-hidden="true" />Voicr 3.0 · Legal</p>
          <h1>{{ title }}</h1>
          <p class="subtitle">{{ subtitle }}</p>
          <p class="updated">Last updated {{ updatedAt }}</p>

          <dl class="legal-highlights">
            <div v-for="item in highlights" :key="item.label">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
        </div>
      </header>

      <article class="legal-body">
        <slot />
      </article>
    </main>

    <footer>
      <nav aria-label="Legal links">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/privacy/">Privacy Policy</NuxtLink>
        <NuxtLink to="/terms/">Terms of Use</NuxtLink>
        <a href="mailto:a@shelestov.com">Support</a>
      </nav>
      <p>© 2026 Voicr. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.legal-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: #f8faf7;
  color: #121512;
}

.hero-back-wrap {
  display: flex;
  margin-bottom: 68px;
}

.hero-back-link {
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  gap: 8px;
  padding: 0 15px;
  border: 1px solid rgba(18, 21, 18, 0.1);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 7px 18px rgba(31, 45, 35, 0.06);
  color: #3d4740;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: box-shadow 180ms ease, transform 180ms ease;
}

.hero-back-link:hover {
  box-shadow: 0 10px 24px rgba(31, 45, 35, 0.1);
  transform: translateY(-1px);
}

main {
  position: relative;
  z-index: 1;
}

.legal-header {
  position: relative;
  padding: 32px 32px 150px;
  overflow: hidden;
  text-align: center;
}

.legal-header::before {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(24, 38, 29, 0.09) 0.75px, transparent 0.75px);
  background-size: 18px 18px;
  content: '';
  opacity: 0.28;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 84%);
  mask-image: linear-gradient(to bottom, #000, transparent 84%);
}

.header-glow {
  position: absolute;
  width: min(48vw, 660px);
  aspect-ratio: 1;
  border-radius: 50%;
  pointer-events: none;
}

.header-glow-left {
  top: -360px;
  left: -220px;
  background: radial-gradient(circle, rgba(41, 211, 111, 0.2), rgba(41, 211, 111, 0) 68%);
}

.header-glow-right {
  top: 20px;
  right: -330px;
  background: radial-gradient(circle, rgba(121, 184, 255, 0.16), rgba(121, 184, 255, 0) 68%);
}

.header-inner {
  position: relative;
  z-index: 1;
  max-width: 980px;
  margin: 0 auto;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 24px;
  color: #4f5d53;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.eyebrow i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #23c968;
  box-shadow: 0 0 0 5px rgba(35, 201, 104, 0.12);
}

h1 {
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(52px, 7.2vw, 88px);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 1;
  text-wrap: balance;
}

.subtitle {
  max-width: 720px;
  margin: 24px auto 0;
  color: #5d6b61;
  font-size: clamp(17px, 2vw, 21px);
  line-height: 1.55;
  text-wrap: balance;
}

.updated {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
  margin-top: 22px;
  padding: 0 12px;
  border: 1px solid rgba(18, 21, 18, 0.08);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.68);
  color: #728077;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.legal-highlights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin: 52px auto 0;
  text-align: left;
}

.legal-highlights > div {
  min-width: 0;
  padding: 21px 22px;
  border: 1px solid rgba(18, 21, 18, 0.1);
  border-radius: 17px;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 14px 32px rgba(31, 45, 35, 0.07);
}

.legal-highlights dt {
  margin-bottom: 7px;
  color: #728077;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.legal-highlights dd {
  color: #182019;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.35;
}

.legal-body {
  position: relative;
  z-index: 2;
  width: min(100% - 64px, 920px);
  padding: 58px 64px 16px;
  margin: -74px auto 110px;
  border: 1px solid rgba(22, 36, 26, 0.09);
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 30px 70px rgba(28, 43, 33, 0.1);
}

.legal-body :deep(section) {
  padding-bottom: 40px;
  margin-bottom: 40px;
  border-bottom: 1px solid rgba(22, 36, 26, 0.08);
}

.legal-body :deep(section:last-child) {
  border-bottom: 0;
}

.legal-body :deep(h2) {
  margin-bottom: 17px;
  color: #121512;
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 900;
  letter-spacing: -0.035em;
  line-height: 1.25;
}

.legal-body :deep(h3) {
  margin: 27px 0 11px;
  color: #182019;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
}

.legal-body :deep(p),
.legal-body :deep(li) {
  color: #5d6960;
  font-size: 15px;
  line-height: 1.78;
}

.legal-body :deep(p + p) {
  margin-top: 13px;
}

.legal-body :deep(ul) {
  margin: 13px 0 0 21px;
}

.legal-body :deep(li) {
  padding-left: 4px;
}

.legal-body :deep(li + li) {
  margin-top: 9px;
}

.legal-body :deep(a) {
  color: #16824b;
  font-weight: 500;
  text-decoration-color: rgba(22, 130, 75, 0.32);
  text-underline-offset: 3px;
}

.legal-body :deep(strong) {
  color: #253029;
  font-weight: 700;
}

.legal-body :deep(.principle-block) {
  padding: 24px 26px;
  margin-bottom: 40px;
  border: 1px solid rgba(22, 130, 75, 0.16);
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(231, 249, 238, 0.95), rgba(245, 250, 246, 0.95));
}

.legal-body :deep(.principle-block strong) {
  display: block;
  margin-bottom: 7px;
  color: #116a3d;
  font-size: 16px;
}

.legal-body :deep(.info-block) {
  padding: 21px 23px;
  margin-top: 16px;
  border: 1px solid rgba(22, 130, 75, 0.13);
  border-radius: 16px;
  background: #f2f8f3;
  color: #5d6960;
  font-size: 15px;
  line-height: 1.72;
}

footer {
  padding: 32px 24px 30px;
  border-top: 1px solid rgba(22, 36, 26, 0.08);
  background: #f1f4ef;
  color: rgba(18, 25, 20, 0.5);
  text-align: center;
}

footer nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 22px;
  margin-bottom: 20px;
}

footer a {
  color: inherit;
  font-size: 12px;
  letter-spacing: 0.03em;
  text-decoration: none;
}

footer a:hover {
  color: #121512;
}

footer p {
  font-size: 12px;
  letter-spacing: 0.04em;
}

@media (max-width: 720px) {
  .hero-back-link {
    min-height: 40px;
  }

  .legal-header {
    padding: 20px 20px 124px;
  }

  .hero-back-wrap {
    margin-bottom: 52px;
  }

  h1 {
    font-size: clamp(44px, 14vw, 64px);
  }

  .subtitle {
    margin-top: 19px;
    font-size: 17px;
  }

  .legal-highlights {
    grid-template-columns: 1fr;
    gap: 10px;
    margin-top: 38px;
  }

  .legal-highlights > div {
    padding: 17px 18px;
  }

  .legal-body {
    width: min(100% - 32px, 920px);
    padding: 36px 24px 4px;
    margin-bottom: 72px;
    border-radius: 24px;
  }

  .legal-body :deep(section) {
    padding-bottom: 31px;
    margin-bottom: 31px;
  }

  .legal-body :deep(.principle-block) {
    padding: 20px;
    margin-bottom: 31px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-back-link {
    transition: none;
  }
}
</style>
