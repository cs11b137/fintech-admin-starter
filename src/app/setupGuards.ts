import type { Router } from 'vue-router'

import { pinia } from '@/store'
import { usePermissionStore } from '@/store/modules/permission'
import { useUserStore } from '@/store/modules/user'
import { LAYOUT_ROUTE_NAME } from '@/router/routes'

const WHITE_LIST = ['/login']

export function setupRouterGuards(router: Router) {
  router.beforeEach(async (to, _from, next) => {
    const userStore = useUserStore(pinia)
    const permissionStore = usePermissionStore(pinia)

    if (WHITE_LIST.includes(to.path)) {
      if (to.path === '/login' && userStore.isLoggedIn) {
        return next({ path: '/', replace: true })
      }
      return next()
    }

    if (!userStore.isLoggedIn) {
      return next({ path: '/login', query: { redirect: to.fullPath } })
    }

    if (!permissionStore.isDynamicRoutesReady) {
      await userStore.fetchMenuAndPerms()
      const routes = permissionStore.generate(userStore.menus)
      for (const r of routes) router.addRoute(LAYOUT_ROUTE_NAME, r)
      return next({ path: to.fullPath, replace: true })
    }

    next()
  })
}
