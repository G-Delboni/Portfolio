<script setup>
import { featured, moreCode } from '../data/projects'
import { useI18n } from '../i18n'

const { t, tr } = useI18n()

// o terceiro campo de cada projeto: Estado (Íris) ou Resultado (Nyx)
function third(project) {
  if (project.status) return { label: 'status', text: project.status }
  if (project.result) return { label: 'result', text: project.result }
  return null
}
</script>

<template>
  <section id="projects" class="projects flush" aria-labelledby="projects-title">
    <div class="sec-head">
      <h2 id="projects-title" v-reveal>{{ t('projects.title') }}</h2>
    </div>

    <article v-for="project in featured" :id="project.id" :key="project.id" class="row">
      <div class="grid">
        <h3 v-reveal class="pname">
          {{ project.name }}
          <span class="state">
            {{ tr(project.state) }}
            <template v-if="project.url">
              ·
              <a :href="project.url" target="_blank" rel="noopener noreferrer">GitHub</a>
            </template>
          </span>
        </h3>

        <p v-if="project.text" v-reveal="1" class="field solo">{{ tr(project.text) }}</p>
        <template v-else>
          <div v-reveal="1" class="field problem">
            <span class="label">{{ t('projects.problem') }}</span>
            {{ tr(project.problem) }}
          </div>
          <div v-reveal="2" class="field system">
            <span class="label">{{ t('projects.system') }}</span>
            {{ tr(project.system) }}
          </div>
          <div v-reveal="3" class="field third">
            <span class="dot" aria-hidden="true"></span>
            <p>
              <span class="label">{{ t(`projects.${third(project).label}`) }}</span>
              {{ tr(third(project).text) }}
            </p>
          </div>
        </template>
      </div>
    </article>

    <div class="more">
      <h3 v-reveal>{{ t('projects.more') }}</h3>
      <ul>
        <li v-for="(item, index) in moreCode" :key="item.name">
          <a v-reveal="index" :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.name }}</a>
          <span v-reveal="index">{{ tr(item.line) }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.projects {
  background: var(--stage);
  color: var(--stage-ink);
  padding-block: clamp(56px, 9vw, 120px) clamp(40px, 6vw, 80px);
}

.sec-head {
  padding-inline: var(--m);
  margin-bottom: clamp(28px, 4vw, 56px);
}

h2 {
  margin-bottom: 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--gap);
  row-gap: 18px;
}

.row {
  padding: clamp(28px, 4vw, 56px) var(--m);
  scroll-margin-top: 0;
  transition: background-color var(--t-ui) var(--ease-out);
}

.row:nth-of-type(odd) {
  background: var(--stage-2);
}

.pname {
  transition: transform var(--t-ui) var(--ease-out);
  grid-column: 1 / 5;
  font-size: clamp(32px, 4vw, 56px);
  line-height: 1.05;
}

.state {
  display: block;
  margin-top: 10px;
  font-family: var(--font);
  font-weight: 400;
  font-size: 15px;
  line-height: 1.4;
  color: var(--stage-muted);
}

.state a {
  color: var(--stage-ink);
}

.field {
  font-size: 16px;
}

.problem {
  grid-column: 5 / 9;
}

.system {
  grid-column: 9 / 13;
}

.third {
  grid-column: 5 / 13;
  display: flex;
  gap: 12px;
  align-items: baseline;
}

.third .dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--red);
  flex: none;
  transform: translateY(-1px);
}

.solo {
  grid-column: 5 / 11;
  font-size: 17px;
}

.label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--stage-muted);
}

.more {
  padding: clamp(48px, 6vw, 88px) var(--m) 0;
}

.more h3 {
  font-size: clamp(22px, 2.4vw, 32px);
  margin-bottom: 20px;
}

.more ul {
  margin-inline: calc(var(--m) * -1);
}

.more li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 28px;
  padding: 18px var(--m);
  transition: background-color var(--t-ui) var(--ease-out);
}

.more li:nth-child(odd) {
  background: var(--stage-2);
}

.more li a {
  transition:
    transform var(--t-ui) var(--ease-out),
    text-decoration-color var(--t-hover) ease;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(20px, 2vw, 26px);
  color: var(--stage-ink);
}

.more li span {
  color: var(--stage-muted);
  font-size: 15px;
}

@media (hover: hover) and (pointer: fine) {
  .row:hover,
  .more li:hover {
    background: var(--stage-hover);
  }

  /* nas linhas com link, o nome dá um passo à direita */
  .row:has(.state a):hover .pname {
    transform: translateX(5px);
  }

  .more li:hover a {
    transform: translateX(4px);
  }
}

@media (max-width: 760px) {
  .grid {
    row-gap: 20px;
  }

  .pname,
  .problem,
  .system,
  .third,
  .solo {
    grid-column: 1 / -1;
  }

  .solo {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .row,
  .more li {
    transition: none;
  }
}
</style>
