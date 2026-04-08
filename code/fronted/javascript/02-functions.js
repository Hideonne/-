/**
 * 函数：声明函数、箭头函数、函数表达式、闭包与作用域
 *
 * 本文件展示了JavaScript中函数的各种用法，包括不同的函数声明方式、
 * 箭头函数、闭包、作用域、高阶函数等。函数是JavaScript的核心概念，
 * 掌握这些内容对于编写高质量的JavaScript代码至关重要。
 */

// 1. 函数声明
// 作用：声明一个具名函数，存在函数提升
// 适用场景：需要在函数定义之前调用的情况
function greet(name) {
  return `Hello, ${name}!`;
}

// 2. 函数表达式
// 作用：将函数赋值给变量，不存在函数提升
// 适用场景：需要将函数作为值传递或在特定作用域内定义函数的情况
const add = function (a, b) {
  return a + b;
};

// 3. 箭头函数
// 作用：ES6引入的简洁函数语法，没有自己的this
// 适用场景：需要简洁函数表达式，或不需要访问this的情况
const multiply = (a, b) => a * b;

// 4. 箭头函数（带花括号）
// 作用：当函数体需要多行代码时使用
// 适用场景：函数体较复杂，需要多条语句的情况
const divide = (a, b) => {
  if (b === 0) {
    throw new Error("除数不能为零");
  }
  return a / b;
};

// 5. 箭头函数（单个参数）
// 作用：当只有一个参数时，可以省略括号
// 适用场景：只有一个参数的简单函数
const square = (x) => x * x;

// 6. 箭头函数（无参数）
// 作用：当没有参数时，需要使用空括号
// 适用场景：不需要参数的函数
const getCurrentYear = () => new Date().getFullYear();

// 7. 函数参数默认值
// 作用：为函数参数设置默认值，当参数未传递时使用
// 适用场景：参数有默认值的函数
function sayHello(name = "World") {
  return `Hello, ${name}!`;
}

// 8. 剩余参数
// 作用：收集剩余的参数到一个数组中
// 适用场景：不确定参数数量的函数
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// 9. 展开运算符
// 作用：将数组或对象展开为单独的元素
// 适用场景：需要将数组元素作为单独参数传递的情况
const numbers = [1, 2, 3, 4, 5];
const max = Math.max(...numbers);

// 10. 函数柯里化
// 作用：将接受多个参数的函数转换为接受单个参数的函数
// 适用场景：需要部分应用函数参数的情况
function curryAdd(a) {
  return function (b) {
    return a + b;
  };
}

const add5 = curryAdd(5);

// 11. 立即执行函数表达式 (IIFE)
// 作用：创建一个独立的作用域，避免变量污染
// 适用场景：需要创建私有变量或避免全局命名冲突的情况
const result = (function () {
  const privateVar = "私有变量";
  return privateVar;
})();

// 12. 闭包
// 作用：函数能够访问其词法作用域之外的变量
// 适用场景：需要创建私有状态或保持变量状态的情况
function createCounter() {
  let count = 0; // 闭包中的私有变量
  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    },
    getCount: function () {
      return count;
    },
  };
}

// 13. 作用域
// 作用：决定变量的可访问范围
// 全局作用域：在任何地方都可访问
const globalVar = "全局变量";

function testScope() {
  // 函数作用域：在函数内部可访问
  const functionVar = "函数变量";
  if (true) {
    // 块级作用域：在块内部可访问（ES6+）
    const blockVar = "块级变量";
    console.log(globalVar); // 可访问
    console.log(functionVar); // 可访问
    console.log(blockVar); // 可访问
  }
  console.log(globalVar); // 可访问
  console.log(functionVar); // 可访问
  // console.log(blockVar); // 不可访问，会报错
}

// 14. 回调函数
// 作用：作为参数传递给其他函数的函数
// 适用场景：异步操作、事件处理等需要在特定时机执行的情况
function fetchData(callback) {
  setTimeout(() => {
    callback("数据获取成功");
  }, 1000);
}

// 15. 高阶函数
// 作用：接受函数作为参数或返回函数的函数
// 适用场景：函数式编程、抽象通用逻辑的情况
function higherOrderFunction(func, value) {
  return func(value);
}

// 16. 纯函数
// 作用：相同的输入总是产生相同的输出，没有副作用
// 适用场景：函数式编程、可预测性要求高的情况
function pureFunction(a, b) {
  return a + b;
}

// 17. 函数式编程 - map
// 作用：对数组中的每个元素应用函数，返回新数组
// 适用场景：需要转换数组中所有元素的情况
const numbersMap = [1, 2, 3, 4, 5];
const doubled = numbersMap.map((num) => num * 2);

// 18. 函数式编程 - filter
// 作用：根据条件过滤数组元素，返回新数组
// 适用场景：需要筛选数组中符合条件元素的情况
const evenNumbers = numbersMap.filter((num) => num % 2 === 0);

// 19. 函数式编程 - reduce
// 作用：将数组元素归约为单个值
// 适用场景：需要计算数组总和、平均值等聚合操作的情况
const sumResult = numbersMap.reduce((total, num) => total + num, 0);

// 20. 函数式编程 - find
// 作用：查找数组中第一个符合条件的元素
// 适用场景：需要找到数组中特定元素的情况
const foundNumber = numbersMap.find((num) => num > 3);

// 21. 函数式编程 - some
// 作用：检查数组是否有至少一个元素符合条件
// 适用场景：需要判断数组是否包含特定元素的情况
const hasEven = numbersMap.some((num) => num % 2 === 0);

// 22. 函数式编程 - every
// 作用：检查数组是否所有元素都符合条件
// 适用场景：需要判断数组所有元素是否满足特定条件的情况
const allPositive = numbersMap.every((num) => num > 0);

// 23. 函数式编程 - sort
// 作用：对数组元素进行排序
// 适用场景：需要对数组元素排序的情况
const sortedNumbers = [...numbersMap].sort((a, b) => b - a);

// 24. 函数式编程 - forEach（副作用）
// 作用：遍历数组并执行回调函数（有副作用）
// 适用场景：需要对数组元素执行副作用操作的情况
const logs = [];
numbersMap.forEach((num) => logs.push(num));

// 25. 函数绑定
// 作用：绑定函数的this值
// 适用场景：需要固定函数this指向的情况
const person = {
  name: "张三",
  greet: function () {
    return `Hello, ${this.name}!`;
  },
};

const boundGreet = person.greet.bind(person);

// 26. 函数调用
console.log(greet("李四"));
console.log(add(2, 3));
console.log(multiply(4, 5));
console.log(divide(10, 2));
console.log(square(6));
console.log(getCurrentYear());
console.log(sayHello());
console.log(sayHello("王五"));
console.log(sum(1, 2, 3, 4, 5));
console.log(max);
console.log(add5(10));
console.log(result);

const counter = createCounter();
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.getCount());

testScope();

fetchData((data) => {
  console.log(data);
});

console.log(higherOrderFunction(square, 5));
console.log(pureFunction(3, 4));
console.log(doubled);
console.log(evenNumbers);
console.log(sumResult);
console.log(foundNumber);
console.log(hasEven);
console.log(allPositive);
console.log(sortedNumbers);
console.log(logs);
console.log(boundGreet());

console.log("函数示例完成");
