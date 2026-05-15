# Pinia 基础学习文档

> Pinia 是 Vue 3 的状态管理库，是 Vuex 的替代品，API 设计更简洁直观。

## 目录

1. [Pinia 简介](#1-pinia-简介)
2. [为什么使用 Pinia](#2-为什么使用-pinia)
3. [安装 Pinia](#3-安装-pinia)
4. [创建 Store](#4-创建-store)
5. [使用 Store](#5-使用-store)
6. [State（状态）](#6-state状态)
7. [Getters（计算属性）](#7-getters计算属性)
8. [Actions（方法）](#8-actions方法)
9. [组合式 API](#9-组合式-api)
10. [多个 Store](#10-多个-store)
11. [插件](#11-插件)
12. [持久化](#12-持久化)

---

## 1. Pinia 简介

Pinia 是 Vue 官方成员 Guillaume Chau 开发的状态管理库，目前是 Vue 官方推荐的状态管理方案。与 Vuex 相比，Pinia 更加轻量、API 更简洁，并且完全支持 TypeScript。

---

## 2. 为什么使用 Pinia

- **更简单的 API**：没有 mutation，只有 state、getters、actions
- **完整的 TypeScript 支持**：类型推导更友好
- **模块化设计**：每个 store 都是独立的，无需像 Vuex 那样嵌套模块
- **支持组合式 API**：可以使用 `setup()` 风格定义 store
- **无需手动触发**：actions 中可以直接修改 state
- **支持持久化**：可以通过插件轻松实现数据持久化

---

## 3. 安装 Pinia

### 3.1 使用 pnpm

```bash
pnpm add pinia
```

### 3.2 使用 npm

```bash
npm install pinia
```

### 3.3 在项目中配置

在 `main.ts` 中注册 Pinia：

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())

app.mount('#app')
```

---

## 4. 创建 Store

### 4.1 选项式 API 风格

```typescript
// stores/counter.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)

  const doubleCount = computed(() => count.value * 2)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  return {
    count,
    doubleCount,
    increment,
    decrement
  }
})
```

### 4.2 组合式 API 风格（推荐）

```typescript
// stores/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name = ref('张三')
  const age = ref(25)
  const email = ref('zhangsan@example.com')

  const isAdult = computed(() => age.value >= 18)

  const updateName = (newName: string) => {
    name.value = newName
  }

  const updateProfile = (profile: { name?: string; age?: number; email?: string }) => {
    if (profile.name) name.value = profile.name
    if (profile.age) age.value = profile.age
    if (profile.email) email.value = profile.email
  }

  return {
    name,
    age,
    email,
    isAdult,
    updateName,
    updateProfile
  }
})
```

### 4.3 选项式风格（不推荐）

```typescript
// stores/cart.ts
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as Array<{ id: number; name: string; price: number; quantity: number }>,
    discount: 0
  }),

  getters: {
    totalPrice: (state) => {
      return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    },
    finalPrice(): number {
      return this.totalPrice - this.discount
    }
  },

  actions: {
    addItem(item: { id: number; name: string; price: number }) {
      const existingItem = this.items.find((i) => i.id === item.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({ ...item, quantity: 1 })
      }
    },
    removeItem(id: number) {
      const index = this.items.findIndex((i) => i.id === id)
      if (index > -1) {
        this.items.splice(index, 1)
      }
    },
    clearCart() {
      this.items = []
      this.discount = 0
    }
  }
})
```

---

## 5. 使用 Store

### 5.1 在组件中使用

```vue
<template>
  <div>
    <p>计数器：{{ counterStore.count }}</p>
    <p>两倍：{{ counterStore.doubleCount }}</p>
    <button @click="counterStore.increment">增加</button>
    <button @click="counterStore.decrement">减少</button>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

const counterStore = useCounterStore()
</script>
```

### 5.2 解构 Store

为了保持响应式，不推荐直接解构：

```typescript
// 错误：会丢失响应式
const { count, increment } = useCounterStore()
count++  // 不会触发更新

// 正确：使用 storeToRefs
import { storeToRefs } from 'pinia'
const counterStore = useCounterStore()
const { count, doubleCount } = storeToRefs(counterStore)
const { increment, decrement } = counterStore
```

```vue
<template>
  <div>
    <p>计数器：{{ count }}</p>
    <p>两倍：{{ doubleCount }}</p>
    <button @click="increment">增加</button>
    <button @click="decrement">减少</button>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
import { storeToRefs } from 'pinia'

const counterStore = useCounterStore()

// 使用 storeToRefs 保持响应式
const { count, doubleCount } = storeToRefs(counterStore)

// actions 可以直接解构
const { increment, decrement } = counterStore
</script>
```

---

## 6. State（状态）

### 6.1 定义 State

```typescript
// stores/user.ts
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const name = ref('张三')
  const age = ref(25)
  const isVip = ref(false)
  const friends = ref<string[]>([])

  return {
    name,
    age,
    isVip,
    friends
  }
})
```

### 6.2 修改 State

```typescript
const userStore = useUserStore()

// 直接修改
userStore.name = '李四'

// 使用 $patch 批量修改
userStore.$patch({
  name: '王五',
  age: 30
})
```

### 6.3 重置 State

```typescript
// 组合式 API 需要手动实现
const initialState = {
  name: '张三',
  age: 25,
  isVip: false,
  friends: [] as string[]
}

export const useUserStore = defineStore('user', () => {
  const name = ref(initialState.name)
  const age = ref(initialState.age)
  const isVip = ref(initialState.isVip)
  const friends = ref<string[]>([...initialState.friends])

  const reset = () => {
    name.value = initialState.name
    age.value = initialState.age
    isVip.value = initialState.isVip
    friends.value = [...initialState.friends]
  }

  return {
    name,
    age,
    isVip,
    friends,
    reset
  }
})
```

### 6.4 订阅 State 变化

```typescript
const userStore = useUserStore()

userStore.$subscribe((mutation, state) => {
  console.log('State 变化了:', state)
  console.log('变化类型:', mutation.type)
  console.log('变化的事件:', mutation.events)
})
```

---

## 7. Getters（计算属性）

### 7.1 定义 Getter

```typescript
// stores/cart.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([
    { id: 1, name: '商品1', price: 100, quantity: 2 },
    { id: 2, name: '商品2', price: 200, quantity: 1 }
  ])

  // 计算总价
  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  // 计算商品总数
  const totalQuantity = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  // 判断购物车是否为空
  const isEmpty = computed(() => items.value.length === 0)

  return {
    items,
    totalPrice,
    totalQuantity,
    isEmpty
  }
})
```

### 7.2 Getter 中访问其他 Store

```typescript
import { defineStore } from 'pinia'
import { useUserStore } from './user'

