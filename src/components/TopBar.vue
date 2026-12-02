<script setup>
import { useI18n } from '../i18n'
import { navItems, useCurrentSection } from '../nav'
import { useTheme } from '../theme'
import LogoMark from './LogoMark.vue'
import RollText from './RollText.vue'

const { locale, t, toggleLocale } = useI18n()
const { theme, toggleTheme } = useTheme()
const { current } = useCurrentSection()
</script>

<template>
  <header class="topbar">
    <a class="brand" href="#top"><LogoMark />Gabriel Delboni</a>

    <nav :aria-label="t('nav.sections')">
      <a
        v-for="id in navItems"
        :key="id"
        :href="`#${id}`"
        :class="{ keep: id === 'contact' }"
        :aria-current="current === id ? 'true' : undefined"
        ><RollText :text="t(`nav.${id}`)"
      /></a>
      <button type="button" class="lang" :aria-label="t('lang.switch')" @click="toggleLocale">
        <span :class="{ on: locale === 'en' }">EN</span>
        <span aria-hidden="true"> / </span>
        <span :class="{ on: locale === 'pt' }">PT</span>
      </button>
      <button
        type="button"
        class="theme"
        :aria-label="theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')"
        @click="toggleTheme"
      >
        {{ theme === 'dark' ? t('theme.toLight') : t('theme.toDark') }}
      </button>
    </nav>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
  padding-block: 22px;
  font-size: 15px;
  font-weight: 500;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  text-decoration: none;
}

nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px clamp(16px, 2.4vw, 36px);
}

nav a {
  text-decoration: none;
}

.lang,
.theme {
  background: none;
  padding: 0;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--muted);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.2em;
  text-decoration-thickness: 1px;
  transition:
    color var(--t-hover) var(--ease-out),
    text-decoration-color var(--t-hover) var(--ease-out);
}

.lang span {
  transition: color var(--t-hover) var(--ease-out);
}

.lang .on {
  color: var(--ink);
  font-weight: 700;
}

/* a barra entra com um fade simples ao carregar */
@media (prefers-reduced-motion: no-preference) {
  .topbar {
    animation: bar-in 400ms ease-out backwards;
  }
}

@keyframes bar-in {
  from {
    opacity: 0;
  }
}

@media (hover: hover) and (pointer: fine) {
  .theme:hover,
  .lang:hover {
    color: var(--ink);
    text-decoration-color: currentColor;
  }
}

@media (max-width: 760px) {
  nav {
    flex-wrap: nowrap;
    gap: 12px;
  }

  nav a:not(.keep) {
    display: none;
  }
}
</style>
