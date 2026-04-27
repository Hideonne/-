<template>
  <div class="reactive-base-container">
    <h1>Vue3 响应式基础</h1>

    <!-- 1. ref -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. ref() - 用于基本类型</span>
        </div>
      </template>
      <div class="card-content">
        <p>ref() 用于创建响应式的基本类型值</p>
        <p>计数: {{ count }}</p>
        <el-button @click="count++" class="mr-2">增加</el-button>
        <el-button @click="count--">减少</el-button>
        <p class="mt-2">注意：在模板中使用 ref 时，会自动解包，不需要 .value</p>
      </div>
    </el-card>

    <!-- 2. reactive -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. reactive() - 用于对象</span>
        </div>
      </template>
      <div class="card-content">
        <p>reactive() 用于创建响应式的对象</p>
        <p>用户信息：{{ user.name }}，{{ user.age }}岁</p>
        <el-input
          v-model="user.name"
          placeholder="请输入姓名"
          class="mt-2"
        ></el-input>
        <el-input
          v-model.number="user.age"
          type="number"
          placeholder="请输入年龄"
          class="mt-2"
        ></el-input>
        <p class="mt-2">注意：reactive() 只能用于对象，不能用于基本类型</p>
      </div>
    </el-card>

    <!-- 3. readonly -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. readonly() - 只读代理</span>
        </div>
      </template>
      <div class="card-content">
        <p>readonly() 创建一个只读的响应式对象</p>
        <p>只读用户信息：{{ readonlyUser.name }}，{{ readonlyUser.age }}岁</p>
        <el-button @click="tryModify" class="mt-2"
          >尝试修改（会失败）</el-button
        >
        <p class="mt-2 text-red">注意：readonly() 创建的对象不能被修改</p>
      </div>
    </el-card>

    <!-- 4. isRef -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. isRef() - 检查是否为 ref</span>
        </div>
      </template>
      <div class="card-content">
        <p>isRef(count): {{ isRef(count) }}</p>
        <p>isRef(user): {{ isRef(user) }}</p>
      </div>
    </el-card>

    <!-- 5. toRef -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>5. toRef() - 创建单个属性的 ref</span>
        </div>
      </template>
      <div class="card-content">
        <p>toRef() 从响应式对象中创建单个属性的 ref</p>
        <p>用户姓名：{{ userName }}</p>
        <el-input
          v-model="userName"
          placeholder="请输入姓名"
          class="mt-2"
        ></el-input>
        <p class="mt-2">原始用户对象：{{ user.name }}</p>
      </div>
    </el-card>

    <!-- 6. toRefs -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>6. toRefs() - 将对象所有属性转为 ref</span>
        </div>
      </template>
      <div class="card-content">
        <p>toRefs() 将响应式对象的所有属性转为 ref</p>
        <p>用户信息：{{ userRefs.name }}，{{ userRefs.age }}岁</p>
        <el-input
          v-model="userRefs.name"
          placeholder="请输入姓名"
          class="mt-2"
        ></el-input>
        <el-input
          v-model.number="userRefs.age"
          type="number"
          placeholder="请输入年龄"
          class="mt-2"
        ></el-input>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 响应式基础示例

// 1. ref() 示例
import { ref, reactive, readonly, isRef, toRef, toRefs } from 'vue'

// 创建基本类型的响应式值
const count = ref(0)

// 2. reactive() 示例
const user = reactive({
  name: '张三',
  age: 25,
})

// 3. readonly() 示例
const readonlyUser = readonly(user)

// 尝试修改只读对象
const tryModify = () => {
  try {
    // 这行代码会失败，因为 readonlyUser 是只读的
    // readonlyUser.name = '李四'
    // 直接提示，不尝试修改
    alert('无法修改只读对象！')
  } catch (error) {
    console.error('无法修改只读对象:', error)
    alert('无法修改只读对象！')
  }
}

// 4. isRef() 示例 - 已在模板中使用

// 5. toRef() 示例
const userName = toRef(user, 'name')

// 6. toRefs() 示例
const userRefs = toRefs(user)
</script>

<style scoped>
.reactive-base-container {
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

.mr-2 {
  margin-right: 10px;
}

.mt-2 {
  margin-top: 10px;
}

.text-red {
  color: #f56c6c;
}

.el-input {
  width: 300px;
}
</style>
