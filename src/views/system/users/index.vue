<template>
  <div class="page">
    <QueryForm :model="query" :fields="queryFields" @search="onSearch" @reset="onReset" />

    <ProTable
      :data="list"
      :columns="columns"
      :loading="loading"
      row-key="id"
      :pagination="pagination"
      @page-change="onPageChange"
    >
      <template #toolbar>
        <div>
          <el-button type="primary" v-permission="'system:user:add'" @click="openCreate">
            新增用户
          </el-button>
        </div>
        <div style="color: #666; font-size: 12px">示例 CRUD（mock）</div>
      </template>

      <template #status="{ row }">
        <el-tag :type="row.status === 1 ? 'success' : 'info'">
          {{ statusLabel(row.status) }}
        </el-tag>
      </template>

      <template #actions="{ row }">
        <el-button text type="primary" v-permission="'system:user:edit'" @click="openEdit(row)">
          编辑
        </el-button>
      </template>
    </ProTable>

    <CrudDialog
      v-model="dialogVisible"
      :title="dialogTitle"
      :model="form"
      :fields="dialogFields"
      :rules="rules"
      :loading="saving"
      @submit="onSave"
      @cancel="onCancel"
    />
  </div>
</template>

<script setup lang="ts">
import type { FormRules } from 'element-plus'
import { computed, onMounted, reactive, ref } from 'vue'

import CrudDialog from '@/components/CrudDialog.vue'
import ProTable, { type TableColumn } from '@/components/ProTable.vue'
import QueryForm, { type QueryField } from '@/components/QueryForm.vue'
import { apiUserCreate, apiUserList, apiUserUpdate } from '@/api/modules/system-users'
import { useDictStore } from '@/store/modules/dict'
import type { SystemUser } from '@/types/system-user'

const dict = useDictStore()

const loading = ref(false)
const saving = ref(false)

const query = reactive({
  username: '',
  status: '' as '' | 0 | 1
})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const list = ref<SystemUser[]>([])

const statusOptions = computed(() => dict.getDict('status'))

const queryFields = computed<QueryField[]>(() => [
  { prop: 'username', label: '用户名', type: 'input', placeholder: '模糊查询' },
  { prop: 'status', label: '状态', type: 'select', placeholder: '全部', options: statusOptions.value }
])

const columns: TableColumn[] = [
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'username', label: '用户名' },
  { prop: 'nickname', label: '昵称' },
  { prop: 'status', label: '状态', width: 120, slot: 'status' },
  { prop: 'createdAt', label: '创建时间', width: 180 },
  { prop: 'actions', label: '操作', width: 140, slot: 'actions' }
]

function statusLabel(v: 0 | 1) {
  const item = dict.getDict('status').find((i) => i.value === v)
  return item?.label || String(v)
}

async function fetchList() {
  loading.value = true
  try {
    const res = await apiUserList({
      page: pagination.page,
      pageSize: pagination.pageSize,
      username: query.username || undefined,
      status: query.status === '' ? undefined : query.status
    })
    const page = res.data.data
    list.value = page.list
    pagination.total = page.total
  } finally {
    loading.value = false
  }
}

function onSearch() {
  pagination.page = 1
  fetchList()
}

function onReset() {
  query.username = ''
  query.status = ''
  pagination.page = 1
  fetchList()
}

function onPageChange(p: { page: number; pageSize: number }) {
  pagination.page = p.page
  pagination.pageSize = p.pageSize
  fetchList()
}

const dialogVisible = ref(false)
const mode = ref<'create' | 'edit'>('create')
const currentId = ref<number | null>(null)

const form = reactive({
  username: '',
  nickname: '',
  status: 1 as 0 | 1
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }]
}

const dialogTitle = computed(() => (mode.value === 'create' ? '新增用户' : '编辑用户'))

const dialogFields = computed(() => [
  { prop: 'username', label: '用户名', type: 'input', placeholder: '如：alice' },
  { prop: 'nickname', label: '昵称', type: 'input', placeholder: '如：Alice' },
  { prop: 'status', label: '状态', type: 'select', options: statusOptions.value }
])

function openCreate() {
  mode.value = 'create'
  currentId.value = null
  form.username = ''
  form.nickname = ''
  form.status = 1
  dialogVisible.value = true
}

function openEdit(row: SystemUser) {
  mode.value = 'edit'
  currentId.value = row.id
  form.username = row.username
  form.nickname = row.nickname
  form.status = row.status
  dialogVisible.value = true
}

function onCancel() {
  dialogVisible.value = false
}

async function onSave() {
  saving.value = true
  try {
    if (mode.value === 'create') {
      await apiUserCreate({ username: form.username, nickname: form.nickname, status: form.status })
    } else if (currentId.value != null) {
      await apiUserUpdate(currentId.value, {
        username: form.username,
        nickname: form.nickname,
        status: form.status
      })
    }
    dialogVisible.value = false
    await fetchList()
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  await dict.ensureDict('status')
  await fetchList()
})
</script>

