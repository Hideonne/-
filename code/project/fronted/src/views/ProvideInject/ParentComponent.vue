<template>
  <div class="parent-component">
    <h3>父组件</h3>
    <p>父组件提供数据给子组件</p>
    <child-component></child-component>
  </div>
</template>

<script setup lang="ts">
// 依赖注入基本示例
import { provide } from 'vue'
import ChildComponent from './ChildComponent.vue'

// 提供数据给子组件
provide('message', 'Hello from parent!')
provide('count', 42)
</script>

<style scoped>
.parent-component {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f9fafc;
}

h3 {
  margin-top: 0;
  color: #333;
}

p {
  color: #606266;
}
</style>