import { ref } from 'vue'

/**
 * 自定义 Hook：计数器
 * @param initialValue 初始值
 * @returns 计数器相关的状态和方法
 */
export function useCounter(initialValue: number = 0) {
  // 创建响应式数据
  const count = ref(initialValue)

  // 增加计数
  const increment = () => {
    count.value++
  }

  // 减少计数
  const decrement = () => {
    count.value--
  }

  // 重置计数
  const reset = () => {
    count.value = initialValue
  }

  return {
    count,
    increment,
    decrement,
    reset
  }
}