<template>
  <el-container class="layout">
    <el-aside class="aside" :class="{ collapsed: app.sidebarCollapsed }">
      <Sidebar />
    </el-aside>
    <el-container>
      <el-header class="header">
        <HeaderBar />
      </el-header>
      <el-main class="main">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useAppStore } from '@/store/modules/app'
import HeaderBar from '@/layouts/components/HeaderBar.vue'
import Sidebar from '@/layouts/components/Sidebar.vue'

const app = useAppStore()
</script>

<style scoped>
.layout {
  height: 100%;
}

.aside {
  width: var(--app-sidebar-width);
  transition: width 0.2s ease;
  background: #001529;
}

.aside.collapsed {
  width: var(--app-sidebar-collapsed-width);
}

.header {
  height: var(--app-header-height);
  padding: 0 12px;
  background: #fff;
  border-bottom: 1px solid #eef0f3;
}

.main {
  padding: 0;
}
</style>

