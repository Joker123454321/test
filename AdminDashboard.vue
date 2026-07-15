<template>
  <div class="dashboard-container">
    <h1>管理员数据大屏</h1>
    
    <div class="stats-cards">
      <el-card class="stat-card">
        <template #header>
          <span>商品总量</span>
        </template>
        <div class="stat-value">{{ stats.totalGoods }}</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <span>流转记录总数</span>
        </template>
        <div class="stat-value">{{ stats.totalRecords }}</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <span>今日新增</span>
        </template>
        <div class="stat-value">{{ stats.todayAdded }}</div>
      </el-card>
    </div>
    
    <el-card header="近期流转记录">
      <el-table :data="recentRecords" style="width: 100%">
        <el-table-column prop="productName" label="商品名称" />
        <el-table-column prop="node" label="节点" />
        <el-table-column prop="operator" label="操作方" />
        <el-table-column prop="time" label="时间" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'

const stats = ref({
  totalGoods: 0,
  totalRecords: 0,
  todayAdded: 0
})

const recentRecords = ref([])

const loadDashboardData = async () => {
  try {
    // 调用管理员统计接口
    const response = await request.get('/api/admin/stats')
    if (response.code === 200) {
      stats.value = response.data.stats
      recentRecords.value = response.data.recentRecords
    }
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  loadDashboardData()
})
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}

.stats-cards {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  flex: 1;
}

.stat-value {
  font-size: 2em;
  font-weight: bold;
  color: #409eff;
  text-align: center;
}
</style>