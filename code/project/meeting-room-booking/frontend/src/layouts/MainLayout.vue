<template>
  <el-container class="main-layout" direction="vertical">
    <el-header class="header">
      <span class="logo">会议室预订系统</span>
      <div class="user-area">
        <span class="user-name">{{ userStore.userInfo?.realName || userStore.userInfo?.username }}</span>
        <el-button type="primary" link @click="handleLogout" class="logout-btn">退出</el-button>
      </div>
    </el-header>
    <el-container class="layout-body">
      <el-aside width="200px" class="aside">
        <el-menu
          :default-active="$route.path"
          router
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
        >
          <el-menu-item index="/booking">预订会议室</el-menu-item>
          <el-menu-item index="/my-bookings">我的预订</el-menu-item>
          <el-sub-menu index="admin" v-if="userStore.userInfo?.role === 'ADMIN'">
            <template #title>管理</template>
            <el-menu-item index="/admin/rooms">会议室管理</el-menu-item>
            <el-menu-item index="/admin/bookings">预订管理</el-menu-item>
            <el-menu-item index="/admin/stats">统计报表</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { logout } from '@/api/auth'

const router = useRouter()
const userStore = useUserStore()

async function handleLogout() {
  try {
    await logout()
  } catch {
    // 已登出或 token 过期，继续清理
  } finally {
    userStore.logout()
    router.push('/login')
  }
}
</script>

<style scoped>
.main-layout {
  height: 100vh;
  min-height: 100vh;
}
.layout-body {
  flex: 1;
  overflow: hidden;
}
.header {
  background: #409eff;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  flex-shrink: 0;
}
.logo {
  font-size: 18px;
  font-weight: 600;
}
.user-area {
  display: flex;
  align-items: center;
  gap: 12px;
}
.user-name {
  font-size: 14px;
}
.logout-btn {
  color: #fff !important;
  font-size: 14px;
}
.logout-btn:hover {
  color: rgba(255, 255, 255, 0.9) !important;
}
.aside {
  background: #304156;
  height: 100%;
  overflow-y: auto;
}
</style>
