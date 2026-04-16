/**
 * 对象与数组：属性访问、方法调用、数组方法
 * 
 * 本文件展示了JavaScript中对象和数组的各种操作方法，包括对象的创建、
 * 属性访问、修改、添加、删除，以及数组的各种方法和操作。对象和数组是
 * JavaScript中最常用的数据结构，掌握这些操作对于编写高效的JavaScript代码至关重要。
 */

// 1. 对象创建
// 作用：创建一个包含键值对的对象
// 适用场景：需要存储和组织相关数据的情况
const person = {
  name: "张三",
  age: 25,
  gender: "男",
  hobbies: ["读书", "运动", "编程"]
};

// 2. 对象属性访问
// 点表示法：更简洁，适用于属性名是有效的标识符
// 方括号表示法：适用于属性名包含特殊字符或需要动态访问的情况
console.log(person.name); // 点表示法
console.log(person["age"]); // 方括号表示法

// 3. 对象属性修改
// 作用：修改对象已有的属性值
// 适用场景：需要更新对象属性的情况
person.age = 26;
person["gender"] = "男性";

// 4. 对象属性添加
// 作用：为对象添加新的属性
// 适用场景：需要扩展对象功能的情况
person.email = "zhangsan@example.com";
person["phone"] = "13800138000";

// 5. 对象属性删除
// 作用：从对象中删除属性
// 适用场景：需要移除对象中不需要的属性的情况
delete person.phone;

// 6. 对象方法
// 作用：在对象中定义函数，实现对象的行为
// 适用场景：需要封装对象行为的情况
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
// 作用：尝试使用箭头函数作为对象方法
// 注意：箭头函数没有自己的this，会继承外层作用域的this
const user2 = {
  name: "王五",
  age: 30,
  greet: () => {
    // 这里的this指向全局对象，不是user2
    return `Hello, ${this.name}!`;
  }
};

// 8. 对象解构
// 作用：从对象中提取属性并赋值给变量
// 适用场景：需要快速获取对象属性的情况
const { name, age, gender } = person;

// 9. 对象扩展运算符
// 作用：复制对象的属性到新对象
// 适用场景：需要创建对象副本或合并对象的情况
const personCopy = { ...person };
const personWithAddress = {
  ...person,
  address: "北京市"
};

// 10. 数组创建
// 作用：创建一个有序的元素集合
// 适用场景：需要存储多个相关值的情况
const numbers = [1, 2, 3, 4, 5];
const fruits = ["苹果", "香蕉", "橙子"];

// 11. 数组元素访问
// 作用：通过索引访问数组元素
// 适用场景：需要获取数组中特定位置元素的情况
console.log(numbers[0]); // 第一个元素
console.log(fruits[2]); // 第三个元素

// 12. 数组元素修改
// 作用：修改数组中特定位置的元素
// 适用场景：需要更新数组元素的情况
numbers[0] = 10;
fruits[1] = "葡萄";

// 13. 数组长度
// 作用：获取或设置数组的长度
// 适用场景：需要知道数组元素数量或调整数组大小的情况
console.log(numbers.length);

// 14. 数组方法 - 添加元素
// push：在数组末尾添加元素
// unshift：在数组开头添加元素
// 适用场景：需要向数组添加元素的情况
numbers.push(6); // 末尾添加
numbers.unshift(0); // 开头添加

// 15. 数组方法 - 删除元素
// pop：删除数组末尾的元素
// shift：删除数组开头的元素
// 适用场景：需要从数组中删除元素的情况
numbers.pop(); // 末尾删除
numbers.shift(); // 开头删除

// 16. 数组方法 - 切片
// 作用：返回数组的一部分，不修改原数组
// 适用场景：需要获取数组子集的情况
const sliced = numbers.slice(1, 4); // 从索引1到4（不包含）

// 17. 数组方法 - 拼接
// 作用：修改原数组，添加或删除元素
// 适用场景：需要在数组中间添加或删除元素的情况
numbers.splice(2, 1, 30); // 从索引2开始，删除1个元素，插入30

// 18. 数组方法 - 合并
// 作用：合并两个或多个数组，返回新数组
// 适用场景：需要将多个数组合并为一个的情况
const combined = numbers.concat([7, 8, 9]);

// 19. 数组方法 - 查找
// indexOf：返回元素在数组中的索引
// find：返回第一个符合条件的元素
// findIndex：返回第一个符合条件的元素的索引
// 适用场景：需要在数组中查找元素的情况
const index = fruits.indexOf("苹果");
const found = fruits.find(fruit => fruit === "香蕉");
const foundIndex = fruits.findIndex(fruit => fruit === "橙子");

// 20. 数组方法 - 过滤
// 作用：返回符合条件的元素组成的新数组
// 适用场景：需要筛选数组元素的情况
const evenNumbers = numbers.filter(num => num % 2 === 0);

// 21. 数组方法 - 映射
// 作用：对数组中的每个元素应用函数，返回新数组
// 适用场景：需要转换数组元素的情况
const doubled = numbers.map(num => num * 2);

