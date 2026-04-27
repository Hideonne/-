<template>
  <div class="button-component">
    <h3>基本事件示例</h3>
    <el-button @click="emit('click')">点击我</el-button>
  </div>
</template>

<script setup lang="ts">
// 基本事件示例

// 定义组件事件
const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>

<style scoped>
.button-component {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f9fafc;
}

h3 {
  margin-top: 0;
  color: #333;
}
</style>