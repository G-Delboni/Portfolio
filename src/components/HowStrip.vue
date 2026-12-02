<script setup>
import { useI18n } from '../i18n'

const { t } = useI18n()

// "A → B → C": as setas ganham o vermelho, o texto segue legível por leitor de tela
const steps = () => t('how.line').split(' → ')
</script>

<template>
  <section id="how" class="how flush" aria-labelledby="how-title">
    <h2 id="how-title" v-reveal>{{ t('how.title') }}</h2>
    <p>
      <template v-for="(step, index) in steps()" :key="index"
        ><template v-if="index"
          >{{ ' ' }}<span v-reveal="index * 2" class="arr">→</span>{{ ' ' }}</template
        ><span v-reveal="index * 2 + 1" class="term">{{ step }}</span></template
      >
    </p>
  </section>
</template>

<style scoped>
.how {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px clamp(24px, 4vw, 64px);
  padding: clamp(36px, 5vw, 64px) var(--m);
  background: var(--how-bg);
  color: var(--how-fg);
}

h2 {
  margin-bottom: 0;
  font-size: clamp(22px, 2.4vw, 32px);
}

p {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(20px, 2.6vw, 36px);
  line-height: 1.25;
}

.arr,
.term {
  display: inline-block;
}

.arr {
  color: var(--red);
  font-family: var(--font);
  font-weight: 700;
  transform-origin: left center;
}

/* as setas vermelhas crescem a partir da esquerda */
@media (prefers-reduced-motion: no-preference) {
  .arr:not(.is-in) {
    transform: scaleX(0);
  }

  .arr.is-in {
    animation-name: arrow-in;
  }
}

@keyframes arrow-in {
  from {
    opacity: 0;
    transform: scaleX(0);
  }
}
</style>
