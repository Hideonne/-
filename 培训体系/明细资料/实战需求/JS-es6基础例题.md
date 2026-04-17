# JavaScript ES6基础特性编程例题

> 本文档包含JavaScript基础语法、ES6新增特性、相关的编程练习题，适用于一阶段基础理论学习考核。

## 目录

1. [let 和 const](#1-let-和-const)
2. [箭头函数](#2-箭头函数)
3. [模板字符串](#3-模板字符串)
4. [解构赋值](#4-解构赋值)
5. [默认参数](#5-默认参数)
6. [展开运算符](#6-展开运算符)
7. [剩余参数](#7-剩余参数)
8. [对象字面量增强](#8-对象字面量增强)
9. [数组新增方法](#9-数组新增方法)
10. [Promise](#10-promise)
11. [async/await](#11-asyncawait)
12. [类](#12-类)
13. [模块化](#13-模块化)
14. [Symbol](#14-symbol)
15. [Map 和 Set](#15-map-和-set)
16. [for...of 循环](#16-forof-循环)

---

## 1. let 和 const

### 特性说明

- `let`: 声明块级作用域的变量，可重新赋值
- `const`: 声明块级作用域的常量，不可重新赋值（但对象属性可修改）
- 不存在变量提升
- 暂时性死区（TDZ）
- 不允许重复声明

### 语法示例

```javascript
let name = "张三";
name = "李四";

const PI = 3.14159;
const person = { name: "王五", age: 25 };
person.age = 26;

if (true) {
  let blockVar = "块级变量";
  console.log(blockVar);
}

for (let i = 0; i < 3; i++) {
  console.log(i);
}
```

### 练习题

**题目1**: 以下代码输出什么？为什么？

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

**题目2**: 用 let 改写上面的代码，使其输出 0, 1, 2

**题目3**: const 声明的对象可以修改属性吗？请举例说明

---

## 2. 箭头函数

### 特性说明

- 更简洁的函数语法
- 没有自己的 this，继承外层作用域
- 不能作为构造函数使用
- 没有 arguments 对象
- 没有 prototype 属性

### 语法示例

```javascript
const add = (a, b) => a + b;
const square = (x) => x * x;
const greet = () => "Hello";

const person = {
  name: "张三",
  sayHello: function () {
    setTimeout(() => {
      console.log(`你好，我是${this.name}`);
    }, 1000);
  },
};
```

### 练习题

**题目1**: 将以下函数改写为箭头函数

```javascript
function multiply(a, b) {
  return a * b;
}
```

**题目2**: 箭头函数中的 this 指向哪里？请举例说明

**题目3**: 以下代码输出什么？

```javascript
const obj = {
  value: 42,
  getValue: () => this.value,
};
console.log(obj.getValue());
```

---

## 3. 模板字符串

### 特性说明

- 使用反引号 `` ` `` 包裹
- 支持变量插值 `${expression}`
- 支持多行字符串
- 支持表达式求值
- 支持嵌套

### 语法示例

```javascript
const name = "李四";
const age = 30;

const message = `我叫${name}，今年${age}岁`;

const html = `
    <div>
        <h1>${name}</h1>
        <p>年龄: ${age}</p>
    </div>
`;

const result = `1 + 2 = ${1 + 2}`;
```

### 练习题

**题目1**: 使用模板字符串创建一个 HTML 列表

**题目2**: 以下代码输出什么？

```javascript
const a = 10;
const b = 20;
console.log(`a + b = ${a + b}, a * b = ${a * b}`);
```

**题目3**: 将以下字符串拼接改写为模板字符串

```javascript
const name = "王五";
const greeting = "你好，" + name + "！欢迎来到ES6世界。";
```

---

## 4. 解构赋值

### 特性说明

- 从数组或对象中提取值并赋给变量
- 支持数组解构
- 支持对象解构
- 支持默认值
- 支持嵌套解构
- 支持剩余元素

### 语法示例

```javascript
const [a, b, c] = [1, 2, 3];
const { name, age } = { name: "张三", age: 25 };

const [first, ...rest] = [1, 2, 3, 4];
const { x = 10, y = 20 } = { x: 5 };

const user = {
  name: "李四",
  address: {
    city: "北京",
    street: "长安街",
  },
};
const {
  address: { city },
} = user;
```

### 练习题

**题目1**: 从数组 `[1, 2, 3, 4, 5]` 中提取前三个元素

**题目2**: 从对象 `{ name: '王五', age: 30, city: '上海' }` 中提取 name 和 city

**题目3**: 使用解构赋值交换两个变量的值

**题目4**: 以下代码输出什么？

```javascript
const { a = 1, b = 2 } = { b: 5 };
console.log(a, b);
```

---

## 5. 默认参数

### 特性说明

- 函数参数可以设置默认值
- 默认值可以是表达式
- 默认值可以是函数调用
- 默认参数在函数调用时求值

### 语法示例

```javascript
function greet(name = "访客") {
  console.log(`你好，${name}！`);
}

function createPerson(name = "匿名", age = 0, city = "未知") {
  return { name, age, city };
}

function multiply(a, b = 1) {
  return a * b;
}
```

### 练习题

**题目1**: 创建一个函数，参数有默认值，测试不同调用方式

**题目2**: 以下代码输出什么？

```javascript
function foo(x = 1, y = x) {
  console.log(x, y);
}
foo();
foo(2);
```

**题目3**: 使用默认参数创建一个配置对象生成函数

---

## 6. 展开运算符

### 特性说明

- 用于展开数组或对象
- 可以用于函数调用
- 可以用于数组字面量
- 可以用于对象字面量（ES2018）

### 语法示例

```javascript
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };

function sum(...nums) {
  return nums.reduce((acc, val) => acc + val, 0);
}
```

### 练习题

**题目1**: 合并两个数组 `[1, 2, 3]` 和 `[4, 5, 6]`

**题目2**: 创建一个对象的副本并添加新属性

**题目3**: 以下代码输出什么？

```javascript
const arr = [1, 2, 3];
const newArr = [...arr];
newArr.push(4);
console.log(arr, newArr);
```

---

## 7. 剩余参数

### 特性说明

- 收集函数的多个参数到一个数组
- 必须是最后一个参数
- 替代 arguments 对象

### 语法示例

```javascript
function sum(...numbers) {
  return numbers.reduce((acc, val) => acc + val, 0);
}

function log(first, ...rest) {
  console.log("第一个参数:", first);
  console.log("剩余参数:", rest);
}

const [first, ...rest] = [1, 2, 3, 4, 5];
```

### 练习题

**题目1**: 创建一个函数，接收任意数量的数字并返回它们的平均值

**题目2**: 以下代码输出什么？

```javascript
function test(a, b, ...c) {
  console.log(a, b, c);
}
test(1, 2, 3, 4, 5);
```

**题目3**: 使用剩余参数实现一个函数，找出数组中的最大值

---

## 8. 对象字面量增强

### 特性说明

- 属性简写
- 方法简写
- 计算属性名
- 对象方法简写

### 语法示例

```javascript
const name = "张三";
const age = 25;

const person = {
  name,
  age,
  greet() {
    console.log(`你好，我是${this.name}`);
  },
  ["prop" + "Name"]: "动态属性",
};
```

### 练习题

**题目1**: 使用对象字面量增强创建一个用户对象

**题目2**: 以下代码输出什么？

```javascript
const key = "name";
const obj = {
  [key]: "李四",
  ["age"]: 30,
};
console.log(obj);
```

**题目3**: 使用计算属性名创建一个动态方法

---

## 9. 数组新增方法

### 特性说明

- `map()`: 映射数组元素
- `filter()`: 过滤数组元素
- `reduce()`: 累加数组元素
- `find()`: 查找符合条件的元素
- `findIndex()`: 查找符合条件的元素索引
- `includes()`: 判断数组是否包含某元素
- `some()`: 判断是否有元素满足条件
- `every()`: 判断是否所有元素都满足条件

### 语法示例

```javascript
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((n) => n * 2);
const evens = numbers.filter((n) => n % 2 === 0);
const sum = numbers.reduce((acc, val) => acc + val, 0);
const found = numbers.find((n) => n > 3);
const hasEven = numbers.some((n) => n % 2 === 0);
const allPositive = numbers.every((n) => n > 0);
const includesThree = numbers.includes(3);
```

### 练习题

**题目1**: 给定数组 `[1, 2, 3, 4, 5]`，求所有偶数的平方和

**题目2**: 从数组 `[{id: 1, name: '张三'}, {id: 2, name: '李四'}]` 中找出 id 为 2 的对象

**题目3**: 以下代码输出什么？

```javascript
const arr = [1, 2, 3, 4, 5];
const result = arr.map((x) => x * 2).filter((x) => x > 5);
console.log(result);
```

---

## 10. Promise

### 特性说明

- 处理异步操作
- 三种状态：pending、fulfilled、rejected
- 链式调用
- 错误处理

### 语法示例

```javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("成功");
  }, 1000);
});

promise
  .then((result) => {
    console.log(result);
    return "下一步";
  })
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.error(error);
  });
```

### 练习题

**题目1**: 创建一个 Promise，1秒后返回一个随机数

**题目2**: 使用 Promise 实现顺序执行三个异步操作

**题目3**: 以下代码输出什么？

```javascript
Promise.resolve(1)
  .then((x) => x + 1)
  .then((x) => {
    throw new Error("出错了");
  })
  .catch((err) => console.log(err.message))
  .then((x) => console.log(x));
```

---

## 11. async/await

### 特性说明

- 基于 Promise 的语法糖
- 使异步代码看起来像同步代码
- 更好的错误处理
- 更清晰的代码结构

### 语法示例

```javascript
async function fetchData() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("获取数据失败:", error);
  }
}

const getData = async () => {
  const result = await fetchData();
  console.log(result);
};
```

### 练习题

**题目1**: 使用 async/await 改写以下 Promise 链

```javascript
fetchUser()
  .then((user) => fetchPosts(user.id))
  .then((posts) => console.log(posts));
```

**题目2**: 创建一个 async 函数，模拟网络请求并处理错误

**题目3**: 以下代码输出什么？

```javascript
async function test() {
  console.log(1);
  await Promise.resolve();
  console.log(2);
}
test();
console.log(3);
```

---

## 12. 类

### 特性说明

- 面向对象编程语法
- 构造函数
- 方法
- 继承
- 静态方法
- getter 和 setter

### 语法示例

```javascript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`你好，我是${this.name}`);
  }

  static createAnonymous() {
    return new Person("匿名", 0);
  }
}

class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  study() {
    console.log(`${this.name}正在学习`);
  }
}
```

### 练习题

**题目1**: 创建一个 Rectangle 类，包含面积和周长计算方法

**题目2**: 创建一个 Animal 类和 Dog 类，Dog 继承 Animal

**题目3**: 以下代码输出什么？

```javascript
class Parent {
  constructor() {
    this.name = "Parent";
  }
}

class Child extends Parent {
  constructor() {
    super();
    this.name = "Child";
  }
}

const child = new Child();
console.log(child.name);
```

---

## 13. 模块化

### 特性说明

- `export`: 导出模块
- `import`: 导入模块
- 默认导出
- 命名导出
- 混合导出

### 语法示例

```javascript
// math.js
export const PI = 3.14159;
export function add(a, b) {
  return a + b;
}
export default function multiply(a, b) {
  return a * b;
}

// main.js
import multiply, { add, PI } from "./math.js";
import * as math from "./math.js";
```

### 练习题

**题目1**: 创建一个工具模块，导出多个函数

**题目2**: 使用默认导出和命名导出创建一个配置模块

**题目3**: 解释 `import * as` 和 `import { }` 的区别

---

## 14. Symbol

### 特性说明

- 新的原始数据类型
- 表示独一无二的值
- 可用作对象属性键
- 避免属性名冲突

### 语法示例

```javascript
const sym1 = Symbol("description");
const sym2 = Symbol("description");

console.log(sym1 === sym2);

const obj = {
  [sym1]: "value1",
  [sym2]: "value2",
};

console.log(obj[sym1]);
```

### 练习题

**题目1**: 创建一个 Symbol 并用作对象属性

**题目2**: 解释 Symbol 的主要用途

**题目3**: 以下代码输出什么？

```javascript
const sym = Symbol("id");
const obj = { [sym]: 123, id: 456 };
console.log(obj[sym], obj.id);
```

---

## 15. Map 和 Set

### 特性说明

- `Map`: 键值对集合，键可以是任意类型
- `Set`: 值的集合，值唯一
- `WeakMap`: 弱引用的 Map
- `WeakSet`: 弱引用的 Set

### 语法示例

```javascript
const map = new Map();
map.set("name", "张三");
map.set(1, "数字键");
console.log(map.get("name"));

const set = new Set([1, 2, 3, 3, 4]);
console.log(set.size);

const arr = [...new Set([1, 2, 2, 3])];
```

### 练习题

**题目1**: 使用 Set 去重数组 `[1, 2, 2, 3, 3, 4]`

**题目2**: 使用 Map 实现一个简单的缓存

**题目3**: 以下代码输出什么？

```javascript
const map = new Map([
  ["a", 1],
  ["b", 2],
]);
for (const [key, value] of map) {
  console.log(key, value);
}
```

---

## 16. for...of 循环

### 特性说明

- 遍历可迭代对象
- 支持数组、字符串、Map、Set 等
- 比 for...in 更适合遍历数组
- 可以使用 break、continue

### 语法示例

```javascript
const arr = [1, 2, 3, 4, 5];

for (const item of arr) {
  console.log(item);
}

for (const [index, value] of arr.entries()) {
  console.log(index, value);
}

const str = "hello";
for (const char of str) {
  console.log(char);
}
```

### 练习题

**题目1**: 使用 for...of 遍历数组并计算总和

**题目2**: 使用 for...of 遍历 Map

**题目3**: for...of 和 for...in 的区别是什么？

---

## 综合练习

### 练习1: 数据处理

给定以下数据：

```javascript
const users = [
  { id: 1, name: "张三", age: 25, city: "北京" },
  { id: 2, name: "李四", age: 30, city: "上海" },
  { id: 3, name: "王五", age: 28, city: "北京" },
  { id: 4, name: "赵六", age: 35, city: "广州" },
];
```

要求：

1. 找出所有北京的用户
2. 计算所有用户的平均年龄
3. 创建一个 id 到用户的映射
4. 按年龄排序

### 练习2: 异步操作

创建一个函数，依次完成以下操作：

1. 获取用户信息（模拟延迟 500ms）
2. 获取用户的订单（模拟延迟 500ms）
3. 获取订单的详细信息（模拟延迟 500ms）
4. 返回完整信息

### 练习3: 类的设计

设计一个简单的购物车系统：

- Product 类：包含商品信息
- Cart 类：管理购物车
  - 添加商品
  - 移除商品
  - 计算总价
  - 清空购物车

---

## 参考答案

### 第1章：let 和 const

**题目1**: 输出 3, 3, 3。因为 var 是函数作用域，循环结束时 i 已经是 3

**题目2**:

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

**题目3**: const 声明的对象可以修改属性，但不能重新赋值

```javascript
const person = { name: "张三" };
person.name = "李四"; // 可以
person = {}; // 报错
```

### 第2章：箭头函数

**题目1**:

```javascript
const multiply = (a, b) => a * b;
```

**题目2**: 箭头函数没有自己的 this，继承外层作用域的 this

**题目3**: 输出 undefined。因为箭头函数的 this 指向定义时的作用域，这里指向全局对象

### 第3章：模板字符串

**题目2**: 输出 `a + b = 30, a * b = 200`

**题目3**:

```javascript
const greeting = `你好，${name}！欢迎来到ES6世界。`;
```

### 第4章：解构赋值

**题目1**:

```javascript
const [a, b, c] = [1, 2, 3, 4, 5];
```

**题目2**:

```javascript
const { name, city } = { name: "王五", age: 30, city: "上海" };
```

**题目3**:

```javascript
let a = 1,
  b = 2;
[a, b] = [b, a];
```

**题目4**: 输出 1, 5

### 第5章：默认参数

**题目2**: 输出 `1 1` 和 `2 2`

### 第6章：展开运算符

**题目3**: 输出 `[1, 2, 3]` 和 `[1, 2, 3, 4]`。展开运算符创建的是浅拷贝

### 第7章：剩余参数

**题目2**: 输出 `1 2 [3, 4, 5]`

### 第8章：对象字面量增强

**题目2**: 输出 `{ name: '李四', age: 30 }`

### 第9章：数组新增方法

**题目3**: 输出 `[6, 8, 10]`

### 第10章：Promise

**题目3**: 输出 `出错了` 和 `undefined`

### 第11章：async/await

**题目3**: 输出 `1, 3, 2`

### 第12章：类

**题目3**: 输出 `Child`

### 第14章：Symbol

**题目3**: 输出 `123 456`

### 第15章：Map 和 Set

**题目1**:

```javascript
const unique = [...new Set([1, 2, 2, 3, 3, 4])];
```

**题目3**: 输出 `a 1` 和 `b 2`

### 第16章：for...of 循环

**题目3**: for...of 遍历值，for...in 遍历索引/键

---

## 总结

ES6（ECMAScript 2015）引入了许多重要的新特性，大大提升了 JavaScript 的开发体验：

1. **变量声明**: let 和 const 提供了块级作用域
2. **函数**: 箭头函数、默认参数、剩余参数
3. **数据处理**: 解构赋值、展开运算符、数组新方法
4. **异步编程**: Promise、async/await
5. **面向对象**: 类、继承
6. **模块化**: import/export
7. **数据结构**: Map、Set、Symbol
8. **其他**: 模板字符串、for...of

掌握这些特性对于现代 JavaScript 开发至关重要。
