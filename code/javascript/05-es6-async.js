/**
 * ES6+特性与异步编程：箭头函数、解构赋值、Promise、async/await
 *
 * 本文件展示了ES6+引入的新特性和异步编程的各种方法，包括模板字符串、
 * 解构赋值、箭头函数、扩展运算符、Promise、async/await等。这些特性
 * 大大提高了JavaScript代码的可读性和可维护性，是现代JavaScript开发的重要组成部分。
 */

// 1. 模板字符串
// 作用：提供更灵活的字符串拼接方式，支持插值表达式和多行字符串
// 适用场景：需要在字符串中插入变量或创建多行字符串的情况
const name = "张三";
const age = 25;
const greeting = `Hello, ${name}! You are ${age} years old.`; // 插值表达式
const multiLine = `
  这是第一行
  这是第二行
  这是第三行
`; // 多行字符串

// 2. 解构赋值
// 作用：从数组或对象中提取值并赋值给变量
// 适用场景：需要快速获取数组元素或对象属性的情况

// 数组解构：按位置提取数组元素
const [a, b, ...rest] = [1, 2, 3, 4, 5]; // 剩余参数

// 对象解构：按名称提取对象属性
const { name: personName, age: personAge } = { name: "李四", age: 30 }; // 重命名变量

// 函数参数解构：直接从参数对象中提取属性
function printUser({ name, age }) {
  console.log(`${name} is ${age} years old`);
}

// 3. 箭头函数
// 作用：提供更简洁的函数语法，没有自己的this
// 适用场景：需要简短函数的情况，如回调函数
const add = (a, b) => a + b; // 单行箭头函数，自动返回
const greet = (name) => `Hello, ${name}!`; // 单个参数可以省略括号
const getPerson = () => ({ name: "王五", age: 35 }); // 返回对象需要括号

// 4. let和const
// 作用：提供块级作用域的变量声明
// 适用场景：需要控制变量作用域的情况
let mutableVar = "可变变量"; // 可变变量
const immutableVar = "不可变变量"; // 不可变变量

// 5. 扩展运算符
// 作用：展开数组或对象的元素
// 适用场景：需要合并数组或对象的情况
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // 合并数组

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 }; // 合并对象，相同属性会被覆盖

// 6. 剩余参数
// 作用：将多个参数收集到一个数组中
// 适用场景：需要处理不确定数量参数的情况
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// 7. 默认参数
// 作用：为函数参数设置默认值
// 适用场景：需要为函数参数提供默认值的情况
function sayHello(name = "World") {
  return `Hello, ${name}!`;
}

// 8. 增强的对象字面量
// 作用：提供更简洁的对象创建语法
// 适用场景：需要动态属性名或方法简写的情况
const prop = "name";
const user = {
  [prop]: "赵六", // 动态属性名
  age: 40,
  greet() {
    // 方法简写
    return `Hello, ${this.name}!`;
  },
};

// 9. Symbol
// 作用：创建唯一标识符
// 适用场景：需要唯一属性名或常量的情况
const sym1 = Symbol("描述");
const sym2 = Symbol("描述");
console.log(sym1 === sym2); // false，即使描述相同，Symbol也是唯一的

// 10. Set
// 作用：存储唯一值的集合
// 适用场景：需要存储唯一值的情况
const set = new Set([1, 2, 2, 3, 4, 4, 5]); // 自动去重
set.add(6); // 添加元素
set.delete(3); // 删除元素
console.log(set.size); // 获取大小
console.log(set.has(4)); // 检查元素是否存在

// 11. Map
// 作用：存储键值对的集合，键可以是任意类型
// 适用场景：需要使用非字符串键的情况
const map = new Map();
map.set("name", "钱七"); // 设置键值对
map.set("age", 45);
console.log(map.get("name")); // 获取值
console.log(map.has("age")); // 检查键是否存在

// 12. WeakSet和WeakMap
// 作用：存储弱引用对象的集合和映射
// 适用场景：需要避免内存泄漏的情况
const weakSet = new WeakSet();
const weakMap = new WeakMap();

// 13. 迭代器和生成器
// 作用：创建可以暂停和恢复执行的函数
// 适用场景：需要控制迭代过程的情况
function* generator() {
  yield 1; // 暂停并返回值
  yield 2;
  yield 3;
}

const gen = generator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// 14. 可迭代对象
// 作用：使对象可迭代
// 适用场景：需要自定义迭代行为的情况
const iterable = {
  [Symbol.iterator]() {
    let count = 0;
    return {
      next() {
        count++;
        if (count <= 3) {
          return { value: count, done: false };
        } else {
          return { value: undefined, done: true };
        }
      },
    };
  },
};

for (let value of iterable) {
  console.log(value);
}

// 15. Promise
// 作用：处理异步操作
// 适用场景：需要处理异步操作的情况，如网络请求、文件操作等
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("成功"); // 成功时调用resolve
    // reject("失败"); // 失败时调用reject
  }, 1000);
});

// 处理Promise
promise
  .then((result) => console.log(result)) // 处理成功结果
  .catch((error) => console.log(error)) // 处理错误
  .finally(() => console.log("无论成功失败都会执行")); // 无论成功失败都会执行