export const useCartStore = defineStore('cart', () => {
  const items = ref([
    { id: 1, name: '商品1', price: 100, quantity: 2 },
    { id: 2, name: '商品2', price: 200, quantity: 1 }
  ])

  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  // 访问其他 store
  const finalPrice = computed(() => {
    const userStore = useUserStore()
    if (userStore.isVip) {
      return totalPrice.value * 0.8 // VIP 8 折
    }
    return totalPrice.value
  })

  return {
    items,
    totalPrice,
    finalPrice
  }
})
```

---

## 8. Actions（方法）

### 8.1 定义 Action

```typescript
// stores/user.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<{
    id: number
    name: string
    email: string
    avatar: string
  } | null>(null)

  const isLoading = ref(false)

  // 异步登录
  const login = async (username: string, password: string) => {
    isLoading.value = true
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await response.json()
      userInfo.value = data.user
      return { success: true }
    } catch (error) {
      console.error('登录失败:', error)
      return { success: false, error }
    } finally {
      isLoading.value = false
    }
  }

  // 登出
  const logout = () => {
    userInfo.value = null
  }

  return {
    userInfo,
    isLoading,
    login,
    logout
  }
})
```

### 8.2 异步 Actions

```typescript
// stores/product.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // 获取商品列表
  const fetchProducts = async () => {
    isLoading.value = true
    error.value = null
    try {
      const response = await fetch('/api/products')
      products.value = await response.json()
    } catch (e) {
      error.value = '获取商品列表失败'
    } finally {
      isLoading.value = false
    }
  }

  // 获取单个商品
  const fetchProductById = async (id: number) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await fetch(`/api/products/${id}`)
      const product = await response.json()
      return product
    } catch (e) {
      error.value = '获取商品详情失败'
      return null
    } finally {
      isLoading.value = false
    }
  }

  return {
    products,
    isLoading,
    error,
    fetchProducts,
    fetchProductById
  }
})
```

---

## 9. 组合式 API

### 9.1 setup 风格（推荐）

```typescript
// stores/counter.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  // State
  const count = ref(0)
  const step = ref(1)

  // Getters
  const doubleCount = computed(() => count.value * 2)
  const canIncrement = computed(() => count.value < 100)
  const canDecrement = computed(() => count.value > 0)

  // Actions
  const increment = () => {
    if (canIncrement.value) {
      count.value += step.value
    }
  }

  const decrement = () => {
    if (canDecrement.value) {
      count.value -= step.value
    }
  }

  const reset = () => {
    count.value = 0
  }

  const setStep = (value: number) => {
    step.value = value
  }

  return {
    count,
    step,
    doubleCount,
    canIncrement,
    canDecrement,
    increment,
    decrement,
    reset,
    setStep
  }
})
```

### 9.2 在组件中使用

```vue
<template>
  <div>
    <p>计数：{{ counterStore.count }}</p>
    <p>步进：{{ counterStore.step }}</p>
    <p>两倍：{{ counterStore.doubleCount }}</p>

    <button @click="counterStore.increment" :disabled="!counterStore.canIncrement">
      增加
    </button>
    <button @click="counterStore.decrement" :disabled="!counterStore.canDecrement">
      减少
    </button>
    <button @click="counterStore.reset">重置</button>

    <div>
      <label>设置步进：</label>
      <input v-model.number="stepValue" type="number" />
      <button @click="counterStore.setStep(stepValue)">确认</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCounterStore } from '@/stores/counter'

