import '@fontsource/noto-sans-sc/500.css'
import '@fontsource/noto-sans-sc/700.css'
import '@fontsource/zcool-qingke-huangyou/400.css'
import '@fontsource/saira-condensed/600.css'
import '@fontsource/saira-condensed/700.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import './style.css'
import './styles/archon-showcase.css'
import './styles/region-arrival.css'

createApp(App).use(router).mount('#app')
