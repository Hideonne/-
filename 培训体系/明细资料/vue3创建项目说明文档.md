# 如何创建一个基础的 Vue3 项目

> 本文档详细介绍如何使用 Vite 创建一个基础的 Vue3 项目。

## 目录

1. [环境准备](#1-环境准备)
2. [创建项目](#2-创建项目)
3. [项目结构](#3-项目结构)
4. [运行项目](#4-运行项目)
5. [构建项目](#5-构建项目)
6. [常用配置](#6-常用配置)

---

## 1. 环境准备

### 1.1 安装 Node.js

Vue3 项目需要 Node.js 环境，请确保安装 **Node.js 20.19.0** 版本。

查看当前版本：

```bash
node -v
npm -v
```

如果需要管理多个 Node.js 版本，推荐使用 nvm-windows 或 fnm。

### 1.2 安装 Yarn

Yarn 是一个快速、可靠的包管理器，本项目使用 Yarn 作为包管理工具。

```bash
npm install -g yarn
```

查看 Yarn 版本：

```bash
yarn -v
```

---

## 2. 创建项目

### 2.1 使用 Vite 创建（推荐）

Vite 是 Vue3 官方推荐的构建工具，启动速度快，开发体验好。

使用 Yarn：

```bash
yarn create vite vue3-project --template vue-ts
```

使用 npm：

```bash
npm create vite@latest vue3-project -- --template vue-ts
```

参数说明：

- `vue3-project`：项目名称
- `--template vue-ts`：使用 Vue + TypeScript 模板

### 2.2 使用 Vue CLI 创建（不推荐）

Vue CLI 是旧版的脚手架工具，不再推荐使用：

```bash
npm install -g @vue/cli
vue create vue3-project
```

---

## 3. 项目结构

创建完成后，项目结构如下：

```
vue3-project/
├── public/                 # 静态资源目录
│   └── favicon.ico         # 网站图标
├── src/                    # 源代码目录
│   ├── assets/             # 资源文件（图片、字体等）
│   ├── components/         # 公共组件
│   ├── router/             # 路由配置
│   │   └── index.ts        # 路由主文件
│   ├── stores/             # 状态管理（Pinia）
│   │   └── index.ts        # Store 主文件
│   ├── views/              # 页面组件
│   ├── App.vue             # 根组件
│   ├── main.ts             # 入口文件
│   └── vite-env.d.ts       # Vite 类型声明文件
├── index.html              # HTML 入口文件
├── package.json            # 项目配置文件
├── tsconfig.json           # TypeScript 配置文件
├── vite.config.ts          # Vite 配置文件
└── README.md               # 项目说明文件
```

### 3.1 入口文件 main.ts

```typescript
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount("#app");
```

### 3.2 根组件 App.vue

```vue
<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup lang="ts">
// 不需要额外配置
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
```

### 3.3 HTML 入口 index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vue3 项目</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

---

## 4. 运行项目

### 4.1 安装依赖

进入项目目录并安装依赖：

```bash
cd vue3-project
yarn install
```

或

```bash
npm install
```

### 4.2 启动开发服务器

```bash
yarn dev
```

或

```bash
npm run dev
```

启动成功后，终端会显示：

```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

打开浏览器访问 `http://localhost:5173/` 即可看到项目页面。

### 4.3 开发服务器配置

在 `vite.config.ts` 中可以配置开发服务器：

```typescript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000, // 端口号
    host: "0.0.0.0", // 允许外部访问
    open: true, // 自动打开浏览器
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
```

---

## 5. 构建项目

### 5.1 构建生产版本

```bash
yarn build
```

或

```bash
npm run build
```

构建完成后，生成的文件会放在 `dist` 目录下。

### 5.2 预览生产版本

```bash
yarn preview
```

---

## 6. 常用配置

### 6.1 配置路径别名

在 `vite.config.ts` 中配置：

```typescript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
```

在 `tsconfig.json` 中配置 TypeScript 路径提示：

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### 6.2 配置代理解决跨域

在开发环境中解决 API 跨域问题：

```typescript
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
```

### 6.3 配置环境变量

创建 `.env.development` 文件（开发环境）：

```
VITE_APP_TITLE=Vue3 开发环境
VITE_API_BASE_URL=http://localhost:8080
```

创建 `.env.production` 文件（生产环境）：

```
VITE_APP_TITLE=Vue3 生产环境
VITE_API_BASE_URL=https://api.example.com
```

在代码中使用：

```typescript
console.log(import.meta.env.VITE_APP_TITLE);
console.log(import.meta.env.VITE_API_BASE_URL);
```

## 7. 常用命令汇总

| 命令           | 说明             |
| -------------- | ---------------- |
| `yarn install` | 安装依赖         |
| `yarn dev`     | 启动开发服务器   |
| `yarn build`   | 构建生产版本     |
| `yarn preview` | 预览生产版本     |
| `yarn lint`    | 运行 ESLint 检查 |
| `yarn format`  | 格式化代码       |

---

## 8. 常见问题

### 8.1 端口被占用

修改 `vite.config.ts` 中的端口：

```typescript
server: {
  port: 3000;
}
```

### 8.2 构建后白屏

检查 `index.html` 中的路径引用是否正确：

```html
<script type="module" src="/src/main.ts"></script>
```

### 8.3 TypeScript 类型报错

确保 `tsconfig.json` 配置正确，必要时重启 IDE。
