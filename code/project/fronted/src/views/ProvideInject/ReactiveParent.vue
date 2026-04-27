<template>
  <div class="reactive-parent">
    <h3>响应式依赖注入</h3>
    <p>父组件提供响应式数据给子组件</p>
    <p>当前计数：{{ count }}</p>
    <el-button @click="count++" class="mb-2">增加计数</el-button>
    <reactive-child></reactive-child>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
// 响应式依赖注入示例
import { ref, provide } from 'vue'
import ReactiveChild from './ReactiveChild.vue'

// 创建响应式数据
const count = ref(0)

// 提供响应式数据给子组件
provide('count', count)
</script>

<style scoped>
.reactive-parent {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f0f9eb;
}

h3 {
  margin-top: 0;
  color: #67c23a;
}

p {
  color: #606266;
}

.mb-2 {
  margin-bottom: 10px;
}
</style>