<template>
  <div class="counter-component">
    <h3>计数器组件</h3>
    <p>当前计数：{{ count }}</p>
    <el-button @click="increment" class="mr-2">增加</el-button>
    <el-button @click="reset">重置</el-button>
  </div>
</template>

<script setup lang="ts">
// 计数器组件
import { ref } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}

const reset = () => {
  count.value = 0
}

// 暴露方法给父组件
defineExpose({
  increment,
  reset,
  count
})
</script>

<style scoped>
.counter-component {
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
  margin-bottom: 10px;
}

.mr-2 {
  margin-right: 10px;
}
</style>