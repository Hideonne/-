<template>
  <div class="lifecycle-demo">
    <h3>生命周期钩子示例</h3>
    <p>生命周期状态：{{ lifecycleStatus }}</p>
    <el-button @click="updateData" class="mt-2">更新数据</el-button>
  </div>
</template>

<script setup lang="ts">
// 生命周期钩子示例
import { ref, onMounted, onUpdated, onUnmounted } from 'vue'

// 生命周期状态
const lifecycleStatus = ref('')
const data = ref(0)

// 组件挂载后
onMounted(() => {
  lifecycleStatus.value = '组件已挂载'
  console.log('组件已挂载')
})

// 组件更新后
onUpdated(() => {
  lifecycleStatus.value = '组件已更新'
  console.log('组件已更新')
  // 3秒后重置状态
  setTimeout(() => {
    lifecycleStatus.value = '就绪'
  }, 3000)
})

// 组件卸载前
onUnmounted(() => {
  console.log('组件即将卸载')
})

// 更新数据
const updateData = () => {
  data.value++
}
</script>

<style scoped>
.lifecycle-demo {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f0f9eb;
}

h3 {
  margin-top: 0;
  color: #67c23a;
}

p {
  color: #606266;
}

.mt-2 {
  margin-top: 10px;
}
</style>