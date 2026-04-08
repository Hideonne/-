/**
 * 函数：声明函数、箭头函数、函数表达式、闭包与作用域
 */

// 1. 函数声明
function greet(name) {
  return `Hello, ${name}!`;
}

// 2. 函数表达式
const add = function (a, b) {
  return a + b;
};

// 3. 箭头函数
const multiply = (a, b) => a * b;

// 4. 箭头函数（带花括号）
const divide = (a, b) => {
  if (b === 0) {
    throw new Error("除数不能为零");
  }
  return a / b;
};

// 5. 箭头函数（单个参数）
const square = (x) => x * x;

// 6. 箭头函数（无参数）
const getCurrentYear = () => new Date().getFullYear();

// 7. 函数参数默认值
function sayHello(name = "World") {
  return `Hello, ${name}!`;
}

// 8. 剩余参数
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// 9. 展开运算符
const numbers = [1, 2, 3, 4, 5];
const max = Math.max(...numbers);

// 10. 函数柯里化
function curryAdd(a) {
  return function (b) {
    return a + b;
  };
}

const add5 = curryAdd(5);

// 11. 立即执行函数表达式 (IIFE)
const result = (function () {
  const privateVar = "私有变量";
  return privateVar;
})();

// 12. 闭包
function createCounter() {
  let count = 0;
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
const globalVar = "全局变量";

function testScope() {
  const functionVar = "函数变量";
  if (true) {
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
function fetchData(callback) {
  setTimeout(() => {
    callback("数据获取成功");
  }, 1000);
}

// 15. 高阶函数
function higherOrderFunction(func, value) {
  return func(value);
}

// 16. 纯函数
function pureFunction(a, b) {
  return a + b;
}

// 17. 函数式编程 - map
const numbersMap = [1, 2, 3, 4, 5];
const doubled = numbersMap.map((num) => num * 2);

// 18. 函数式编程 - filter
const evenNumbers = numbersMap.filter((num) => num % 2 === 0);

// 19. 函数式编程 - reduce
const sumResult = numbersMap.reduce((total, num) => total + num, 0);

// 20. 函数式编程 - find
const foundNumber = numbersMap.find((num) => num > 3);

// 21. 函数式编程 - some
const hasEven = numbersMap.some((num) => num % 2 === 0);

// 22. 函数式编程 - every
const allPositive = numbersMap.every((num) => num > 0);

// 23. 函数式编程 - sort
const sortedNumbers = [...numbersMap].sort((a, b) => b - a);

// 24. 函数式编程 - forEach（副作用）
const logs = [];
numbersMap.forEach((num) => logs.push(num));

// 25. 函数绑定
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
