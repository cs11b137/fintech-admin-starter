<template>
  <el-form class="query-form" :inline="true" :model="model" @submit.prevent>
    <template v-for="f in fields" :key="f.prop">
      <el-form-item :label="f.label">
        <el-input
          v-if="f.type === 'input'"
          v-model="(model as any)[f.prop]"
          :placeholder="f.placeholder"
          clearable
        />
        <el-select
          v-else-if="f.type === 'select'"
          v-model="(model as any)[f.prop]"
          :placeholder="f.placeholder"
          clearable
          style="width: 180px"
        >
          <el-option
            v-for="opt in f.options || []"
            :key="String(opt.value)"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>
    </template>
    <el-form-item>
      <el-button type="primary" @click="$emit('search')">查询</el-button>
      <el-button @click="$emit('reset')">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import type { DictItem } from '@/types/dict'

export type QueryField = {
  prop: string
  label: string
  type: 'input' | 'select'
  placeholder?: string
  options?: DictItem[]
}

defineProps<{
  model: Record<string, any>
  fields: QueryField[]
}>()

defineEmits<{
  (e: 'search'): void
  (e: 'reset'): void
}>()
</script>

<style scoped>
.query-form {
  padding: 12px 12px 0;
  background: #fff;
  border-radius: 10px;
}
</style>

