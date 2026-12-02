import { createApp } from 'vue'
import '@fontsource/zen-old-mincho/400.css'
import '@fontsource/zen-old-mincho/500.css'
import '@fontsource/zen-old-mincho/700.css'
import '@fontsource/zen-old-mincho/900.css'
import '@fontsource/zen-kaku-gothic-new/400.css'
import '@fontsource/zen-kaku-gothic-new/500.css'
import '@fontsource/zen-kaku-gothic-new/700.css'
import App from './App.vue'
import reveal from './directives/reveal'
import './styles/global.css'

createApp(App).directive('reveal', reveal).mount('#app')