// 22. 数组方法 - 归约
// 作用：将数组元素归约为单个值
// 适用场景：需要计算数组总和、平均值等聚合操作的情况
const sum = numbers.reduce((total, num) => total + num, 0);

// 23. 数组方法 - 排序
// 作用：对数组元素进行排序
// 适用场景：需要对数组元素排序的情况
const sortedNumbers = [...numbers].sort((a, b) => a - b); // 数字排序
const sortedFruits = [...fruits].sort(); // 字符串排序

// 24. 数组方法 - 反转
// 作用：反转数组元素的顺序
// 适用场景：需要颠倒数组顺序的情况
const reversed = [...numbers].reverse();

// 25. 数组方法 - 遍历
// 作用：遍历数组并对每个元素执行回调函数
// 适用场景：需要对数组每个元素执行操作的情况
numbers.forEach((num, index) => {
  console.log(`索引${index}: ${num}`);
});

// 26. 数组方法 - 检测
// some：检查数组是否有至少一个元素符合条件
// every：检查数组是否所有元素都符合条件
// includes：检查数组是否包含指定元素
// 适用场景：需要检测数组元素是否满足特定条件的情况
const hasEven = numbers.some(num => num % 2 === 0);
const allPositive = numbers.every(num => num > 0);
const includesFive = numbers.includes(5);

// 27. 数组方法 - 转换
// join：将数组元素连接为字符串
// split：将字符串分割为数组（字符串方法）
// Array.from：从类数组对象或可迭代对象创建数组
// Array.of：创建包含任意数量参数的数组
// 适用场景：需要在数组和其他数据类型之间转换的情况
const numberString = numbers.join(", ");
const fromString = "1,2,3,4,5".split(",");
const fromArrayLike = Array.from({ length: 5 }, (_, i) => i + 1);
const fromArgs = Array.of(1, 2, 3, 4, 5);

// 28. 二维数组
// 作用：创建多维数组，用于表示矩阵等复杂数据结构
// 适用场景：需要表示二维数据的情况
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// 29. 对象数组
// 作用：存储多个对象的数组
// 适用场景：需要管理多个相关对象的情况
const users = [
  { id: 1, name: "张三", age: 25 },
  { id: 2, name: "李四", age: 30 },
  { id: 3, name: "王五", age: 35 }
];

// 30. 数组排序（对象数组）
// 作用：根据对象的某个属性对数组进行排序
// 适用场景：需要对对象数组按特定属性排序的情况
const sortedUsers = [...users].sort((a, b) => a.age - b.age);

// 31. 数组查找（对象数组）
// 作用：根据对象的某个属性查找元素
// 适用场景：需要根据对象属性查找特定对象的情况
const userById = users.find(user => user.id === 2);

// 32. 数组过滤（对象数组）
// 作用：根据对象的某个属性过滤数组
// 适用场景：需要根据对象属性筛选对象的情况
const adults = users.filter(user => user.age >= 30);

// 33. 数组映射（对象数组）
// 作用：从对象数组中提取特定属性
// 适用场景：需要从对象数组中提取特定信息的情况
const userNames = users.map(user => user.name);

// 34. 数组归约（对象数组）
// 作用：对对象数组的某个属性进行聚合操作
// 适用场景：需要计算对象数组中某个属性的总和、平均值等的情况
const totalAge = users.reduce((total, user) => total + user.age, 0);

// 35. Set和Map
// Set：存储唯一值的集合
// Map：存储键值对的集合，键可以是任意类型
// 适用场景：需要存储唯一值或使用非字符串键的情况
const uniqueNumbers = new Set([1, 2, 2, 3, 4, 4, 5]);
const map = new Map();
map.set("name", "张三");
map.set("age", 25);

// 36. WeakSet和WeakMap
// WeakSet：存储弱引用对象的集合
// WeakMap：存储弱引用键的映射
// 适用场景：需要避免内存泄漏的情况
const weakSet = new WeakSet();
const weakMap = new WeakMap();

// 37. 对象遍历
// for...in：遍历对象的可枚举属性
// Object.keys：返回对象的键数组
// Object.values：返回对象的值数组
// Object.entries：返回对象的键值对数组
// 适用场景：需要遍历对象属性的情况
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
// 作用：将多个对象的属性合并到一个新对象
// 适用场景：需要组合多个对象属性的情况
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };

// 39. 对象冻结
// 作用：使对象不可修改
// 适用场景：需要创建不可变对象的情况
const frozen = Object.freeze({ a: 1, b: 2 });
// frozen.a = 3; // 不会生效

// 40. 对象密封
// 作用：使对象不可添加或删除属性，但可以修改现有属性
// 适用场景：需要限制对象结构但允许修改现有属性的情况
const sealed = Object.seal({ a: 1, b: 2 });
// sealed.c = 3; // 不会生效
sealed.a = 4; // 可以修改现有属性

console.log("对象与数组示例完成");