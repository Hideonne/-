# HTML/CSS基础编程例题

> 本文档包含HTML/CSS基础语法相关的编程练习题，适用于一阶段基础理论学习考核。

## 目录

1. [HTML 基础标签](#1-html-基础标签)
2. [HTML 表单元素](#2-html-表单元素)
3. [CSS 基础选择器](#3-css-基础选择器)
4. [CSS 盒模型](#4-css-盒模型)
5. [CSS 定位](#5-css-定位)
6. [CSS Flexbox 布局](#6-css-flexbox-布局)
7. [CSS Grid 布局](#7-css-grid-布局)
8. [CSS 响应式设计](#8-css-响应式设计)
9. [CSS 动画与过渡](#9-css-动画与过渡)
10. [HTML5 语义化标签](#10-html5-语义化标签)

---

## 1. HTML 基础标签

### 特性说明

HTML (HyperText Markup Language) 是用于创建网页的标准标记语言。以下是一些常用的 HTML 基础标签：

- 文档结构标签：`<!DOCTYPE>`, `<html>`, `<head>`, `<body>`
- 文本标签：`<h1>`-`<h6>`, `<p>`, `<span>`, `<strong>`, `<em>`
- 链接标签：`<a>`
- 图像标签：`<img>`
- 列表标签：`<ul>`, `<ol>`, `<li>`
- 表格标签：`<table>`, `<tr>`, `<td>`, `<th>`
- 容器标签：`<div>`, `<section>`, `<article>`

### 语法示例

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>HTML 基础示例</title>
  </head>
  <body>
    <h1>标题一级</h1>
    <h2>标题二级</h2>

    <p>这是一个段落文本，包含<strong>加粗</strong>和<em>斜体</em>效果。</p>

    <a href="https://www.example.com" target="_blank">访问示例网站</a>

    <img src="image.jpg" alt="示例图片" width="200" height="150" />

    <h3>无序列表</h3>
    <ul>
      <li>项目一</li>
      <li>项目二</li>
      <li>项目三</li>
    </ul>

    <h3>有序列表</h3>
    <ol>
      <li>第一步</li>
      <li>第二步</li>
      <li>第三步</li>
    </ol>

    <h3>表格</h3>
    <table border="1">
      <tr>
        <th>姓名</th>
        <th>年龄</th>
      </tr>
      <tr>
        <td>张三</td>
        <td>25</td>
      </tr>
      <tr>
        <td>李四</td>
        <td>30</td>
      </tr>
    </table>
  </body>
</html>
```

### 练习题

**题目1**: 创建一个包含标题、段落、链接和图片的简单网页

**题目2**: 创建一个包含有序列表和无序列表的页面

**题目3**: 创建一个包含3行2列的表格，显示学生信息（姓名、年龄、成绩）

**题目4**: 以下代码有什么问题？如何修复？

```html
<h1>标题</h1>
<p>这是一个段落</p>
<img src="photo.jpg" />
<a href="https://example.com">链接</a>
```

---

## 2. HTML 表单元素

### 特性说明

HTML 表单用于收集用户输入。常用的表单元素包括：

- `<form>`: 表单容器
- `<input>`: 输入字段（文本、密码、单选、复选等）
- `<textarea>`: 多行文本输入
- `<select>`: 下拉选择框
- `<option>`: 下拉选项
- `<button>`: 按钮
- `<label>`: 表单标签

### 语法示例

```html
<form action="submit.php" method="post">
  <div>
    <label for="name">姓名：</label>
    <input type="text" id="name" name="name" required />
  </div>

  <div>
    <label for="email">邮箱：</label>
    <input type="email" id="email" name="email" required />
  </div>

  <div>
    <label for="password">密码：</label>
    <input type="password" id="password" name="password" required />
  </div>

  <div>
    <label>性别：</label>
    <input type="radio" id="male" name="gender" value="male" />
    <label for="male">男</label>
    <input type="radio" id="female" name="gender" value="female" />
    <label for="female">女</label>
  </div>

  <div>
    <label>爱好：</label>
    <input type="checkbox" id="hobby1" name="hobby" value="reading" />
    <label for="hobby1">阅读</label>
    <input type="checkbox" id="hobby2" name="hobby" value="sports" />
    <label for="hobby2">运动</label>
  </div>

  <div>
    <label for="city">城市：</label>
    <select id="city" name="city">
      <option value="beijing">北京</option>
      <option value="shanghai">上海</option>
      <option value="guangzhou">广州</option>
    </select>
  </div>

  <div>
    <label for="message">留言：</label>
    <textarea id="message" name="message" rows="4" cols="50"></textarea>
  </div>

  <div>
    <button type="submit">提交</button>
    <button type="reset">重置</button>
  </div>
</form>
```

### 练习题

**题目1**: 创建一个登录表单，包含用户名、密码和提交按钮

**题目2**: 创建一个注册表单，包含姓名、邮箱、密码、确认密码、性别、爱好等字段

**题目3**: 以下代码有什么问题？如何修复？

```html
<form>
  <input type="text" name="username" />
  <input type="password" name="password" />
  <input type="submit" value="登录" />
</form>
```

**题目4**: 如何使表单字段变为必填项？

---

## 3. CSS 基础选择器

### 特性说明

CSS (Cascading Style Sheets) 用于控制网页的样式。常用的 CSS 选择器包括：

- 元素选择器：直接使用 HTML 标签名
- ID 选择器：使用 `#id` 格式
- 类选择器：使用 `.class` 格式
- 后代选择器：使用 `parent child` 格式
- 子选择器：使用 `parent > child` 格式
- 相邻兄弟选择器：使用 `element + sibling` 格式
- 通用选择器：使用 `*` 格式
- 属性选择器：使用 `[attribute]` 格式

### 语法示例

```css
/* 元素选择器 */
h1 {
  color: blue;
  font-size: 24px;
}

/* ID 选择器 */
#header {
  background-color: #f0f0f0;
  padding: 20px;
}

/* 类选择器 */
.text-center {
  text-align: center;
}

/* 后代选择器 */
nav ul {
  list-style: none;
}

/* 子选择器 */
nav > ul {
  margin: 0;
}

/* 相邻兄弟选择器 */
h2 + p {
  margin-top: 10px;
}

/* 通用选择器 */
* {
  box-sizing: border-box;
}

/* 属性选择器 */
input[type="text"] {
  width: 100%;
  padding: 8px;
}
```

### 练习题

**题目1**: 使用 CSS 选择器为不同类型的标签设置不同的颜色

**题目2**: 使用 ID 选择器和类选择器为页面元素设置样式

**题目3**: 以下代码有什么问题？如何修复？

```css
#container {
  width: 800px;
}
.box {
  width: 200px;
  height: 200px;
}
.red {
  color: red;
}
```

**题目4**: 如何使用属性选择器为所有 `type="button"` 的元素设置样式？

---

## 4. CSS 盒模型

### 特性说明

CSS 盒模型是 CSS 布局的基础，包括：

- 内容区 (content): 元素的实际内容
- 内边距 (padding): 内容与边框之间的空间
- 边框 (border): 围绕内容和内边距的边界
- 外边距 (margin): 元素与其他元素之间的空间

### 语法示例

```css
.box {
  /* 内容区 */
  width: 200px;
  height: 150px;

  /* 内边距 */
  padding: 20px;
  /* 或者单独设置 */
  /* padding-top: 10px; */
  /* padding-right: 20px; */
  /* padding-bottom: 10px; */
  /* padding-left: 20px; */

  /* 边框 */
  border: 2px solid #333;
  /* 或者单独设置 */
  /* border-width: 2px; */
  /* border-style: solid; */
  /* border-color: #333; */

  /* 外边距 */
  margin: 10px;
  /* 或者单独设置 */
  /* margin-top: 5px; */
  /* margin-right: 10px; */
  /* margin-bottom: 5px; */
  /* margin-left: 10px; */

  /* 盒模型计算方式 */
  box-sizing: border-box;
}
```

### 练习题

**题目1**: 计算一个元素的总宽度，已知：width: 200px, padding: 10px, border: 2px, margin: 5px

**题目2**: 使用 box-sizing: border-box 重写一个元素的样式

**题目3**: 以下代码中，两个 div 之间的距离是多少？

```css
.div1 {
  margin-right: 10px;
}
.div2 {
  margin-left: 15px;
}
```

**题目4**: 如何使一个元素水平居中？

---

## 5. CSS 定位

### 特性说明

CSS 定位属性用于控制元素的位置，包括：

- `static`: 默认值，正常文档流
- `relative`: 相对定位，相对于元素原来的位置
- `absolute`: 绝对定位，相对于最近的已定位祖先元素
- `fixed`: 固定定位，相对于浏览器窗口
- `sticky`: 粘性定位，结合了 relative 和 fixed 的特性

### 语法示例

```css
/* 相对定位 */
.relative {
  position: relative;
  top: 10px;
  left: 20px;
}

/* 绝对定位 */
.parent {
  position: relative;
  width: 400px;
  height: 300px;
  border: 1px solid #333;
}

.absolute {
  position: absolute;
  top: 50px;
  right: 20px;
  width: 100px;
  height: 100px;
  background-color: red;
}

/* 固定定位 */
.fixed {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  background-color: blue;
  border-radius: 50%;
}

/* 粘性定位 */
.sticky {
  position: sticky;
  top: 0;
  background-color: #f0f0f0;
  padding: 10px;
  z-index: 100;
}
```

### 练习题

**题目1**: 使用绝对定位创建一个居中的模态框

**题目2**: 使用固定定位创建一个回到顶部按钮

**题目3**: 以下代码中，.box2 的位置在哪里？

```css
.container {
  position: relative;
  width: 500px;
  height: 400px;
}

.box1 {
  position: absolute;
  top: 20px;
  left: 20px;
}

.box2 {
  position: absolute;
  bottom: 20px;
  right: 20px;
}
```

**题目4**: 如何使用 z-index 控制元素的堆叠顺序？

---

## 6. CSS Flexbox 布局

### 特性说明

Flexbox (弹性盒模型) 是一种现代的 CSS 布局方式，用于创建灵活的一维布局。主要特性包括：

- 容器属性：`display: flex`, `flex-direction`, `justify-content`, `align-items`, `flex-wrap`
- 项目属性：`flex-grow`, `flex-shrink`, `flex-basis`, `order`, `align-self`

### 语法示例

```css
/* 基本 Flex 容器 */
.flex-container {
  display: flex;
  background-color: #f0f0f0;
}

.flex-item {
  background-color: #4caf50;
  color: white;
  padding: 20px;
  margin: 10px;
  flex: 1;
}

/* 水平居中 */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}

/* 垂直布局 */
.vertical {
  display: flex;
  flex-direction: column;
  height: 400px;
}

/* 换行 */
.wrap {
  display: flex;
  flex-wrap: wrap;
}

/* 空间分布 */
.space-between {
  display: flex;
  justify-content: space-between;
}
```

### 练习题

**题目1**: 使用 Flexbox 创建一个导航栏，包含 logo 和菜单项

**题目2**: 使用 Flexbox 创建一个三列布局，中间列自适应宽度

**题目3**: 以下代码中，flex-item 的宽度是多少？

```css
.flex-container {
  display: flex;
  width: 600px;
}

.flex-item {
  flex: 1;
  margin: 10px;
}
```

**题目4**: 如何使用 Flexbox 实现一个响应式的卡片网格？

---

## 7. CSS Grid 布局

### 特性说明

Grid (网格) 布局是一种二维布局系统，用于创建复杂的布局结构。主要特性包括：

- 容器属性：`display: grid`, `grid-template-columns`, `grid-template-rows`, `grid-gap`
- 项目属性：`grid-column`, `grid-row`, `grid-area`

### 语法示例

```css
/* 基本 Grid 容器 */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
}

.grid-item {
  background-color: #4caf50;
  color: white;
  padding: 20px;
  text-align: center;
}

/* 复杂布局 */
.complex-grid {
  display: grid;
  grid-template-columns: 200px 1fr 150px;
  grid-template-rows: 100px 1fr 80px;
  grid-template-areas:
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  height: 500px;
  grid-gap: 10px;
}

.header {
  grid-area: header;
  background-color: #f0f0f0;
}

.sidebar {
  grid-area: sidebar;
  background-color: #e0e0e0;
}

.main {
  grid-area: main;
  background-color: #ffffff;
}

.aside {
  grid-area: aside;
  background-color: #e0e0e0;
}

.footer {
  grid-area: footer;
  background-color: #f0f0f0;
}
```

### 练习题

**题目1**: 使用 Grid 布局创建一个 2x3 的图片网格

**题目2**: 使用 Grid 布局创建一个包含 header、sidebar、main、footer 的页面布局

**题目3**: 以下代码中，grid-item 的位置在哪里？

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 100px);
}

.grid-item {
  grid-column: 2 / 4;
  grid-row: 1 / 3;
}
```

**题目4**: 如何使用 Grid 布局实现一个响应式的仪表盘？

---

## 8. CSS 响应式设计

### 特性说明

响应式设计使网站能够适应不同屏幕尺寸。主要技术包括：

- 媒体查询 (Media Queries)
- 相对单位 (rem, em, %, vh, vw)
- 流式布局
- 图片响应式

### 语法示例

```css
/* 媒体查询 */
@media screen and (max-width: 768px) {
  .container {
    width: 100%;
    padding: 10px;
  }

  .sidebar {
    display: none;
  }
}

/* 相对单位 */
.container {
  width: 80%;
  margin: 0 auto;
}

.text {
  font-size: 1rem; /* 相对于根元素字体大小 */
  line-height: 1.5em; /* 相对于当前元素字体大小 */
}

/* 响应式图片 */
img {
  max-width: 100%;
  height: auto;
}

/* 流式布局 */
.row {
  display: flex;
  flex-wrap: wrap;
}

.col {
  flex: 1;
  min-width: 250px;
}
```

### 练习题

**题目1**: 创建一个响应式布局，在大屏幕上显示三列，在小屏幕上显示一列

**题目2**: 使用媒体查询为不同屏幕尺寸设置不同的导航栏样式

**题目3**: 以下代码的作用是什么？

```css
@media (min-width: 600px) and (max-width: 992px) {
  .content {
    padding: 20px;
  }
}
```

**题目4**: 如何使一个网站在移动设备上有更好的显示效果？

---

## 9. CSS 动画与过渡

### 特性说明

CSS 动画和过渡用于创建视觉效果：

- 过渡 (transition): 元素从一种状态平滑过渡到另一种状态
- 动画 (animation): 更复杂的动画序列
- 变换 (transform): 元素的旋转、缩放、平移等

### 语法示例

```css
/* 过渡 */
.button {
  background-color: #4caf50;
  color: white;
  padding: 10px 20px;
  transition:
    background-color 0.3s ease,
    transform 0.3s ease;
}

.button:hover {
  background-color: #45a049;
  transform: scale(1.05);
}

/* 动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.fade-in {
  animation: fadeIn 1s ease-in-out;
}

/* 变换 */
.box {
  width: 100px;
  height: 100px;
  background-color: red;
  transition: transform 0.5s ease;
}

.box:hover {
  transform: rotate(45deg) scale(1.2);
}
```

### 练习题

**题目1**: 创建一个悬停效果，使按钮背景色变化并放大

**题目2**: 创建一个淡入动画，使元素从透明变为不透明

**题目3**: 以下代码的作用是什么？

```css
@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

.ball {
  animation: bounce 2s infinite;
}
```

**题目4**: 如何使用 CSS 实现一个旋转的加载动画？

---

## 10. HTML5 语义化标签

### 特性说明

HTML5 引入了一系列语义化标签，使代码更具可读性和可维护性：

- `<header>`: 页面或区块的头部
- `<nav>`: 导航链接
- `<main>`: 主要内容
- `<section>`: 文档中的区块
- `<article>`: 独立的内容单元
- `<aside>`: 侧边栏内容
- `<footer>`: 页面或区块的底部
- `<figure>`: 图片、图表等
- `<figcaption>`: 图片的说明文字

### 语法示例

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>HTML5 语义化示例</title>
  </head>
  <body>
    <header>
      <h1>网站标题</h1>
      <nav>
        <ul>
          <li><a href="#">首页</a></li>
          <li><a href="#">关于</a></li>
          <li><a href="#">联系</a></li>
        </ul>
      </nav>
    </header>

    <main>
      <section>
        <h2>新闻</h2>
        <article>
          <h3>新闻标题1</h3>
          <p>新闻内容...</p>
        </article>
        <article>
          <h3>新闻标题2</h3>
          <p>新闻内容...</p>
        </article>
      </section>

      <aside>
        <h3>侧边栏</h3>
        <p>侧边栏内容...</p>
      </aside>
    </main>

    <footer>
      <p>© 2026 网站版权</p>
    </footer>
  </body>
</html>
```

### 练习题

**题目1**: 使用 HTML5 语义化标签创建一个博客页面结构

**题目2**: 比较语义化标签和非语义化标签的区别

**题目3**: 以下代码中，哪些是 HTML5 语义化标签？

```html
<div id="header">...</div>
<nav>...</nav>
<div class="content">...</div>
<footer>...</footer>
```

**题目4**: 为什么使用语义化标签对 SEO 有帮助？

---

## 综合练习

### 练习1: 个人简历页面

创建一个响应式的个人简历页面，包含以下部分：

- 头部：姓名、联系方式
- 导航：个人信息、教育背景、工作经历、技能
- 主要内容：详细信息
- 侧边栏：技能图标
- 底部：版权信息

要求：

- 使用 HTML5 语义化标签
- 使用 Flexbox 或 Grid 布局
- 响应式设计，适应不同屏幕尺寸
- 美观的视觉效果

### 练习2: 产品展示页面

创建一个产品展示页面，包含以下部分：

- 导航栏：品牌 logo、菜单项
- 英雄区：产品主图、标题、简介
- 产品特性：图文并茂的特性展示
- 产品网格：多个产品卡片
- 客户评价：轮播展示
- 底部：联系方式、版权信息

要求：

- 使用 CSS Grid 布局产品网格
- 使用 Flexbox 布局其他部分
- 响应式设计
- 适当的动画效果

### 练习3: 登录注册页面

创建一个登录注册页面，包含以下功能：

- 登录表单：用户名、密码、记住我、忘记密码
- 注册表单：用户名、邮箱、密码、确认密码
- 表单验证
- 切换登录/注册模式
- 响应式设计

要求：

- 使用 Flexbox 居中布局
- 美观的表单样式
- 适当的交互效果
- 响应式设计

---

## 参考答案

### 第1章：HTML 基础标签

**题目1**:

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>简单网页</title>
  </head>
  <body>
    <h1>欢迎来到我的网站</h1>
    <p>这是一个包含标题、段落、链接和图片的简单网页。</p>
    <a href="https://www.example.com" target="_blank">访问示例网站</a>
    <br />
    <img
      src="https://via.placeholder.com/200"
      alt="示例图片"
      width="200"
      height="150"
    />
  </body>
</html>
```

**题目2**:

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>列表页面</title>
  </head>
  <body>
    <h2>无序列表</h2>
    <ul>
      <li>苹果</li>
      <li>香蕉</li>
      <li>橙子</li>
    </ul>

    <h2>有序列表</h2>
    <ol>
      <li>第一步：准备材料</li>
      <li>第二步：开始烹饪</li>
      <li>第三步：享用美食</li>
    </ol>
  </body>
</html>
```

**题目3**:

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>学生信息表</title>
  </head>
  <body>
    <h2>学生信息表</h2>
    <table border="1">
      <tr>
        <th>姓名</th>
        <th>年龄</th>
        <th>成绩</th>
      </tr>
      <tr>
        <td>张三</td>
        <td>18</td>
        <td>95</td>
      </tr>
      <tr>
        <td>李四</td>
        <td>19</td>
        <td>88</td>
      </tr>
      <tr>
        <td>王五</td>
        <td>18</td>
        <td>92</td>
      </tr>
    </table>
  </body>
</html>
```

**题目4**: 缺少完整的 HTML 结构，需要添加 `<!DOCTYPE>`, `<html>`, `<head>`, `<body>` 标签

### 第2章：HTML 表单元素

**题目1**:

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>登录表单</title>
  </head>
  <body>
    <h2>登录</h2>
    <form action="login.php" method="post">
      <div>
        <label for="username">用户名：</label>
        <input type="text" id="username" name="username" required />
      </div>
      <div>
        <label for="password">密码：</label>
        <input type="password" id="password" name="password" required />
      </div>
      <div>
        <button type="submit">登录</button>
      </div>
    </form>
  </body>
</html>
```

**题目4**: 使用 `required` 属性

### 第3章：CSS 基础选择器

**题目4**:

```css
input[type="button"] {
  /* 样式 */
}
```

### 第4章：CSS 盒模型

**题目1**: 总宽度 = width + padding-left + padding-right + border-left + border-right = 200 + 10 + 10 + 2 + 2 = 224px

**题目4**:

```css
.element {
  width: 50%;
  margin: 0 auto;
}
```

### 第5章：CSS 定位

**题目4**: 使用 `z-index` 属性，值越大越靠上

### 第6章：CSS Flexbox 布局

**题目3**: 每个 flex-item 的宽度约为 (600 - 10\*2) / 3 = 193.33px

### 第7章：CSS Grid 布局

**题目3**: 占据第2-3列，第1-2行

### 第8章：CSS 响应式设计

**题目3**: 在屏幕宽度在 600px 到 992px 之间时，为 .content 元素设置 20px 的内边距

### 第9章：CSS 动画与过渡

**题目3**: 创建一个无限循环的弹跳动画

### 第10章：HTML5 语义化标签

**题目3**: `<nav>` 和 `<footer>` 是语义化标签

**题目4**: 语义化标签帮助搜索引擎理解页面结构，提高 SEO 排名

---

## 总结

HTML 和 CSS 是网页开发的基础技术：

1. **HTML** 提供页面结构和内容
   - 基础标签：标题、段落、链接、图片、列表、表格
   - 表单元素：输入框、选择框、按钮
   - HTML5 语义化标签：header、nav、main、section、article、footer

2. **CSS** 负责页面样式和布局
   - 基础选择器：元素、ID、类、后代、子选择器
   - 盒模型：内容区、内边距、边框、外边距
   - 定位：相对、绝对、固定、粘性
   - 布局技术：Flexbox、Grid
   - 响应式设计：媒体查询、相对单位
   - 动画效果：过渡、动画、变换

掌握这些基础知识对于创建美观、功能完整的网页至关重要。通过不断练习和实践，你将能够创建出更加专业的网页作品。
