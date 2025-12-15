<template>
  <div class="sidebar">
    <div class="logo">
      <span v-if="!app.sidebarCollapsed">Fintech Admin</span>
      <span v-else>FA</span>
    </div>
    <el-menu
      class="menu"
      :default-active="activePath"
      :collapse="app.sidebarCollapsed"
      :collapse-transition="false"
      background-color="#001529"
      text-color="#b8c7ce"
      active-text-color="#fff"
      router
    >
      <MenuItem v-for="item in menuTree" :key="item.fullPath" :item="item" />
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import MenuItem from '@/layouts/components/SidebarItem.vue'
import { useAppStore } from '@/store/modules/app'
import { usePermissionStore } from '@/store/modules/permission'

type MenuNode = {
  fullPath: string
  title: string
  icon?: string
  children?: MenuNode[]
}

const app = useAppStore()
const permission = usePermissionStore()
const route = useRoute()

const activePath = computed(() => route.path)

function joinPath(base: string, part: string) {
  const b = base.endsWith('/') ? base.slice(0, -1) : base
  const p = part.startsWith('/') ? part : `/${part}`
  return `${b}${p}`.replace(/\/+/g, '/')
}

function buildMenuTree(routes: typeof permission.menuRoutes, basePath = ''): MenuNode[] {
  return routes
    .filter((r) => Boolean(r.meta?.title))
    .map((r) => {
      const fullPath = joinPath(basePath || '/', r.path)
      const children = r.children?.length ? buildMenuTree(r.children, fullPath) : undefined
      return {
        fullPath,
        title: String(r.meta?.title || ''),
        icon: r.meta?.icon ? String(r.meta.icon) : undefined,
        children
      }
    })
}

const menuTree = computed(() => buildMenuTree(permission.menuRoutes))
</script>

<style scoped>
.sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.logo {
  height: var(--app-header-height);
  display: flex;
  align-items: center;
  padding: 0 16px;
  color: #fff;
  font-weight: 600;
}
.menu {
  border-right: 0;
  flex: 1;
}
</style>

