<template>
  <div class="layout">
    <div class="layout-sidebar" :class="{ collapsed: menuCollapsed }">
      <Menu @collapse-change="handleCollapseChange" />
    </div>
    <div class="layout-main" :class="{ 'sidebar-collapsed': menuCollapsed }">
      <div class="layout-header">
        <h1>Vue 3 + Element Plus App</h1>
      </div>
      <div class="layout-content">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Menu from './Menu/index.vue'

const menuCollapsed = ref(false)

const handleCollapseChange = (collapsed: boolean) => {
  menuCollapsed.value = collapsed
}
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.layout-sidebar {
  width: 200px;
  background-color: #545c64;
  flex-shrink: 0;
  transition: width 0.3s;
}

.layout-sidebar.collapsed {
  width: 64px;
}

.layout-main {
  width: 0;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: margin-left 0.3s;
}

.layout-header {
  height: 60px;
  background-color: #ffffff;
  border-bottom: 1px solid #eaeaea;
  display: flex;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.layout-header h1 {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.layout-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f5f7fa;
}
</style>
