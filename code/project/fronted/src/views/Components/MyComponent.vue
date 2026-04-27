<template>
  <div class="my-component">
    <h3>这是一个自定义组件</h3>
    <p>组件内容：Hello Vue3 Components!</p>
  </div>
</template>

<script setup lang="ts">
// 简单的自定义组件
</script>

<style scoped>
.my-component {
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