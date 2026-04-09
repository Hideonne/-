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

### 4. 字符串操作

**题目**：请创建一个函数，反转字符串。

**要求**：

- 函数名：`reverseString`
- 参数：字符串
- 返回值：反转后的字符串

### 5. 数字操作

**题目**：请创建一个函数，将数字转换为千分位格式。

**要求**：

- 函数名：`formatNumber`
- 参数：数字
- 返回值：千分位格式的字符串

## 二、函数

### 6. 函数声明与调用

**题目**：请创建一个函数，计算数组中所有元素的和。

**要求**：

- 函数名：`sumArray`
- 参数：数组
- 返回值：数组元素的和

### 7. 箭头函数

**题目**：请使用箭头函数重写以下函数。

```javascript
function greet(name) {
  return "Hello, " + name + "!";
}
```

### 8. 闭包

**题目**：请创建一个计数器函数，每次调用返回递增的数字。

**要求**：

- 函数名：`createCounter`
- 无参数
- 返回值：一个函数，每次调用返回递增的数字（从1开始）

### 9. 递归

**题目**：请创建一个递归函数，计算斐波那契数列的第n项。

**要求**：

- 函数名：`fibonacci`
- 参数：数字n（从0开始）
- 返回值：斐波那契数列的第n项
- 斐波那契数列：0, 1, 1, 2, 3, 5, 8, 13, ...

## 三、对象与数组

### 10. 对象操作

**题目**：请创建一个函数，合并两个对象的属性。

**要求**：

- 函数名：`mergeObjects`
- 参数：两个对象
- 返回值：合并后的新对象（如果有相同属性，第二个对象的属性值覆盖第一个）

### 11. 数组方法

**题目**：请创建一个函数，过滤数组中的偶数并返回新数组。

**要求**：

- 函数名：`filterEvenNumbers`
- 参数：数字数组
- 返回值：只包含偶数的新数组

### 12. 数组操作

**题目**：请创建一个函数，将数组中的元素按升序排序。

**要求**：

- 函数名：`sortArray`
- 参数：数字数组
- 返回值：排序后的新数组

### 13. 数组去重

**题目**：请创建一个函数，去除数组中的重复元素。

**要求**：

- 函数名：`removeDuplicates`
- 参数：数组
- 返回值：无重复元素的新数组

## 五、ES6+特性

### 14. 模板字符串

**题目**：请使用模板字符串重写以下代码。

```javascript
function getGreeting(name, age) {
  return "Hello, " + name + ". You are " + age + " years old.";
}
```

### 15. 解构赋值

**题目**：请使用解构赋值从对象中提取属性。

**要求**：

- 创建一个函数 `getUserInfo`
- 参数：用户对象（包含name、age、email属性）
- 返回值：包含name和email的新对象

### 16. Promise

**题目**：请创建一个返回Promise的函数，模拟异步操作。

**要求**：

- 函数名：`fetchData`
- 参数：无
- 返回值：一个Promise，2秒后 resolve 一个包含用户信息的对象

### 17. 可选链与空值合并

**题目**：请创建一个函数，安全地获取嵌套对象的属性。

**要求**：

- 函数名：`getNestedProperty`
- 参数：对象，以及一个包含属性路径的数组
- 返回值：属性值，如果路径不存在返回默认值
- 例如：`getNestedProperty({ a: { b: { c: 1 } } }, ['a', 'b', 'c'], '默认值')` 应返回 1

## 六、面向对象编程

### 18. Class类

**题目**：请创建一个 `Person` 类。

**要求**：

- 属性：`name` 和 `age`
- 方法：`greet()` 方法返回问候语
- 静态方法：`species()` 返回 "Human"

### 19. 继承

**题目**：请创建一个 `Student` 类，继承自 `Person` 类。

**要求**：

- 额外属性：`studentId`
- 重写 `greet()` 方法，返回包含学生ID的问候语

## 七、错误处理

### 20. try-catch

**题目**：请创建一个函数，处理可能的错误。

**要求**：

- 函数名：`safeDivide`
- 参数：两个数字 `a` 和 `b`
- 返回值：除法结果，如果除数为0返回错误信息

### 21. 自定义错误

**题目**：请创建一个自定义错误类 `ValidationError`。

**要求**：

- 继承自 `Error` 类
- 构造函数接受 `message` 和 `field` 参数
- 包含 `field` 属性

## 八、综合应用题

### 22. 综合应用 - 数组处理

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

### 23. 异步综合应用

**题目**：请创建一个异步函数，实现以下功能：

1. 模拟获取用户数据（2秒）
2. 模拟获取用户订单数据（1.5秒）
3. 返回包含用户信息和订单信息的对象

**要求**：

- 函数名：`getUserWithOrders`
- 无参数
- 返回值：Promise，resolve 包含用户信息和订单信息的对象

### 24. 递归应用 - 阶乘

**题目**：请创建一个递归函数，计算一个数的阶乘。

**要求**：

- 函数名：`factorial`
- 参数：非负整数 n
- 返回值：n 的阶乘
- 注意：0! = 1

### 25. 递归应用 - 深拷贝

**题目**：请创建一个递归函数，实现对象的深拷贝。

**要求**：

- 函数名：`deepClone`
- 参数：任意类型的值
- 返回值：深拷贝后的新值
- 注意：需要处理对象、数组、基本类型等情况

### 26. 综合应用 - 表单验证

**题目**：请创建一个函数，验证表单数据。

**要求**：

- 函数名：`validateForm`
- 参数：表单对象（包含 username、email、password 属性）
- 返回值：包含验证结果的对象，格式为 `{ isValid: boolean, errors: [] }`
- 验证规则：
  - username：非空，长度至少3个字符
  - email：非空，格式正确
  - password：非空，长度至少6个字符

