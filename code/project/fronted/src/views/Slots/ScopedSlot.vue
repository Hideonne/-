<template>
  <div class="scoped-slot">
    <h3>作用域插槽示例</h3>
    <div class="slot-content">
      <!-- 作用域插槽，向父组件传递数据 -->
      <slot :message="message" :count="count"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
// 作用域插槽示例
import { ref } from 'vue'

// 向父组件传递的数据
const message = ref('Hello from child component!')
const count = ref(42)
</script>

<style scoped>
.scoped-slot {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #ecf5ff;
}

h3 {
  margin-top: 0;
  color: #409eff;
}

.slot-content {
  padding: 20px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
  margin-top: 10px;
}
</style>