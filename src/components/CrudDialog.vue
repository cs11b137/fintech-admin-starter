<template>
  <el-dialog :model-value="modelValue" :title="title" width="520px" @close="close">
    <el-form ref="formRef" :model="model" :rules="rules" label-width="96px">
      <template v-for="f in fields" :key="f.prop">
        <el-form-item :label="f.label" :prop="f.prop">
          <el-input
            v-if="f.type === 'input'"
            v-model="(model as any)[f.prop]"
            :placeholder="f.placeholder"
          />
          <el-select
            v-else-if="f.type === 'select'"
            v-model="(model as any)[f.prop]"
            :placeholder="f.placeholder"
            style="width: 100%"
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
    </el-form>
    <template #footer>
      <el-button @click="close">取消</el-button>
      <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { ref } from 'vue'

import type { DictItem } from '@/types/dict'

export type DialogField = {
  prop: string
  label: string
  type: 'input' | 'select'
  placeholder?: string
  options?: DictItem[]
}

defineProps<{
  modelValue: boolean
  title: string
  model: Record<string, any>
  fields: DialogField[]
  rules?: FormRules
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'submit'): void
  (e: 'cancel'): void
}>()

const formRef = ref<FormInstance>()

async function onSubmit() {
  await formRef.value?.validate()
  emit('submit')
}

function close() {
  emit('update:modelValue', false)
  emit('cancel')
}
</script>
