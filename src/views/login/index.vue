<template>
  <div class="wrap">
    <div class="panel card">
      <div class="title">Fintech Admin</div>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="admin / auditor" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" placeholder="123456" show-password />
        </el-form-item>
        <el-button type="primary" :loading="loading" style="width: 100%" @click="onSubmit">
          登录
        </el-button>
        <div class="tips">
          <div>admin / 123456（全权限）</div>
          <div>auditor / 123456（只读）</div>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'

import { router } from '@/router'
import { useUserStore } from '@/store/modules/user'

const user = useUserStore()
const route = useRoute()

const formRef = ref<FormInstance>()
const loading = ref(false)
const form = reactive({ username: 'admin', password: '123456' })

const rules: FormRules<typeof form> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function onSubmit() {
  await formRef.value?.validate()
  loading.value = true
  try {
    await user.login(form)
    const redirect = (route.query.redirect as string) || '/'
    await router.replace(redirect)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.wrap {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(80% 80% at 50% 20%, #eaf3ff 0%, #f5f7fb 60%, #f5f7fb 100%);
}
.panel {
  width: 360px;
  padding: 24px;
}
.title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 14px;
}
.tips {
  margin-top: 12px;
  font-size: 12px;
  color: #666;
  line-height: 1.6;
}
</style>

