<template>
  <div class="counter-component">
    <h3>计数器组件</h3>
    <p>当前计数：{{ count }}</p>
    <el-button @click="emit('increment')" class="mr-2">增加</el-button>
    <el-button @click="emit('decrement')">减少</el-button>
  </div>
</template>

<script setup lang="ts">
// 组件事件示例

// 定义组件 Props
const props = defineProps<{
  count: number
}>()

// 定义组件事件
const emit = defineEmits<{
  (e: 'increment'): void
  (e: 'decrement'): void
}>()
</script>

<style scoped>
.counter-component {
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
  margin-bottom: 10px;
}

.mr-2 {
  margin-right: 10px;
}
</style>