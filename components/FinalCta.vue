<script setup lang="ts">
const { cta } = useContent()
const { downloadUrl } = useRelease()
const note = withVersion(cta?.note)
</script>

<template>
  <section v-if="cta" class="final-cta" aria-labelledby="final-cta-title">
    <div class="cta-card">
      <div class="cta-grid" aria-hidden="true" />
      <div class="cta-glow" aria-hidden="true" />

      <kbd class="floating-key key-fn" aria-hidden="true">fn</kbd>
      <kbd class="floating-key key-note" aria-hidden="true">⌃ fn</kbd>
      <kbd class="floating-key key-writing" aria-hidden="true">⌥ Space</kbd>

      <div class="cta-copy">
        <p class="cta-eyebrow"><i aria-hidden="true" />{{ cta.eyebrow }}</p>
        <h2 id="final-cta-title">{{ cta.title }}</h2>
        <p class="cta-subtitle">{{ cta.subtitle }}</p>

        <a class="cta-button" :href="downloadUrl">
          {{ cta.buttonLabel }}
          <span aria-hidden="true">↓</span>
        </a>
        <p class="cta-note">{{ note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.final-cta {
  position: relative;
  z-index: 1;
  padding: 0 32px 120px;
  background: #f0f4ee;
}

.cta-card {
  position: relative;
  display: flex;
  min-height: 480px;
  max-width: 1180px;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 32px;
  background: #111613;
  box-shadow: 0 32px 70px rgba(26, 42, 31, 0.17);
  color: #f7f9f6;
  isolation: isolate;
}

.cta-grid {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image: radial-gradient(rgba(255, 255, 255, 0.12) 0.7px, transparent 0.7px);
  background-size: 18px 18px;
  opacity: 0.28;
  -webkit-mask-image: radial-gradient(circle at center, #000, transparent 72%);
  mask-image: radial-gradient(circle at center, #000, transparent 72%);
}

.cta-glow {
  position: absolute;
  bottom: -330px;
  left: 50%;
  z-index: -1;
  width: 760px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(39, 215, 112, 0.3), rgba(39, 215, 112, 0) 68%);
  filter: blur(4px);
  transform: translateX(-50%);
  animation: glow-breathe 6s ease-in-out infinite;
}

.cta-copy {
  position: relative;
  z-index: 2;
  display: flex;
  max-width: 790px;
  flex-direction: column;
  align-items: center;
  padding: 72px 32px;
  text-align: center;
}

.cta-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 20px;
  color: #89dba9;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.cta-eyebrow i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #35d576;
  box-shadow: 0 0 0 5px rgba(53, 213, 118, 0.12);
}

h2 {
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(42px, 5.8vw, 72px);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 1.02;
  text-wrap: balance;
}

.cta-subtitle {
  max-width: 680px;
  margin-top: 24px;
  color: rgba(240, 245, 241, 0.65);
  font-size: clamp(16px, 1.6vw, 19px);
  line-height: 1.55;
  text-wrap: balance;
}

.cta-button {
  display: inline-flex;
  min-height: 58px;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-top: 34px;
  padding: 0 24px 0 28px;
  border: 1px solid rgba(255, 255, 255, 0.88);
  border-radius: 15px;
  background: #f8faf7;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.24);
  color: #111613;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: box-shadow 180ms ease, transform 180ms ease;
}

.cta-button span {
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

.cta-button:hover {
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.3);
  transform: translateY(-2px);
}

.cta-note {
  margin-top: 13px;
  color: rgba(240, 245, 241, 0.42);
  font-size: 11px;
  letter-spacing: 0.03em;
}

.floating-key {
  position: absolute;
  z-index: 1;
  padding: 12px 15px;
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 12px;
  background: rgba(31, 39, 34, 0.72);
  box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35), 0 16px 36px rgba(0, 0, 0, 0.2);
  color: rgba(247, 249, 247, 0.72);
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  backdrop-filter: blur(12px);
}

.key-fn {
  top: 78px;
  left: 8%;
  transform: rotate(-7deg);
  animation: key-float-one 5.4s ease-in-out infinite;
}

.key-note {
  top: 92px;
  right: 8%;
  transform: rotate(6deg);
  animation: key-float-two 6.1s ease-in-out 500ms infinite;
}

.key-writing {
  right: 11%;
  bottom: 68px;
  transform: rotate(-4deg);
  animation: key-float-three 5.8s ease-in-out 900ms infinite;
}

@keyframes key-float-one {
  0%, 100% { transform: translateY(0) rotate(-7deg); }
  50% { transform: translateY(-9px) rotate(-4deg); }
}

@keyframes key-float-two {
  0%, 100% { transform: translateY(0) rotate(6deg); }
  50% { transform: translateY(8px) rotate(3deg); }
}

@keyframes key-float-three {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50% { transform: translateY(-7px) rotate(-1deg); }
}

@keyframes glow-breathe {
  0%, 100% { opacity: 0.7; transform: translateX(-50%) scale(1); }
  50% { opacity: 1; transform: translateX(-50%) scale(1.08); }
}

@media (max-width: 760px) {
  .final-cta {
    padding: 0 16px 86px;
  }

  .cta-card {
    min-height: 520px;
    border-radius: 26px;
  }

  .cta-copy {
    padding: 80px 24px 72px;
  }

  .floating-key {
    padding: 9px 11px;
    font-size: 10px;
    opacity: 0.55;
  }

  .key-fn {
    top: 34px;
    left: 8%;
  }

  .key-note {
    top: 44px;
    right: 8%;
  }

  .key-writing {
    right: 8%;
    bottom: 34px;
  }
}

@media (max-width: 480px) {
  .cta-button {
    width: 100%;
    max-width: 310px;
    padding-inline: 20px;
  }

  .cta-note {
    max-width: 240px;
    line-height: 1.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cta-glow,
  .floating-key {
    animation: none;
  }
}
</style>
