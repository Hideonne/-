<template>
  <div class="props-demo">
    <h3>Props 基础示例</h3>
    <p>消息：{{ message }}</p>
    <p>计数：{{ count }}</p>
  </div>
</template>

<script setup lang="ts">
// Props 基础示例

// 使用 defineProps 定义组件的 Props
const props = defineProps<{
  message: string
  count: number
}>()
</script>

<style scoped>
.props-demo {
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