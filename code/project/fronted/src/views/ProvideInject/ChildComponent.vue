<template>
  <div class="child-component">
    <h4>子组件</h4>
    <p>从父组件注入的数据：</p>
    <p>消息：{{ message }}</p>
    <p>计数：{{ count }}</p>
  </div>
</template>

<script setup lang="ts">
// 依赖注入接收示例
import { inject } from 'vue'

// 从父组件注入数据
const message = inject('message', '默认消息')
const count = inject('count', 0)
</script>

<style scoped>
.child-component {
  padding: 15px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
  margin-top: 10px;
}

h4 {
  margin-top: 0;
  color: #606266;
}

p {
  color: #606266;
  margin: 5px 0;
}
</style>