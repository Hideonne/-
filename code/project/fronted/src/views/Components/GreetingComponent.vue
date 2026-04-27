<template>
  <div class="greeting-component">
    <h3>问候组件</h3>
    <p>你好，{{ name }}！你今年 {{ age }} 岁了。</p>
  </div>
</template>

<script setup lang="ts">
// 组件 Props 示例

// 定义组件 Props
const props = defineProps<{
  name: string
  age: number
}>()
</script>

<style scoped>
.greeting-component {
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
</style>