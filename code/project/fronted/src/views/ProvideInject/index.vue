<template>
  <div class="provide-inject-container">
    <h1>Vue3 依赖注入</h1>

    <!-- 1. 基本使用 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 基本使用</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 provide 和 inject 实现组件间通信</p>
        <parent-component></parent-component>
      </div>
    </el-card>

    <!-- 2. 响应式数据 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 响应式数据</span>
        </div>
      </template>
      <div class="card-content">
        <p>provide 响应式数据给子组件</p>
        <reactive-parent>
          <el-button @click="updateCount" class="mt-2">更新计数</el-button>
        </reactive-parent>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 依赖注入示例

import ParentComponent from './ParentComponent.vue'
import ReactiveParent from './ReactiveParent.vue'

// 更新计数的方法
const updateCount = () => {
  // 这个方法会被 ReactiveParent 组件通过事件调用
}
</script>

<style scoped>
.provide-inject-container {
  padding: 20px;
}

h1 {
  margin-bottom: 30px;
  font-size: 24px;
  color: #333;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  padding: 20px 0;
}

.mb-4 {
  margin-bottom: 20px;
}

.mt-2 {
  margin-top: 10px;
}
</style>
