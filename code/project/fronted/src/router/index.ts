import { createRouter, createWebHistory } from 'vue-router'
import menuRoutes from './routes/menu'

const router = createRouter({
  history: createWebHistory(),
  routes: [...menuRoutes],
})

export default router
