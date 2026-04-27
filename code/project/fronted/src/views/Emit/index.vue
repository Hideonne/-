<template>
  <div class="emit-container">
    <h1>Vue3 组件事件</h1>
    
    <!-- 1. 基本事件 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 基本事件</span>
        </div>
      </template>
      <div class="card-content">
        <p>组件向父组件发送事件</p>
        <button-component @click="handleClick"></button-component>
        <p class="mt-2 text-blue">点击次数：{{ clickCount }}</p>
      </div>
    </el-card>
    
    <!-- 2. 带参数的事件 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 带参数的事件</span>
        </div>
      </template>
      <div class="card-content">
        <p>组件发送带参数的事件</p>
        <input-component @input-change="handleInputChange"></input-component>
        <p class="mt-2 text-blue">输入内容：{{ inputValue }}</p>
      </div>
    </el-card>
    
    <!-- 3. 事件验证 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 事件验证</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 TypeScript 验证事件参数</p>
        <form-component @submit="handleSubmit"></form-component>
        <p class="mt-2 text-blue">提交的数据：{{ submitData }}</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 组件事件示例
import { ref } from 'vue'
import ButtonComponent from './ButtonComponent.vue'
import InputComponent from './InputComponent.vue'
import FormComponent from './FormComponent.vue'

// 1. 基本事件示例
const clickCount = ref(0)

const handleClick = () => {
  clickCount.value++
}

// 2. 带参数的事件示例
const inputValue = ref('')

const handleInputChange = (value: string) => {
  inputValue.value = value
}

// 3. 事件验证示例
const submitData = ref({})

const handleSubmit = (data: { name: string; email: string }) => {
  submitData.value = data
}
</script>

<style scoped>
.emit-container {
  padding: 20px;
}

h1 {
  margin-bottom: 30px;
  font-size: 24px;
  color: #333;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  padding: 20px 0;
}

.mb-4 {
  margin-bottom: 20px;
}

.mt-2 {
  margin-top: 10px;
}

.text-blue {
  color: #409EFF;
}
</style>