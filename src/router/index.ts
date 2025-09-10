import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import(/* webpackChunkName: "home" */ '#/views/HomeView.vue'),
    meta: {
      title: '홈'
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import(/* webpackChunkName: "profile" */ '#/views/ProfileView.vue'),
    meta: {
      title: '프로필'
    }
  },
  {
    path: '/messages',
    name: 'Messages',
    component: () => import(/* webpackChunkName: "messages" */ '#/views/MessagesView.vue'),
    meta: {
      title: '메시지'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import(/* webpackChunkName: "about" */ '#/views/AboutView.vue'),
    meta: {
      title: '정보'
    }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import(/* webpackChunkName: "settings" */ '#/views/SettingsView.vue'),
    meta: {
      title: '설정'
    }
  },
  {
    path: '/service-test',
    name: 'ServiceTest',
    component: () => import(/* webpackChunkName: "service-test" */ '#/views/ServiceTestView.vue'),
    meta: {
      title: '서비스 테스트'
    }
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router