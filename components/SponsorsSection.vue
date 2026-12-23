<script setup lang="ts">
const { sponsors } = useContent()

// Plain links on purpose: no rel attribute, redirect or tracking parameters.
const brands = {
  pageree: { href: 'https://pageree.com/', domain: 'pageree.com', logo: '/sponsors/pageree.svg', glow: '29, 78, 216' },
  hypedesk: { href: 'https://hypedesk.io/', domain: 'hypedesk.io', logo: '/sponsors/hypedesk.svg', glow: '248, 107, 36' },
  erla: { href: 'https://erla.app/', domain: 'erla.app', logo: '/sponsors/erla.webp', glow: '35, 173, 96' },
}
</script>

<template>
  <section v-if="sponsors" class="sponsors" aria-labelledby="sponsors-title">
    <div class="sponsors-inner">
      <div class="sponsors-heading">
        <p>{{ sponsors.eyebrow }}</p>
        <h2 id="sponsors-title">{{ sponsors.title }}</h2>
      </div>

      <ul class="sponsor-list">
        <li v-for="item in sponsors.items" :key="item.id">
          <a
            class="sponsor-card"
            :href="brands[item.id].href"
            :style="{ '--glow': brands[item.id].glow }"
          >
            <img class="sponsor-watermark" :src="brands[item.id].logo" alt="" width="190" height="190" loading="lazy" decoding="async">
            <img class="sponsor-logo" :src="brands[item.id].logo" alt="" width="72" height="72" loading="lazy" decoding="async">
            <strong>{{ item.title }}</strong>
            <span class="sponsor-description">{{ item.description }}</span>
            <span class="sponsor-domain">
              {{ brands[item.id].domain }}
              <i aria-hidden="true">↗</i>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.sponsors {
  position: relative;
  z-index: 1;
  padding: 0 32px 120px;
  background: #f0f4ee;
  color: #121512;
}

.sponsors-inner {
  max-width: 1180px;
  margin: 0 auto;
}

.sponsors-heading {
  margin-bottom: 48px;
  text-align: center;
}

.sponsors-heading p {
  margin-bottom: 19px;
  color: #16824b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

h2 {
  font-family: 'Noto Sans', sans-serif;
  font-size: clamp(36px, 4vw, 54px);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 1.05;
  text-wrap: balance;
}

.sponsor-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  list-style: none;
}

.sponsor-list li {
  display: grid;
}

.sponsor-list li:nth-child(1) { transform: translateY(6px) rotate(-1.2deg); }
.sponsor-list li:nth-child(2) { transform: translateY(-8px) rotate(0.6deg); }
.sponsor-list li:nth-child(3) { transform: translateY(6px) rotate(1.3deg); }

.sponsor-card {
  position: relative;
  display: flex;
  min-height: 310px;
  flex-direction: column;
  align-items: flex-start;
  padding: 30px;
  overflow: hidden;
  border: 1px solid rgba(18, 21, 18, 0.1);
  border-radius: 26px;
  background:
    radial-gradient(circle at 100% 0%, rgba(var(--glow), 0.2), rgba(var(--glow), 0) 62%),
    #fff;
  box-shadow: 0 14px 34px rgba(31, 45, 35, 0.08);
  color: inherit;
  isolation: isolate;
  text-decoration: none;
  transition: border-color 260ms ease, box-shadow 260ms ease, transform 260ms ease;
}

.sponsor-logo {
  width: 72px;
  height: 72px;
  margin-bottom: 30px;
  border-radius: 17px;
  box-shadow: 0 10px 24px rgba(var(--glow), 0.28);
  transition: transform 260ms ease;
}

.sponsor-watermark {
  position: absolute;
  top: -44px;
  right: -52px;
  z-index: -1;
  width: 190px;
  height: 190px;
  border-radius: 44px;
  opacity: 0.08;
  transform: rotate(14deg);
  transition: opacity 260ms ease, transform 420ms ease;
}

.sponsor-card strong {
  font-family: 'Noto Sans', sans-serif;
  font-size: 30px;
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.1;
}

.sponsor-description {
  margin: 10px 0 26px;
  color: #566158;
  font-size: 16px;
  line-height: 1.5;
}

.sponsor-domain {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  font-size: 14px;
  font-weight: 700;
}

.sponsor-domain i {
  font-style: normal;
  transition: transform 180ms ease;
}

.sponsor-card:hover {
  border-color: rgba(var(--glow), 0.5);
  box-shadow: 0 24px 54px rgba(var(--glow), 0.22);
  transform: translateY(-7px);
}

.sponsor-card:hover .sponsor-logo { transform: rotate(-6deg) scale(1.08); }
.sponsor-card:hover .sponsor-watermark { opacity: 0.16; transform: rotate(4deg) scale(1.1); }
.sponsor-card:hover .sponsor-domain i { transform: translate(3px, -3px); }

.sponsor-card:focus-visible {
  outline: 3px solid #16824b;
  outline-offset: 4px;
}

@media (max-width: 860px) {
  .sponsors {
    padding: 0 20px 86px;
  }

  .sponsors-heading {
    margin-bottom: 32px;
  }

  .sponsor-list {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .sponsor-list li:nth-child(n) {
    transform: none;
  }

  .sponsor-card {
    min-height: 0;
    padding: 24px;
  }

  .sponsor-logo {
    width: 60px;
    height: 60px;
    margin-bottom: 20px;
    border-radius: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sponsor-card,
  .sponsor-card * {
    transition: none;
  }
}
</style>
