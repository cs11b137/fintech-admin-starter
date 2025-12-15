import type { RouteRecordRaw } from 'vue-router'

import ParentView from '@/layouts/ParentView.vue'
import type { MenuItem } from '@/types/menu'

type ViewModule = Record<string, any>
const viewModules = import.meta.glob<ViewModule>('../views/**/*.vue')

function resolveViewComponent(component?: string) {
  if (!component) return ParentView
  const normalized = component.startsWith('/') ? component : `/${component}`
  const key = `/src/views${normalized}.vue`.replace(/\/+/g, '/')
  return viewModules[key] || ParentView
}

function relativePath(path: string, parentPath?: string) {
  const full = path.startsWith('/') ? path : `/${path}`
  if (!parentPath) return full.replace(/^\//, '')
  const parentFull = parentPath.startsWith('/') ? parentPath : `/${parentPath}`
  const prefix = parentFull.endsWith('/') ? parentFull : `${parentFull}/`
  return full.startsWith(prefix) ? full.slice(prefix.length) : full.replace(/^\//, '')
}

export function buildRoutesFromMenu(menus: MenuItem[], parentPath?: string): RouteRecordRaw[] {
  return menus.map((m) => {
    const route: RouteRecordRaw = {
      path: relativePath(m.path, parentPath),
      name: m.name,
      component: resolveViewComponent(m.component),
      redirect: m.redirect,
      meta: {
        title: m.title,
        icon: m.icon,
        permission: m.permission
      }
    }
    if (m.children?.length) {
      route.children = buildRoutesFromMenu(m.children, m.path)
      if (!m.component) route.component = ParentView
    }
    return route
  })
}
