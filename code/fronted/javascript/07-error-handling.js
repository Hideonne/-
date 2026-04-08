/**
 * 错误处理与内置对象：try-catch、错误类型、内置对象
 * 
 * 本文件展示了JavaScript中错误处理的各种方法和内置对象的使用，包括try-catch、
 * 自定义错误、错误类型、异步错误处理，以及Math、Date、JSON、String、Number、
 * Array、Object等内置对象的使用方法。错误处理是编写健壮代码的重要部分，
 * 而内置对象则提供了丰富的功能来简化开发。
 */

// 1. try-catch 基本用法
// 作用：捕获和处理代码执行过程中的错误
// 适用场景：需要处理可能出错的代码的情况
try {
  // 可能会出错的代码
  const result = 10 / 0;
  console.log(result);
} catch (error) {
  // 捕获错误
  console.log("错误信息:", error.message);
  console.log("错误类型:", error.name);
} finally {
  // 无论是否出错都会执行
  console.log("finally 块执行");
}

// 2. 自定义错误
// 作用：创建自定义的错误类型，添加额外的信息
// 适用场景：需要特定类型错误的情况
class CustomError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "CustomError";
    this.code = code;
  }
}

// 3. 抛出错误
// 作用：手动抛出错误
// 适用场景：需要在特定条件下抛出错误的情况
try {
  throw new CustomError("自定义错误", 400);
} catch (error) {
  console.log("捕获到自定义错误:", error.message);
  console.log("错误代码:", error.code);
}

// 4. 错误类型
// 作用：了解JavaScript中常见的错误类型
// 适用场景：需要根据错误类型进行不同处理的情况
const errorTypes = [
  new Error("通用错误"),
  new RangeError("范围错误"),
  new TypeError("类型错误"),
  new SyntaxError("语法错误"),
  new ReferenceError("引用错误"),
  new URIError("URI错误")
];

errorTypes.forEach(error => {
  console.log(`错误类型: ${error.name}, 错误信息: ${error.message}`);
});

// 5. 错误处理最佳实践
// 作用：展示错误处理的最佳实践
// 适用场景：需要编写健壮代码的情况
function divide(a, b) {
  if (b === 0) {
    throw new Error("除数不能为零");
  }
  return a / b;
}

try {
  const result = divide(10, 0);
  console.log(result);
} catch (error) {
  console.log("捕获到错误:", error.message);
  // 可以在这里记录错误、发送错误报告等
} finally {
  // 清理资源
  console.log("清理资源");
}

// 6. 异步错误处理
// 作用：处理异步代码中的错误
// 适用场景：需要处理异步操作错误的情况
async function fetchData() {
  try {
    // 模拟网络错误
    throw new Error("网络请求失败");
  } catch (error) {
    console.log("异步错误:", error.message);
  }
}

// 7. Promise 错误处理
// 作用：处理Promise中的错误
// 适用场景：需要处理Promise异步操作错误的情况
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error("Promise 失败"));
  }, 1000);
});

promise.catch(error => {
  console.log("Promise 错误:", error.message);
});

// 8. 内置对象 - Math
// 作用：提供数学相关的方法和常量
// 适用场景：需要进行数学计算的情况
console.log("Math.PI:", Math.PI);
console.log("Math.E:", Math.E);
console.log("Math.abs(-5):", Math.abs(-5));
console.log("Math.sqrt(16):", Math.sqrt(16));
console.log("Math.pow(2, 3):", Math.pow(2, 3));
console.log("Math.max(1, 2, 3):", Math.max(1, 2, 3));
console.log("Math.min(1, 2, 3):", Math.min(1, 2, 3));
console.log("Math.random():", Math.random());
console.log("Math.floor(3.9):", Math.floor(3.9));
console.log("Math.ceil(3.1):", Math.ceil(3.1));
console.log("Math.round(3.5):", Math.round(3.5));
console.log("Math.sin(Math.PI/2):", Math.sin(Math.PI/2));
console.log("Math.cos(0):", Math.cos(0));
console.log("Math.tan(Math.PI/4):", Math.tan(Math.PI/4));

