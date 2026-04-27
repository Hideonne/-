<template>
  <div class="composition-api-container">
    <h1>Vue3 Composition API</h1>

    <!-- 1. Setup 函数 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. Setup 函数</span>
        </div>
      </template>
      <div class="card-content">
        <p>Setup 函数是 Composition API 的入口点</p>
        <setup-demo></setup-demo>
      </div>
    </el-card>

    <!-- 2. 生命周期钩子 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 生命周期钩子</span>
        </div>
      </template>
      <div class="card-content">
        <p>Composition API 中的生命周期钩子</p>
        <lifecycle-demo></lifecycle-demo>
      </div>
    </el-card>

    <!-- 3. 自定义 Hook -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 自定义 Hook</span>
        </div>
      </template>
      <div class="card-content">
        <p>创建和使用自定义 Hook</p>
        <custom-hook-demo></custom-hook-demo>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// Composition API 示例
import SetupDemo from './SetupDemo.vue'
import LifecycleDemo from './LifecycleDemo.vue'
import CustomHookDemo from './CustomHookDemo.vue'
</script>

<style scoped>
.composition-api-container {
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
</style>