// 16. Promise.all
// 作用：并行执行多个Promise，等待所有都完成
// 适用场景：需要并行执行多个异步操作的情况
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then((results) => console.log(results)) // [1, 2, 3]
  .catch((error) => console.log(error));

// 17. Promise.race
// 作用：执行多个Promise，返回第一个完成的结果
// 适用场景：需要获取多个异步操作中最快完成的结果的情况
Promise.race([promise1, promise2, promise3]).then((result) =>
  console.log(result),
); // 1

// 18. Promise.allSettled
// 作用：执行多个Promise，等待所有都完成（无论成功失败）
// 适用场景：需要等待所有异步操作完成，无论成功失败的情况
Promise.allSettled([promise1, promise2, promise3]).then((results) =>
  console.log(results),
);

// 19. async/await
// 作用：使用同步的语法编写异步代码
// 适用场景：需要更清晰地编写异步代码的情况
async function fetchData() {
  try {
    const result = await promise; // 等待Promise完成
    console.log(result);
  } catch (error) {
    console.log(error); // 捕获错误
  } finally {
    console.log("async/await 执行完成"); // 无论成功失败都会执行
  }
}

// 20. 异步函数
// 作用：返回Promise的函数
// 适用场景：需要编写异步逻辑的情况
async function asyncFunction() {
  const result1 = await Promise.resolve(1);
  const result2 = await Promise.resolve(2);
  return result1 + result2;
}

// 21. 异步迭代器
// 作用：使异步操作可迭代
// 适用场景：需要迭代异步操作的情况
async function* asyncGenerator() {
  yield Promise.resolve(1);
  yield Promise.resolve(2);
  yield Promise.resolve(3);
}

async function iterateAsync() {
  for await (const value of asyncGenerator()) {
    console.log(value);
  }
}

// 22. 模块导入导出（CommonJS）
// 作用：组织代码，实现模块化
// 适用场景：需要将代码分割为多个模块的情况
// 导出：module.exports = { add, subtract };
// 导入：const { add, subtract } = require('./utils');

// 23. 模块导入导出（ES modules）
// 作用：组织代码，实现模块化
// 适用场景：需要将代码分割为多个模块的情况
// 导出：export const add = (a, b) => a + b;
export default function multiply(a, b) {
  return a * b;
}
// 导入：import multiply, { add } from './utils';

// 24. 可选链操作符
// 作用：安全地访问嵌套对象的属性
// 适用场景：需要访问可能不存在的对象属性的情况
const userObj = { name: "孙八", address: { city: "北京" } };
const city = userObj?.address?.city; // 如果city不存在，返回undefined
const zipCode = userObj?.address?.zipCode ?? "默认邮编"; // 结合空值合并运算符

// 25. 空值合并操作符
// 作用：提供默认值，仅当左侧值为null或undefined时使用
// 适用场景：需要为可能为null或undefined的值提供默认值的情况
const value = null ?? "默认值"; // null使用默认值
const value2 = undefined ?? "默认值"; // undefined使用默认值
const value3 = "实际值" ?? "默认值"; // 非null/undefined使用实际值

// 26. 逻辑赋值操作符
// 作用：结合逻辑运算符和赋值运算符
// 适用场景：需要根据条件赋值的情况
let x = 0;
x ||= 5; // 相当于 x = x || 5，当x为假值时赋值
x &&= 10; // 相当于 x = x && 10，当x为真值时赋值
x ??= 15; // 相当于 x = x ?? 15，当x为null或undefined时赋值

// 27. 数字分隔符
// 作用：提高大数字的可读性
// 适用场景：需要表示大数字的情况
const largeNumber = 1_000_000_000; // 10亿
const hexNumber = 0x1_0000_0000; // 十六进制数字

// 28. 全局对象
// 作用：提供统一的全局对象引用
// 适用场景：需要在不同环境中访问全局对象的情况
console.log(globalThis);

// 29. BigInt
// 作用：表示任意精度的整数
// 适用场景：需要处理超出Number范围的整数的情况
const bigInt1 = 9007199254740991n; // 后缀n表示BigInt
const bigInt2 = BigInt(9007199254740991); // 构造函数创建

// 30. 动态导入
// 作用：动态加载模块
// 适用场景：需要按需加载模块的情况
// import('./utils.js').then(module => {
//   console.log(module.add(1, 2));
// });

// 示例调用
console.log(greeting);
console.log(multiLine);
console.log(a, b, rest);
console.log(personName, personAge);
printUser({ name: "周九", age: 50 });
console.log(add(2, 3));
console.log(greet("吴十"));
console.log(getPerson());
console.log(combined);
console.log(merged);
console.log(sum(1, 2, 3, 4, 5));
console.log(sayHello());
console.log(sayHello("郑十一"));
console.log(user.greet());
console.log(set);
console.log(map);

fetchData();
asyncFunction().then((result) => console.log(result));
iterateAsync();

console.log(city);
console.log(zipCode);
console.log(value, value2, value3);
console.log(largeNumber);
console.log(bigInt1);

console.log("ES6+特性与异步编程示例完成");
