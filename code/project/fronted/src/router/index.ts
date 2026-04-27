import { createRouter, createWebHistory } from 'vue-router'
import menuRoutes from './routes/menu'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/', // 首页路径
      name: 'Home', // 路由名称
      redirect: menuRoutes[0].path, // // 重定向到模板语法页面
      meta: {
        title: '首页', // 页面标题
      },
    },
    ...menuRoutes,
  ],
})

export default router
