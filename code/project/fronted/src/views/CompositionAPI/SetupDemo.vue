<template>
  <div class="setup-demo">
    <h3>Setup 函数示例</h3>
    <p>计数：{{ count }}</p>
    <p>双倍计数：{{ doubleCount }}</p>
    <el-button @click="increment" class="mr-2">增加</el-button>
    <el-button @click="decrement">减少</el-button>
  </div>
</template>

<script setup lang="ts">
// Setup 函数示例
import { ref, computed } from 'vue'

// 创建响应式数据
const count = ref(0)

// 创建计算属性
const doubleCount = computed(() => count.value * 2)

// 定义方法
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}
</script>

<style scoped>
.setup-demo {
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

.mr-2 {
  margin-right: 10px;
}
</style>