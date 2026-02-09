import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // Vue Router

// Crée l'application
const app = createApp(App)

// Pinia pour le store global
app.use(createPinia())

// Router pour la navigation
app.use(router)

// Monter l'application
app.mount('#app')
