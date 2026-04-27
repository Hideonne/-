<template>
  <div class="slot-component">
    <div class="header">
      <!-- 具名插槽：header -->
      <slot name="header">
        <h3>默认头部</h3>
      </slot>
    </div>
    <div class="content">
      <!-- 默认插槽 -->
      <slot></slot>
    </div>
    <div class="footer">
      <!-- 具名插槽：footer -->
      <slot name="footer">
        <p>默认底部</p>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
// 组件插槽示例
</script>

<style scoped>
.slot-component {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fafafa;
}

.header {
  padding-bottom: 10px;
  border-bottom: 1px solid #e4e7ed;
  margin-bottom: 10px;
}

.content {
  padding: 10px 0;
}

.footer {
  padding-top: 10px;
  border-top: 1px solid #e4e7ed;
  margin-top: 10px;
}

h3 {
  margin-top: 0;
  color: #333;
}

p {
  color: #606266;
}
</style>