import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

/* Element Plus 컴포넌트와 스타일은 각 컴포넌트에서 개별 import */

import './styles/main.css'
import './styles/themes.css'

const app = createApp(App)

/* Element Plus 글로벌 등록 없음 - 각 컴포넌트에서 직접 사용 */

app.use(createPinia())
app.use(router)

/* 테마 시스템 초기화 */
import { useThemeStore } from '#/stores/theme'
const themeStore = useThemeStore()
themeStore.init()

app.mount('#app')
