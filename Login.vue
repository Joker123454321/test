<template>
  <div class="login-container">
    <el-card class="login-card" header="系统登录">
      <el-form :model="loginForm" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="loginForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="loginForm.role" placeholder="请选择登录角色" style="width: 100%;">
            <el-option label="管理员" value="admin" />
            <el-option label="商户" value="merchant" />
            <el-option label="消费者" value="consumer" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'

const router = useRouter()
const loginForm = reactive({
  username: '',
  password: '',
  role: ''
})

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password || !loginForm.role) {
    ElMessage.warning('请填写完整信息')
    return
  }
  
  try {
    // 调用后端登录接口
    const response = await request.post('/api/login', loginForm)
    if (response.code === 200) {
      // 登录成功，保存 token 和用户角色
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('role', loginForm.role)
      
      ElMessage.success('登录成功')
      
      // 根据角色跳转到不同页面
      if (loginForm.role === 'admin') {
        router.push('/admin-dashboard')
      } else if (loginForm.role === 'merchant') {
        router.push('/merchant-workbench')
      } else {
        router.push('/trace') // 消费者跳转到溯源页 (E部分)
      }
    } else {
      ElMessage.error(response.message || '登录失败')
    }
  } catch (error) {
    ElMessage.error('网络请求失败')
    console.error(error)
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f2f5;
}

.login-card {
  width: 400px;
}
</style>