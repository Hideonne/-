/**
 * 错误处理与内置对象：try-catch、错误类型、内置对象
 */

// 1. try-catch 基本用法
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
class CustomError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "CustomError";
    this.code = code;
  }
}

// 3. 抛出错误
try {
  throw new CustomError("自定义错误", 400);
} catch (error) {
  console.log("捕获到自定义错误:", error.message);
  console.log("错误代码:", error.code);
}

// 4. 错误类型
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
async function fetchData() {
  try {
    // 模拟网络错误
    throw new Error("网络请求失败");
  } catch (error) {
    console.log("异步错误:", error.message);
  }
}

// 7. Promise 错误处理
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error("Promise 失败"));
  }, 1000);
});

promise.catch(error => {
  console.log("Promise 错误:", error.message);
});

// 8. 内置对象 - Math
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
const obj = { name: "张三", age: 25, hobbies: ["读书", "运动"] };
const jsonString = JSON.stringify(obj);
console.log("JSON字符串:", jsonString);

const parsedObj = JSON.parse(jsonString);
console.log("解析后的对象:", parsedObj);

// 11. 内置对象 - String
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
const person = { name: "张三", age: 25 };
console.log("对象键:", Object.keys(person));
console.log("对象值:", Object.values(person));
console.log("对象条目:", Object.entries(person));
console.log("对象合并:", Object.assign({}, person, { gender: "男" }));
console.log("对象冻结:", Object.freeze({ a: 1, b: 2 }));
console.log("对象密封:", Object.seal({ a: 1, b: 2 }));
console.log("对象创建:", Object.create(null));

// 15. 内置对象 - RegExp
const regex = /\d+/g;
const text = "There are 123 apples and 456 oranges.";
console.log("正则表达式匹配:", text.match(regex));
console.log("正则表达式测试:", regex.test(text));
console.log("正则表达式替换:", text.replace(/\d+/g, "数字"));

// 16. 内置对象 - Function
function add(a, b) {
  return a + b;
}

console.log("函数名称:", add.name);
console.log("函数长度:", add.length);
console.log("函数调用:", add.call(null, 2, 3));
console.log("函数应用:", add.apply(null, [4, 5]));

// 17. 内置对象 - Boolean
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
const sym1 = Symbol("描述");
const sym2 = Symbol("描述");
console.log("Symbol是否唯一:", sym1 !== sym2);
console.log("Symbol描述:", sym1.toString());

// 19. 内置对象 - BigInt
const bigInt1 = 9007199254740991n;
const bigInt2 = BigInt(9007199254740991);
console.log("BigInt加法:", bigInt1 + bigInt2);
console.log("BigInt乘法:", bigInt1 * bigInt2);

// 20. 内置对象 - Map和Set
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
console.log("全局对象:", globalThis);

// 23. 性能相关
console.time("计算时间");
let sum = 0;
for (let i = 0; i < 1000000; i++) {
  sum += i;
}
console.timeEnd("计算时间");

// 24. 内存相关
const obj1 = { a: 1 };
const obj2 = obj1;
obj1.b = 2;
console.log("对象引用:", obj2);

// 25. 垃圾回收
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