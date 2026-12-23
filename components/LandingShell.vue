<script setup lang="ts">
const { shell } = useContent()
const { downloadUrl } = useRelease()
const sourceUrl = SOURCE_URL

type ScreenshotTheme = 'light' | 'dark'

const screenshotTheme = ref<ScreenshotTheme>('light')
const screenshotSource = computed(() => `/screenshots/main-${screenshotTheme.value}.webp`)
const screenshotAlt = computed(() => {
  const baseAlt = shell.screenshotAlt || 'Voicr for Mac'
  return `${baseAlt} in ${screenshotTheme.value} mode`
})
</script>

<template>
  <div class="landing-shell">
    <main class="hero">
      <div class="hero-glow hero-glow-left" aria-hidden="true" />
      <div class="hero-glow hero-glow-right" aria-hidden="true" />

      <div class="hero-copy">
        <div v-if="shell.badges?.length" class="hero-badges" aria-label="Product benefits">
          <span
            v-for="(badge, index) in shell.badges"
            :key="badge.label"
            class="hero-badge"
            :class="`hero-badge-${index + 1}`"
          >
            <i aria-hidden="true">{{ badge.icon }}</i>
            {{ badge.label }}
          </span>
        </div>
        <p v-else class="eyebrow"><span aria-hidden="true" />{{ shell.eyebrow }}</p>
        <h1>
          {{ shell.headline }}
          <span>{{ shell.headlineAccent }}</span>
        </h1>
        <p v-if="shell.subtitle" class="subtitle">{{ shell.subtitle }}</p>

        <div class="hero-actions">
          <a class="download-button" :href="downloadUrl">
            {{ shell.ctaLabel || 'Download for Mac — Free' }}
            <span aria-hidden="true">↓</span>
          </a>
          <p class="cta-note">{{ shell.ctaNote || 'macOS 14+ · Apple Silicon' }}</p>
          <a class="source-link" :href="sourceUrl">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>
            {{ shell.sourceLabel || 'Open source on GitHub' }}
          </a>
        </div>
      </div>

      <div class="preview-controls">
        <div class="theme-toggle" role="group" aria-label="Screenshot appearance">
          <button
            type="button"
            :class="{ active: screenshotTheme === 'light' }"
            :aria-pressed="screenshotTheme === 'light'"
            @click="screenshotTheme = 'light'"
          >Light</button>
          <button
            type="button"
            :class="{ active: screenshotTheme === 'dark' }"
            :aria-pressed="screenshotTheme === 'dark'"
            @click="screenshotTheme = 'dark'"
          >Dark</button>
        </div>
      </div>

      <div class="product-stage" :class="{ 'is-dark': screenshotTheme === 'dark' }">
        <div class="shortcut shortcut-dictate" aria-hidden="true">
          <kbd>fn</kbd>
          <span>Dictate anywhere</span>
        </div>
        <div class="shortcut shortcut-note" aria-hidden="true">
          <kbd>⌃ fn</kbd>
          <span>Save a note</span>
        </div>
        <div class="shortcut shortcut-fix" aria-hidden="true">
          <kbd>⌥ Space</kbd>
          <span>Fix selected text</span>
        </div>

        <img
          :key="screenshotTheme"
          class="app-screenshot"
          :src="screenshotSource"
          :alt="screenshotAlt"
          width="1600"
          height="1156"
          fetchpriority="high"
          decoding="async"
        >
      </div>
    </main>
    <CoreFeatures />
    <MakerNote />
    <SponsorsSection />
    <FinalCta />
    <SiteFooter />
  </div>
</template>

<style scoped>
.landing-shell {
  position: relative;
  width: 100%;
  max-width: 100%;
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  overflow: hidden;
  background: #f8faf7;
  color: #121512;
}

.hero {
  position: relative;
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: center;
  padding: 96px 32px 48px;
  text-align: center;
}

.hero::before {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(24, 38, 29, 0.09) 0.75px, transparent 0.75px);
  background-size: 18px 18px;
  content: '';
  opacity: 0.24;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 62%);
  mask-image: linear-gradient(to bottom, #000, transparent 62%);
}

.hero-glow {
  position: absolute;
  width: min(48vw, 680px);
  aspect-ratio: 1;
  border-radius: 50%;
  filter: blur(2px);
  opacity: 0.7;
  pointer-events: none;
}

