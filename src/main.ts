import 'element-plus/dist/index.css'
import '@/styles/index.css'

import ElementPlus from 'element-plus'
import { createApp } from 'vue'

import App from '@/App.vue'
import { setupApp } from '@/app/setupApp'
import { router } from '@/router'
import { pinia } from '@/store'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(ElementPlus)

setupApp(app)

app.mount('#app')

