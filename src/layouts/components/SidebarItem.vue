<template>
  <el-sub-menu v-if="hasChildren" :index="item.fullPath">
    <template #title>
      <el-icon v-if="IconComp"><component :is="IconComp" /></el-icon>
      <span>{{ item.title }}</span>
    </template>
    <SidebarItem v-for="c in item.children" :key="c.fullPath" :item="c" />
  </el-sub-menu>
  <el-menu-item v-else :index="item.fullPath">
    <el-icon v-if="IconComp"><component :is="IconComp" /></el-icon>
    <template #title>{{ item.title }}</template>
  </el-menu-item>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import * as Icons from '@element-plus/icons-vue'

type MenuNode = {
  fullPath: string
  title: string
  icon?: string
  children?: MenuNode[]
}

const props = defineProps<{ item: MenuNode }>()

const hasChildren = computed(() => Boolean(props.item.children?.length))
const IconComp = computed(() => (props.item.icon ? (Icons as any)[props.item.icon] : null))
</script>

