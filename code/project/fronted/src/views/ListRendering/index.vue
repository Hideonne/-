<template>
  <div class="list-rendering-container">
    <h1>Vue3 列表渲染</h1>
    
    <!-- 1. 遍历数组 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 遍历数组</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-for 遍历数组</p>
        <ul class="list">
          <li v-for="item in items" :key="item.id" class="list-item">
            {{ item.name }} - {{ item.age }}岁
          </li>
        </ul>
      </div>
    </el-card>
    
    <!-- 2. 遍历对象 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 遍历对象</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-for 遍历对象</p>
        <ul class="list">
          <li v-for="(value, key, index) in user" :key="key" class="list-item">
            {{ index }}. {{ key }}: {{ value }}
          </li>
        </ul>
      </div>
    </el-card>
    
    <!-- 3. 遍历数字 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 遍历数字</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-for 遍历数字</p>
        <ul class="list">
          <li v-for="n in 5" :key="n" class="list-item">
            第 {{ n }} 项
          </li>
        </ul>
      </div>
    </el-card>
    
    <!-- 4. key 属性 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. key 属性</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 key 属性提高渲染性能</p>
        <p class="text-info">注意：key 应该是唯一的，最好使用 id 而不是索引</p>
        <ul class="list">
          <li v-for="item in items" :key="item.id" class="list-item">
            <el-input v-model="item.name" placeholder="请输入姓名" class="mr-2"></el-input>
            <el-input v-model.number="item.age" type="number" placeholder="请输入年龄"></el-input>
            <el-button @click="removeItem(item.id)" type="danger" class="ml-2">删除</el-button>
          </li>
        </ul>
        <el-button @click="addItem" type="primary" class="mt-2">添加项</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 列表渲染示例
import { ref, reactive } from 'vue'

// 1. 遍历数组示例
const items = ref([
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 },
  { id: 3, name: '王五', age: 35 }
])

// 2. 遍历对象示例
const user = reactive({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com'
})

// 3. 遍历数字示例 - 直接在模板中使用

// 4. key 属性示例
const addItem = () => {
  const newId = items.value.length + 1
  items.value.push({
    id: newId,
    name: `新用户${newId}`,
    age: 20
  })
}

const removeItem = (id: number) => {
  items.value = items.value.filter(item => item.id !== id)
}
</script>

<style scoped>
.list-rendering-container {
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

.ml-2 {
  margin-left: 10px;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.list-item {
  padding: 10px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  background-color: #f9fafc;
}

.text-info {
  color: #909399;
  font-size: 14px;
  margin: 10px 0;
}

.el-input {
  width: 150px;
}
</style>