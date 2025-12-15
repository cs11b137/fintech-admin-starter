<template>
  <div class="page">
    <el-row :gutter="12">
      <el-col :span="6">
        <div class="card stat">
          <div class="label">今日交易</div>
          <div class="value">{{ stats.trades }}</div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="card stat">
          <div class="label">风控告警</div>
          <div class="value">{{ stats.alerts }}</div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="card stat">
          <div class="label">在线用户</div>
          <div class="value">{{ stats.online }}</div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="card stat">
          <div class="label">系统健康</div>
          <div class="value">{{ stats.health }}%</div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="12" style="margin-top: 12px">
      <el-col :span="12">
        <div class="card panel">
          <div class="panel-title">待办</div>
          <el-empty description="暂无待办（示例）" />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="card panel">
          <div class="panel-title">公告</div>
          <el-timeline>
            <el-timeline-item timestamp="2025-01-01">欢迎使用 fintech-admin-starter</el-timeline-item>
            <el-timeline-item timestamp="2025-01-02">动态路由 + RBAC 已启用</el-timeline-item>
          </el-timeline>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
const stats = {
  trades: 12893,
  alerts: 3,
  online: 217,
  health: 99.9
}
</script>

<style scoped>
.stat {
  padding: 14px;
}
.label {
  color: #666;
  font-size: 12px;
}
.value {
  margin-top: 6px;
  font-size: 26px;
  font-weight: 700;
}
.panel {
  padding: 14px;
}
.panel-title {
  font-weight: 700;
  margin-bottom: 10px;
}
</style>

