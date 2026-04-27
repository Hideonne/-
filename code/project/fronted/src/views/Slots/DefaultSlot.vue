<template>
  <div class="default-slot">
    <h3>默认插槽示例</h3>
    <div class="slot-content">
      <!-- 默认插槽 -->
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
// 默认插槽示例
</script>

<style scoped>
.default-slot {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f9fafc;
}

h3 {
  margin-top: 0;
  color: #333;
}

.slot-content {
  padding: 20px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
  margin-top: 10px;
}
</style>