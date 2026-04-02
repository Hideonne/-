import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { title: '登录' }
    },
    {
      path: '/',
      component: () => import('@/layouts/MainLayout.vue'),
      redirect: '/booking',
      children: [
        {
          path: 'booking',
          name: 'Booking',
          component: () => import('@/views/booking/BookingView.vue'),
          meta: { title: '预订' }
        },
        {
          path: 'my-bookings',
          name: 'MyBookings',
          component: () => import('@/views/booking/MyBookingsView.vue'),
          meta: { title: '我的预订' }
        },
        {
          path: 'admin/rooms',
          name: 'AdminRooms',
          component: () => import('@/views/admin/AdminRoomsView.vue'),
          meta: { title: '会议室管理', admin: true }
        },
        {
          path: 'admin/bookings',
          name: 'AdminBookings',
          component: () => import('@/views/admin/AdminBookingsView.vue'),
          meta: { title: '预订管理', admin: true }
        },
        {
          path: 'admin/stats',
          name: 'AdminStats',
          component: () => import('@/views/admin/AdminStatsView.vue'),
          meta: { title: '统计报表', admin: true }
        }
      ]
    }
  ]
})

router.beforeEach((to, _from, next) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} - 会议室预订系统`
  }
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
    return
  }
  if (to.meta.admin) {
    const userInfo = localStorage.getItem('userInfo')
    const role = userInfo ? (JSON.parse(userInfo) as { role?: string }).role : null
    if (role !== 'ADMIN') {
      next('/booking')
      return
    }
  }
  next()
})

export default router
