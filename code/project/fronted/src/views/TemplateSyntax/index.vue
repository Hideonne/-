<template>
  <div class="template-syntax-container">
    <h1>Vue3 模板语法</h1>

    <!-- 1. 文本插值 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 文本插值</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用双大括号 {{}} 进行文本插值</p>
        <p>示例：{{ message }}</p>
        <el-input
          v-model="message"
          placeholder="请输入内容"
          class="mt-2"
        ></el-input>
      </div>
    </el-card>

    <!-- 2. 原始 HTML -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 原始 HTML</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-html 指令渲染原始 HTML</p>
        <div v-html="rawHtml"></div>
      </div>
    </el-card>

    <!-- 3. 属性绑定 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 属性绑定</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-bind 指令绑定 HTML 属性</p>
        <el-button
          :disabled="isDisabled"
          :class="{ 'custom-button': isButtonCustom }"
        >
          禁用按钮
        </el-button>
        <el-switch v-model="isDisabled" class="mt-2"></el-switch>
        <el-switch v-model="isButtonCustom" class="mt-2"></el-switch>
      </div>
    </el-card>

    <!-- 4. 表达式 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 表达式</span>
        </div>
      </template>
      <div class="card-content">
        <p>在双大括号中可以使用 JavaScript 表达式</p>
        <p>计算结果：{{ number + 1 }}</p>
        <p>三元表达式：{{ isTrue ? '为真' : '为假' }}</p>
        <p>字符串操作：{{ message.toUpperCase() }}</p>
      </div>
    </el-card>

    <!-- 5. 指令 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>5. 指令</span>
        </div>
      </template>
      <div class="card-content">
        <p>指令是带有 v- 前缀的特殊 attribute</p>
        <p v-if="showMessage">这是一个条件渲染的消息</p>
        <el-button @click="showMessage = !showMessage" class="mt-2">
          {{ showMessage ? '隐藏消息' : '显示消息' }}
        </el-button>
      </div>
    </el-card>

    <!-- 6. 缩写 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>6. 指令缩写</span>
        </div>
      </template>
      <div class="card-content">
        <p>v-bind 缩写：<a :href="url">Vue 官网</a></p>
        <p>v-on 缩写：<el-button @click="handleClick">点击我</el-button></p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 模板语法示例

// 1. 文本插值示例
const message = ref('Hello Vue3!')

// 2. 原始 HTML 示例
const rawHtml = ref('<span style="color: red;">这是红色的文本</span>')

// 3. 属性绑定示例
const isDisabled = ref(true)
const isButtonCustom = ref(false)

// 4. 表达式示例
const number = ref(10)
const isTrue = ref(true)

// 5. 指令示例
const showMessage = ref(true)

// 6. 缩写示例
const url = ref('https://vuejs.org/')

// 点击事件处理函数
const handleClick = () => {
  alert('你点击了按钮！')
}

// 导入 ref
import { ref } from 'vue'
</script>

<style scoped>
.template-syntax-container {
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

.custom-button {
  background-color: #409eff;
  color: white;
  border: none;
}

.el-input {
  width: 300px;
}
</style>
