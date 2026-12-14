<script setup lang="ts">
const { features } = useContent()
</script>

<template>
  <section v-if="features" class="core-features" aria-labelledby="core-features-title">
    <header class="section-heading">
      <p class="section-eyebrow">{{ features.eyebrow }}</p>
      <h2 id="core-features-title">{{ features.title }}</h2>
      <p class="section-subtitle">{{ features.subtitle }}</p>
    </header>

    <div class="feature-grid">
      <article
        v-for="item in features.items"
        :key="item.id"
        class="feature-card"
        :class="`feature-${item.id}`"
      >
        <div class="card-copy">
          <p class="card-label">{{ item.label }}</p>
          <h3>{{ item.title }}</h3>
          <p class="card-description">{{ item.description }}</p>

          <div class="workflow" :aria-label="`${item.label} workflow`">
            <template v-for="(step, index) in item.steps" :key="step">
              <span>{{ step }}</span>
              <i v-if="index < item.steps.length - 1" aria-hidden="true">→</i>
            </template>
          </div>

          <p v-if="item.note" class="card-note">
            <span aria-hidden="true">+</span>
            {{ item.note }}
          </p>
        </div>

        <div v-if="item.id === 'dictation'" class="feature-visual dictate-visual" aria-hidden="true">
          <div class="mock-field">
            <span class="mock-label">Message</span>
            <p><span class="dictated-text">Let’s move the meeting to tomorrow afternoon.</span><i /></p>
          </div>
          <div class="dictation-control">
            <div class="waveform">
              <span v-for="bar in 11" :key="bar" />
            </div>
            <kbd>fn</kbd>
            <p>Listening on this Mac</p>
          </div>
        </div>

        <div v-else-if="item.id === 'notes'" class="feature-visual notes-visual" aria-hidden="true">
          <div class="note-card note-back">
            <span />
            <span />
          </div>
          <div class="note-card note-front">
            <p>Product idea</p>
            <span />
            <span />
            <span />
          </div>
          <div class="saved-badge"><i /> Saved locally</div>
          <kbd>⌃ fn</kbd>
        </div>

        <div v-else class="feature-visual writing-visual" aria-hidden="true">
          <div class="selected-copy">can you send this today maybe</div>
          <div class="writing-menu">
            <p>Improve writing</p>
            <span class="active">Clear and concise <i>⌘1</i></span>
            <span>Make it friendlier <i>⌘2</i></span>
            <span>Custom instruction <i>⌘3</i></span>
          </div>
          <kbd>⌥ Space</kbd>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.core-features {
  position: relative;
  z-index: 1;
  padding: 120px 32px 132px;
  background:
    radial-gradient(circle at 16% 24%, rgba(45, 210, 111, 0.08), transparent 30%),
    #f0f4ee;
  color: #121512;
}

.section-heading {
  max-width: 780px;
  margin: 0 auto 60px;
  text-align: center;
}

.section-eyebrow {
  margin-bottom: 20px;
  color: #16824b;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

h2 {
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(40px, 5vw, 68px);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 1.02;
  text-wrap: balance;
}

.section-subtitle {
  max-width: 650px;
  margin: 24px auto 0;
  color: #5c675f;
  font-size: clamp(17px, 1.6vw, 19px);
  line-height: 1.55;
  text-wrap: balance;
}

.feature-grid {
  display: grid;
  max-width: 1180px;
  margin: 0 auto;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.feature-card {
  position: relative;
  min-width: 0;
  overflow: hidden;
  border: 1px solid rgba(20, 37, 25, 0.09);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.82);
  box-shadow: 0 20px 50px rgba(34, 54, 40, 0.06);
  transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms ease;
}

.feature-card:hover {
  border-color: rgba(20, 37, 25, 0.15);
  box-shadow: 0 24px 58px rgba(34, 54, 40, 0.1);
  transform: translateY(-3px);
}

.feature-dictation {
  display: grid;
  min-height: 470px;
  grid-column: 1 / -1;
  grid-template-columns: minmax(0, 0.92fr) minmax(430px, 1.08fr);
  align-items: center;
  background:
    radial-gradient(circle at 86% 68%, rgba(42, 211, 112, 0.17), transparent 36%),
    rgba(255, 255, 255, 0.88);
}

.feature-notes {
  display: flex;
  min-height: 490px;
  flex-direction: column;
  background:
    radial-gradient(circle at 86% 88%, rgba(103, 147, 255, 0.12), transparent 40%),
    rgba(255, 255, 255, 0.86);
}

.feature-writing {
  display: flex;
  min-height: 490px;
  flex-direction: column;
  background:
    radial-gradient(circle at 84% 88%, rgba(183, 127, 255, 0.11), transparent 42%),
    rgba(255, 255, 255, 0.86);
}

.card-copy {
  position: relative;
  z-index: 2;
  padding: 38px 38px 30px;
}

.feature-dictation .card-copy {
  padding: 48px 20px 48px 48px;
}

.card-label {
  margin-bottom: 14px;
  color: #16824b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h3 {
  max-width: 540px;
  color: #151915;
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(25px, 2.5vw, 38px);
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.08;
  text-wrap: balance;
}

.feature-notes h3,
.feature-writing h3 {
  font-size: clamp(24px, 2.2vw, 31px);
}

.card-description {
  max-width: 570px;
  margin-top: 18px;
  color: #5c675f;
  font-size: 15px;
  line-height: 1.58;
}

.workflow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin-top: 22px;
}