.hero-glow-left {
  top: -260px;
  left: -220px;
  background: radial-gradient(circle, rgba(41, 211, 111, 0.19), rgba(41, 211, 111, 0) 68%);
  animation: drift-left 11s ease-in-out infinite alternate;
}

.hero-glow-right {
  top: 220px;
  right: -300px;
  background: radial-gradient(circle, rgba(121, 184, 255, 0.19), rgba(121, 184, 255, 0) 68%);
  animation: drift-right 13s ease-in-out infinite alternate;
}

.hero-copy {
  position: relative;
  z-index: 2;
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: center;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 26px;
  color: #4f5d53;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.eyebrow span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #23c968;
  box-shadow: 0 0 0 5px rgba(35, 201, 104, 0.12);
}

.hero-badges {
  display: flex;
  min-height: 62px;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 34px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  border: 1px solid rgba(18, 21, 18, 0.12);
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 10px 24px rgba(31, 45, 35, 0.08);
  color: #3d4740;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  will-change: transform;
}

.hero-badge i {
  display: grid;
  width: 27px;
  height: 27px;
  place-items: center;
  border-radius: 8px;
  background: rgba(22, 130, 75, 0.09);
  color: #16824b;
  font-size: 11px;
  font-style: normal;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.hero-badge-1 {
  transform: translateY(7px) rotate(-2deg);
  animation: badge-float-one 5.2s ease-in-out infinite;
}

.hero-badge-2 {
  transform: translateY(-9px) rotate(1.5deg);
  animation: badge-float-two 5.8s ease-in-out 400ms infinite;
}

.hero-badge-3 {
  transform: translateY(5px) rotate(2deg);
  animation: badge-float-three 5.5s ease-in-out 800ms infinite;
}

h1 {
  max-width: 1040px;
  color: #121512;
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(46px, 6.4vw, 88px);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 1.01;
  text-wrap: balance;
}

h1 span {
  display: block;
  color: #16824b;
}

.subtitle {
  max-width: 730px;
  margin-top: 28px;
  color: #58625b;
  font-size: clamp(17px, 1.7vw, 20px);
  font-weight: 400;
  letter-spacing: -0.015em;
  line-height: 1.55;
  text-wrap: balance;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 34px;
}

.download-button {
  display: inline-flex;
  min-height: 56px;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 0 25px 0 28px;
  border: 1px solid #121512;
  border-radius: 15px;
  background: #121512;
  box-shadow: 0 12px 30px rgba(18, 21, 18, 0.14);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: box-shadow 180ms ease, transform 180ms ease;
}

.download-button span {
  display: grid;
  width: 25px;
  height: 25px;
  place-items: center;
  border-radius: 50%;
  background: #2bd572;
  color: #102417;
  font-size: 16px;
  line-height: 1;
}

.download-button:hover {
  box-shadow: 0 16px 36px rgba(18, 21, 18, 0.2);
  transform: translateY(-2px);
}

.cta-note {
  margin-top: 12px;
  color: #778078;
  font-size: 12px;
  letter-spacing: 0.02em;
}

.source-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  padding: 7px 14px;
  border: 1px solid rgba(18, 21, 18, 0.14);
  border-radius: 999px;
  color: #121512;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 180ms ease, background-color 180ms ease;
}

.source-link:hover {
  border-color: rgba(18, 21, 18, 0.32);
  background: rgba(18, 21, 18, 0.04);
}

.source-link:focus-visible {
  outline: 2px solid #2bd572;
  outline-offset: 2px;
}

.product-stage {
  position: relative;
  z-index: 2;
  width: min(1040px, 100%);
  margin-top: 16px;
}

.preview-controls {
  position: relative;
  z-index: 3;
  display: flex;
  width: min(920px, 100%);
  align-items: center;
  justify-content: center;
  margin-top: 64px;
}

.theme-toggle {
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  padding: 3px;
  border: 1px solid rgba(25, 38, 29, 0.11);
  border-radius: 999px;
  background: rgba(234, 239, 233, 0.82);
  box-shadow: inset 0 1px 2px rgba(20, 32, 23, 0.04);
}

.theme-toggle button {
  min-width: 64px;
  padding: 7px 13px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #69736b;
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  letter-spacing: 0;
  text-transform: none;
  transition: background 160ms ease, box-shadow 160ms ease, color 160ms ease;
}

