<script setup lang="ts">
const { makerNote } = useContent()
const contactEmail = 'mailto:a@shelestov.com'
</script>

<template>
  <section v-if="makerNote" class="maker-note" aria-labelledby="maker-note-title">
    <div class="maker-note-inner">
      <div class="maker-heading">
        <p>{{ makerNote.eyebrow }}</p>
        <h2 id="maker-note-title">{{ makerNote.title }}</h2>
      </div>

      <div class="maker-copy">
        <p>{{ makerNote.body }}</p>
        <a :href="contactEmail">
          {{ makerNote.linkLabel }}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.maker-note {
  position: relative;
  z-index: 1;
  padding: 0 32px 120px;
  background: #f0f4ee;
  color: #121512;
}

.maker-note-inner {
  display: grid;
  max-width: 1180px;
  margin: 0 auto;
  padding: 82px 0;
  border-block: 1px solid rgba(22, 36, 26, 0.1);
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(60px, 9vw, 128px);
  align-items: start;
}

.maker-heading > p {
  margin-bottom: 19px;
  color: #16824b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

h2 {
  max-width: 500px;
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(36px, 4vw, 54px);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 1.05;
  text-wrap: balance;
}

.maker-copy > p {
  max-width: 580px;
  color: #566158;
  font-size: clamp(17px, 1.6vw, 20px);
  line-height: 1.62;
}

.maker-copy a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 28px;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(18, 21, 18, 0.25);
  color: #182019;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: border-color 180ms ease, color 180ms ease;
}

.maker-copy a span {
  color: #16824b;
  font-size: 17px;
  transition: transform 180ms ease;
}

.maker-copy a:hover {
  border-color: #16824b;
  color: #16824b;
}

.maker-copy a:hover span {
  transform: translateX(4px);
}

@media (max-width: 760px) {
  .maker-note {
    padding: 0 20px 86px;
  }

  .maker-note-inner {
    padding: 62px 0;
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .maker-copy > p {
    font-size: 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .maker-copy a,
  .maker-copy a span {
    transition: none;
  }
}
</style>
