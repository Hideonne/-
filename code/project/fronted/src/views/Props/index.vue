<template>
  <div class="props-container">
    <h1>Vue3 组件 Props</h1>
    
    <!-- 1. Props 基础 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. Props 基础</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 defineProps 定义组件的 Props</p>
        <props-demo :message="message" :count="count"></props-demo>
        <el-input v-model="message" placeholder="请输入消息" class="mt-2"></el-input>
        <el-input v-model.number="count" type="number" placeholder="请输入数字" class="mt-2"></el-input>
      </div>
    </el-card>
    
    <!-- 2. Props 类型验证 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. Props 类型验证</span>
        </div>
      </template>
      <div class="card-content">
        <p>为 Props 指定类型和验证规则</p>
        <props-validation :name="userName" :age="userAge" :isActive="isActive"></props-validation>
        <el-input v-model="userName" placeholder="请输入姓名" class="mt-2"></el-input>
        <el-input v-model.number="userAge" type="number" placeholder="请输入年龄" class="mt-2"></el-input>
        <el-switch v-model="isActive" class="mt-2"></el-switch>
      </div>
    </el-card>
    
    <!-- 3. Props 默认值 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. Props 默认值</span>
        </div>
      </template>
      <div class="card-content">
        <p>为 Props 设置默认值</p>
        <props-default></props-default>
        <props-default :title="customTitle"></props-default>
        <el-input v-model="customTitle" placeholder="请输入标题" class="mt-2"></el-input>
      </div>
    </el-card>
    
    <!-- 4. Props 解构 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. Props 解构</span>
        </div>
      </template>
      <div class="card-content">
        <p>在组件中解构 Props</p>
        <props-destructuring :user="user"></props-destructuring>
        <el-input v-model="user.name" placeholder="请输入姓名" class="mt-2"></el-input>
        <el-input v-model.number="user.age" type="number" placeholder="请输入年龄" class="mt-2"></el-input>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// Props 示例
import { ref, reactive } from 'vue'
import PropsDemo from './PropsDemo.vue'
import PropsValidation from './PropsValidation.vue'
import PropsDefault from './PropsDefault.vue'
import PropsDestructuring from './PropsDestructuring.vue'

// 1. Props 基础示例数据
const message = ref('Hello Props!')
const count = ref(10)

// 2. Props 类型验证示例数据
const userName = ref('张三')
const userAge = ref(25)
const isActive = ref(true)

// 3. Props 默认值示例数据
const customTitle = ref('自定义标题')

// 4. Props 解构示例数据
const user = reactive({
  name: '李四',
  age: 30
})
</script>

<style scoped>
.props-container {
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

.el-input {
  width: 300px;
}
</style>