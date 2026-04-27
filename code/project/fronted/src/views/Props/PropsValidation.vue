<template>
  <div class="props-validation">
    <h3>Props 类型验证示例</h3>
    <p>姓名：{{ name }}</p>
    <p>年龄：{{ age }}</p>
    <p>是否激活：{{ isActive ? '是' : '否' }}</p>
  </div>
</template>

<script setup lang="ts">
// Props 类型验证示例

// 使用 TypeScript 类型定义 Props
const props = defineProps<{
  name: string
  age: number
  isActive: boolean
}>()
</script>

<style scoped>
.props-validation {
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