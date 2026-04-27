<template>
  <div class="computed-watch-container">
    <h1>Vue3 计算属性与监听器</h1>

    <!-- 1. 计算属性 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 计算属性 (computed)</span>
        </div>
      </template>
      <div class="card-content">
        <p>计算属性是基于它们的依赖进行缓存的</p>
        <el-input
          v-model="firstName"
          placeholder="请输入名"
          class="mb-2"
        ></el-input>
        <el-input
          v-model="lastName"
          placeholder="请输入姓"
          class="mb-2"
        ></el-input>
        <p>全名：{{ fullName }}</p>
        <p>计算属性会缓存，只有当依赖变化时才会重新计算</p>
      </div>
    </el-card>

    <!-- 2. 计算属性的 setter -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 计算属性的 setter</span>
        </div>
      </template>
      <div class="card-content">
        <p>计算属性可以有 setter</p>
        <el-input
          v-model="fullName2"
          placeholder="请输入全名"
          class="mb-2"
        ></el-input>
        <p>名：{{ firstName2 }}</p>
        <p>姓：{{ lastName2 }}</p>
      </div>
    </el-card>

    <!-- 3. 监听器 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 监听器 (watch)</span>
        </div>
      </template>
      <div class="card-content">
        <p>监听器用于监听数据变化并执行副作用</p>
        <el-input
          v-model="message"
          placeholder="请输入消息"
          class="mb-2"
        ></el-input>
        <p>消息长度：{{ message.length }}</p>
        <p class="text-blue">监听到的变化：{{ watchMessage }}</p>
      </div>
    </el-card>

    <!-- 4. 深度监听 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 深度监听</span>
        </div>
      </template>
      <div class="card-content">
        <p>深度监听对象内部属性的变化</p>
        <el-input
          v-model="person.name"
          placeholder="请输入姓名"
          class="mb-2"
        ></el-input>
        <el-input
          v-model.number="person.age"
          type="number"
          placeholder="请输入年龄"
          class="mb-2"
        ></el-input>
        <p class="text-blue">监听到的对象变化：{{ watchPerson }}</p>
      </div>
    </el-card>

    <!-- 5. 立即执行 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>5. 立即执行监听器</span>
        </div>
      </template>
      <div class="card-content">
        <p>监听器可以设置 immediate: true 立即执行</p>
        <el-input
          v-model="immediateMessage"
          placeholder="请输入消息"
          class="mb-2"
        ></el-input>
        <p class="text-blue">立即监听到的变化：{{ watchImmediateMessage }}</p>
      </div>
    </el-card>

    <!-- 6. watchEffect -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>6. watchEffect</span>
        </div>
      </template>
      <div class="card-content">
        <p>watchEffect 会自动追踪依赖并立即执行</p>
        <el-input
          v-model="effectMessage"
          placeholder="请输入消息"
          class="mb-2"
        ></el-input>
        <p>消息长度：{{ effectMessageLength }}</p>
        <p class="text-blue">watchEffect 执行次数：{{ effectCount }}</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 计算属性与监听器示例
import { ref, computed, watch, watchEffect } from 'vue'

// 1. 计算属性示例
const firstName = ref('张')
const lastName = ref('三')

// 计算属性 - 自动缓存
const fullName = computed(() => {
  console.log('计算 fullName')
  return firstName.value + lastName.value
})

// 2. 计算属性的 setter
const firstName2 = ref('张')
const lastName2 = ref('三')

const fullName2 = computed({
  get: () => firstName2.value + lastName2.value,
  set: (value) => {
    const parts = value.split(' ')
    firstName2.value = parts[0] || ''
    lastName2.value = parts[1] || ''
  },
})

// 3. 监听器示例
const message = ref('')
const watchMessage = ref('')

watch(message, (newValue) => {
  watchMessage.value = `变为 "${newValue}"`
})

// 4. 深度监听示例
const person = ref({
  name: '张三',
  age: 25,
})
const watchPerson = ref('')

watch(
  person,
  (newValue) => {
    watchPerson.value = `姓名: ${newValue.name}, 年龄: ${newValue.age}`
  },
  {
    deep: true, // 深度监听
  }
)

// 5. 立即执行监听器
const immediateMessage = ref('初始消息')
const watchImmediateMessage = ref('')

watch(
  immediateMessage,
  (newValue) => {
    watchImmediateMessage.value = `消息: ${newValue}`
  },
  {
    immediate: true, // 立即执行
  }
)

// 6. watchEffect 示例
const effectMessage = ref('')
const effectMessageLength = ref(0)
const effectCount = ref(0)

watchEffect(() => {
  effectMessageLength.value = effectMessage.value.length
  effectCount.value++
  console.log('watchEffect 执行')
})
</script>

<style scoped>
.computed-watch-container {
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

.mb-2 {
  margin-bottom: 10px;
}

.text-blue {
  color: #409eff;
}

.el-input {
  width: 300px;
}
</style>
