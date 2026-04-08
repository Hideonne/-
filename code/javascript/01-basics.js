/**
 * 基础语法：变量与数据类型、运算符、控制流
 */

// 1. 变量声明
var globalVar = "全局变量";
let blockVar = "块级变量";
const constantVar = "常量";

// 2. 数据类型
let number = 42; // 数字
let string = "Hello, JavaScript!"; // 字符串
let boolean = true; // 布尔值
let object = { name: "张三", age: 25 }; // 对象
let array = [1, 2, 3, 4, 5]; // 数组
let nullValue = null; // 空值
let undefinedValue; // 未定义
let symbol = Symbol("唯一标识"); // 符号
let bigInt = 9007199254740991n; // 大整数

// 3. 运算符
let addition = 1 + 2; // 加法
let subtraction = 5 - 3; // 减法
let multiplication = 2 * 3; // 乘法
let division = 10 / 2; // 除法
let modulus = 7 % 3; // 取模
let exponentiation = 2 ** 3; // 幂运算

// 4. 赋值运算符
let x = 10;
x += 5; // x = x + 5
x -= 2; // x = x - 2
x *= 3; // x = x * 3
x /= 2; // x = x / 2

// 5. 比较运算符
let isEqual = (5 == "5"); // 松散相等
let isStrictEqual = (5 === "5"); // 严格相等
let isNotEqual = (5 != "5"); // 松散不相等
let isStrictNotEqual = (5 !== "5"); // 严格不相等
let isGreater = 10 > 5; // 大于
let isLess = 3 < 7; // 小于
let isGreaterOrEqual = 5 >= 5; // 大于等于
let isLessOrEqual = 4 <= 3; // 小于等于

// 6. 逻辑运算符
let andOperator = (true && false); // 与运算
let orOperator = (true || false); // 或运算
let notOperator = !true; // 非运算

// 7. 控制流 - if-else
let age = 18;
if (age < 18) {
  console.log("未成年");
} else if (age >= 18 && age < 60) {
  console.log("成年人");
} else {
  console.log("老年人");
}

// 8. 控制流 - switch
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("周一");
    break;
  case "Tuesday":
    console.log("周二");
    break;
  case "Wednesday":
    console.log("周三");
    break;
  default:
    console.log("其他天");
}

// 9. 控制流 - for循环
for (let i = 0; i < 5; i++) {
  console.log("For循环:", i);
}

// 10. 控制流 - while循环
let count = 0;
while (count < 5) {
  console.log("While循环:", count);
  count++;
}

// 11. 控制流 - do-while循环
let doCount = 0;
do {
  console.log("Do-While循环:", doCount);
  doCount++;
} while (doCount < 5);

// 12. 控制流 - forEach
array.forEach((element, index) => {
  console.log("ForEach:", index, element);
});

// 13. 控制流 - for...in
for (let key in object) {
  console.log("For-In:", key, object[key]);
}

// 14. 控制流 - for...of
for (let element of array) {
  console.log("For-Of:", element);
}

// 15. 三元运算符
let result = (age >= 18) ? "成年人" : "未成年";
console.log("三元运算符结果:", result);

// 16. 短路求值
let defaultName = userInput || "默认值";
let safeValue = userInput && "有值";

console.log("基础语法示例完成");