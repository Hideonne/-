# Vue 3 + TypeScript + Vite

## 项目结构

```
├─api api 目录，包含所有 API 相关的代码
├─assets assets 目录，包含所有静态资源，如图片、字体等
├─components components 目录，包含所有项目级别的 Vue 组件的代码
│ └─Table Table 组件
├─const const 目录 项目级别的常量目录
├─hooks hooks 目录
├─layouts layouts 目录，布局组件的目录
│ └─Menu Menu 组件目录，包含 Menu 组件的代码
├─router router 目录，包含所有路由配置的代码
│ └─routes routes 目录，路由配置文件
├─store store 目录，所有状态管理的代码
├─styles styles 目录，项目级别的样式
├─utils utils 目录，项目级别的工具类
└─views views 目录，项目所有页面组件
types types 目录，包含所有项目级别的 TypeScript类型定义

.env.local 本地环境变量文件
.env.dev 开发环境变量文件
.env.test 测试环境变量文件
.env.prod 生产环境变量文件

.gitattributes Git 属性文件
.gitignore 忽略文件列表

.prettierrc.json Prettier 配置文件
.commitlint.config.js Commitlint 配置文件
.eslint.config.js ESLint 配置文件
package.json 项目依赖配置文件
tsconfig.json TypeScript 配置文件
vite.config.js Vite 配置文件
yarn.lock Yarn 锁文件(项目依赖锁文件)
```

## 项目说明

本项目是一个 Vue 3 + TypeScript + Vite 项目，用于快速搭建 Vue 3 项目的开发环境。
里面所有的代码都只是示例代码

切换到本项目目录再运行下面的命令 fronted

使用yarn安装依赖

```bash
yarn
```

yarn dev启动项目

```bash
yarn dev
```