.theme-toggle button.active {
  background: #fff;
  box-shadow: 0 2px 7px rgba(23, 38, 27, 0.1);
  color: #182019;
}

.theme-toggle button:focus-visible {
  outline: 2px solid #23ad60;
  outline-offset: 2px;
}

.app-screenshot {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 32px 42px rgba(33, 51, 39, 0.13));
  transform: translateZ(0);
  animation: app-arrive 900ms cubic-bezier(0.21, 0.83, 0.35, 1) both;
}

.shortcut {
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px 9px 9px;
  border: 1px solid rgba(30, 43, 34, 0.11);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 12px 36px rgba(37, 59, 44, 0.12);
  color: #364039;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  backdrop-filter: blur(16px);
}

.shortcut kbd {
  min-width: 34px;
  padding: 7px 9px;
  border: 1px solid rgba(24, 41, 29, 0.13);
  border-radius: 8px;
  background: #f8faf7;
  box-shadow: 0 2px 0 rgba(24, 41, 29, 0.12);
  color: #161a17;
  font-family: inherit;
  font-size: 11px;
}

.product-stage.is-dark .shortcut {
  border-color: rgba(255, 255, 255, 0.1);
  background: rgba(28, 28, 28, 0.84);
  box-shadow: 0 12px 36px rgba(12, 15, 13, 0.22);
  color: #e7e9e7;
}

.product-stage.is-dark .shortcut kbd {
  border-color: rgba(255, 255, 255, 0.1);
  background: #292929;
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.4);
  color: #fff;
}

.shortcut-dictate {
  top: 20%;
  left: 1.5%;
  animation: float-one 4.4s ease-in-out infinite;
}

.shortcut-note {
  top: 31%;
  right: 0.5%;
  animation: float-two 5.1s ease-in-out 500ms infinite;
}

.shortcut-fix {
  bottom: 18%;
  left: 4%;
  animation: float-one 5.5s ease-in-out 900ms infinite reverse;
}

@keyframes app-arrive {
  from {
    opacity: 0;
    transform: translateY(34px) scale(0.985);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes float-one {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-8px) rotate(1deg); }
}

@keyframes float-two {
  0%, 100% { transform: translateY(0) rotate(1deg); }
  50% { transform: translateY(9px) rotate(-1deg); }
}

@keyframes drift-left {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(80px, 35px, 0); }
}

@keyframes drift-right {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-70px, 45px, 0); }
}

@keyframes badge-float-one {
  0%, 100% { transform: translateY(7px) rotate(-2deg); }
  50% { transform: translateY(0) rotate(-0.5deg); }
}

@keyframes badge-float-two {
  0%, 100% { transform: translateY(-9px) rotate(1.5deg); }
  50% { transform: translateY(-15px) rotate(0deg); }
}

@keyframes badge-float-three {
  0%, 100% { transform: translateY(5px) rotate(2deg); }
  50% { transform: translateY(12px) rotate(0.5deg); }
}

@media (max-width: 900px) {
  .hero {
    padding-top: 76px;
  }

  .shortcut {
    display: none;
  }

  .product-stage {
    margin-top: 12px;
  }

  .preview-controls {
    margin-top: 44px;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 60px 16px 28px;
  }

  .eyebrow {
    margin-bottom: 21px;
    font-size: 9px;
    letter-spacing: 0.12em;
  }

  .hero-badges {
    min-height: 50px;
    gap: 8px;
    margin-bottom: 28px;
  }

  .hero-badge {
    gap: 6px;
    padding: 9px 11px;
    font-size: 10.5px;
  }

  .hero-badge i {
    width: 21px;
    height: 21px;
    border-radius: 6px;
    font-size: 9px;
  }

  h1 {
    font-size: clamp(40px, 12vw, 58px);
    letter-spacing: -0.05em;
  }

  .subtitle {
    margin-top: 22px;
    font-size: 16px;
    line-height: 1.5;
  }

  .hero-actions {
    width: 100%;
    margin-top: 28px;
  }

  .download-button {
    width: 100%;
    max-width: 340px;
  }

  .product-stage {
    width: 100%;
    margin-top: 10px;
  }

  .preview-controls {
    width: 100%;
    margin-top: 34px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-glow,
  .app-screenshot,
  .shortcut,
  .hero-badge {
    animation: none;
  }
}
</style>