// 9. 内置对象 - Date
// 作用：处理日期和时间
// 适用场景：需要处理日期和时间的情况
const now = new Date();
console.log("当前时间:", now);
console.log("年份:", now.getFullYear());
console.log("月份:", now.getMonth() + 1); // 月份从0开始
console.log("日期:", now.getDate());
console.log("小时:", now.getHours());
console.log("分钟:", now.getMinutes());
console.log("秒数:", now.getSeconds());
console.log("毫秒:", now.getMilliseconds());
console.log("时间戳:", now.getTime());
console.log("ISO格式:", now.toISOString());
console.log("本地时间:", now.toLocaleString());

// 10. 内置对象 - JSON
// 作用：处理JSON数据
// 适用场景：需要序列化和反序列化JSON数据的情况
const obj = { name: "张三", age: 25, hobbies: ["读书", "运动"] };
const jsonString = JSON.stringify(obj);
console.log("JSON字符串:", jsonString);

const parsedObj = JSON.parse(jsonString);
console.log("解析后的对象:", parsedObj);

// 11. 内置对象 - String
// 作用：处理字符串
// 适用场景：需要操作字符串的情况
const str = "Hello, JavaScript!";
console.log("字符串长度:", str.length);
console.log("首字母大写:", str.charAt(0).toUpperCase() + str.slice(1));
console.log("全部大写:", str.toUpperCase());
console.log("全部小写:", str.toLowerCase());
console.log("是否包含'JavaScript':", str.includes("JavaScript"));
console.log("是否以'Hello'开头:", str.startsWith("Hello"));
console.log("是否以'!'结尾:", str.endsWith("!"));
console.log("查找'JavaScript'的位置:", str.indexOf("JavaScript"));
console.log("替换'JavaScript'为'World':", str.replace("JavaScript", "World"));
console.log("分割字符串:", str.split(", "));
console.log("去除首尾空格:", "  Hello  ".trim());

// 12. 内置对象 - Number
// 作用：处理数字
// 适用场景：需要操作数字的情况
const num = 123.456;
console.log("数字转字符串:", num.toString());
console.log("固定小数位数:", num.toFixed(2));
console.log("科学计数法:", num.toExponential());
console.log("精度表示:", num.toPrecision(4));
console.log("Number.MAX_VALUE:", Number.MAX_VALUE);
console.log("Number.MIN_VALUE:", Number.MIN_VALUE);
console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));
console.log("Number.isFinite(123):", Number.isFinite(123));
console.log("Number.isInteger(123):", Number.isInteger(123));
console.log("Number.parseInt('123'):", Number.parseInt("123"));
console.log("Number.parseFloat('123.45'):", Number.parseFloat("123.45"));

// 13. 内置对象 - Array
// 作用：处理数组
// 适用场景：需要操作数组的情况
const arr = [1, 2, 3, 4, 5];
console.log("数组长度:", arr.length);
console.log("数组转字符串:", arr.toString());
console.log("数组连接:", arr.join(", "));
console.log("数组反转:", [...arr].reverse());
console.log("数组排序:", [...arr].sort((a, b) => b - a));
console.log("数组切片:", arr.slice(1, 4));
console.log("数组拼接:", arr.concat([6, 7, 8]));
console.log("数组索引:", arr.indexOf(3));
console.log("数组包含:", arr.includes(5));
console.log("数组查找:", arr.find(num => num > 3));
console.log("数组查找索引:", arr.findIndex(num => num > 3));
console.log("数组过滤:", arr.filter(num => num % 2 === 0));
console.log("数组映射:", arr.map(num => num * 2));
console.log("数组归约:", arr.reduce((total, num) => total + num, 0));

// 14. 内置对象 - Object
// 作用：处理对象
// 适用场景：需要操作对象的情况
const person = { name: "张三", age: 25 };
console.log("对象键:", Object.keys(person));
console.log("对象值:", Object.values(person));
console.log("对象条目:", Object.entries(person));
console.log("对象合并:", Object.assign({}, person, { gender: "男" }));
console.log("对象冻结:", Object.freeze({ a: 1, b: 2 }));
console.log("对象密封:", Object.seal({ a: 1, b: 2 }));
console.log("对象创建:", Object.create(null));

