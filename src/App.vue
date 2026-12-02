<script setup>
import TopBar from './components/TopBar.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import HowStrip from './components/HowStrip.vue'
import DemoSection from './components/DemoSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import { useSectionTracking } from './nav'

useSectionTracking()
</script>

<template>
  <div id="top">
    <div class="opening">
      <TopBar />
      <HeroSection />
    </div>
    <main class="read">
      <ProjectsSection />
      <HowStrip />
      <DemoSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
  </div>
</template>

<style>
/* a abertura ocupa a primeira tela; as margens externas são as mesmas em toda a página */
.opening {
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding-inline: var(--m);
}

.read > section {
  margin-top: var(--section-gap);
  scroll-margin-top: 24px;
}

/* campos de largura inteira, colados um no outro: projetos, faixa e demonstração */
.read > .flush {
  margin-top: 0;
  scroll-margin-top: 0;
}

/* as seções de leitura ficam em coluna estreita, na mesma margem esquerda da abertura */
.read > section:not(.band):not(.flush) {
  max-width: calc(var(--measure) + 2 * var(--m));
  padding-inline: var(--m);
}

.read > .band {
  width: 100%;
}
</style>
