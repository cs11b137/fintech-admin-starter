import { defineStore } from 'pinia'

import { apiLogin, apiMenu, apiProfile } from '@/api/modules/auth'
import { usePermissionStore } from '@/store/modules/permission'
import type { UserProfile } from '@/types/auth'
import type { MenuItem } from '@/types/menu'
import { hasPermission, type PermissionRequirement } from '@/utils/permission'
import { token } from '@/utils/token'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: token.get(),
    profile: null as UserProfile | null,
    menus: [] as MenuItem[],
    permissions: [] as string[]
  }),
  getters: {
    isLoggedIn: (s) => Boolean(s.token),
    hasPermission: (s) => (required?: PermissionRequirement) => hasPermission(s.permissions, required)
  },
  actions: {
    async login(payload: { username: string; password: string }) {
      const res = await apiLogin(payload)
      const { token: t, profile } = res.data.data
      this.token = t
      token.set(t)
      this.profile = profile
    },
    async fetchProfile() {
      const res = await apiProfile()
      this.profile = res.data.data
    },
    async fetchMenuAndPerms() {
      const res = await apiMenu()
      this.menus = res.data.data.menus
      this.permissions = res.data.data.permissions
    },
    logout() {
      const permission = usePermissionStore()
      permission.reset()
      this.token = ''
      this.profile = null
      this.menus = []
      this.permissions = []
      token.remove()
    }
  }
})
