import type { RouteRecordRaw } from 'vue-router'

import Layout from '@/layouts/index.vue'
import NotFound from '@/views/not-found/index.vue'
import Login from '@/views/login/index.vue'

import { LAYOUT_ROUTE_NAME } from '@/router/routes'

export const constantRoutes: RouteRecordRaw[] = [
  { path: '/login', name: 'Login', component: Login, meta: { title: '登录', public: true } },
  {
    path: '/',
    name: LAYOUT_ROUTE_NAME,
    component: Layout,
    redirect: '/dashboard',
    children: []
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound, meta: { title: '404', public: true } }
]