.workflow span {
  padding: 7px 10px;
  border: 1px solid rgba(23, 40, 28, 0.09);
  border-radius: 8px;
  background: rgba(245, 248, 244, 0.9);
  color: #344038;
  font-size: 10px;
  font-weight: 600;
}

.workflow i {
  color: #93a096;
  font-size: 11px;
  font-style: normal;
}

.card-note {
  display: flex;
  max-width: 580px;
  align-items: flex-start;
  gap: 9px;
  margin-top: 20px;
  color: #556159;
  font-size: 12px;
  line-height: 1.5;
}

.card-note span {
  display: grid;
  width: 18px;
  height: 18px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  background: rgba(38, 198, 103, 0.13);
  color: #16824b;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
}

.feature-visual {
  position: absolute;
  z-index: 1;
}

.dictate-visual {
  position: relative;
  right: auto;
  bottom: auto;
  left: auto;
  min-height: 310px;
  margin: 38px 38px 38px 18px;
  padding: 24px;
  border: 1px solid rgba(20, 38, 25, 0.09);
  border-radius: 22px;
  background: rgba(251, 253, 250, 0.86);
  box-shadow: 0 24px 46px rgba(33, 59, 41, 0.1);
  backdrop-filter: blur(14px);
}

.mock-field {
  padding: 16px 18px 18px;
  border: 1px solid rgba(20, 38, 25, 0.09);
  border-radius: 13px;
  background: #fff;
  text-align: left;
}

.mock-label {
  color: #909991;
  font-size: 10px;
}

.mock-field p {
  min-height: 25px;
  margin-top: 8px;
  color: #252c27;
  font-size: 14px;
  line-height: 1.5;
}

.mock-field p i {
  display: inline-block;
  width: 1.5px;
  height: 17px;
  margin-left: 2px;
  background: #22b963;
  vertical-align: -3px;
  animation: blink 900ms steps(1) infinite;
}

