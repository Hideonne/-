/**
 * 基础语法：变量与数据类型、运算符、控制流
 *
 * 本文件展示了JavaScript的基础语法，包括变量声明、数据类型、运算符和控制流语句。
 * 这些是JavaScript编程的基础，掌握这些内容对于理解和编写JavaScript代码至关重要。
 */

// 1. 变量声明
// var：函数作用域，在ES6之前广泛使用，存在变量提升现象
// 作用：声明全局或函数作用域的变量
var globalVar = "全局变量";

// let：块级作用域，ES6引入
// 作用：声明块级作用域的变量，避免变量提升带来的问题
let blockVar = "块级变量";

// const：块级作用域，ES6引入
// 作用：声明不可修改的常量，提高代码的可读性和可维护性
const constantVar = "常量";

// 2. 数据类型
// Number：数字类型，包括整数和浮点数
// 作用：用于表示数值，进行数学运算
let number = 42; // 数字

// String：字符串类型，用于表示文本
// 作用：存储和操作文本数据
let string = "Hello, JavaScript!"; // 字符串

// Boolean：布尔类型，只有true和false两个值
// 作用：用于逻辑判断和条件控制
let boolean = true; // 布尔值

// Object：对象类型，用于存储键值对
// 作用：表示复杂的数据结构，如用户信息、配置等
let object = { name: "张三", age: 25 }; // 对象

// Array：数组类型，用于存储有序的元素集合
// 作用：存储和操作一组相关的数据
let array = [1, 2, 3, 4, 5]; // 数组

// null：空值，表示一个空的对象引用
// 作用：显式表示"无值"的状态
let nullValue = null; // 空值

// undefined：未定义，表示变量已声明但未赋值
// 作用：表示变量的初始状态或函数无返回值
let undefinedValue; // 未定义

// Symbol：符号类型，ES6引入，用于创建唯一标识符
// 作用：作为对象属性的键，避免属性名冲突
let symbol = Symbol("唯一标识"); // 符号

// BigInt：大整数类型，ES2020引入，用于表示超出Number范围的整数
// 作用：处理非常大的整数，避免精度丢失
let bigInt = 9007199254740991n; // 大整数

// 3. 运算符
// 算术运算符：用于数学运算
// 作用：执行基本的数学计算
let addition = 1 + 2; // 加法：用于两个数的相加
let subtraction = 5 - 3; // 减法：用于两个数的相减
let multiplication = 2 * 3; // 乘法：用于两个数的相乘
let division = 10 / 2; // 除法：用于两个数的相除
let modulus = 7 % 3; // 取模：返回除法的余数
let exponentiation = 2 ** 3; // 幂运算：计算一个数的幂次方

// 4. 赋值运算符：用于给变量赋值
// 作用：简化变量的更新操作
let x = 10; // 基本赋值
x += 5; // 加法赋值：x = x + 5
x -= 2; // 减法赋值：x = x - 2
x *= 3; // 乘法赋值：x = x * 3
x /= 2; // 除法赋值：x = x / 2

// 5. 比较运算符：用于比较两个值
// 作用：返回布尔值，用于条件判断
let isEqual = 5 == "5"; // 松散相等：会进行类型转换后比较
let isStrictEqual = 5 === "5"; // 严格相等：不会进行类型转换，同时比较值和类型
let isNotEqual = 5 != "5"; // 松散不相等：会进行类型转换后比较
let isStrictNotEqual = 5 !== "5"; // 严格不相等：不会进行类型转换，同时比较值和类型
let isGreater = 10 > 5; // 大于：判断左侧值是否大于右侧值
let isLess = 3 < 7; // 小于：判断左侧值是否小于右侧值
let isGreaterOrEqual = 5 >= 5; // 大于等于：判断左侧值是否大于或等于右侧值
let isLessOrEqual = 4 <= 3; // 小于等于：判断左侧值是否小于或等于右侧值

// 6. 逻辑运算符：用于逻辑运算
// 作用：返回布尔值，用于复杂的条件判断
let andOperator = true && false; // 与运算：只有当两个操作数都为true时才返回true
let orOperator = true || false; // 或运算：只要有一个操作数为true就返回true
let notOperator = !true; // 非运算：返回操作数的相反值

// 7. 控制流 - if-else
// 作用：根据条件执行不同的代码块
// 适用场景：需要根据多个条件分支执行不同逻辑的情况
let age = 18;
if (age < 18) {
  console.log("未成年");
} else if (age >= 18 && age < 60) {
  console.log("成年人");
} else {
  console.log("老年人");
}

// 8. 控制流 - switch
// 作用：根据表达式的值执行不同的代码块
// 适用场景：需要根据一个变量的不同值执行不同逻辑的情况
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("周一");
    break; // 跳出switch语句，避免执行后续case
  case "Tuesday":
    console.log("周二");
    break;
  case "Wednesday":
    console.log("周三");
    break;
  default: // 当没有匹配的case时执行
    console.log("其他天");
}

// 9. 控制流 - for循环
// 作用：重复执行一段代码指定的次数
// 适用场景：需要循环固定次数的情况
// 语法：for(初始化; 条件; 增量) { 代码块 }
for (let i = 0; i < 5; i++) {
  console.log("For循环:", i);
}

// 10. 控制流 - while循环
// 作用：当条件为真时重复执行一段代码
// 适用场景：需要根据条件循环，不确定循环次数的情况
// 语法：while(条件) { 代码块 }
let count = 0;
while (count < 5) {
  console.log("While循环:", count);
  count++; // 必须手动更新计数器，否则会导致无限循环
}

// 11. 控制流 - do-while循环
// 作用：先执行一次代码，然后当条件为真时重复执行
// 适用场景：至少需要执行一次的循环
// 语法：do { 代码块 } while(条件);
let doCount = 0;
do {
  console.log("Do-While循环:", doCount);
  doCount++;
} while (doCount < 5); // 条件在循环体执行后检查

// 12. 控制流 - forEach
// 作用：遍历数组的每个元素并执行回调函数
// 适用场景：需要对数组中的每个元素执行相同操作的情况
// 语法：array.forEach((element, index, array) => { 代码块 });
array.forEach((element, index) => {
  console.log("ForEach:", index, element);
});

// 13. 控制流 - for...in
// 作用：遍历对象的可枚举属性
// 适用场景：需要遍历对象属性的情况
// 语法：for(let key in object) { 代码块 }
for (let key in object) {
  console.log("For-In:", key, object[key]);
}

// 14. 控制流 - for...of
// 作用：遍历可迭代对象（如数组、字符串等）的每个元素
// 适用场景：需要遍历数组或其他可迭代对象的情况
// 语法：for(let element of iterable) { 代码块 }
for (let element of array) {
  console.log("For-Of:", element);
}

// 15. 三元运算符
// 作用：根据条件返回不同的值
// 适用场景：简单的条件判断，替代简短的if-else语句
// 语法：条件 ? 值1 : 值2
let result = age >= 18 ? "成年人" : "未成年";
console.log("三元运算符结果:", result);

let userInput = "";
// 16. 短路求值
// 作用：利用逻辑运算符的短路特性
// 适用场景：设置默认值或条件执行
// || 运算符：如果左侧为假值，返回右侧值
// && 运算符：如果左侧为真值，返回右侧值
let defaultName = userInput || "默认值"; // 如果userInput为假值，使用"默认值"
let safeValue = userInput && "有值"; // 如果userInput为真值，返回"有值"

console.log("基础语法示例完成");
