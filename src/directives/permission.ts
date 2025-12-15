import type { App, DirectiveBinding } from 'vue'

import { pinia } from '@/store'
import { useUserStore } from '@/store/modules/user'
import { hasPermission, type PermissionRequirement } from '@/utils/permission'

function applyPermission(el: HTMLElement, binding: DirectiveBinding<PermissionRequirement>) {
  const userStore = useUserStore(pinia)
  const ok = hasPermission(userStore.permissions, binding.value)
  if (!ok) {
    el.parentNode?.removeChild(el)
  }
}

export const permissionDirective = {
  mounted(el: HTMLElement, binding: DirectiveBinding<PermissionRequirement>) {
    applyPermission(el, binding)
  }
}

export function setupDirectives(app: App) {
  app.directive('permission', permissionDirective)
}

