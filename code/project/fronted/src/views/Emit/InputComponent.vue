<template>
  <div class="input-component">
    <h3>带参数的事件示例</h3>
    <el-input v-model="input" @input="handleInput" placeholder="请输入内容"></el-input>
  </div>
</template>

<script setup lang="ts">
// 带参数的事件示例
import { ref } from 'vue'

// 输入值
const input = ref('')

// 定义组件事件
const emit = defineEmits<{
  (e: 'input-change', value: string): void
}>()

// 处理输入事件
const handleInput = () => {
  emit('input-change', input.value)
}
</script>

<style scoped>
.input-component {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f0f9eb;
}

h3 {
  margin-top: 0;
  color: #67c23a;
}

.el-input {
  width: 300px;
}
</style>