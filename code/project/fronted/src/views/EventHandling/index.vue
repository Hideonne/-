<template>
  <div class="event-handling-container">
    <h1>Vue3 事件处理</h1>
    
    <!-- 1. 基本事件 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 基本事件</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-on 或 @ 绑定事件</p>
        <el-button @click="counter++" class="mr-2">增加计数</el-button>
        <el-button @click="resetCounter">重置计数</el-button>
        <p class="mt-2">计数：{{ counter }}</p>
      </div>
    </el-card>
    
    <!-- 2. 事件修饰符 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 事件修饰符</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用事件修饰符</p>
        <div class="demo-box" @click="handleDivClick">
          <el-button @click.stop="handleButtonClick">点击按钮（阻止冒泡）</el-button>
        </div>
        <p class="mt-2">点击日志：{{ clickLog }}</p>
      </div>
    </el-card>
    
    <!-- 3. 按键修饰符 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 按键修饰符</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用按键修饰符</p>
        <el-input v-model="inputValue" @keyup.enter="handleEnter" placeholder="按 Enter 键提交"></el-input>
        <p class="mt-2">输入内容：{{ inputValue }}</p>
        <p class="mt-2">提交的内容：{{ submittedValue }}</p>
      </div>
    </el-card>
    
    <!-- 4. 鼠标修饰符 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 鼠标修饰符</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用鼠标修饰符</p>
        <div class="demo-box" @click.left="handleLeftClick" @click.right="handleRightClick">
          点击我（左键或右键）
        </div>
        <p class="mt-2">点击类型：{{ mouseClickType }}</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 事件处理示例
import { ref } from 'vue'

// 1. 基本事件示例
const counter = ref(0)

const resetCounter = () => {
  counter.value = 0
}

// 2. 事件修饰符示例
const clickLog = ref('')

const handleDivClick = () => {
  clickLog.value = '点击了 div'
}

const handleButtonClick = () => {
  clickLog.value = '点击了按钮（阻止冒泡）'
}

// 3. 按键修饰符示例
const inputValue = ref('')
const submittedValue = ref('')

const handleEnter = () => {
  submittedValue.value = inputValue.value
}

// 4. 鼠标修饰符示例
const mouseClickType = ref('')

const handleLeftClick = () => {
  mouseClickType.value = '左键点击'
}

const handleRightClick = (event: MouseEvent) => {
  event.preventDefault() // 阻止右键菜单
  mouseClickType.value = '右键点击'
}
</script>

<style scoped>
.event-handling-container {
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

.mr-2 {
  margin-right: 10px;
}

.demo-box {
  padding: 30px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f9fafc;
  text-align: center;
  margin-bottom: 10px;
}

.el-input {
  width: 300px;
}
</style>