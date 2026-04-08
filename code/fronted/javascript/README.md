# JavaScript 代码示例

本目录包含了全面的 JavaScript 代码示例，涵盖了从基础语法到高级特性的各种内容。

## 文件结构

1. **01-basics.js** - 基础语法
   - 变量与数据类型（var、let、const、Number、String、Boolean、Object、Array等）
   - 运算符与表达式
   - 控制流（if-else、switch、for、while、forEach等）

2. **02-functions.js** - 函数
   - 声明函数
   - 箭头函数
   - 函数表达式
   - 闭包与作用域
   - 函数式编程（纯函数、高阶函数、map/reduce/filter等）

3. **03-objects-arrays.js** - 对象与数组
   - 属性访问
   - 方法调用
   - 数组方法
   - Set和Map

4. **04-dom-events.js** - DOM操作与事件处理
   - 选择元素
   - 修改内容
   - 添加/删除元素
   - 事件监听
   - 事件冒泡与捕获

5. **05-es6-async.js** - ES6+特性与异步编程
   - 箭头函数
   - 解构赋值
   - Promise
   - async/await
   - 模板字符串
   - let/const
   - 异步编程（回调函数、Promise、async/await）

6. **06-oop.js** - 面向对象编程
   - Class类（ES6类语法）
   - 原型链与继承
   - 设计模式（单例模式、工厂模式、观察者模式等）

7. **07-error-handling.js** - 错误处理与内置对象
   - 错误处理（try-catch、错误类型）
   - 内置对象（Math、Date、JSON等）

## 如何使用

1. 在浏览器控制台中运行：
   - 复制代码到浏览器控制台执行
   - 或创建HTML文件引入这些JS文件

2. 在Node.js环境中运行：
   ```bash
   node 01-basics.js
   ```

## 注意事项

- **DOM操作相关代码**（04-dom-events.js）需要在浏览器环境中运行
- **装饰器相关代码**（06-oop.js中的@withLogging）需要使用Babel或TypeScript编译
- 代码中包含了详细的注释，便于理解每个功能的实现

## 学习建议

1. 从基础语法开始学习（01-basics.js）
2. 掌握函数和闭包（02-functions.js）
3. 学习对象和数组操作（03-objects-arrays.js）
4. 了解DOM操作和事件处理（04-dom-events.js）
5. 学习ES6+特性和异步编程（05-es6-async.js）
6. 掌握面向对象编程（06-oop.js）
7. 了解错误处理和内置对象（07-error-handling.js）

通过这些示例，你可以全面了解JavaScript的各种特性和用法，为实际开发打下坚实的基础。