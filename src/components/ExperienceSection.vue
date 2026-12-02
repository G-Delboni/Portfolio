<script setup>
import { education } from '../data/education'
import { experience } from '../data/experience'
import { useI18n } from '../i18n'

const { t, tr } = useI18n()
</script>

<template>
  <section id="experience">
    <h2 v-reveal>{{ t('experience.title') }}</h2>

    <article v-for="item in experience" :key="item.company">
      <h3 v-reveal="1">{{ tr(item.role) }}</h3>
      <p v-reveal="1" class="note when">{{ item.company }} · {{ tr(item.period) }}</p>
    </article>

    <h3 v-reveal="2" class="sub">{{ t('education.title') }}</h3>
    <ul class="rows">
      <li v-for="(item, index) in education" :key="index" v-reveal="3 + index">
        <span>
          <strong>{{ tr(item.title) }}</strong>
          <span v-if="item.place" class="note place">{{ tr(item.place) }}</span>
        </span>
        <span class="note end">{{ tr(item.when) }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
h3 {
  font-size: var(--step-lead);
  font-weight: 500;
  line-height: 1.25;
}

.when {
  margin-top: 6px;
}

.sub {
  margin-top: 48px;
  font-family: var(--font-display);
  font-weight: 700;
}

li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  align-items: baseline;
  padding: 10px 0;
}

strong {
  font-weight: 700;
}

.place {
  display: block;
}

.end {
  text-align: right;
  white-space: nowrap;
}

@media (max-width: 480px) {
  .end {
    white-space: normal;
  }
}
</style>
