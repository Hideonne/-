<template>
  <div class="props-default">
    <h3>Props 默认值示例</h3>
    <p>标题：{{ title }}</p>
    <p>描述：{{ description }}</p>
    <p>数量：{{ count }}</p>
  </div>
</template>

<script setup lang="ts">
// Props 默认值示例

// 使用 withDefaults 为 Props 设置默认值
const props = withDefaults(defineProps<{
  title?: string
  description?: string
  count?: number
}>(), {
  title: '默认标题',
  description: '这是默认描述',
  count: 0
})
</script>

<style scoped>
.props-default {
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
</style>