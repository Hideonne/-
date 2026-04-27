<template>
  <div class="conditional-rendering-container">
    <h1>Vue3 条件渲染</h1>
    
    <!-- 1. v-if -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. v-if</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-if 条件渲染元素</p>
        <div v-if="seen" class="demo-box">
          现在你看到我了
        </div>
        <el-switch v-model="seen" class="mt-2">显示/隐藏</el-switch>
      </div>
    </el-card>
    
    <!-- 2. v-else-if & v-else -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. v-else-if & v-else</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-else-if 和 v-else 进行多条件渲染</p>
        <div class="demo-box" v-if="type === 'A'">
          类型 A
        </div>
        <div class="demo-box" v-else-if="type === 'B'">
          类型 B
        </div>
        <div class="demo-box" v-else-if="type === 'C'">
          类型 C
        </div>
        <div class="demo-box" v-else>
          其他类型
        </div>
        <el-select v-model="type" class="mt-2">
          <el-option label="类型 A" value="A"></el-option>
          <el-option label="类型 B" value="B"></el-option>
          <el-option label="类型 C" value="C"></el-option>
          <el-option label="其他" value="other"></el-option>
        </el-select>
      </div>
    </el-card>
    
    <!-- 3. v-show -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. v-show</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-show 条件显示元素</p>
        <div v-show="isVisible" class="demo-box">
          我是通过 v-show 显示的
        </div>
        <el-switch v-model="isVisible" class="mt-2">显示/隐藏</el-switch>
        <p class="mt-2 text-info">注意：v-show 只是切换元素的 display CSS 属性，元素始终存在于 DOM 中</p>
      </div>
    </el-card>
    
    <!-- 4. v-if vs v-show -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. v-if vs v-show</span>
        </div>
      </template>
      <div class="card-content">
        <p>v-if vs v-show 对比</p>
        <div class="comparison">
          <div class="item">
            <h4>v-if</h4>
            <ul>
              <li>真正的条件渲染</li>
              <li>条件为假时元素从 DOM 中移除</li>
              <li>有更高的切换开销</li>
              <li>适合不经常切换的场景</li>
            </ul>
          </div>
          <div class="item">
            <h4>v-show</h4>
            <ul>
              <li>只是切换 display 属性</li>
              <li>元素始终存在于 DOM 中</li>
              <li>有更低的初始渲染开销</li>
              <li>适合频繁切换的场景</li>
            </ul>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 条件渲染示例
import { ref } from 'vue'

// 1. v-if 示例
const seen = ref(true)

// 2. v-else-if & v-else 示例
const type = ref('A')

// 3. v-show 示例
const isVisible = ref(true)
</script>

<style scoped>
.conditional-rendering-container {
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
  background-color: #409EFF;
  color: white;
  margin-bottom: 10px;
}

.comparison {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}

.item {
  flex: 1;
  padding: 15px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #f9fafc;
}

.item h4 {
  margin-top: 0;
  color: #333;
}

.item ul {
  padding-left: 20px;
  margin-bottom: 0;
}

.item li {
  margin-bottom: 5px;
  color: #606266;
}

.text-info {
  color: #909399;
  font-size: 14px;
}

.el-select {
  width: 200px;
}
</style>