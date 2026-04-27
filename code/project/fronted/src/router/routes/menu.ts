import type { RouteRecordRaw } from 'vue-router'

/**
 * 菜单路由配置
 * 教学类Vue3项目的路由配置，按照Vue3学习顺序排列
 */
const menuRoutes: RouteRecordRaw[] = [
  {
    path: '/template-syntax', // 模板语法页面路径
    name: 'TemplateSyntax', // 路由名称
    component: () => import('@/views/TemplateSyntax/index.vue'), // 懒加载组件
    meta: {
      title: '模板语法', // 页面标题
    },
  },
  {
    path: '/class-style-binding', // 类与样式绑定页面路径
    name: 'ClassStyleBinding', // 路由名称
    component: () => import('@/views/ClassStyleBinding/index.vue'), // 懒加载组件
    meta: {
      title: '类与样式绑定', // 页面标题
    },
  },
  {
    path: '/conditional-rendering', // 条件渲染页面路径
    name: 'ConditionalRendering', // 路由名称
    component: () => import('@/views/ConditionalRendering/index.vue'), // 懒加载组件
    meta: {
      title: '条件渲染', // 页面标题
    },
  },
  {
    path: '/list-rendering', // 列表渲染页面路径
    name: 'ListRendering', // 路由名称
    component: () => import('@/views/ListRendering/index.vue'), // 懒加载组件
    meta: {
      title: '列表渲染', // 页面标题
    },
  },
  {
    path: '/event-handling', // 事件处理页面路径
    name: 'EventHandling', // 路由名称
    component: () => import('@/views/EventHandling/index.vue'), // 懒加载组件
    meta: {
      title: '事件处理', // 页面标题
    },
  },
  {
    path: '/form-input-binding', // 表单输入绑定页面路径
    name: 'FormInputBinding', // 路由名称
    component: () => import('@/views/FormInputBinding/index.vue'), // 懒加载组件
    meta: {
      title: '表单输入绑定', // 页面标题
    },
  },
  {
    path: '/template-refs', // 模板引用页面路径
    name: 'TemplateRefs', // 路由名称
    component: () => import('@/views/TemplateRefs/index.vue'), // 懒加载组件
    meta: {
      title: '模板引用', // 页面标题
    },
  },
  {
    path: '/reactive-base', // 响应式基础页面路径
    name: 'ReactiveBase', // 路由名称
    component: () => import('@/views/ReactiveBase/index.vue'), // 懒加载组件
    meta: {
      title: '响应式基础', // 页面标题
    },
  },
  {
    path: '/computed-watch', // 计算属性和监听器页面路径
    name: 'ComputedWatch', // 路由名称
    component: () => import('@/views/ComputedWatch/index.vue'), // 懒加载组件
    meta: {
      title: '计算属性与监听器', // 页面标题
    },
  },
  {
    path: '/components', // 组件基础页面路径
    name: 'Components', // 路由名称
    component: () => import('@/views/Components/index.vue'), // 懒加载组件
    meta: {
      title: '组件基础', // 页面标题
    },
  },
  {
    path: '/props', // 组件 props 页面路径
    name: 'Props', // 路由名称
    component: () => import('@/views/Props/index.vue'), // 懒加载组件
    meta: {
      title: '组件 Props', // 页面标题
    },
  },
  {
    path: '/emit', // 组件事件页面路径
    name: 'Emit', // 路由名称
    component: () => import('@/views/Emit/index.vue'), // 懒加载组件
    meta: {
      title: '组件事件', // 页面标题
    },
  },
  {
    path: '/slots', // 插槽页面路径
    name: 'Slots', // 路由名称
    component: () => import('@/views/Slots/index.vue'), // 懒加载组件
    meta: {
      title: '插槽', // 页面标题
    },
  },
  {
    path: '/provide-inject', // 依赖注入页面路径
    name: 'ProvideInject', // 路由名称
    component: () => import('@/views/ProvideInject/index.vue'), // 懒加载组件
    meta: {
      title: '依赖注入', // 页面标题
    },
  },
  {
    path: '/composition-api', // Composition API 页面路径
    name: 'CompositionAPI', // 路由名称
    component: () => import('@/views/CompositionAPI/index.vue'), // 懒加载组件
    meta: {
      title: 'Composition API', // 页面标题
    },
  },
]

export default menuRoutes
