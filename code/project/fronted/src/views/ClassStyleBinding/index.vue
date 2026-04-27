<template>
  <div class="class-style-binding-container">
    <h1>Vue3 类与样式绑定</h1>
    
    <!-- 1. 绑定 HTML class -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 绑定 HTML class</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用对象语法绑定 class</p>
        <div :class="{ active: isActive, 'text-danger': hasError }" class="demo-box">
          动态 class 示例
        </div>
        <el-switch v-model="isActive" class="mt-2">激活状态</el-switch>
        <el-switch v-model="hasError" class="mt-2">错误状态</el-switch>
      </div>
    </el-card>
    
    <!-- 2. 数组语法 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 数组语法</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用数组语法绑定多个 class</p>
        <div :class="[activeClass, errorClass]" class="demo-box">
          数组语法示例
        </div>
        <el-input v-model="activeClass" placeholder="请输入激活类名" class="mt-2"></el-input>
        <el-input v-model="errorClass" placeholder="请输入错误类名" class="mt-2"></el-input>
      </div>
    </el-card>
    
    <!-- 3. 绑定内联样式 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 绑定内联样式</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用对象语法绑定内联样式</p>
        <div :style="styleObject" class="demo-box">
          内联样式示例
        </div>
        <el-slider v-model="styleObject.fontSize" min="12" max="30" class="mt-2">字体大小</el-slider>
        <el-color-picker v-model="styleObject.color" class="mt-2">文字颜色</el-color-picker>
      </div>
    </el-card>
    
    <!-- 4. 数组语法样式 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 数组语法样式</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用数组语法绑定多个样式对象</p>
        <div :style="[baseStyles, overridingStyles]" class="demo-box">
          数组语法样式示例
        </div>
        <el-slider v-model="baseStyles.fontSize" min="12" max="30" class="mt-2">基础字体大小</el-slider>
        <el-color-picker v-model="overridingStyles.color" class="mt-2">覆盖文字颜色</el-color-picker>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 类与样式绑定示例
import { ref, reactive } from 'vue'

// 1. 对象语法示例
const isActive = ref(true)
const hasError = ref(false)

// 2. 数组语法示例
const activeClass = ref('active')
const errorClass = ref('text-danger')

// 3. 内联样式示例
const styleObject = reactive({
  color: 'red',
  fontSize: '18px'
})

// 4. 数组语法样式示例
const baseStyles = reactive({
  fontSize: '16px',
  padding: '10px'
})

const overridingStyles = reactive({
  color: 'blue',
  fontWeight: 'bold'
})
</script>

<style scoped>
.class-style-binding-container {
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

.demo-box {
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 10px;
  transition: all 0.3s ease;
}

/* 静态样式类 */
.active {
  background-color: #409EFF;
  color: white;
}

.text-danger {
  border: 2px solid #F56C6C;
}

.el-input {
  width: 300px;
}
</style>