.dictated-text {
  background: linear-gradient(90deg, #252c27 0 50%, rgba(37, 44, 39, 0.18) 58% 100%);
  background-size: 210% 100%;
  background-clip: text;
  color: transparent;
  animation: reveal-text 4.8s ease-in-out infinite;
}

.dictation-control {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 23px;
}

.dictation-control p {
  color: #7d897f;
  font-size: 10px;
  text-align: center;
}

.dictation-control kbd {
  position: absolute;
  top: 0;
  right: 0;
}

.dictation-control kbd,
.notes-visual kbd,
.writing-visual kbd {
  padding: 9px 12px;
  border: 1px solid rgba(18, 35, 23, 0.13);
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 3px 0 rgba(18, 35, 23, 0.12);
  color: #182019;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
}

.waveform {
  display: flex;
  height: 30px;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.waveform span {
  width: 3px;
  height: 8px;
  border-radius: 99px;
  background: #27c76a;
  animation: wave 1.1s ease-in-out infinite;
}

.waveform span:nth-child(2n) { animation-delay: -180ms; }
.waveform span:nth-child(3n) { animation-delay: -360ms; }
.waveform span:nth-child(4n) { animation-delay: -540ms; }

.notes-visual {
  position: relative;
  right: auto;
  bottom: auto;
  width: 190px;
  height: 110px;
  margin: auto 42px 38px auto;
}

.note-card {
  position: absolute;
  width: 132px;
  height: 92px;
  padding: 14px;
  border: 1px solid rgba(30, 47, 35, 0.1);
  border-radius: 13px;
  background: #fff;
  box-shadow: 0 12px 28px rgba(32, 50, 37, 0.1);
}

.note-card p {
  margin-bottom: 11px;
  color: #273029;
  font-size: 10px;
  font-weight: 700;
}

.note-card span {
  display: block;
  width: 82%;
  height: 4px;
  margin-top: 7px;
  border-radius: 99px;
  background: #e1e7e1;
}

.note-card span:nth-of-type(2) { width: 64%; }
.note-card span:nth-of-type(3) { width: 74%; }

.note-back {
  top: 5px;
  right: 2px;
  transform: rotate(7deg);
}

.note-front {
  top: 0;
  left: 0;
  animation: note-float 4.2s ease-in-out infinite;
}

.saved-badge {
  position: absolute;
  right: -4px;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border: 1px solid rgba(25, 42, 30, 0.08);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 8px 22px rgba(30, 52, 36, 0.12);
  color: #405047;
  font-size: 9px;
  font-weight: 700;
}

.saved-badge i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #28c96c;
  box-shadow: 0 0 0 4px rgba(40, 201, 108, 0.11);
}

.notes-visual kbd {
  position: absolute;
  bottom: 4px;
  left: -52px;
}

.writing-visual {
  position: relative;
  right: auto;
  bottom: auto;
  width: 220px;
  margin: auto 42px 42px auto;
}

.selected-copy {
  overflow: hidden;
  padding: 8px 10px;
  border-radius: 7px;
  background: rgba(123, 91, 224, 0.14);
  color: #5d478f;
  font-size: 9px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.writing-menu {
  margin-top: 7px;
  padding: 11px;
  border: 1px solid rgba(28, 31, 29, 0.1);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 14px 32px rgba(31, 40, 34, 0.13);
  text-align: left;
}

.writing-menu p {
  padding: 2px 6px 8px;
  color: #969c97;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.writing-menu span {
  display: flex;
  justify-content: space-between;
  padding: 7px;
  border-radius: 7px;
  color: #475049;
  font-size: 9px;
}

.writing-menu span.active {
  background: #edf8f0;
  color: #197446;
  animation: menu-pulse 3.2s ease-in-out infinite;
}

.writing-menu i {
  color: #9da59f;
  font-size: 8px;
  font-style: normal;
}

.writing-visual kbd {
  position: absolute;
  right: -8px;
  bottom: -10px;
}

@keyframes wave {
  0%, 100% { height: 7px; opacity: 0.45; }
  50% { height: 26px; opacity: 1; }
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

@keyframes reveal-text {
  0%, 12% { background-position: 100% 0; }
  55%, 100% { background-position: 0 0; }
}

@keyframes note-float {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-6px) rotate(0); }
}

@keyframes menu-pulse {
  0%, 100% { background: #edf8f0; }
  50% { background: #dff4e6; }
}

@media (max-width: 1040px) {
  .feature-dictation {
    grid-column: 1 / -1;
    min-height: 460px;
  }

  .feature-notes,
  .feature-writing {
    min-height: 520px;
  }

}

@media (max-width: 860px) {
  .feature-dictation {
    min-height: 0;
    grid-template-columns: 1fr;
  }

  .feature-dictation .card-copy {
    padding: 42px 42px 22px;
  }

  .dictate-visual {
    margin: 12px 32px 32px;
  }
}

@media (max-width: 720px) {
  .core-features {
    padding: 86px 16px 96px;
  }

  .section-heading {
    margin-bottom: 42px;
  }

  .feature-grid {
    display: flex;
    flex-direction: column;
  }

  .feature-card,
  .feature-dictation,
  .feature-notes,
  .feature-writing {
    min-height: 0;
  }

  .card-copy,
  .feature-dictation .card-copy {
    padding: 30px 26px 26px;
  }

  h3,
  .feature-notes h3,
  .feature-writing h3 {
    font-size: 28px;
  }

  .card-description {
    font-size: 14px;
  }

  .feature-visual {
    position: relative;
  }

  .dictate-visual {
    right: auto;
    bottom: auto;
    left: auto;
    min-height: 220px;
    margin: 8px 20px 20px;
  }

  .notes-visual {
    right: auto;
    bottom: auto;
    width: 205px;
    height: 122px;
    margin: 4px auto 26px;
  }

  .writing-visual {
    right: auto;
    bottom: auto;
    width: min(260px, calc(100% - 52px));
    margin: 2px auto 34px;
  }
}

@media (max-width: 440px) {
  .workflow {
    gap: 6px;
  }

  .workflow span {
    padding-inline: 8px;
    font-size: 9px;
  }

  .dictate-visual {
    padding: 16px;
  }

  .mock-field p {
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .feature-card,
  .mock-field p i,
  .dictated-text,
  .waveform span,
  .note-front,
  .writing-menu span.active {
    animation: none;
    transition: none;
  }
}
</style>
