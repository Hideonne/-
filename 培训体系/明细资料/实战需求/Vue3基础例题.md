# Vue3 基础特性编程例题

> 本文档包含Vue3基础语法、核心特性、相关的编程练习题，适用于一阶段基础理论学习考核。

## 目录

1. [模板语法](#1-模板语法)
2. [类与样式绑定](#2-类与样式绑定)
3. [条件渲染](#3-条件渲染)
4. [列表渲染](#4-列表渲染)
5. [事件处理](#5-事件处理)
6. [表单输入绑定](#6-表单输入绑定)
7. [响应式基础](#7-响应式基础)
8. [计算属性与监听器](#8-计算属性与监听器)
9. [组件基础](#9-组件基础)
10. [组件 Props](#10-组件-props)
11. [组件事件](#11-组件事件)
12. [插槽](#12-插槽)
13. [依赖注入](#13-依赖注入)
14. [Composition API](#14-composition-api)

---

## 1. 模板语法

### 特性说明

- **文本插值**：使用 `{{ }}` 插入表达式
- **原始 HTML**：使用 `v-html` 指令渲染 HTML
- **属性绑定**：使用 `v-bind` 或 `:` 绑定属性
- **表达式**：在插值中使用 JavaScript 表达式
- **指令**：带有 `v-` 前缀的特殊 attribute
- **缩写**：`v-bind:` 缩写为 `:`，`v-on:` 缩写为 `@`

### 语法示例

```vue
<template>
  <div>
    <!-- 文本插值 -->
    <p>{{ message }}</p>
    
    <!-- 原始 HTML -->
    <div v-html="rawHtml"></div>
    
    <!-- 属性绑定 -->
    <img :src="imageUrl" :alt="imageAlt">
    
    <!-- 表达式 -->
    <p>{{ count + 1 }}</p>
    <p>{{ isTrue ? '是' : '否' }}</p>
    
    <!-- 指令缩写 -->
    <button @click="handleClick">点击</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello Vue3!')
const rawHtml = ref('<span style="color: red;">红色文本</span>')
const imageUrl = ref('https://example.com/image.jpg')
const imageAlt = ref('示例图片')
const count = ref(10)
const isTrue = ref(true)

const handleClick = () => {
  console.log('点击了按钮')
}
</script>
```

### 练习题

1. 创建一个模板，显示以下内容：
   - 一个标题，内容为 `Vue3 模板语法练习`
   - 一个段落，显示当前时间（使用 `new Date().toLocaleString()`）
   - 一个按钮，点击后显示 `Hello World!` 消息
   - 一个图片，使用变量绑定 src 和 alt 属性

---

## 2. 类与样式绑定

### 特性说明

- **对象语法**：使用对象绑定 class，键为类名，值为布尔值
- **数组语法**：使用数组绑定多个 class
- **内联样式**：使用对象绑定内联样式
- **数组语法样式**：使用数组绑定多个样式对象

### 语法示例

```vue
<template>
  <div>
    <!-- 对象语法 -->
    <div :class="{ active: isActive, 'text-danger': hasError }">
      动态 class
    </div>
    
    <!-- 数组语法 -->
    <div :class="[activeClass, errorClass]">
      数组语法
    </div>
    
    <!-- 内联样式 -->
    <div :style="{ color: textColor, fontSize: fontSize + 'px' }">
      内联样式
    </div>
    
    <!-- 数组语法样式 -->
    <div :style="[baseStyles, overridingStyles]">
      数组样式
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const isActive = ref(true)
const hasError = ref(false)
const activeClass = ref('active')
const errorClass = ref('text-danger')
const textColor = ref('red')
const fontSize = ref(18)

const baseStyles = reactive({
  padding: '10px',
  border: '1px solid #ccc'
})

const overridingStyles = reactive({
  color: 'blue',
  fontWeight: 'bold'
})
</script>

<style scoped>
.active {
  background-color: #409EFF;
  color: white;
}

.text-danger {
  border: 2px solid #F56C6C;
}
</style>
```

### 练习题

1. 创建一个组件，包含以下功能：
   - 一个 div 元素，根据 `isActive` 状态添加 `active` 类
   - 一个按钮，点击后切换 `isActive` 状态
   - 使用内联样式设置字体大小为 20px，颜色为蓝色
   - 使用数组语法添加 `container` 和 `box` 两个类

---

## 3. 条件渲染

### 特性说明

- **v-if**：条件性地渲染元素，条件为假时元素会被从 DOM 中移除
- **v-else-if**：多条件分支
- **v-else**：else 分支
- **v-show**：条件性地显示元素，通过切换 `display` CSS 属性
- **v-if vs v-show**：v-if 是真正的条件渲染，v-show 只是切换显示状态

### 语法示例

```vue
<template>
  <div>
    <!-- v-if -->
    <div v-if="seen">
      现在你看到我了
    </div>
    
    <!-- v-else-if & v-else -->
    <div v-if="type === 'A'">类型 A</div>
    <div v-else-if="type === 'B'">类型 B</div>
    <div v-else>其他类型</div>
    
    <!-- v-show -->
    <div v-show="isVisible">
      我是通过 v-show 显示的
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const seen = ref(true)
const type = ref('A')
const isVisible = ref(true)
</script>
```

### 练习题

1. 创建一个组件，实现以下功能：
   - 一个下拉选择框，选项为 `成功`、`警告`、`错误`
   - 根据选择的类型，使用 v-if 显示不同的消息：
     - 成功：显示绿色的成功消息
     - 警告：显示黄色的警告消息
     - 错误：显示红色的错误消息
   - 添加一个按钮，点击后使用 v-show 切换消息的显示/隐藏

---

## 4. 列表渲染

### 特性说明

- **v-for**：遍历数组、对象、数字等
- **key**：为每个项提供唯一的 key，提高渲染性能
- **遍历数组**：`v-for="(item, index) in items"`
- **遍历对象**：`v-for="(value, key, index) in object"`
- **遍历数字**：`v-for="n in 5"`

### 语法示例

```vue
<template>
  <div>
    <!-- 遍历数组 -->
    <ul>
      <li v-for="(item, index) in items" :key="item.id">
        {{ index }}. {{ item.name }} - {{ item.age }}岁
      </li>
    </ul>
    
    <!-- 遍历对象 -->
    <ul>
      <li v-for="(value, key, index) in user" :key="key">
        {{ index }}. {{ key }}: {{ value }}
      </li>
    </ul>
    
    <!-- 遍历数字 -->
    <ul>
      <li v-for="n in 5" :key="n">
        第 {{ n }} 项
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const items = ref([
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 },
  { id: 3, name: '王五', age: 35 }
])

const user = reactive({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com'
})
</script>
```

### 练习题

1. 创建一个组件，实现以下功能：
   - 一个数组，包含 5 个学生对象，每个对象有 id、name、score 属性
   - 使用 v-for 遍历数组，显示每个学生的信息
   - 为每个学生添加一个按钮，点击后从数组中移除该学生
   - 添加一个表单，用于添加新学生

---

## 5. 事件处理

### 特性说明

- **v-on**：绑定事件监听器，缩写为 `@`
- **事件修饰符**：`.stop`、`.prevent`、`.capture`、`.self`、`.once` 等
- **按键修饰符**：`.enter`、`.tab`、`.delete`、`.esc`、`.space` 等
- **鼠标修饰符**：`.left`、`.right`、`.middle`
- **事件对象**：通过 `$event` 访问原生事件对象

### 语法示例

```vue
<template>
  <div>
    <!-- 基本事件 -->
    <button @click="counter++">增加计数</button>
    <p>计数：{{ counter }}</p>
    
    <!-- 事件修饰符 -->
    <div @click="handleDivClick">
      <button @click.stop="handleButtonClick">点击按钮（阻止冒泡）</button>
    </div>
    
    <!-- 按键修饰符 -->
    <input @keyup.enter="handleEnter" placeholder="按 Enter 键提交">
    
    <!-- 事件对象 -->
    <button @click="handleClick($event)">点击我</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const counter = ref(0)

const handleDivClick = () => {
  console.log('点击了 div')
}

const handleButtonClick = () => {
  console.log('点击了按钮')
}

const handleEnter = () => {
  console.log('按了 Enter 键')
}

const handleClick = (event) => {
  console.log('事件对象:', event)
}
</script>
```

### 练习题

1. 创建一个组件，实现以下功能：
   - 一个计数器，初始值为 0
   - 两个按钮："增加" 和 "减少"
   - 点击 "增加" 按钮，计数器加 1
   - 点击 "减少" 按钮，计数器减 1
   - 按空格键也可以增加计数器
   - 按 Delete 键可以重置计数器

---

## 6. 表单输入绑定

### 特性说明

- **v-model**：双向数据绑定
- **文本输入**：绑定字符串
- **多行文本**：绑定字符串
- **复选框**：单个复选框绑定布尔值，多个复选框绑定数组
- **单选按钮**：绑定字符串或数值
- **下拉选择**：绑定字符串或数值

### 语法示例

```vue
<template>
  <div>
    <!-- 文本输入 -->
    <input v-model="message" placeholder="请输入消息">
    <p>消息：{{ message }}</p>
    
    <!-- 多行文本 -->
    <textarea v-model="textarea" placeholder="请输入多行文本"></textarea>
    <p>文本：{{ textarea }}</p>
    
    <!-- 复选框 -->
    <input type="checkbox" v-model="checked">
    <label>同意</label>
    <p>状态：{{ checked }}</p>
    
    <!-- 多个复选框 -->
    <div>
      <input type="checkbox" id="option1" v-model="checkedList" value="选项1">
      <label for="option1">选项1</label>
      <input type="checkbox" id="option2" v-model="checkedList" value="选项2">
      <label for="option2">选项2</label>
    </div>
    <p>选中：{{ checkedList }}</p>
    
    <!-- 单选按钮 -->
    <div>
      <input type="radio" id="male" v-model="gender" value="男">
      <label for="male">男</label>
      <input type="radio" id="female" v-model="gender" value="女">
      <label for="female">女</label>
    </div>
    <p>性别：{{ gender }}</p>
    
    <!-- 下拉选择 -->
    <select v-model="selected">
      <option value="">请选择</option>
      <option value="option1">选项1</option>
      <option value="option2">选项2</option>
    </select>
    <p>选择：{{ selected }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('')
const textarea = ref('')
const checked = ref(false)
const checkedList = ref([])
const gender = ref('男')
const selected = ref('')
</script>
```

### 练习题

1. 创建一个表单，包含以下字段：
   - 姓名（文本输入）
   - 邮箱（文本输入）
   - 性别（单选按钮）
   - 爱好（多个复选框）
   - 职业（下拉选择）
   - 提交按钮
   - 点击提交按钮后，在控制台打印表单数据

---

## 7. 响应式基础

### 特性说明

- **ref**：创建响应式的基本类型值
- **reactive**：创建响应式的对象
- **readonly**：创建只读的响应式对象
- **isRef**：检查是否为 ref
- **toRef**：从响应式对象中创建单个属性的 ref
- **toRefs**：将响应式对象的所有属性转为 ref

### 语法示例

```vue
<template>
  <div>
    <!-- ref -->
    <p>计数：{{ count }}</p>
    <button @click="count++">增加</button>
    
    <!-- reactive -->
    <p>姓名：{{ user.name }}</p>
    <p>年龄：{{ user.age }}</p>
    <button @click="user.age++">增加年龄</button>
    
    <!-- readonly -->
    <p>只读姓名：{{ readonlyUser.name }}</p>
    <button @click="tryModify">尝试修改（会失败）</button>
  </div>
</template>

<script setup>
import { ref, reactive, readonly, isRef, toRef, toRefs } from 'vue'

// ref
const count = ref(0)

// reactive
const user = reactive({
  name: '张三',
  age: 25
})

// readonly
const readonlyUser = readonly(user)

// isRef
console.log('count 是 ref:', isRef(count))

// toRef
const userName = toRef(user, 'name')

// toRefs
const userRefs = toRefs(user)

const tryModify = () => {
  try {
    readonlyUser.name = '李四'
  } catch (error) {
    console.error('无法修改只读对象:', error)
  }
}
</script>
```

### 练习题

1. 创建一个组件，实现以下功能：
   - 使用 ref 创建一个计数器
   - 使用 reactive 创建一个用户对象，包含 name 和 age 属性
   - 使用 toRefs 将用户对象的属性转为 ref
   - 显示计数器的值和用户信息
   - 添加按钮，分别修改计数器和用户信息

---

## 8. 计算属性与监听器

### 特性说明

- **computed**：计算属性，基于依赖缓存
- **watch**：监听器，监听数据变化并执行副作用
- **watchEffect**：自动追踪依赖并执行副作用
- **深度监听**：监听对象内部属性的变化
- **立即执行**：监听器立即执行

### 语法示例

```vue
<template>
  <div>
    <!-- computed -->
    <input v-model="firstName" placeholder="名">
    <input v-model="lastName" placeholder="姓">
    <p>全名：{{ fullName }}</p>
    
    <!-- watch -->
    <input v-model="message" placeholder="请输入消息">
    <p>消息长度：{{ messageLength }}</p>
    
    <!-- watchEffect -->
    <input v-model="searchText" placeholder="搜索">
    <p>搜索结果：{{ searchResult }}</p>
  </div>
</template>

<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

// computed
const firstName = ref('张')
const lastName = ref('三')
const fullName = computed(() => {
  return firstName.value + lastName.value
})

// watch
const message = ref('')
const messageLength = ref(0)
watch(message, (newValue) => {
  messageLength.value = newValue.length
})

// watchEffect
const searchText = ref('')
const searchResult = ref('')
watchEffect(() => {
  searchResult.value = `搜索: ${searchText.value}`
})
</script>
```

### 练习题

1. 创建一个组件，实现以下功能：
   - 两个输入框，分别输入两个数字
   - 使用计算属性计算两个数字的和、差、积、商
   - 使用 watch 监听输入变化，在控制台打印新值和旧值
   - 使用 watchEffect 自动更新计算结果

---

## 9. 组件基础

### 特性说明

- **组件创建**：使用 `.vue` 文件创建组件
- **组件注册**：全局注册和局部注册
- **组件使用**：在模板中使用自定义组件
- **组件通信**：Props 向下传递，Events 向上传递
- **组件生命周期**：挂载、更新、卸载等

### 语法示例

```vue
<!-- ChildComponent.vue -->
<template>
  <div class="child">
    <h3>子组件</h3>
    <p>接收的消息：{{ message }}</p>
    <button @click="handleClick">点击我</button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: '默认消息'
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click', '子组件发送的消息')
}
</script>

<!-- ParentComponent.vue -->
<template>
  <div class="parent">
    <h2>父组件</h2>
    <child-component 
      :message="parentMessage" 
      @click="handleChildClick"
    ></child-component>
    <p>子组件消息：{{ childMessage }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ChildComponent from './ChildComponent.vue'

const parentMessage = ref('来自父组件的消息')
const childMessage = ref('')

const handleChildClick = (message) => {
  childMessage.value = message
}
</script>
```

### 练习题

1. 创建两个组件：
   - `CounterButton.vue`：一个计数器按钮，点击后增加计数
   - `App.vue`：使用 `CounterButton` 组件，显示计数结果
   - 实现组件间的通信，将子组件的计数传递给父组件

---

## 10. 组件 Props

### 特性说明

- **Props 定义**：使用 `defineProps` 定义组件的 Props
- **类型验证**：指定 Props 的类型
- **默认值**：为 Props 设置默认值
- **必填项**：设置 Props 为必填
- **解构 Props**：在组件中解构 Props

### 语法示例

```vue
<template>
  <div class="user-card">
    <h3>{{ name }}</h3>
    <p>年龄：{{ age }}</p>
    <p v-if="email">邮箱：{{ email }}</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: 18
  },
  email: {
    type: String,
    default: ''
  }
})

// 解构 Props
const { name, age, email } = props
</script>
```

### 练习题

1. 创建一个 `UserCard` 组件，接收以下 Props：
   - `name`（必填，字符串）
   - `age`（数字，默认值 18）
   - `avatar`（字符串，可选）
   - `isActive`（布尔值，默认值 false）
   - 根据 `isActive` 状态显示不同的样式

---

## 11. 组件事件

### 特性说明

- **事件定义**：使用 `defineEmits` 定义组件的事件
- **事件触发**：使用 `emit` 触发事件
- **事件参数**：向父组件传递参数
- **事件验证**：使用 TypeScript 验证事件参数

### 语法示例

```vue
<template>
  <div class="counter">
    <p>计数：{{ count }}</p>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue'

const count = ref(0)
const emit = defineEmits(['increment', 'decrement', 'update'])

const increment = () => {
  count.value++
  emit('increment')
  emit('update', count.value)
}

const decrement = () => {
  count.value--
  emit('decrement')
  emit('update', count.value)
}
</script>
```

### 练习题

1. 创建一个 `TodoInput` 组件，实现以下功能：
   - 一个输入框，用于输入待办事项
   - 一个按钮，点击后触发 `add-todo` 事件
   - 将输入框的值作为事件参数传递给父组件
   - 父组件接收事件并添加到待办列表中

---

## 12. 插槽

### 特性说明

- **默认插槽**：组件内的默认插槽
- **具名插槽**：使用 `name` 属性命名的插槽
- **作用域插槽**：向父组件传递数据的插槽
- **动态插槽名**：使用动态绑定的插槽名

### 语法示例

```vue
<!-- BaseLayout.vue -->
<template>
  <div class="layout">
    <header>
      <!-- 具名插槽 -->
      <slot name="header">默认头部</slot>
    </header>
    <main>
      <!-- 默认插槽 -->
      <slot></slot>
    </main>
    <footer>
      <!-- 具名插槽 -->
      <slot name="footer">默认底部</slot>
    </footer>
  </div>
</template>

<!-- UserList.vue -->
<template>
  <ul class="user-list">
    <li v-for="user in users" :key="user.id">
      <!-- 作用域插槽 -->
      <slot :user="user">
        {{ user.name }}
      </slot>
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'

const users = ref([
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 }
])
</script>

<!-- 使用组件 -->
<template>
  <base-layout>
    <template #header>
      <h1>自定义头部</h1>
    </template>
    <p>主要内容</p>
    <template #footer>
      <p>自定义底部</p>
    </template>
  </base-layout>
  
  <user-list>
    <template #default="{ user }">
      <div>
        <p>姓名：{{ user.name }}</p>
        <p>年龄：{{ user.age }}</p>
      </div>
    </template>
  </user-list>
</template>
```

### 练习题

1. 创建一个 `Card` 组件，包含以下插槽：
   - `header`：卡片头部
   - `default`：卡片内容
   - `footer`：卡片底部
   - 使用该组件创建一个产品卡片，包含标题、描述和操作按钮

---

## 13. 依赖注入

### 特性说明

- **provide**：提供数据给子组件
- **inject**：接收父组件提供的数据
- **响应式数据**：提供响应式数据给子组件
- **深度注入**：数据可以传递给深层子组件

### 语法示例

```vue
<!-- ParentComponent.vue -->
<template>
  <div class="parent">
    <h2>父组件</h2>
    <p>计数：{{ count }}</p>
    <button @click="count++">增加计数</button>
    <child-component></child-component>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue'
import ChildComponent from './ChildComponent.vue'

const count = ref(0)

// 提供数据给子组件
provide('count', count)
provide('message', '来自父组件的消息')
</script>

<!-- ChildComponent.vue -->
<template>
  <div class="child">
    <h3>子组件</h3>
    <p>从父组件注入的计数：{{ count }}</p>
    <p>从父组件注入的消息：{{ message }}</p>
    <grandchild-component></grandchild-component>
  </div>
</template>

<script setup>
import { inject } from 'vue'
import GrandchildComponent from './GrandchildComponent.vue'

// 接收父组件提供的数据
const count = inject('count', ref(0))
const message = inject('message', '默认消息')
</script>

<!-- GrandchildComponent.vue -->
<template>
  <div class="grandchild">
    <h4>孙组件</h4>
    <p>从祖父组件注入的计数：{{ count }}</p>
  </div>
</template>

<script setup>
import { inject } from 'vue'

// 接收祖父组件提供的数据
const count = inject('count', ref(0))
</script>
```

### 练习题

1. 创建一个 `ThemeProvider` 组件，提供主题颜色给子组件
   - 包含 `primaryColor` 和 `secondaryColor` 两个变量
   - 在子组件中使用注入的主题颜色
   - 提供一个按钮，点击后切换主题颜色

---

## 14. Composition API

### 特性说明

- **setup**：组件的入口点
- **响应式 API**：ref、reactive、computed、watch 等
- **生命周期钩子**：onMounted、onUpdated、onUnmounted 等
- **自定义 Hook**：封装可复用的逻辑
- **provide/inject**：依赖注入

### 语法示例

```vue
<template>
  <div class="counter">
    <h2>计数器</h2>
    <p>计数：{{ count }}</p>
    <p>双倍计数：{{ doubleCount }}</p>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// 响应式数据
const count = ref(0)

// 计算属性
const doubleCount = computed(() => count.value * 2)

// 方法
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

// 生命周期钩子
onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件即将卸载')
})
</script>

<!-- 自定义 Hook -->
<script>
import { ref, computed } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  const doubleCount = computed(() => count.value * 2)
  
  const increment = () => count.value++
  const decrement = () => count.value--
  const reset = () => count.value = initialValue
  
  return {
    count,
    doubleCount,
    increment,
    decrement,
    reset
  }
}
</script>
```

### 练习题

1. 创建一个 `useTimer` 自定义 Hook，实现以下功能：
   - 提供一个计时器，每秒递增
   - 提供开始、暂停、重置方法
   - 在组件中使用该 Hook，显示计时器的值
   - 添加按钮控制计时器的开始、暂停和重置

---

## 综合练习

1. 创建一个 Todo 应用，包含以下功能：
   - 添加待办事项
   - 标记待办事项为已完成
   - 删除待办事项
   - 过滤待办事项（全部、已完成、未完成）
   - 统计待办事项数量

2. 创建一个天气应用，包含以下功能：
   - 输入城市名称
   - 显示天气信息（温度、湿度、风力等）
   - 使用 axios 调用天气 API
   - 处理加载状态和错误状态

3. 创建一个购物车应用，包含以下功能：
   - 显示商品列表
   - 添加商品到购物车
   - 调整购物车中商品的数量
   - 计算购物车总价
   - 清空购物车

---

## 参考答案

### 1. 模板语法练习

```vue
<template>
  <div>
    <h1>Vue3 模板语法练习</h1>
    <p>{{ new Date().toLocaleString() }}</p>
    <button @click="showMessage = true">显示消息</button>
    <p v-if="showMessage">Hello World!</p>
    <img :src="imageUrl" :alt="imageAlt">
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showMessage = ref(false)
const imageUrl = ref('https://vuejs.org/images/logo.png')
const imageAlt = ref('Vue Logo')
</script>
```

### 2. 类与样式绑定练习

```vue
<template>
  <div>
    <div :class="[ 'container', 'box', { active: isActive } ]" :style="{ fontSize: '20px', color: 'blue' }">
      动态样式示例
    </div>
    <button @click="isActive = !isActive">
      {{ isActive ? '移除 active 类' : '添加 active 类' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isActive = ref(false)
</script>

<style scoped>
.container {
  padding: 20px;
}

.box {
  border: 1px solid #ccc;
  border-radius: 4px;
}

.active {
  background-color: #409EFF;
  color: white;
}
</style>
```

### 3. 条件渲染练习

```vue
<template>
  <div>
    <el-select v-model="messageType" placeholder="请选择消息类型">
      <el-option label="成功" value="success"></el-option>
      <el-option label="警告" value="warning"></el-option>
      <el-option label="错误" value="error"></el-option>
    </el-select>
    
    <div v-if="messageType === 'success'" class="message success">
      操作成功！
    </div>
    <div v-else-if="messageType === 'warning'" class="message warning">
      警告：请检查输入！
    </div>
    <div v-else-if="messageType === 'error'" class="message error">
      操作失败！
    </div>
    
    <button @click="isVisible = !isVisible">
      {{ isVisible ? '隐藏消息' : '显示消息' }}
    </button>
    <div v-show="isVisible" class="message info">
      这是一条信息消息
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const messageType = ref('')
const isVisible = ref(true)
</script>

<style scoped>
.message {
  padding: 10px;
  margin: 10px 0;
  border-radius: 4px;
}

.success {
  background-color: #f0f9eb;
  color: #67c23a;
  border: 1px solid #e1f5d4;
}

.warning {
  background-color: #fdf6ec;
  color: #e6a23c;
  border: 1px solid #faecd8;
}

.error {
  background-color: #fef0f0;
  color: #f56c6c;
  border: 1px solid #fbc4c4;
}

.info {
  background-color: #ecf5ff;
  color: #409eff;
  border: 1px solid #d9ecff;
}
</style>
```

### 4. 列表渲染练习

```vue
<template>
  <div>
    <h2>学生列表</h2>
    <ul>
      <li v-for="student in students" :key="student.id" class="student-item">
        {{ student.name }} - {{ student.score }}分
        <button @click="removeStudent(student.id)">删除</button>
      </li>
    </ul>
    
    <div class="add-form">
      <input v-model="newStudent.name" placeholder="姓名">
      <input v-model.number="newStudent.score" type="number" placeholder="分数">
      <button @click="addStudent">添加学生</button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const students = ref([
  { id: 1, name: '张三', score: 90 },
  { id: 2, name: '李四', score: 85 },
  { id: 3, name: '王五', score: 95 },
  { id: 4, name: '赵六', score: 80 },
  { id: 5, name: '钱七', score: 75 }
])

const newStudent = reactive({
  name: '',
  score: 0
})

const addStudent = () => {
  if (newStudent.name) {
    const newId = students.value.length + 1
    students.value.push({
      id: newId,
      name: newStudent.name,
      score: newStudent.score
    })
    newStudent.name = ''
    newStudent.score = 0
  }
}

const removeStudent = (id) => {
  students.value = students.value.filter(student => student.id !== id)
}
</script>

<style scoped>
.student-item {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-form {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}

input {
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 5px 10px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #66b1ff;
}
</style>
```

### 5. 事件处理练习

```vue
<template>
  <div>
    <h2>计数器</h2>
    <p>计数：{{ counter }}</p>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
    <p>按空格键增加，按 Delete 键重置</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const counter = ref(0)

const increment = () => {
  counter.value++
}

const decrement = () => {
  counter.value--
}

const reset = () => {
  counter.value = 0
}

// 监听键盘事件
window.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    event.preventDefault()
    increment()
  } else if (event.code === 'Delete') {
    reset()
  }
})
</script>

<style scoped>
h2 {
  margin-bottom: 20px;
}

p {
  margin: 10px 0;
}

button {
  padding: 5px 10px;
  margin-right: 10px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #66b1ff;
}
</style>
```

### 6. 表单输入绑定练习

```vue
<template>
  <div class="form-container">
    <h2>用户表单</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-item">
        <label>姓名：</label>
        <input v-model="form.name" type="text" placeholder="请输入姓名">
      </div>
      <div class="form-item">
        <label>邮箱：</label>
        <input v-model="form.email" type="email" placeholder="请输入邮箱">
      </div>
      <div class="form-item">
        <label>性别：</label>
        <input type="radio" id="male" v-model="form.gender" value="男">
        <label for="male">男</label>
        <input type="radio" id="female" v-model="form.gender" value="女">
        <label for="female">女</label>
      </div>
      <div class="form-item">
        <label>爱好：</label>
        <input type="checkbox" id="hobby1" v-model="form.hobbies" value="读书">
        <label for="hobby1">读书</label>
        <input type="checkbox" id="hobby2" v-model="form.hobbies" value="运动">
        <label for="hobby2">运动</label>
        <input type="checkbox" id="hobby3" v-model="form.hobbies" value="旅游">
        <label for="hobby3">旅游</label>
      </div>
      <div class="form-item">
        <label>职业：</label>
        <select v-model="form.occupation">
          <option value="">请选择</option>
          <option value="学生">学生</option>
          <option value="教师">教师</option>
          <option value="工程师">工程师</option>
          <option value="其他">其他</option>
        </select>
      </div>
      <div class="form-item">
        <button type="submit">提交</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  gender: '男',
  hobbies: [],
  occupation: ''
})

const handleSubmit = () => {
  console.log('表单数据:', form)
  alert('表单提交成功！')
}
</script>

<style scoped>
.form-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.form-item {
  margin-bottom: 15px;
}

label {
  display: inline-block;
  width: 80px;
  font-weight: bold;
}

input[type="text"],
input[type="email"],
select {
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 300px;
}

button {
  padding: 8px 16px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #66b1ff;
}
</style>
```

### 7. 响应式基础练习

```vue
<template>
  <div>
    <h2>响应式基础练习</h2>
    <div class="counter">
      <p>计数器：{{ count }}</p>
      <button @click="count++">增加计数</button>
    </div>
    <div class="user-info">
      <h3>用户信息</h3>
      <p>姓名：{{ userRefs.name }}</p>
      <p>年龄：{{ userRefs.age }}</p>
      <button @click="userRefs.age++">增加年龄</button>
      <input v-model="userRefs.name" placeholder="修改姓名">
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, toRefs } from 'vue'

// 使用 ref 创建计数器
const count = ref(0)

// 使用 reactive 创建用户对象
const user = reactive({
  name: '张三',
  age: 25
})

// 使用 toRefs 将 user 的属性转为 ref
const userRefs = toRefs(user)
</script>

<style scoped>
.counter {
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.user-info {
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 5px 10px;
  margin-right: 10px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #66b1ff;
}

input {
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-top: 10px;
}
</style>
```

### 8. 计算属性与监听器练习

```vue
<template>
  <div>
    <h2>计算属性与监听器练习</h2>
    <div class="input-group">
      <input v-model.number="num1" type="number" placeholder="输入第一个数字">
      <input v-model.number="num2" type="number" placeholder="输入第二个数字">
    </div>
    <div class="results">
      <p>和：{{ sum }}</p>
      <p>差：{{ difference }}</p>
      <p>积：{{ product }}</p>
      <p>商：{{ quotient }}</p>
    </div>
    <div class="logs">
      <h3>变更日志</h3>
      <ul>
        <li v-for="(log, index) in logs" :key="index">
          {{ log }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const num1 = ref(0)
const num2 = ref(0)
const logs = ref([])

// 计算属性
const sum = computed(() => num1.value + num2.value)
const difference = computed(() => num1.value - num2.value)
const product = computed(() => num1.value * num2.value)
const quotient = computed(() => {
  return num2.value !== 0 ? num1.value / num2.value : '除数不能为0'
})

// 监听器
watch(num1, (newValue, oldValue) => {
  logs.value.push(`num1 从 ${oldValue} 变为 ${newValue}`)
})

watch(num2, (newValue, oldValue) => {
  logs.value.push(`num2 从 ${oldValue} 变为 ${newValue}`)
})
</script>

<style scoped>
.input-group {
  margin-bottom: 20px;
}

input {
  padding: 10px;
  margin-right: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 150px;
}

.results {
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.logs {
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  margin-bottom: 5px;
  padding: 5px;
  background-color: #f9f9f9;
  border-radius: 4px;
}
</style>
```

### 9. 组件基础练习

```vue
<!-- CounterButton.vue -->
<template>
  <button @click="increment">
    点击次数：{{ count }}
  </button>
</template>

<script setup>
import { ref, defineEmits } from 'vue'

const count = ref(0)
const emit = defineEmits(['update:count'])

const increment = () => {
  count.value++
  emit('update:count', count.value)
}
</script>

<style scoped>
button {
  padding: 10px 20px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background-color: #66b1ff;
}
</style>

<!-- App.vue -->
<template>
  <div class="app">
    <h1>组件基础练习</h1>
    <counter-button @update:count="handleCountUpdate"></counter-button>
    <p class="count-display">当前计数：{{ totalCount }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CounterButton from './CounterButton.vue'

const totalCount = ref(0)

const handleCountUpdate = (count) => {
  totalCount.value = count
}
</script>

<style scoped>
.app {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}

.count-display {
  margin-top: 20px;
  font-size: 18px;
  font-weight: bold;
}
</style>
```

### 10. 组件 Props 练习

```vue
<template>
  <div class="user-card" :class="{ active: isActive }">
    <div class="avatar" v-if="avatar">
      <img :src="avatar" :alt="name">
    </div>
    <div class="info">
      <h3>{{ name }}</h3>
      <p>年龄：{{ age }}</p>
      <p v-if="isActive" class="status">活跃</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: 18
  },
  avatar: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.user-card {
  display: flex;
  align-items: center;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.3s ease;
}

.user-card.active {
  border-color: #409EFF;
  background-color: #ecf5ff;
}

.avatar {
  margin-right: 15px;
}

.avatar img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}

.info h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
}

.info p {
  margin: 5px 0;
  color: #666;
}

.status {
  color: #409EFF;
  font-weight: bold;
}
</style>
```

### 11. 组件事件练习

```vue
<!-- TodoInput.vue -->
<template>
  <div class="todo-input">
    <input 
      v-model="todoText" 
      placeholder="输入待办事项"
      @keyup.enter="addTodo"
    >
    <button @click="addTodo">添加</button>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue'

const todoText = ref('')
const emit = defineEmits(['add-todo'])

const addTodo = () => {
  if (todoText.value.trim()) {
    emit('add-todo', todoText.value.trim())
    todoText.value = ''
  }
}
</script>

<style scoped>
.todo-input {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
}

button {
  padding: 10px 20px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #66b1ff;
}
</style>

<!-- App.vue -->
<template>
  <div class="app">
    <h1>Todo 应用</h1>
    <todo-input @add-todo="handleAddTodo"></todo-input>
    <ul class="todo-list">
      <li v-for="(todo, index) in todos" :key="index">
        {{ todo }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TodoInput from './TodoInput.vue'

const todos = ref([])

const handleAddTodo = (todo) => {
  todos.value.push(todo)
}
</script>

<style scoped>
.app {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
}

.todo-list {
  list-style-type: none;
  padding: 0;
}

.todo-list li {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 10px;
  background-color: #f9f9f9;
}
</style>
```

### 12. 插槽练习

```vue
<!-- Card.vue -->
<template>
  <div class="card">
    <div class="card-header">
      <slot name="header">默认头部</slot>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
    <div class="card-footer">
      <slot name="footer">默认底部</slot>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
}

.card-header {
  padding: 15px;
  background-color: #f5f5f5;
  border-bottom: 1px solid #ccc;
}

.card-body {
  padding: 20px;
}

.card-footer {
  padding: 15px;
  background-color: #f5f5f5;
  border-top: 1px solid #ccc;
  text-align: right;
}
</style>

<!-- App.vue -->
<template>
  <div class="app">
    <h1>产品卡片</h1>
    <card>
      <template #header>
        <h2>Vue3 入门指南</h2>
      </template>
      <div class="product-content">
        <p>本教程将带你从零开始学习 Vue3，包括：</p>
        <ul>
          <li>模板语法</li>
          <li>响应式系统</li>
          <li>组件开发</li>
          <li>Composition API</li>
        </ul>
        <p class="price">¥99.00</p>
      </div>
      <template #footer>
        <button class="buy-button">立即购买</button>
        <button class="add-button">加入购物车</button>
      </template>
    </card>
  </div>
</template>

<script setup>
import Card from './Card.vue'
</script>

<style scoped>
.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.product-content {
  line-height: 1.6;
}

.price {
  font-size: 24px;
  font-weight: bold;
  color: #f56c6c;
  margin-top: 20px;
}

.buy-button {
  padding: 8px 16px;
  background-color: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 10px;
}

.add-button {
  padding: 8px 16px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.buy-button:hover {
  background-color: #f78989;
}

.add-button:hover {
  background-color: #66b1ff;
}
</style>
```

### 13. 依赖注入练习

```vue
<!-- ThemeProvider.vue -->
<template>
  <div class="theme-provider" :style="{ '--primary-color': primaryColor, '--secondary-color': secondaryColor }">
    <h2>主题提供者</h2>
    <div class="theme-controls">
      <label>主色：</label>
      <input type="color" v-model="primaryColor">
      <label>辅色：</label>
      <input type="color" v-model="secondaryColor">
    </div>
    <slot></slot>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue'

const primaryColor = ref('#409EFF')
const secondaryColor = ref('#67c23a')

// 提供主题颜色给子组件
provide('primaryColor', primaryColor)
provide('secondaryColor', secondaryColor)
</script>

<style scoped>
.theme-provider {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 20px;
}

.theme-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 15px 0;
}

input[type="color"] {
  width: 50px;
  height: 30px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>

<!-- ThemedButton.vue -->
<template>
  <button class="themed-button" :style="buttonStyle">
    <slot></slot>
  </button>
</template>

<script setup>
import { inject, computed } from 'vue'

const primaryColor = inject('primaryColor', ref('#409EFF'))

const buttonStyle = computed(() => {
  return {
    backgroundColor: primaryColor.value,
    borderColor: primaryColor.value
  }
})
</script>

<style scoped>
.themed-button {
  padding: 8px 16px;
  color: white;
  border: 1px solid;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.themed-button:hover {
  opacity: 0.8;
}
</style>

<!-- App.vue -->
<template>
  <div class="app">
    <h1>依赖注入练习</h1>
    <theme-provider>
      <div class="button-group">
        <themed-button>按钮 1</themed-button>
        <themed-button>按钮 2</themed-button>
        <themed-button>按钮 3</themed-button>
      </div>
    </theme-provider>
  </div>
</template>

<script setup>
import ThemeProvider from './ThemeProvider.vue'
import ThemedButton from './ThemedButton.vue'
</script>

<style scoped>
.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}
</style>
```

### 14. Composition API 练习

```vue
<!-- useTimer.js -->
import { ref, onMounted, onUnmounted } from 'vue'

export function useTimer(initialValue = 0) {
  const count = ref(initialValue)
  const isRunning = ref(false)
  let timer = null

  const start = () => {
    if (!isRunning.value) {
      isRunning.value = true
      timer = setInterval(() => {
        count.value++
      }, 1000)
    }
  }

  const pause = () => {
    isRunning.value = false
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  const reset = () => {
    pause()
    count.value = initialValue
  }

  onUnmounted(() => {
    if (timer) {
      clearInterval(timer)
    }
  })

  return {
    count,
    isRunning,
    start,
    pause,
    reset
  }
}

<!-- App.vue -->
<template>
  <div class="app">
    <h1>计时器</h1>
    <div class="timer-display">
      {{ count }}
    </div>
    <div class="controls">
      <button @click="start" :disabled="isRunning">开始</button>
      <button @click="pause" :disabled="!isRunning">暂停</button>
      <button @click="reset">重置</button>
    </div>
  </div>
</template>

<script setup>
import { useTimer } from './useTimer'

const { count, isRunning, start, pause, reset } = useTimer(0)
</script>

<style scoped>
.app {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
}

.timer-display {
  font-size: 48px;
  font-weight: bold;
  margin: 30px 0;
  padding: 20px;
  border: 2px solid #409EFF;
  border-radius: 8px;
  background-color: #f0f9ff;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 10px;
}

button {
  padding: 10px 20px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:first-child {
  background-color: #67c23a;
  color: white;
}

button:nth-child(2) {
  background-color: #e6a23c;
  color: white;
}

button:last-child {
  background-color: #f56c6c;
  color: white;
}

button:hover:not(:disabled) {
  opacity: 0.8;
}
</style>
```