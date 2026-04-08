# JavaScript 应用题试题

本试题包含了JavaScript的主要知识点，所有题目均为应用题，旨在考察对知识点的理解和应用能力。

## 一、基础语法

### 1. 变量与数据类型

**题目**：请创建一个函数，接收一个参数并返回其数据类型。

**要求**：

- 函数名：`getDataType`
- 参数：任意类型的值
- 返回值：字符串形式的数据类型（如"number"、"string"、"object"等）
- 注意：需要特殊处理null和数组的情况

### 2. 运算符与表达式

**题目**：请创建一个函数，计算两个数的四则运算结果。

**要求**：

- 函数名：`calculate`
- 参数：两个数字 `a` 和 `b`，以及一个字符串 `operator`（"+", "-", "\*", "/"）
- 返回值：运算结果
- 注意：需要处理除数为0的情况

### 3. 控制流

**题目**：请创建一个函数，判断一个年份是否为闰年。

**要求**：

- 函数名：`isLeapYear`
- 参数：年份（数字）
- 返回值：布尔值（是闰年返回true，否则返回false）
- 闰年规则：能被4整除但不能被100整除，或者能被400整除

## 二、函数

### 4. 函数声明与调用

**题目**：请创建一个函数，计算数组中所有元素的和。

**要求**：

- 函数名：`sumArray`
- 参数：数组
- 返回值：数组元素的和

### 5. 箭头函数

**题目**：请使用箭头函数重写以下函数。

```javascript
function greet(name) {
  return "Hello, " + name + "!";
}
```

### 6. 闭包

**题目**：请创建一个计数器函数，每次调用返回递增的数字。

**要求**：

- 函数名：`createCounter`
- 无参数
- 返回值：一个函数，每次调用返回递增的数字（从1开始）

## 三、对象与数组

### 7. 对象操作

**题目**：请创建一个函数，合并两个对象的属性。

**要求**：

- 函数名：`mergeObjects`
- 参数：两个对象
- 返回值：合并后的新对象（如果有相同属性，第二个对象的属性值覆盖第一个）

### 8. 数组方法

**题目**：请创建一个函数，过滤数组中的偶数并返回新数组。

**要求**：

- 函数名：`filterEvenNumbers`
- 参数：数字数组
- 返回值：只包含偶数的新数组

### 9. 数组操作

**题目**：请创建一个函数，将数组中的元素按升序排序。

**要求**：

- 函数名：`sortArray`
- 参数：数字数组
- 返回值：排序后的新数组

## 四、DOM操作与事件处理

### 10. DOM选择与修改

**题目**：请创建一个函数，根据ID选择元素并修改其文本内容。

**要求**：

- 函数名：`updateElementText`
- 参数：元素ID（字符串），新文本内容（字符串）
- 无返回值

### 11. 事件监听

**题目**：请创建一个函数，为按钮添加点击事件监听器。

**要求**：

- 函数名：`addClickEventListener`
- 参数：按钮ID（字符串），回调函数
- 无返回值

## 五、ES6+特性

### 12. 模板字符串

**题目**：请使用模板字符串重写以下代码。

```javascript
function getGreeting(name, age) {
  return "Hello, " + name + ". You are " + age + " years old.";
}
```

### 13. 解构赋值

**题目**：请使用解构赋值从对象中提取属性。

**要求**：

- 创建一个函数 `getUserInfo`
- 参数：用户对象（包含name、age、email属性）
- 返回值：包含name和email的新对象

### 14. Promise

**题目**：请创建一个返回Promise的函数，模拟异步操作。

**要求**：

- 函数名：`fetchData`
- 参数：无
- 返回值：一个Promise，2秒后 resolve 一个包含用户信息的对象

## 六、面向对象编程

### 15. Class类

**题目**：请创建一个 `Person` 类。

**要求**：

- 属性：`name` 和 `age`
- 方法：`greet()` 方法返回问候语
- 静态方法：`species()` 返回 "Human"

### 16. 继承

