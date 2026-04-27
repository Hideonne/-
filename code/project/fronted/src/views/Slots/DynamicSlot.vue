<template>
  <div class="dynamic-slot">
    <h3>动态插槽名示例</h3>
    <div class="header">
      <!-- 动态插槽名 -->
      <slot name="header"></slot>
    </div>
    <div class="content">
      <slot name="content"></slot>
    </div>
    <div class="footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
// 动态插槽名示例
</script>

<style scoped>
.dynamic-slot {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fdf6ec;
}

h3 {
  margin-top: 0;
  color: #e6a23c;
}

.header,
.content,
.footer {
  padding: 10px;
  margin: 10px 0;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  background-color: #ffffff;
}
</style>