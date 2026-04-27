<template>
  <div class="named-slot">
    <h3>具名插槽示例</h3>
    <div class="header">
      <!-- 具名插槽：header -->
      <slot name="header">
        <p>默认头部</p>
      </slot>
    </div>
    <div class="content">
      <!-- 具名插槽：content -->
      <slot name="content">
        <p>默认内容</p>
      </slot>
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
// 具名插槽示例
</script>

<style scoped>
.named-slot {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f0f9eb;
}

h3 {
  margin-top: 0;
  color: #67c23a;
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