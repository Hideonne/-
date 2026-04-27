<template>
  <div class="template-refs-container">
    <h1>Vue3 模板引用</h1>

    <!-- 1. 基本使用 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 基本使用</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 ref 获取 DOM 元素</p>
        <el-input ref="inputRef" placeholder="请输入内容"></el-input>
        <el-button @click="focusInput" class="mt-2">聚焦输入框</el-button>
      </div>
    </el-card>

    <!-- 2. 组件引用 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 组件引用</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 ref 获取组件实例</p>
        <counter-component ref="counterRef"></counter-component>
        <el-button @click="incrementCounter" class="mt-2">增加计数</el-button>
        <el-button @click="resetCounter" class="mt-2">重置计数</el-button>
      </div>
    </el-card>

    <!-- 3. 动态 ref -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 动态 ref</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用动态 ref 处理列表</p>
        <div v-for="(item, index) in items" :key="item.id" class="list-item">
          <el-input
            :ref="(el: HTMLInputElement | null) => setInputRef(el, index)"
            :placeholder="`输入项 ${index + 1}`"
          ></el-input>
        </div>
        <el-button @click="focusFirstInput" class="mt-2"
          >聚焦第一个输入框</el-button
        >
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 模板引用示例
import { ref } from 'vue'
import CounterComponent from './CounterComponent.vue'

// 1. 基本使用示例
const inputRef = ref<HTMLInputElement | null>(null)

const focusInput = () => {
  inputRef.value?.focus()
}

// 2. 组件引用示例
const counterRef = ref<any>(null)

const incrementCounter = () => {
  counterRef.value?.increment()
}

const resetCounter = () => {
  counterRef.value?.reset()
}

// 3. 动态 ref 示例
const items = ref([{ id: 1 }, { id: 2 }, { id: 3 }])

const inputRefs = ref<HTMLInputElement[]>([])

const setInputRef = (el: HTMLInputElement | null, index: number) => {
  if (el) {
    inputRefs.value[index] = el
  }
}

const focusFirstInput = () => {
  inputRefs.value[0]?.focus()
}
</script>

<style scoped>
.template-refs-container {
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

.list-item {
  margin-bottom: 10px;
}

.el-input {
  width: 300px;
}
</style>
