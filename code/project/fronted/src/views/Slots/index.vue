<template>
  <div class="slots-container">
    <h1>Vue3 插槽</h1>
    
    <!-- 1. 默认插槽 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 默认插槽</span>
        </div>
      </template>
      <div class="card-content">
        <p>默认插槽允许在组件中插入内容</p>
        <default-slot>
          <p>这是默认插槽的内容</p>
          <el-button type="primary">按钮</el-button>
        </default-slot>
      </div>
    </el-card>
    
    <!-- 2. 具名插槽 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 具名插槽</span>
        </div>
      </template>
      <div class="card-content">
        <p>具名插槽允许为不同位置插入内容</p>
        <named-slot>
          <template #header>
            <h3>自定义头部</h3>
          </template>
          <template #content>
            <p>这是内容区域</p>
          </template>
          <template #footer>
            <p>自定义底部</p>
          </template>
        </named-slot>
      </div>
    </el-card>
    
    <!-- 3. 作用域插槽 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 作用域插槽</span>
        </div>
      </template>
      <div class="card-content">
        <p>作用域插槽允许子组件向父组件传递数据</p>
        <scoped-slot>
          <template #default="slotProps">
            <p>子组件传递的数据：{{ slotProps.message }}</p>
            <p>计数：{{ slotProps.count }}</p>
          </template>
        </scoped-slot>
      </div>
    </el-card>
    
    <!-- 4. 动态插槽名 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 动态插槽名</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用动态插槽名</p>
        <dynamic-slot>
          <template #[slotName]>
            <p>动态插槽内容</p>
          </template>
        </dynamic-slot>
        <el-select v-model="slotName" class="mt-2">
          <el-option label="header" value="header"></el-option>
          <el-option label="content" value="content"></el-option>
          <el-option label="footer" value="footer"></el-option>
        </el-select>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 插槽示例
import { ref } from 'vue'
import DefaultSlot from './DefaultSlot.vue'
import NamedSlot from './NamedSlot.vue'
import ScopedSlot from './ScopedSlot.vue'
import DynamicSlot from './DynamicSlot.vue'

// 动态插槽名
const slotName = ref('header')
</script>

<style scoped>
.slots-container {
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

.el-select {
  width: 200px;
}
</style>