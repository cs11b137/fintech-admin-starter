import type { App } from 'vue'

import { setupDirectives } from '@/directives/permission'
import { setupRouterGuards } from '@/app/setupGuards'
import { router } from '@/router'

export function setupApp(app: App) {
  setupDirectives(app)
  setupRouterGuards(router)
}

