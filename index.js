import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import TracePage from '@/views/TracePage.vue' // E部分
import AdminDashboard from '@/views/AdminDashboard.vue'
import MerchantWorkbench from '@/views/MerchantWorkbench.vue'
import TracePage from '@/views/TracePage.vue'
const routes = [
    {
    path: '/trace',
    name: 'TracePage',
    component: TracePage
  }
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/trace',
    name: 'TracePage',
    component: TracePage
  },
  {
    path: '/admin-dashboard',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, role: 'admin' }
  },
  {
    path: '/merchant-workbench',
    name: 'MerchantWorkbench',
    component: MerchantWorkbench,
    meta: { requiresAuth: true, role: 'merchant' }
  },
  {
    path: '/',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// 全局前置守卫 - 权限控制
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token')
    const userRole = localStorage.getItem('role')
    
    if (!token) {
      next('/login')
    } else if (to.meta.role && to.meta.role !== userRole) {
      // 角色不匹配，可以跳转到无权限页面或首页
      next('/')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router