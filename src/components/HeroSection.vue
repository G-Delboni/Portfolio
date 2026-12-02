<script setup>
import { profile } from '../data/profile'
import { useI18n } from '../i18n'

const { t, tr } = useI18n()

// o nome em duas linhas: o primeiro nome e o resto
const [first, ...rest] = profile.name.split(' ')
</script>

<template>
  <section class="hero" aria-label="Gabriel Delboni Dias">
    <div class="hero-main grid">
      <div class="intro">
        <h1>
          <span>{{ first }}</span> <span>{{ rest.join(' ') }}</span>
        </h1>
        <p class="role">{{ profile.role }}</p>
        <p class="phrase">{{ tr(profile.phrase) }}</p>
      </div>

      <div class="mark">
        <div class="enso-box">
          <div class="enso" role="img" :aria-label="t('hero.enso')"></div>
          <div class="enso-center">
            <p class="kana" lang="ja">エンジニア</p>
          </div>
        </div>
      </div>
    </div>

    <div class="base">
      <p class="avail"><span class="dot" aria-hidden="true"></span>{{ tr(profile.availability) }}</p>
      <div class="links">
        <a
          v-for="link in profile.links"
          :key="link.label"
          :href="link.url"
          :target="link.url.startsWith('http') ? '_blank' : undefined"
          :rel="link.url.startsWith('http') ? 'noopener noreferrer' : undefined"
          >{{ link.label }}</a
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--gap);
}

.hero-main {
  flex: 1;
  align-content: center;
  padding-block: clamp(16px, 3vh, 40px);
}

.intro {
  grid-column: 1 / 8;
  align-self: center;
}

h1 {
  font-weight: 900;
  font-size: clamp(44px, 8.2vw, 104px);
  line-height: 0.98;
  letter-spacing: -0.01em;
}

h1 span {
  display: block;
  white-space: nowrap;
}

.role {
  margin-top: clamp(18px, 2.6vh, 32px);
  font-weight: 500;
  font-size: clamp(17px, 1.4vw, 20px);
}

.phrase {
  margin-top: clamp(14px, 2vh, 24px);
  max-width: 22ch;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(22px, 2.4vw, 32px);
  line-height: 1.3;
}

.mark {
  grid-column: 8 / 13;
  align-self: center;
  justify-self: end;
  width: clamp(280px, 34vw, 520px);
}

.enso-box {
  position: relative;
  width: 100%;
}

.enso {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  background: url('../assets/enso-tinta.webp') center / contain no-repeat;
}

:root[data-theme='dark'] .enso {
  background-image: url('../assets/enso-osso.webp');
}

.enso-center {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

.kana {
  font-family: var(--font-display);
  font-weight: 500;
  writing-mode: vertical-rl;
  font-size: clamp(18px, 2.6vw, 40px);
  letter-spacing: 0.12em;
  line-height: 1;
}

.base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px var(--gap);
  padding-block: 24px 28px;
  font-weight: 500;
}

.avail {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--red);
  flex: none;
}

.links {
  display: flex;
  gap: clamp(18px, 2.4vw, 36px);
}

/* o ensō aparece uma única vez, com opacidade; o texto não espera por ele */
@media (prefers-reduced-motion: no-preference) {
  .enso {
    animation: appear 600ms ease-out both;
  }
}

@keyframes appear {
  from {
    opacity: 0;
  }
}

@media (max-width: 760px) {
  .hero-main {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 20px;
  }

  .mark {
    order: -1;
    width: 46vw;
    align-self: flex-end;
  }

  .intro {
    grid-column: auto;
  }

  .phrase {
    max-width: none;
  }

  .base {
    flex-direction: column;
    align-items: flex-start;
    padding-block: 16px 24px;
  }
}
</style>
