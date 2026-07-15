<template>
  <div class="workbench-container">
    <h1>商户工作台</h1>
    
    <el-tabs v-model="activeTab">
      <!-- 商品建档 -->
      <el-tab-pane label="商品建档" name="create">
        <el-form :model="goodsForm" label-width="100px" @submit.prevent="handleCreateGoods">
          <el-form-item label="商品名称">
            <el-input v-model="goodsForm.name" />
          </el-form-item>
          <el-form-item label="商品描述">
            <el-input v-model="goodsForm.description" type="textarea" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" native-type="submit">创建商品</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      
      <!-- 物流上报 -->
      <el-tab-pane label="物流上报" name="logistics">
        <el-form :model="logisticsForm" label-width="100px" @submit.prevent="handleAddLogistics">
          <el-form-item label="商品ID">
            <el-input v-model="logisticsForm.productId" />
          </el-form-item>
          <el-form-item label="物流信息">
            <el-input v-model="logisticsForm.info" type="textarea" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" native-type="submit">上报物流</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      
      <!-- 销售上报 -->
      <el-tab-pane label="销售上报" name="sale">
        <el-form :model="saleForm" label-width="100px" @submit.prevent="handleAddSale">
          <el-form-item label="商品ID">
            <el-input v-model="saleForm.productId" />
          </el-form-item>
          <el-form-item label="销售信息">
            <el-input v-model="saleForm.info" type="textarea" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" native-type="submit">上报销售</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'

const activeTab = ref('create')

// 商品建档表单
const goodsForm = ref({
  name: '',
  description: ''
})

// 物流上报表单
const logisticsForm = ref({
  productId: '',
  info: ''
})

// 销售上报表单
const saleForm = ref({
  productId: '',
  info: ''
})

const handleCreateGoods = async () => {
  try {
    const response = await request.post('/api/goods/create', goodsForm.value)
    if (response.code === 200) {
      ElMessage.success('商品创建成功')
      goodsForm.value = { name: '', description: '' }
    }
  } catch (error) {
    ElMessage.error('创建失败')
  }
}

const handleAddLogistics = async () => {
  try {
    const response = await request.post('/api/logistics/add', logisticsForm.value)
    if (response.code === 200) {
      ElMessage.success('物流上报成功')
      logisticsForm.value = { productId: '', info: '' }
    }
  } catch (error) {
    ElMessage.error('上报失败')
  }
}

const handleAddSale = async () => {
  try {
    const response = await request.post('/api/sale/add', saleForm.value)
    if (response.code === 200) {
      ElMessage.success('销售上报成功')
      saleForm.value = { productId: '', info: '' }
    }
  } catch (error) {
    ElMessage.error('上报失败')
  }
}
</script>

<style scoped>
.workbench-container {
  padding: 20px;
}
</style>