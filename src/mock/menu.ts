import type { UserProfile } from '@/types/auth'
import type { MenuItem, MenuResponse } from '@/types/menu'

import { permissionsByProfile } from '@/mock/users'

const MENU_TREE: MenuItem[] = [
  {
    id: 'm_dashboard',
    name: 'Dashboard',
    path: '/dashboard',
    title: 'Dashboard',
    icon: 'Odometer',
    component: '/dashboard/index',
    permission: 'dashboard:view'
  },
  {
    id: 'm_system',
    name: 'System',
    path: '/system',
    title: '系统管理',
    icon: 'Setting',
    redirect: '/system/users',
    children: [
      {
        id: 'm_system_users',
        name: 'SystemUsers',
        path: '/system/users',
        title: '用户管理',
        icon: 'User',
        component: '/system/users/index',
        permission: 'system:user:view'
      }
    ]
  }
]

function filterMenuByPerm(menus: MenuItem[], perms: string[]): MenuItem[] {
  const loop = (items: MenuItem[]): MenuItem[] => {
    const res: MenuItem[] = []
    for (const item of items) {
      const children = item.children?.length ? loop(item.children) : undefined
      const selfAllowed = !item.permission || perms.includes(item.permission)
      const anyChildAllowed = Boolean(children?.length)
      if (selfAllowed || anyChildAllowed) {
        res.push({ ...item, children })
      }
    }
    return res
  }
  return loop(menus)
}

export function buildMenuResponse(profile: UserProfile): MenuResponse {
  const permissions = permissionsByProfile(profile)
  return {
    permissions,
    menus: filterMenuByPerm(MENU_TREE, permissions)
  }
}
