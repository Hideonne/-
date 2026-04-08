/**
 * ES6+特性与异步编程：箭头函数、解构赋值、Promise、async/await
 */

// 1. 模板字符串
const name = "张三";
const age = 25;
const greeting = `Hello, ${name}! You are ${age} years old.`;
const multiLine = `
  这是第一行
  这是第二行
  这是第三行
`;

// 2. 解构赋值
// 数组解构
const [a, b, ...rest] = [1, 2, 3, 4, 5];

// 对象解构
const { name: personName, age: personAge } = { name: "李四", age: 30 };

// 函数参数解构
function printUser({ name, age }) {
  console.log(`${name} is ${age} years old`);
}

// 3. 箭头函数
const add = (a, b) => a + b;
const greet = name => `Hello, ${name}!`;
const getPerson = () => ({ name: "王五", age: 35 });

// 4. let和const
let mutableVar = "可变变量";
const immutableVar = "不可变变量";

// 5. 扩展运算符
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };

// 6. 剩余参数
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// 7. 默认参数
function sayHello(name = "World") {
  return `Hello, ${name}!`;
}

// 8. 增强的对象字面量
const prop = "name";
const user = {
  [prop]: "赵六",
  age: 40,
  greet() {
    return `Hello, ${this.name}!`;
  }
};

// 9. Symbol
const sym1 = Symbol("描述");
const sym2 = Symbol("描述");
console.log(sym1 === sym2); // false

// 10. Set
const set = new Set([1, 2, 2, 3, 4, 4, 5]);
set.add(6);
set.delete(3);
console.log(set.size);
console.log(set.has(4));

// 11. Map
const map = new Map();
map.set("name", "钱七");
map.set("age", 45);
console.log(map.get("name"));
console.log(map.has("age"));

// 12. WeakSet和WeakMap
const weakSet = new WeakSet();
const weakMap = new WeakMap();

// 13. 迭代器和生成器
function* generator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = generator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// 14. 可迭代对象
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
      }
    };
  }
};

for (let value of iterable) {
  console.log(value);
}

// 15. Promise
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("成功");
    // reject("失败");
  }, 1000);
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error))
  .finally(() => console.log("无论成功失败都会执行"));

// 16. Promise.all
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(results => console.log(results))
  .catch(error => console.log(error));

// 17. Promise.race
Promise.race([promise1, promise2, promise3])
  .then(result => console.log(result));

// 18. Promise.allSettled
Promise.allSettled([promise1, promise2, promise3])
  .then(results => console.log(results));

// 19. async/await
async function fetchData() {
  try {
    const result = await promise;
    console.log(result);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("async/await 执行完成");
  }
}

// 20. 异步函数
async function asyncFunction() {
  const result1 = await Promise.resolve(1);
  const result2 = await Promise.resolve(2);
  return result1 + result2;
}

// 21. 异步迭代器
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
// 导出：module.exports = { add, subtract };
// 导入：const { add, subtract } = require('./utils');

// 23. 模块导入导出（ES modules）
// 导出：export const add = (a, b) => a + b;
export default function multiply(a, b) {
  return a * b;
}
// 导入：import multiply, { add } from './utils';

// 24. 可选链操作符
const userObj = { name: "孙八", address: { city: "北京" } };
const city = userObj?.address?.city;
const zipCode = userObj?.address?.zipCode ?? "默认邮编";

// 25. 空值合并操作符
const value = null ?? "默认值";
const value2 = undefined ?? "默认值";
const value3 = "实际值" ?? "默认值";

// 26. 逻辑赋值操作符
let x = 0;
x ||= 5; // 相当于 x = x || 5
x &&= 10; // 相当于 x = x && 10
x ??= 15; // 相当于 x = x ?? 15

// 27. 数字分隔符
const largeNumber = 1_000_000_000;
const hexNumber = 0x1_0000_0000;

// 28. 全局对象
console.log(globalThis);

// 29. BigInt
const bigInt1 = 9007199254740991n;
const bigInt2 = BigInt(9007199254740991);

// 30. 动态导入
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
asyncFunction().then(result => console.log(result));
iterateAsync();

console.log(city);
console.log(zipCode);
console.log(value, value2, value3);
console.log(largeNumber);
console.log(bigInt1);

console.log("ES6+特性与异步编程示例完成");