### 27. 综合应用 - 防抖函数

**题目**：请创建一个防抖函数。

**要求**：

- 函数名：`debounce`
- 参数：回调函数，延迟时间（毫秒）
- 返回值：防抖处理后的函数
- 功能：在指定时间内多次调用只执行最后一次

### 28. 综合应用 - 节流函数

**题目**：请创建一个节流函数。

**要求**：

- 函数名：`throttle`
- 参数：回调函数，间隔时间（毫秒）
- 返回值：节流处理后的函数
- 功能：在指定时间内只执行一次

### 29. 综合应用 - 数组扁平化

**题目**：请创建一个函数，将嵌套数组扁平化为一维数组。

**要求**：

- 函数名：`flattenArray`
- 参数：嵌套数组
- 返回值：扁平化后的一维数组
- 例如：`flattenArray([1, [2, [3, 4], 5]])` 应返回 `[1, 2, 3, 4, 5]`

### 30. 综合应用 - 事件委托

**题目**：请创建一个函数，实现事件委托。

**要求**：

- 函数名：`delegateEvent`
- 参数：父元素选择器，子元素选择器，事件类型，回调函数
- 功能：在父元素上监听事件，当子元素触发事件时执行回调

### 31. 综合应用 - 本地存储

**题目**：请创建一个函数，管理本地存储。

**要求**：

- 函数名：`localStorageManager`
- 返回值：包含 set、get、remove、clear 方法的对象
- 功能：
  - set(key, value)：存储数据
  - get(key, defaultValue)：获取数据，不存在则返回默认值
  - remove(key)：删除数据
  - clear()：清空所有数据
- 注意：需要处理 JSON 序列化和反序列化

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

### 4. 字符串操作

```javascript
function reverseString(str) {
  return str.split("").reverse().join("");
}
```

### 5. 数字操作

```javascript
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
```

### 6. 函数声明与调用

```javascript
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
```

### 7. 箭头函数

```javascript
const greet = (name) => "Hello, " + name + "!";
```

### 8. 闭包

```javascript
function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
```

### 9. 递归

```javascript
function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
```

### 10. 对象操作

```javascript
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}
```

### 11. 数组方法

```javascript
function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}
```

### 12. 数组操作

```javascript
function sortArray(arr) {
  return [...arr].sort((a, b) => a - b);
}
```

### 13. 数组去重

```javascript
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
```

### 14. 模板字符串

```javascript
function getGreeting(name, age) {
  return `Hello, ${name}. You are ${age} years old.`;
}
```

### 15. 解构赋值

```javascript
function getUserInfo(user) {
  const { name, email } = user;
  return { name, email };
}
```

### 16. Promise

```javascript
function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "张三", age: 25, email: "zhangsan@example.com" });
    }, 2000);
  });
}
```

### 17. 可选链与空值合并

```javascript
function getNestedProperty(obj, path, defaultValue) {
  let result = obj;
  for (const key of path) {
    result = result?.[key];
    if (result === undefined) {
      return defaultValue;
    }
  }
  return result ?? defaultValue;
}
```

### 18. Class类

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

### 19. 继承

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

### 20. try-catch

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

### 21. 自定义错误

```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
```

### 22. 综合应用 - 数组处理

```javascript
function processArray(arr) {
  return arr
    .filter((num) => num >= 10)
    .map((num) => num * 2)
    .reduce((total, num) => total + num, 0);
}
```

### 23. 异步综合应用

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

### 24. 递归应用 - 阶乘

```javascript
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
```

### 25. 递归应用 - 深拷贝

```javascript
function deepClone(value) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item));
  }
  if (typeof value === "object") {
    const cloned = {};
    for (const key in value) {
      if (value.hasOwnProperty(key)) {
        cloned[key] = deepClone(value[key]);
      }
    }
    return cloned;
  }
}
```

### 26. 综合应用 - 表单验证

```javascript
function validateForm(formData) {
  const errors = [];

  if (!formData.username || formData.username.length < 3) {
    errors.push("用户名不能为空且长度至少3个字符");
  }

  if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.push("邮箱不能为空且格式正确");
  }

  if (!formData.password || formData.password.length < 6) {
    errors.push("密码不能为空且长度至少6个字符");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
```

### 27. 综合应用 - 防抖函数

```javascript
function debounce(callback, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}
```

### 28. 综合应用 - 节流函数

```javascript
function throttle(callback, interval) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= interval) {
      lastCall = now;
      callback.apply(this, args);
    }
  };
}
```

### 29. 综合应用 - 数组扁平化

```javascript
function flattenArray(arr) {
  return arr.reduce((acc, item) => {
    if (Array.isArray(item)) {
      return acc.concat(flattenArray(item));
    }
    return acc.concat(item);
  }, []);
}
```

### 30. 综合应用 - 事件委托

```javascript
function delegateEvent(parentSelector, childSelector, eventType, callback) {
  const parent = document.querySelector(parentSelector);
  if (!parent) return;

  parent.addEventListener(eventType, function (event) {
    const target = event.target;
    if (target.matches(childSelector)) {
      callback.call(target, event);
    }
  });
}
```

### 31. 综合应用 - 本地存储

```javascript
function localStorageManager() {
  return {
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error("存储数据失败:", error);
      }
    },
    get(key, defaultValue = null) {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
      } catch (error) {
        console.error("获取数据失败:", error);
        return defaultValue;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error("删除数据失败:", error);
      }
    },
    clear() {
      try {
        localStorage.clear();
      } catch (error) {
        console.error("清空数据失败:", error);
      }
    },
  };
}
```
