<template>
  <div class="wrap card">
    <div v-if="$slots.toolbar" class="toolbar">
      <slot name="toolbar" />
    </div>
    <el-table :data="data" :loading="loading" :row-key="rowKey" style="width: 100%">
      <el-table-column
        v-for="col in columns"
        :key="col.prop"
        :prop="col.prop"
        :label="col.label"
        :width="col.width"
      >
        <template v-if="col.slot" #default="scope">
          <slot :name="col.slot" v-bind="scope" />
        </template>
      </el-table-column>
    </el-table>
    <div class="pager">
      <el-pagination
        background
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        :page-size="pagination.pageSize"
        :current-page="pagination.page"
        @update:current-page="$emit('page-change', { page: $event, pageSize: pagination.pageSize })"
        @update:page-size="$emit('page-change', { page: 1, pageSize: $event })"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
export type TableColumn = {
  prop: string
  label: string
  width?: number | string
  slot?: string
}

export type Pagination = {
  page: number
  pageSize: number
  total: number
}

defineProps<{
  data: any[]
  columns: TableColumn[]
  loading?: boolean
  rowKey?: string
  pagination: Pagination
}>()

defineEmits<{
  (e: 'page-change', payload: { page: number; pageSize: number }): void
}>()
</script>

<style scoped>
.wrap {
  margin-top: 12px;
  padding: 12px;
}
.toolbar {
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.pager {
  display: flex;
  justify-content: flex-end;
  padding-top: 12px;
}
</style>

