<template>
  <div class="reactive-child">
    <h4>子组件</h4>
    <p>从父组件注入的响应式数据：</p>
    <p>计数：{{ count }}</p>
    <p>计数的平方：{{ countSquared }}</p>
  </div>
</template>

<script setup lang="ts">
// 响应式依赖注入接收示例
import { inject, computed, ref } from 'vue'

// 从父组件注入响应式数据
const count = inject('count', ref(0))

// 基于注入的数据创建计算属性
const countSquared = computed(() => count.value * count.value)
</script>

<style scoped>
.reactive-child {
  padding: 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
  margin-top: 10px;
}

h4 {
  margin-top: 0;
  color: #606266;
}

p {
  color: #606266;
  margin: 5px 0;
}
</style>