const counterStore = useCounterStore()
const stepValue = ref(1)
</script>
```

---

## 10. 多个 Store

### 10.1 Store 之间的调用

```typescript
// stores/user.ts
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const isVip = ref(false)
  const level = ref(1)

  return { isVip, level }
})
```

```typescript
// stores/cart.ts
import { defineStore } from 'pinia'
import { useUserStore } from './user'

export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore()

  const items = ref([
    { id: 1, name: '商品1', price: 100 }
  ])

  const totalPrice = computed(() => {
    let discount = 0
    if (userStore.isVip) {
      discount = 0.2
    }
    if (userStore.level >= 5) {
      discount = 0.3
    }
    return items.value.reduce((sum, item) => sum + item.price * (1 - discount), 0)
  })

  return { items, totalPrice }
})
```

### 10.2 Store 文件组织

```
stores/
├── index.ts              # 统一导出
├── user.ts               # 用户相关
├── cart.ts               # 购物车相关
├── product.ts            # 商品相关
└── order.ts              # 订单相关
```

```typescript
// stores/index.ts
export { useUserStore } from './user'
export { useCartStore } from './cart'
export { useProductStore } from './product'
export { useOrderStore } from './order'
```

---

## 11. 插件

### 11.1 创建插件

```typescript
// plugins/piniaLogger.ts
import type { PiniaPluginContext } from 'pinia'

export const piniaLoggerPlugin = ({ store }: PiniaPluginContext) => {
  store.$subscribe((mutation, state) => {
    console.log(`[${store.$id}] State changed:`, mutation, state)
  })

  store.$onAction(({ store, name, args }) => {
    console.log(`[${store.$id}] Action "${name}" called with:`, args)
  })
}
```

### 11.2 使用插件

```typescript
// main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { piniaLoggerPlugin } from '@/plugins/piniaLogger'

const pinia = createPinia()
pinia.use(piniaLoggerPlugin)

const app = createApp(App)
app.use(pinia)
app.mount('#app')
```

---

## 12. 持久化

### 12.1 安装 pinia-plugin-persistedstate

```bash
pnpm add pinia-plugin-persistedstate
```

### 12.2 配置插件

```typescript
// main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

const app = createApp(App)
app.use(pinia)
app.mount('#app')
```

### 12.3 使用持久化

```typescript
// stores/user.ts
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const userInfo = ref<{
    id: number
    name: string
  } | null>(null)

  return {
    token,
    userInfo
  }
}, {
  persist: true // 开启持久化
})
```

### 12.4 自定义持久化配置

```typescript
// 仅持久化 token
export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const userInfo = ref<{
    id: number
    name: string
  } | null>(null)
  const preferences = ref({ theme: 'light' })

  return {
    token,
    userInfo,
    preferences
  }
}, {
  persist: {
    key: 'user-store',
    paths: ['token', 'preferences'] // 只持久化这两个字段
  }
})
```

---

## 13. 常见问题

### 13.1 Store 何时创建

Store 在首次调用 `useXxxStore()` 时创建，之后的调用会返回同一个实例。

### 13.2 如何重置 Store

组合式 API 中需要手动实现重置方法；选项式 API 中使用 `$reset()`。

```typescript
const userStore = useUserStore()

// 组合式需要手动重置
userStore.reset()

// 选项式可以这样（如果实现了的话）
userStore.$reset()
```

### 13.3 热更新支持

在开发环境下，Pinia 自动支持 Store 的热更新。

---

## 14. 与 Vuex 的对比

| 特性 | Pinia | Vuex |
|------|-------|------|
| API 复杂度 | 简单 | 复杂 |
| TypeScript 支持 | 完整 | 较好 |
| 模块嵌套 | 不需要 | 需要 |
| mutation | 无 | 有 |
| 组合式 API | 支持 | 不支持 |
| 体积 | 小 | 较大 |

---

## 15. 总结

Pinia 是 Vue 3 项目状态管理的最佳选择：

1. **简单易学**：API 设计直观，上手快
2. **功能完善**：支持 state、getters、actions
3. **TypeScript 友好**：类型推导准确
4. **性能优秀**：基于 Proxy 实现响应式
5. **生态丰富**：插件支持持久化、调试等功能