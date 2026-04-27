<template>
  <div class="custom-hook-demo">
    <h3>自定义 Hook 示例</h3>
    <p>计数：{{ count }}</p>
    <el-button @click="increment" class="mr-2">增加</el-button>
    <el-button @click="decrement">减少</el-button>
  </div>
</template>

<script setup lang="ts">
// 自定义 Hook 示例
import { useCounter } from './useCounter'

// 使用自定义 Hook
const { count, increment, decrement } = useCounter(0)
</script>

<style scoped>
.custom-hook-demo {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #ecf5ff;
}

h3 {
  margin-top: 0;
  color: #409eff;
}

p {
  color: #606266;
}

.mr-2 {
  margin-right: 10px;
}
</style>