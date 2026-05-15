# 如何创建一个复杂的 Vue3 组件

> 本文档详细介绍如何创建一个复杂的 Vue3 组件，包括组件设计、Pinia 状态管理、组合式 API 的使用等。

## 目录

1. [复杂组件设计思路](#1-复杂组件设计思路)
2. [组件架构设计](#2-组件架构设计)
3. [使用 Pinia 管理状态](#3-使用-pinia-管理状态)
4. [完整示例：购物车组件](#4-完整示例购物车组件)
5. [组件通信](#5-组件通信)
6. [性能优化](#6-性能优化)
7. [最佳实践](#7-最佳实践)

---

## 1. 复杂组件设计思路

### 1.1 组件拆分原则

一个复杂组件通常包含以下特点：

- **功能复杂**：包含多个交互逻辑和状态管理
- **层级嵌套**：包含多个子组件
- **状态共享**：需要在多个组件间共享数据
- **异步操作**：涉及 API 请求、定时器等

### 1.2 设计模式

- **容器组件 vs 展示组件**：将数据逻辑和展示分离
- **组合式 API**：使用 `setup()` 和组合函数复用逻辑
- **状态管理**：使用 Pinia 管理全局状态
- **事件驱动**：通过事件总线或 props/emit 进行组件通信

---

## 2. 组件架构设计

### 2.1 目录结构

```
src/
├── components/
│   ├── Cart/                    # 购物车主组件
│   │   ├── index.vue            # 主组件入口
│   │   ├── CartHeader.vue       # 头部组件
│   │   ├── CartItem.vue         # 商品项组件
│   │   ├── CartFooter.vue       # 底部结算组件
│   │   └── CartEmpty.vue        # 空购物车提示
│   └── common/                  # 通用组件
│       └── QuantityInput.vue    # 数量输入组件
├── stores/
│   └── cart.ts                  # 购物车状态管理
├── types/
│   └── cart.ts                  # 类型定义
└── utils/
    └── cart.ts                  # 工具函数
```

### 2.2 组件职责划分

| 组件             | 职责               | 状态来源     |
| ---------------- | ------------------ | ------------ |
| `Cart/index.vue` | 主容器，协调子组件 | Pinia store  |
| `CartHeader.vue` | 显示标题和清空按钮 | 父组件 props |
| `CartItem.vue`   | 单个商品展示和操作 | 父组件 props |
| `CartFooter.vue` | 显示总价和结算按钮 | Pinia store  |
| `CartEmpty.vue`  | 空购物车提示       | 父组件 props |

---

## 3. 使用 Pinia 管理状态

### 3.1 安装和配置

```bash
yarn add pinia
```

在 `main.ts` 中配置：

```typescript
import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.mount("#app");
```

### 3.2 创建购物车 Store

```typescript
// stores/cart.ts
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  stock: number;
}

export const useCartStore = defineStore("cart", () => {
  // State
  const items = ref<CartItem[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Getters
  const totalItems = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0);
  });

  const totalPrice = computed(() => {
    return items.value.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  });

  const discountedPrice = computed(() => {
    if (totalPrice.value >= 1000) {
      return totalPrice.value * 0.9; // 满1000打9折
    }
    return totalPrice.value;
  });

  const isEmpty = computed(() => items.value.length === 0);

  // Actions
  const addItem = (item: Omit<CartItem, "quantity">) => {
    const existingItem = items.value.find((i) => i.id === item.id);
    if (existingItem) {
      if (existingItem.quantity < existingItem.stock) {
        existingItem.quantity++;
      }
    } else {
      items.value.push({ ...item, quantity: 1 });
    }
  };

  const removeItem = (id: number) => {
    const index = items.value.findIndex((i) => i.id === id);
    if (index > -1) {
      items.value.splice(index, 1);
    }
  };

  const updateQuantity = (id: number, quantity: number) => {
    const item = items.value.find((i) => i.id === id);
    if (item) {
      if (quantity <= 0) {
        removeItem(id);
      } else if (quantity <= item.stock) {
        item.quantity = quantity;
      }
    }
  };

  const clearCart = () => {
    items.value = [];
  };

  const fetchCart = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      // 模拟 API 请求
      const mockData: CartItem[] = [
        {
          id: 1,
          name: "Vue3 高级教程",
          price: 199,
          quantity: 2,
          image: "/images/vue3.jpg",
          stock: 10,
        },
        {
          id: 2,
          name: "TypeScript 实战",
          price: 159,
          quantity: 1,
          image: "/images/ts.jpg",
          stock: 5,
        },
        {
          id: 3,
          name: "Node.js 入门",
          price: 99,
          quantity: 3,
          image: "/images/node.jpg",
          stock: 20,
        },
      ];
      items.value = mockData;
    } catch (e) {
      error.value = "获取购物车失败";
    } finally {
      isLoading.value = false;
    }
  };

  return {
    items,
    isLoading,
    error,
    totalItems,
    totalPrice,
    discountedPrice,
    isEmpty,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    fetchCart,
  };
});
```

---

## 4. 完整示例：购物车组件

### 4.1 主组件 Cart/index.vue

```vue
<template>
  <div class="cart-container">
    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading">
      <div class="spinner"></div>
      <p>加载中...</p>
    </div>

    <!-- 错误提示 -->
    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button @click="fetchCart">重新加载</button>
    </div>

    <!-- 空购物车 -->
    <CartEmpty v-else-if="isEmpty" />

    <!-- 购物车内容 -->
    <div v-else class="cart-content">
      <CartHeader :total-items="totalItems" @clear="clearCart" />

      <div class="cart-items">
        <CartItem
          v-for="item in items"
          :key="item.id"
          :item="item"
          @update-quantity="updateQuantity"
          @remove="removeItem"
        />
      </div>

      <CartFooter
        :total-price="totalPrice"
        :discounted-price="discountedPrice"
        :total-items="totalItems"
        @checkout="handleCheckout"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useCartStore } from "@/stores/cart";
import CartHeader from "./CartHeader.vue";
import CartItem from "./CartItem.vue";
import CartFooter from "./CartFooter.vue";
import CartEmpty from "./CartEmpty.vue";

const cartStore = useCartStore();

// 解构响应式数据
const {
  items,
  isLoading,
  error,
  totalItems,
  totalPrice,
  discountedPrice,
  isEmpty,
  fetchCart,
  clearCart,
  updateQuantity,
  removeItem,
} = cartStore;

// 组件挂载时加载购物车数据
onMounted(() => {
  fetchCart();
});

// 结算处理
const handleCheckout = () => {
  alert(
    `结算成功！共 ${totalItems} 件商品，合计 ¥${discountedPrice.toFixed(2)}`,
  );
  clearCart();
};
</script>

<style scoped>
.cart-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #409eff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error {
  text-align: center;
  padding: 40px;
  color: #f56c6c;
}

.cart-content {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
</style>
```

### 4.2 头部组件 CartHeader.vue

```vue
<template>
  <div class="cart-header">
    <div class="header-left">
      <h2>购物车</h2>
      <span class="item-count">共 {{ totalItems }} 件商品</span>
    </div>
    <button
      class="clear-btn"
      @click="$emit('clear')"
      :disabled="totalItems === 0"
    >
      清空购物车
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  totalItems: number;
}>();

defineEmits<{
  clear: [];
}>();
</script>

<style scoped>
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e4e7ed;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.item-count {
  font-size: 14px;
  color: #909399;
}

.clear-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background: #f5f7fa;
  color: #606266;
  cursor: pointer;
  transition: all 0.2s;
}

.clear-btn:hover:not(:disabled) {
  background: #f0f0f0;
}

.clear-btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
```

### 4.3 商品项组件 CartItem.vue

```vue
<template>
  <div class="cart-item">
    <img :src="item.image" :alt="item.name" class="item-image" />

    <div class="item-info">
      <h3 class="item-name">{{ item.name }}</h3>
      <p class="item-price">¥{{ item.price.toFixed(2) }}</p>
      <p class="item-stock">库存：{{ item.stock }} 件</p>
    </div>

    <div class="item-actions">
      <QuantityInput
        :value="item.quantity"
        :max="item.stock"
        @update="(val: number) => $emit('update-quantity', item.id, val)"
      />

      <button class="remove-btn" @click="$emit('remove', item.id)">删除</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CartItem } from "@/stores/cart";
import QuantityInput from "@/components/common/QuantityInput.vue";

defineProps<{
  item: CartItem;
}>();

defineEmits<{
  "update-quantity": [id: number, quantity: number];
  remove: [id: number];
}>();
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f5f7fa;
  gap: 16px;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.item-info {
  flex: 1;
}

.item-name {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 500;
}

.item-price {
  margin: 0 0 4px 0;
  font-size: 18px;
  color: #f56c6c;
  font-weight: 600;
}

.item-stock {
  margin: 0;
  font-size: 12px;
  color: #909399;
}

.item-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

.remove-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  background: #fff;
  color: #f56c6c;
  border: 1px solid #f56c6c;
  cursor: pointer;
  transition: all 0.2s;
}

.remove-btn:hover {
  background: #fef0f0;
}
</style>
```

### 4.4 数量输入组件 QuantityInput.vue

```vue
<template>
  <div class="quantity-input">
    <button class="qty-btn" @click="decrease" :disabled="value <= 1">-</button>
    <input
      type="number"
      :value="value"
      @input="handleInput"
      :min="1"
      :max="max"
      class="qty-input"
    />
    <button class="qty-btn" @click="increase" :disabled="value >= max">
      +
    </button>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

const props = defineProps<{
  value: number;
  max?: number;
}>();

const emit = defineEmits<{
  update: [value: number];
}>();

const decrease = () => {
  if (props.value > 1) {
    emit("update", props.value - 1);
  }
};

const increase = () => {
  const maxVal = props.max ?? Infinity;
  if (props.value < maxVal) {
    emit("update", props.value + 1);
  }
};

const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const val = parseInt(target.value) || 1;
  const maxVal = props.max ?? Infinity;
  const finalVal = Math.min(Math.max(1, val), maxVal);
  emit("update", finalVal);
};
</script>

<style scoped>
.quantity-input {
  display: flex;
  align-items: center;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
}

.qty-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: #f5f7fa;
  color: #606266;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s;
}

.qty-btn:hover:not(:disabled) {
  background: #e4e7ed;
}

.qty-btn:disabled {
  cursor: not-allowed;
  color: #c0c4cc;
}

.qty-input {
  width: 50px;
  height: 36px;
  border: none;
  text-align: center;
  font-size: 14px;
  outline: none;
}
</style>
```

### 4.5 底部结算组件 CartFooter.vue

```vue
<template>
  <div class="cart-footer">
    <div class="footer-left">
      <div class="total-info">
        <span>共 {{ totalItems }} 件商品</span>
        <span class="divider">|</span>
        <span>合计：</span>
        <span v-if="totalPrice !== discountedPrice" class="original-price">
          ¥{{ totalPrice.toFixed(2) }}
        </span>
        <span class="final-price">¥{{ discountedPrice.toFixed(2) }}</span>
      </div>
      <div v-if="totalPrice !== discountedPrice" class="discount-info">
        满1000享9折优惠，已节省 ¥{{ (totalPrice - discountedPrice).toFixed(2) }}
      </div>
    </div>
    <button
      class="checkout-btn"
      @click="$emit('checkout')"
      :disabled="totalItems === 0"
    >
      结算
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  totalPrice: number;
  discountedPrice: number;
  totalItems: number;
}>();

defineEmits<{
  checkout: [];
}>();
</script>

<style scoped>
.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: #fafafa;
  border-radius: 0 0 8px 8px;
}

.total-info {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.divider {
  color: #dcdfe6;
}

.original-price {
  text-decoration: line-through;
  color: #909399;
  font-size: 14px;
}

.final-price {
  font-size: 24px;
  font-weight: 600;
  color: #f56c6c;
}

.discount-info {
  margin-top: 4px;
  font-size: 12px;
  color: #67c23a;
}

.checkout-btn {
  padding: 12px 32px;
  border: none;
  border-radius: 4px;
  background: #409eff;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.checkout-btn:hover:not(:disabled) {
  background: #66b1ff;
}

.checkout-btn:disabled {
  cursor: not-allowed;
  background: #c0c4cc;
}
</style>
```

### 4.6 空购物车组件 CartEmpty.vue

```vue
<template>
  <div class="cart-empty">
    <div class="empty-icon">
      <svg viewBox="0 0 1024 1024" width="120" height="120">
        <path
          fill="#e4e7ed"
          d="M854.666 213.333h-85.333v-64a85.333 85.333 0 0 0-85.333-85.333H341.333a85.333 85.333 0 0 0-85.333 85.333v64h-85.333a42.667 42.667 0 0 0-42.667 42.667v533.334a42.667 42.667 0 0 0 42.667 42.667h682.667a42.667 42.667 0 0 0 42.667-42.667V256a42.667 42.667 0 0 0-42.667-42.667zM341.333 149.333a21.333 21.333 0 0 1 21.333-21.333h213.334a21.333 21.333 0 0 1 21.333 21.333v64h-256v-64zM789.333 794.667a21.333 21.333 0 0 1-21.333 21.333H256a21.333 21.333 0 0 1-21.333-21.333V298.667h554.666v496z"
        />
        <path
          fill="#e4e7ed"
          d="M597.333 341.333a42.667 42.667 0 0 0-42.667 42.667v256a42.667 42.667 0 1 0 85.333 0v-256a42.667 42.667 0 0 0-42.667-42.667z"
        />
        <path
          fill="#e4e7ed"
          d="M426.667 341.333a42.667 42.667 0 0 0-42.667 42.667v256a42.667 42.667 0 1 0 85.333 0v-256a42.667 42.667 0 0 0-42.667-42.667z"
        />
      </svg>
    </div>
    <p class="empty-text">购物车是空的</p>
    <button class="go-shopping-btn">去购物</button>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  "go-shopping": [];
}>();
</script>

<style scoped>
.cart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px;
}

.empty-icon {
  margin-bottom: 24px;
}

.empty-text {
  margin: 0 0 24px 0;
  font-size: 16px;
  color: #909399;
}

.go-shopping-btn {
  padding: 12px 32px;
  border: none;
  border-radius: 4px;
  background: #409eff;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.go-shopping-btn:hover {
  background: #66b1ff;
}
</style>
```

---

## 5. 组件通信

### 5.1 Props 和 Emit

```typescript
// 父组件传递数据给子组件
<ChildComponent :data="parentData" />

// 子组件定义 props
defineProps<{
  data: SomeType
}>()

// 子组件触发事件通知父组件
defineEmits<{
  'update': [value: number]
}>()

// 父组件监听事件
<ChildComponent @update="handleUpdate" />
```

### 5.2 使用 Pinia 进行状态共享

```typescript
// 在任何组件中使用同一个 store
const cartStore = useCartStore();

// 直接访问状态
console.log(cartStore.items);

// 调用 actions
cartStore.addItem(item);
```

### 5.3 跨组件通信

```typescript
// 使用 provide/inject 进行跨层级通信
// 父组件
provide("theme", "dark");

// 子组件
const theme = inject("theme");
```

---

## 6. 性能优化

### 6.1 使用 computed 缓存计算结果

```typescript
const totalPrice = computed(() => {
  return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
});
```

### 6.2 使用 v-for 时添加 key

```vue
<CartItem v-for="item in items" :key="item.id" :item="item" />
```

### 6.3 使用 memo 优化渲染

```typescript
import { computed, memo } from "vue";

const expensiveComputation = memo(() => {
  // 复杂计算
});
```

### 6.4 使用 keep-alive 缓存组件

```vue
<keep-alive>
  <CartItem v-for="item in items" :key="item.id" :item="item" />
</keep-alive>
```

### 6.5 懒加载组件

```typescript
const CartItem = defineAsyncComponent(() => import("./CartItem.vue"));
```

---

## 7. 最佳实践

### 7.1 组件设计原则

1. **单一职责**：每个组件只负责一个功能
2. **可复用性**：组件设计应考虑复用场景
3. **可测试性**：组件逻辑应易于单元测试
4. **类型安全**：使用 TypeScript 确保类型安全

### 7.2 状态管理原则

1. **最小化状态**：只保留必要的状态
2. **状态提升**：将共享状态提升到合适的层级
3. **单向数据流**：数据从父流向子，事件从子流向父

### 7.3 代码组织建议

1. **按功能组织**：将相关组件放在同一个目录
2. **类型定义**：使用 TypeScript 定义清晰的类型
3. **工具函数**：将通用逻辑抽取为工具函数
4. **注释文档**：为复杂逻辑添加必要的注释

---

## 8. 总结

创建复杂 Vue3 组件的关键步骤：

1. **规划组件结构**：拆分组件，明确职责
2. **设计状态管理**：使用 Pinia 管理全局状态
3. **实现组件通信**：使用 props/emit 和 Pinia
4. **优化性能**：使用 computed、memo、keep-alive 等
5. **遵循最佳实践**：保证代码质量和可维护性

通过合理的组件拆分、状态管理和性能优化，可以创建出结构清晰、易于维护的复杂 Vue3 组件。
