<template>
  <div class="wrap">
    <div class="left">
      <el-button text @click="app.toggleSidebar()">
        <el-icon><Fold v-if="!app.sidebarCollapsed" /><Expand v-else /></el-icon>
      </el-button>
      <Breadcrumb />
    </div>
    <div class="right">
      <span class="user">{{ user.profile?.nickname || user.profile?.username }}</span>
      <el-button text type="danger" @click="onLogout">退出</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Expand, Fold } from '@element-plus/icons-vue'

import Breadcrumb from '@/layouts/components/Breadcrumb.vue'
import { router } from '@/router'
import { useAppStore } from '@/store/modules/app'
import { useUserStore } from '@/store/modules/user'

const app = useAppStore()
const user = useUserStore()

async function onLogout() {
  user.logout()
  await router.replace('/login')
}
</script>

<style scoped>
.wrap {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user {
  font-size: 14px;
  color: #333;
}
</style>