**题目**：请创建一个 `Student` 类，继承自 `Person` 类。

**要求**：

- 额外属性：`studentId`
- 重写 `greet()` 方法，返回包含学生ID的问候语

## 七、错误处理

### 17. try-catch

**题目**：请创建一个函数，处理可能的错误。

**要求**：

- 函数名：`safeDivide`
- 参数：两个数字 `a` 和 `b`
- 返回值：除法结果，如果除数为0返回错误信息

### 18. 自定义错误

**题目**：请创建一个自定义错误类 `ValidationError`。

**要求**：

- 继承自 `Error` 类
- 构造函数接受 `message` 和 `field` 参数
- 包含 `field` 属性

## 八、综合应用题

### 19. 综合应用

**题目**：请创建一个函数，实现以下功能：

1. 接收一个数字数组
2. 过滤掉小于10的数字
3. 将剩余数字乘以2
4. 计算总和
5. 返回总和

**要求**：

- 函数名：`processArray`
- 参数：数字数组
- 返回值：处理后的总和

### 20. 异步综合应用

**题目**：请创建一个异步函数，实现以下功能：

1. 模拟获取用户数据（2秒）
2. 模拟获取用户订单数据（1.5秒）
3. 返回包含用户信息和订单信息的对象

**要求**：

- 函数名：`getUserWithOrders`
- 无参数
- 返回值：Promise，resolve 包含用户信息和订单信息的对象

---

## 答案示例

### 1. 变量与数据类型

```javascript
function getDataType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}
```

### 2. 运算符与表达式

```javascript
function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) return "除数不能为0";
      return a / b;
    default:
      return "无效的运算符";
  }
}
```

### 3. 控制流

```javascript
function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  }
  return false;
}
```

### 4. 函数声明与调用

```javascript
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
```

### 5. 箭头函数

```javascript
const greet = (name) => "Hello, " + name + "!";
```

### 6. 闭包

```javascript
function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
```

### 7. 对象操作

```javascript
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}
```

### 8. 数组方法

```javascript
function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}
```

### 9. 数组操作

```javascript
function sortArray(arr) {
  return [...arr].sort((a, b) => a - b);
}
```

### 10. DOM选择与修改

```javascript
function updateElementText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}
```

### 11. 事件监听

```javascript
function addClickEventListener(buttonId, callback) {
  const button = document.getElementById(buttonId);
  if (button) {
    button.addEventListener("click", callback);
  }
}
```

### 12. 模板字符串

```javascript
function getGreeting(name, age) {
  return `Hello, ${name}. You are ${age} years old.`;
}
```

### 13. 解构赋值

```javascript
function getUserInfo(user) {
  const { name, email } = user;
  return { name, email };
}
```

### 14. Promise

```javascript
function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "张三", age: 25, email: "zhangsan@example.com" });
    }, 2000);
  });
}
```

### 15. Class类

```javascript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}.`;
  }

  static species() {
    return "Human";
  }
}
```

### 16. 继承

```javascript
class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
  }

  greet() {
    return `Hello, my name is ${this.name}. My student ID is ${this.studentId}.`;
  }
}
```

### 17. try-catch

```javascript
function safeDivide(a, b) {
  try {
    if (b === 0) {
      throw new Error("除数不能为0");
    }
    return a / b;
  } catch (error) {
    return error.message;
  }
}
```

### 18. 自定义错误

```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
```

### 19. 综合应用

```javascript
function processArray(arr) {
  return arr
    .filter((num) => num >= 10)
    .map((num) => num * 2)
    .reduce((total, num) => total + num, 0);
}
```

### 20. 异步综合应用

```javascript
async function getUserWithOrders() {
  // 模拟获取用户数据
  const user = await new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "张三", age: 25 });
    }, 2000);
  });

  // 模拟获取订单数据
  const orders = await new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, product: "手机", price: 5000 },
        { id: 2, product: "电脑", price: 8000 },
      ]);
    }, 1500);
  });

  return { user, orders };
}
```
