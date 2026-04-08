/**
 * 对象与数组：属性访问、方法调用、数组方法
 */

// 1. 对象创建
const person = {
  name: "张三",
  age: 25,
  gender: "男",
  hobbies: ["读书", "运动", "编程"]
};

// 2. 对象属性访问
console.log(person.name); // 点表示法
console.log(person["age"]); // 方括号表示法

// 3. 对象属性修改
person.age = 26;
person["gender"] = "男性";

// 4. 对象属性添加
person.email = "zhangsan@example.com";
person["phone"] = "13800138000";

// 5. 对象属性删除
delete person.phone;

// 6. 对象方法
const user = {
  name: "李四",
  greet: function() {
    return `Hello, ${this.name}!`;
  },
  getAge: function() {
    return this.age;
  },
  setAge: function(newAge) {
    this.age = newAge;
  }
};

// 7. 箭头函数作为对象方法（注意：箭头函数没有自己的this）
const user2 = {
  name: "王五",
  age: 30,
  greet: () => {
    // 这里的this指向全局对象，不是user2
    return `Hello, ${this.name}!`;
  }
};

// 8. 对象解构
const { name, age, gender } = person;

// 9. 对象扩展运算符
const personCopy = { ...person };
const personWithAddress = {
  ...person,
  address: "北京市"
};

// 10. 数组创建
const numbers = [1, 2, 3, 4, 5];
const fruits = ["苹果", "香蕉", "橙子"];

// 11. 数组元素访问
console.log(numbers[0]); // 第一个元素
console.log(fruits[2]); // 第三个元素

// 12. 数组元素修改
numbers[0] = 10;
fruits[1] = "葡萄";

// 13. 数组长度
console.log(numbers.length);

// 14. 数组方法 - 添加元素
numbers.push(6); // 末尾添加
numbers.unshift(0); // 开头添加

// 15. 数组方法 - 删除元素
numbers.pop(); // 末尾删除
numbers.shift(); // 开头删除

// 16. 数组方法 - 切片
const sliced = numbers.slice(1, 4); // 从索引1到4（不包含）

// 17. 数组方法 - 拼接
numbers.splice(2, 1, 30); // 从索引2开始，删除1个元素，插入30

// 18. 数组方法 - 合并
const combined = numbers.concat([7, 8, 9]);

// 19. 数组方法 - 查找
const index = fruits.indexOf("苹果");
const found = fruits.find(fruit => fruit === "香蕉");
const foundIndex = fruits.findIndex(fruit => fruit === "橙子");

// 20. 数组方法 - 过滤
const evenNumbers = numbers.filter(num => num % 2 === 0);

// 21. 数组方法 - 映射
const doubled = numbers.map(num => num * 2);

// 22. 数组方法 - 归约
const sum = numbers.reduce((total, num) => total + num, 0);

// 23. 数组方法 - 排序
const sortedNumbers = [...numbers].sort((a, b) => a - b);
const sortedFruits = [...fruits].sort();

// 24. 数组方法 - 反转
const reversed = [...numbers].reverse();

// 25. 数组方法 - 遍历
numbers.forEach((num, index) => {
  console.log(`索引${index}: ${num}`);
});

// 26. 数组方法 - 检测
const hasEven = numbers.some(num => num % 2 === 0);
const allPositive = numbers.every(num => num > 0);
const includesFive = numbers.includes(5);

// 27. 数组方法 - 转换
const numberString = numbers.join(", ");
const fromString = "1,2,3,4,5".split(",");
const fromArrayLike = Array.from({ length: 5 }, (_, i) => i + 1);
const fromArgs = Array.of(1, 2, 3, 4, 5);

// 28. 二维数组
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// 29. 对象数组
const users = [
  { id: 1, name: "张三", age: 25 },
  { id: 2, name: "李四", age: 30 },
  { id: 3, name: "王五", age: 35 }
];

// 30. 数组排序（对象数组）
const sortedUsers = [...users].sort((a, b) => a.age - b.age);

// 31. 数组查找（对象数组）
const userById = users.find(user => user.id === 2);

// 32. 数组过滤（对象数组）
const adults = users.filter(user => user.age >= 30);

// 33. 数组映射（对象数组）
const userNames = users.map(user => user.name);

// 34. 数组归约（对象数组）
const totalAge = users.reduce((total, user) => total + user.age, 0);

// 35. Set和Map
const uniqueNumbers = new Set([1, 2, 2, 3, 4, 4, 5]);
const map = new Map();
map.set("name", "张三");
map.set("age", 25);

// 36. WeakSet和WeakMap
const weakSet = new WeakSet();
const weakMap = new WeakMap();

// 37. 对象遍历
for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}

Object.keys(person).forEach(key => {
  console.log(`${key}: ${person[key]}`);
});

Object.values(person).forEach(value => {
  console.log(value);
});

Object.entries(person).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

// 38. 对象合并
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };

// 39. 对象冻结
const frozen = Object.freeze({ a: 1, b: 2 });
// frozen.a = 3; // 不会生效

// 40. 对象密封
const sealed = Object.seal({ a: 1, b: 2 });
// sealed.c = 3; // 不会生效
sealed.a = 4; // 可以修改现有属性

console.log("对象与数组示例完成");