// 15. 内置对象 - RegExp
// 作用：处理正则表达式
// 适用场景：需要进行模式匹配的情况
const regex = /\d+/g;
const text = "There are 123 apples and 456 oranges.";
console.log("正则表达式匹配:", text.match(regex));
console.log("正则表达式测试:", regex.test(text));
console.log("正则表达式替换:", text.replace(/\d+/g, "数字"));

// 16. 内置对象 - Function
// 作用：处理函数
// 适用场景：需要操作函数的情况
function add(a, b) {
  return a + b;
}

console.log("函数名称:", add.name);
console.log("函数长度:", add.length);
console.log("函数调用:", add.call(null, 2, 3));
console.log("函数应用:", add.apply(null, [4, 5]));

// 17. 内置对象 - Boolean
// 作用：处理布尔值
// 适用场景：需要进行布尔运算的情况
console.log("Boolean(true):", Boolean(true));
console.log("Boolean(false):", Boolean(false));
console.log("Boolean(0):", Boolean(0));
console.log("Boolean(1):", Boolean(1));
console.log("Boolean(''):", Boolean(''));
console.log("Boolean('hello'):", Boolean('hello'));
console.log("Boolean(null):", Boolean(null));
console.log("Boolean(undefined):", Boolean(undefined));
console.log("Boolean({}):", Boolean({}));
console.log("Boolean([]):", Boolean([]));

// 18. 内置对象 - Symbol
// 作用：创建唯一标识符
// 适用场景：需要唯一属性名的情况
const sym1 = Symbol("描述");
const sym2 = Symbol("描述");
console.log("Symbol是否唯一:", sym1 !== sym2);
console.log("Symbol描述:", sym1.toString());

// 19. 内置对象 - BigInt
// 作用：处理大整数
// 适用场景：需要处理超出Number范围的整数的情况
const bigInt1 = 9007199254740991n;
const bigInt2 = BigInt(9007199254740991);
console.log("BigInt加法:", bigInt1 + bigInt2);
console.log("BigInt乘法:", bigInt1 * bigInt2);

// 20. 内置对象 - Map和Set
// 作用：处理键值对和唯一值集合
// 适用场景：需要存储键值对或唯一值的情况
const map = new Map();
map.set("name", "张三");
map.set("age", 25);
console.log("Map大小:", map.size);
console.log("Map获取:", map.get("name"));
console.log("Map遍历:");
map.forEach((value, key) => console.log(`${key}: ${value}`));

const set = new Set([1, 2, 2, 3, 4, 4, 5]);
console.log("Set大小:", set.size);
console.log("Set遍历:");
set.forEach(value => console.log(value));

// 21. 错误处理与内置对象结合
// 作用：展示错误处理与内置对象的结合使用
// 适用场景：需要处理内置对象操作中可能出现的错误的情况
try {
  const data = JSON.parse("{name: '张三'}"); // 无效的JSON
  console.log(data);
} catch (error) {
  if (error instanceof SyntaxError) {
    console.log("JSON语法错误:", error.message);
  } else {
    console.log("其他错误:", error.message);
  }
}

// 22. 全局对象
// 作用：提供全局环境的访问
// 适用场景：需要访问全局环境的情况
console.log("全局对象:", globalThis);

// 23. 性能相关
// 作用：测量代码执行时间
// 适用场景：需要优化代码性能的情况
console.time("计算时间");
let sum = 0;
for (let i = 0; i < 1000000; i++) {
  sum += i;
}
console.timeEnd("计算时间");

// 24. 内存相关
// 作用：了解JavaScript的内存管理
// 适用场景：需要优化内存使用的情况
const obj1 = { a: 1 };
const obj2 = obj1;
obj1.b = 2;
console.log("对象引用:", obj2);

// 25. 垃圾回收
// 作用：了解JavaScript的垃圾回收机制
// 适用场景：需要避免内存泄漏的情况
function createLargeObject() {
  const obj = {};
  for (let i = 0; i < 10000; i++) {
    obj[`key${i}`] = `value${i}`;
  }
  return obj;
}

let largeObj = createLargeObject();
console.log("创建大对象");
largeObj = null; // 释放引用
console.log("释放大对象");

// 示例调用
fetchData();

console.log("错误处理与内置对象示例完成");