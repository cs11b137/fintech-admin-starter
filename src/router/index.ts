import { createRouter, createWebHistory } from 'vue-router'

import { constantRoutes } from '@/router/static'

export const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior: () => ({ left: 0, top: 0 })
})

