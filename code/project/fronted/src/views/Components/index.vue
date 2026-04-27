<template>
  <div class="components-container">
    <h1>Vue3 组件基础</h1>
    
    <!-- 1. 组件使用 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>1. 组件的使用</span>
        </div>
      </template>
      <div class="card-content">
        <p>在模板中使用自定义组件</p>
        <my-component></my-component>
      </div>
    </el-card>
    
    <!-- 2. 组件 props -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>2. 组件 Props</span>
        </div>
      </template>
      <div class="card-content">
        <p>向组件传递数据</p>
        <greeting-component :name="userName" :age="userAge"></greeting-component>
        <el-input v-model="userName" placeholder="请输入姓名" class="mt-2"></el-input>
        <el-input v-model.number="userAge" type="number" placeholder="请输入年龄" class="mt-2"></el-input>
      </div>
    </el-card>
    
    <!-- 3. 组件事件 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>3. 组件事件</span>
        </div>
      </template>
      <div class="card-content">
        <p>组件向父组件发送事件</p>
        <counter-component :count="counter" @increment="handleIncrement" @decrement="handleDecrement"></counter-component>
        <p class="mt-2">当前计数：{{ counter }}</p>
      </div>
    </el-card>
    
    <!-- 4. 组件插槽 -->
    <el-card shadow="hover" class="mb-4">
      <template #header>
        <div class="card-header">
          <span>4. 组件插槽</span>
        </div>
      </template>
      <div class="card-content">
        <p>使用插槽来自定义组件内容</p>
        <slot-component>
          <template #header>
            <h3>自定义头部</h3>
          </template>
          <p>这是插槽内容</p>
          <template #footer>
            <p>自定义底部</p>
          </template>
        </slot-component>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 组件基础示例

// 导入子组件
import MyComponent from './MyComponent.vue'
import GreetingComponent from './GreetingComponent.vue'
import CounterComponent from './CounterComponent.vue'
import SlotComponent from './SlotComponent.vue'

// 组件 Props 示例数据
const userName = ref('张三')
const userAge = ref(25)

// 组件事件示例数据
const counter = ref(0)

// 处理组件事件
const handleIncrement = () => {
  counter.value++
}

const handleDecrement = () => {
  counter.value--
}

// 导入 ref
import { ref } from 'vue'
</script>

<style scoped>
.components-container {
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