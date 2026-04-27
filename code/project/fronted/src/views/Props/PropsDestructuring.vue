<template>
  <div class="props-destructuring">
    <h3>Props 解构示例</h3>
    <p>姓名：{{ user.name }}</p>
    <p>年龄：{{ user.age }}</p>
  </div>
</template>

<script setup lang="ts">
// Props 解构示例

// 解构 Props
const { user } = defineProps<{
  user: {
    name: string
    age: number
  }
}>()
</script>

<style scoped>
.props-destructuring {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fdf6ec;
}

h3 {
  margin-top: 0;
  color: #e6a23c;
}

p {
  color: #606266;
}
</style>