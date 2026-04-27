<template>
  <div class="form-input-binding-container">
    <h1>Vue3 表单输入绑定</h1>
    
    <!-- 1. 文本输入 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 文本输入</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-model 绑定文本输入</p>
        <el-input v-model="message" placeholder="请输入消息"></el-input>
        <p class="mt-2">输入内容：{{ message }}</p>
      </div>
    </el-card>
    
    <!-- 2. 多行文本 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 多行文本</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-model 绑定多行文本</p>
        <el-input type="textarea" v-model="textarea" placeholder="请输入多行文本"></el-input>
        <p class="mt-2">文本内容：{{ textarea }}</p>
      </div>
    </el-card>
    
    <!-- 3. 复选框 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 复选框</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-model 绑定复选框</p>
        <el-checkbox v-model="checked">是否同意</el-checkbox>
        <p class="mt-2">状态：{{ checked ? '已同意' : '未同意' }}</p>
        
        <div class="mt-4">
          <p>多选框组</p>
          <el-checkbox-group v-model="checkedList">
            <el-checkbox label="选项1">选项1</el-checkbox>
            <el-checkbox label="选项2">选项2</el-checkbox>
            <el-checkbox label="选项3">选项3</el-checkbox>
          </el-checkbox-group>
          <p class="mt-2">选中的选项：{{ checkedList }}</p>
        </div>
      </div>
    </el-card>
    
    <!-- 4. 单选按钮 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 单选按钮</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-model 绑定单选按钮</p>
        <el-radio-group v-model="radioValue">
          <el-radio label="男">男</el-radio>
          <el-radio label="女">女</el-radio>
        </el-radio-group>
        <p class="mt-2">选择：{{ radioValue }}</p>
      </div>
    </el-card>
    
    <!-- 5. 下拉选择 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>5. 下拉选择</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用 v-model 绑定下拉选择</p>
        <el-select v-model="selectedValue" placeholder="请选择">
          <el-option label="选项1" value="option1"></el-option>
          <el-option label="选项2" value="option2"></el-option>
          <el-option label="选项3" value="option3"></el-option>
        </el-select>
        <p class="mt-2">选择的值：{{ selectedValue }}</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 表单输入绑定示例
import { ref } from 'vue'

// 1. 文本输入示例
const message = ref('')

// 2. 多行文本示例
const textarea = ref('')

// 3. 复选框示例
const checked = ref(false)
const checkedList = ref<string[]>([])

// 4. 单选按钮示例
const radioValue = ref('男')

// 5. 下拉选择示例
const selectedValue = ref('')
</script>

<style scoped>
.form-input-binding-container {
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

.mt-4 {
  margin-top: 20px;
}

.el-input {
  width: 300px;
}

.el-select {
  width: 300px;
}
</style>