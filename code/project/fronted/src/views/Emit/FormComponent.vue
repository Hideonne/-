<template>
  <div class="form-component">
    <h3>事件验证示例</h3>
    <el-form @submit.prevent="handleSubmit">
      <el-form-item label="姓名">
        <el-input v-model="form.name" placeholder="请输入姓名"></el-input>
      </el-form-item>
      <el-form-item label="邮箱">
        <el-input v-model="form.email" type="email" placeholder="请输入邮箱"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" native-type="submit">提交</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
// 事件验证示例
import { reactive } from 'vue'

// 表单数据
const form = reactive({
  name: '',
  email: ''
})

// 定义组件事件，使用 TypeScript 类型验证
const emit = defineEmits<{
  (e: 'submit', data: { name: string; email: string }): void
}>()

// 处理表单提交
const handleSubmit = () => {
  emit('submit', form)
}
</script>

<style scoped>
.form-component {
  padding: 20px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #ecf5ff;
}

h3 {
  margin-top: 0;
  color: #409eff;
  margin-bottom: 20px;
}

.el-input {
  width: 300px;
}
</style>