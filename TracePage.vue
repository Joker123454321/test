<template>
  <div class="trace-container">
    <h1>商品溯源查询</h1>
    
    <!-- 查询输入框 -->
    <div class="search-box">
      <el-input 
        v-model="productId" 
        placeholder="请输入商品ID或扫描条形码" 
        @keyup.enter="handleQuery"
        style="width: 300px; margin-right: 10px;"
      />
      <el-button type="primary" @click="handleQuery">查询溯源</el-button>
    </div>

    <!-- 溯源结果展示 -->
    <div v-if="traceData" class="result-box">
      <h2>{{ traceData.productName }}</h2>
      
      <!-- 使用 ElementPlus 的时间线组件展示流转过程 -->
      <el-timeline>
        <el-timeline-item
          v-for="(item, index) in traceData.traceList"
          :key="index"
          :timestamp="item.time"
          :color="index === 0 ? '#0bbd87' : '#e4e7ed'"
        >
          <h3>{{ item.node }}</h3>
          <p>操作方：{{ item.operator }}</p>
          <p>详情：{{ item.detail }}</p>
        </el-timeline-item>
      </el-timeline>

      <!-- 真伪校验按钮 -->
      <div class="verify-action">
        <el-button type="success" @click="handleVerify" :loading="isVerifying">
          校验真伪
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
// 假设你有一个封装好的 axios 实例
import request from '@/utils/request' 

const productId = ref('')
const traceData = ref(null)
const isVerifying = ref(false)

// 处理查询
const handleQuery = async () => {
  if (!productId.value) {
    ElMessage.warning('请输入商品ID')
    return
  }
  
  try {
    // 调用查询溯源接口
    const response = await request.get(`/api/trace/${productId.value}`)
    if (response.code === 200) {
      traceData.value = response.data
      ElMessage.success('查询成功')
    } else {
      ElMessage.error(response.message || '查询失败')
    }
  } catch (error) {
    ElMessage.error('网络请求失败，请稍后重试')
    console.error(error)
  }
}

// 处理真伪校验
const handleVerify = async () => {
  isVerifying.value = true
  try {
    // 调用篡改校验接口
    const response = await request.get(`/api/verify/${productId.value}`)
    if (response.code === 200) {
      const isAuthentic = response.data.isAuthentic
      
      // 根据校验结果弹出不同样式的提示框
      if (isAuthentic) {
        ElMessageBox.alert('该商品为正品，数据未被篡改。', '校验结果', {
          confirmButtonText: '确定',
          type: 'success',
        })
      } else {
        ElMessageBox.alert('警告：该商品数据异常，疑似假冒！', '校验结果', {
          confirmButtonText: '确定',
          type: 'error',
        })
      }
    } else {
      ElMessage.error(response.message || '校验失败')
    }
  } catch (error) {
    ElMessage.error('网络请求失败，请稍后重试')
    console.error(error)
  } finally {
    isVerifying.value = false
  }
}
</script>

<style scoped>
.trace-container {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.search-box {
  text-align: center;
  margin-bottom: 40px;
}

.result-box {
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.verify-action {
  text-align: center;
  margin-top: 30px;
}
</style>