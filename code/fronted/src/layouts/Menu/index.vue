<template>
  <div class="menu-container" :class="{ collapsed: isCollapse }">
    <el-menu
      :default-active="activeIndex"
      :collapse="isCollapse"
      class="el-menu-vertical-demo"
      @select="handleSelect"
      background-color="$menu-bg-color"
      text-color="#fff"
    >
      <!-- 使用递归组件渲染菜单 -->
      <MenuItem
        v-for="item in menuItems"
        :key="item.path"
        :menu-item="item"
        :is-collapse="isCollapse"
        :active-path="activeIndex"
        @select="handleSelect"
      />
    </el-menu>
    <!-- 折叠/展开按钮 -->
    <div class="collapse-btn" @click="toggleCollapse">
      <el-icon v-if="isCollapse"><Expand /></el-icon>
      <el-icon v-else><Fold /></el-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import menuRoutes from '@/router/routes/menu'
import { Fold, Expand } from '@element-plus/icons-vue'
import MenuItem from './MenuItem.vue'

const route = useRoute()
const router = useRouter()

const emit = defineEmits<{
  'collapse-change': [collapsed: boolean]
}>()

const activeIndex = ref('/')
const isCollapse = ref(false)

// 图标映射
// 处理路由配置，生成菜单结构
const menuItems = computed(() => {
  // 递归处理路由配置
  const processRoutes = (routes: any[], parentPath = ''): any[] => {
    return routes.map((route) => {
      const fullPath = parentPath ? `${parentPath}/${route.path}` : route.path
      const menuItem = {
        ...route,
        path: fullPath,
        title: route.meta?.title || route.name,
        icon: route.meta?.icon,
        activeIcon: route.meta?.activeIcon,
        children: route.children
          ? processRoutes(route.children, fullPath)
          : undefined,
      }
      return menuItem
    })
  }

  return processRoutes(menuRoutes)
})

const handleSelect = (key: string) => {
  router.push(key)
  activeIndex.value = key
}

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
  emit('collapse-change', isCollapse.value)
}

onMounted(() => {
  activeIndex.value = route.path
})
</script>

<style scoped lang="scss">
.menu-container {
  position: relative;
  height: calc(100vh - 50px);
  border-bottom: 1px solid #eaeaea;
  background-color: $menu-bg-color;
  transition: width 0.3s;
  width: 200px;
}

.menu-container.collapsed {
  width: 64px;
}

.el-menu-vertical-demo {
  height: 100%;
  border-right: none;
  transition: width 0.3s;
}

.menu-icon {
  width: 20px;
  height: 20px;
  margin-right: 12px;
  color: inherit;
}

.collapse-btn {
  color: white;
  padding: 0 20px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 10;
}

.collapse-btn:hover {
  color: $primary-color;
}

/* 调整折叠状态下的样式 */
:deep(.el-menu--collapse) {
  width: 64px;
}

:deep(.el-menu--collapse .el-sub-menu__title span) {
  display: none;
}

:deep(.el-menu--collapse .el-menu-item span) {
  display: none;
}

:deep(.el-menu--collapse .menu-icon) {
  margin-right: 0;
}
</style>
