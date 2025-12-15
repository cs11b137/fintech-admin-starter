import type { RouteRecordRaw } from 'vue-router'

import { defineStore } from 'pinia'

import type { MenuItem } from '@/types/menu'
import { buildRoutesFromMenu } from '@/router/dynamic'

export const usePermissionStore = defineStore('permission', {
  state: () => ({
    isDynamicRoutesReady: false,
    menuRoutes: [] as RouteRecordRaw[]
  }),
  actions: {
    reset() {
      this.isDynamicRoutesReady = false
      this.menuRoutes = []
    },
    generate(menu: MenuItem[]) {
      const routes = buildRoutesFromMenu(menu)
      this.menuRoutes = routes
      this.isDynamicRoutesReady = true
      return routes
    }
  }
})

