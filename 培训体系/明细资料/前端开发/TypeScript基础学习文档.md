# TypeScript 基础学习文档

## 目录

- [基础语法](#基础语法)
- [类型定义](#类型定义)
- [接口](#接口)
- [类](#类)
- [枚举](#枚举)
- [装饰器](#装饰器)

---

## 基础语法

### 变量声明

TypeScript 提供了 `let` 和 `const` 来声明变量：

```typescript
let name: string = "TypeScript";
const version: number = 5.0;
let isActive: boolean = true;
let data: any = "可以是任何类型";
```

### 函数定义

```typescript
function greet(name: string): string {
  return `Hello, ${name}!`;
}

const add = (a: number, b: number): number => {
  return a + b;
};

function log(message: string): void {
  console.log(message);
}
```

### 箭头函数

```typescript
const multiply = (x: number, y: number): number => x * y;
const square = (x: number): number => x * x;
```

### 可选参数和默认参数

```typescript
function buildName(firstName: string, lastName?: string): string {
  if (lastName) {
    return `${firstName} ${lastName}`;
  }
  return firstName;
}

function greetWithDefault(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}
```

---

## 类型定义

### 基本类型

```typescript
let username: string = "user123";
let age: number = 25;
let isStudent: boolean = true;
let nothing: null = null;
let notDefined: undefined = undefined;
```

### 数组类型

```typescript
let numbers: number[] = [1, 2, 3, 4, 5];
let strings: string[] = ["a", "b", "c"];
let mixed: (string | number)[] = [1, "two", 3];

let numberArray: Array<number> = [1, 2, 3];
```

### 元组类型

```typescript
let person: [string, number] = ["Alice", 25];
let coordinate: [number, number] = [10, 20];
let mixedTuple: [string, number, boolean] = ["hello", 42, true];
```

### 联合类型

```typescript
let value: string | number;
value = "hello";
value = 123;

function printId(id: string | number) {
  console.log(`ID: ${id}`);
}
```

### 字面量类型

```typescript
let direction: "up" | "down" | "left" | "right";
direction = "up";

let status: "pending" | "success" | "error";
status = "success";
```

### 类型断言

```typescript
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;

let anotherValue: any = "another string";
let anotherLength: number = (<string>anotherValue).length;
```

### 类型别名

```typescript
type ID = string | number;
type User = {
  id: ID;
  name: string;
  age: number;
};

let user: User = {
  id: 1,
  name: "John",
  age: 30,
};
```

---

## 接口

### 基本接口定义

```typescript
interface Person {
  name: string;
  age: number;
}

function greetPerson(person: Person): void {
  console.log(`Hello, ${person.name}! You are ${person.age} years old.`);
}

let person1: Person = {
  name: "Alice",
  age: 25,
};
```

### 可选属性

```typescript
interface Product {
  id: number;
  name: string;
  price?: number;
  description?: string;
}

let product1: Product = {
  id: 1,
  name: "Laptop",
};

let product2: Product = {
  id: 2,
  name: "Mouse",
  price: 29.99,
  description: "Wireless mouse",
};
```

### 只读属性

```typescript
interface Config {
  readonly apiKey: string;
  readonly apiUrl: string;
  timeout: number;
}

const config: Config = {
  apiKey: "abc123",
  apiUrl: "https://api.example.com",
  timeout: 5000,
};

// config.apiKey = "newkey"; // 错误：只读属性不能修改
```

### 函数类型接口

```typescript
interface SearchFunc {
  (source: string, subString: string): boolean;
}

let mySearch: SearchFunc = function (
  source: string,
  subString: string,
): boolean {
  return source.indexOf(subString) > -1;
};
```

### 可索引类型

```typescript
interface StringArray {
  [index: number]: string;
}

let myArray: StringArray = ["Apple", "Banana", "Orange"];

interface StringDictionary {
  [key: string]: string;
}

let myDict: StringDictionary = {
  name: "John",
  city: "New York",
};
```

### 接口继承

```typescript
interface Animal {
  name: string;
  age: number;
}

interface Dog extends Animal {
  breed: string;
}

let myDog: Dog = {
  name: "Buddy",
  age: 3,
  breed: "Golden Retriever",
};
```

### 混合类型接口

```typescript
interface Counter {
  (start: number): string;
  interval: number;
  reset(): void;
}

function getCounter(): Counter {
  let counter = <Counter>function (start: number) {
    return start.toString();
  };
  counter.interval = 123;
  counter.reset = function () {
    console.log("Reset!");
  };
  return counter;
}
```

---

## 类

### 基本类定义

```typescript
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `Hello, my name is ${this.name} and I'm ${this.age} years old.`;
  }
}

let person = new Person("Alice", 25);
console.log(person.greet());
```

### 访问修饰符

```typescript
class Employee {
  public name: string;
  private salary: number;
  protected department: string;

  constructor(name: string, salary: number, department: string) {
    this.name = name;
    this.salary = salary;
    this.department = department;
  }

  public getSalary(): number {
    return this.salary;
  }

  private calculateBonus(): number {
    return this.salary * 0.1;
  }
}

class Manager extends Employee {
  constructor(name: string, salary: number, department: string) {
    super(name, salary, department);
  }

  public getDepartment(): string {
    return this.department; // 可以访问 protected 属性
  }
}
```

### 只读属性

```typescript
class Circle {
  readonly radius: number;
  readonly pi: number = 3.14159;

  constructor(radius: number) {
    this.radius = radius;
  }

  getArea(): number {
    return this.pi * this.radius * this.radius;
  }
}
```

### 参数属性

```typescript
class User {
  constructor(
    public name: string,
    private email: string,
    readonly id: number,
  ) {}

  getEmail(): string {
    return this.email;
  }
}

let user = new User("John", "john@example.com", 1);
console.log(user.name); // 可以访问
// console.log(user.email); // 错误：私有属性
console.log(user.id); // 可以访问
```

### 抽象类

```typescript
abstract class Animal {
  abstract makeSound(): void;

  move(): void {
    console.log("Moving...");
  }
}

class Dog extends Animal {
  makeSound(): void {
    console.log("Woof!");
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log("Meow!");
  }
}
```

### Getter 和 Setter

```typescript
class Temperature {
  private _celsius: number = 0;

  get celsius(): number {
    return this._celsius;
  }

  set celsius(value: number) {
    this._celsius = value;
  }

  get fahrenheit(): number {
    return (this._celsius * 9) / 5 + 32;
  }

  set fahrenheit(value: number) {
    this._celsius = ((value - 32) * 5) / 9;
  }
}

let temp = new Temperature();
temp.celsius = 25;
console.log(temp.fahrenheit); // 77
```

### 静态属性和方法

```typescript
class MathUtils {
  static PI: number = 3.14159;

  static add(a: number, b: number): number {
    return a + b;
  }

  static multiply(a: number, b: number): number {
    return a * b;
  }
}

console.log(MathUtils.PI);
console.log(MathUtils.add(5, 3));
```

---

## 枚举

### 数字枚举

```typescript
enum Direction {
  Up,
  Down,
  Left,
  Right,
}

let dir: Direction = Direction.Up;
console.log(dir); // 0
console.log(Direction[0]); // "Up"
```

### 字符串枚举

```typescript
enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE",
}

let color: Color = Color.Red;
console.log(color); // "RED"
```

### 异构枚举

```typescript
enum MixedEnum {
  No = 0,
  Yes = "YES",
  Maybe = 2,
}
```

### 常量枚举

```typescript
const enum Status {
  Pending,
  InProgress,
  Completed,
}

let currentStatus: Status = Status.Pending;
```

### 计算的和常量成员

```typescript
enum FileAccess {
  None,
  Read = 1 << 1,
  Write = 1 << 2,
  ReadWrite = Read | Write,
}

let permission: FileAccess = FileAccess.ReadWrite;
```

### 枚举方法

```typescript
enum LogLevel {
  Error,
  Warning,
  Info,
  Debug,
}

namespace LogLevel {
  export function toString(level: LogLevel): string {
    switch (level) {
      case LogLevel.Error:
        return "ERROR";
      case LogLevel.Warning:
        return "WARNING";
      case LogLevel.Info:
        return "INFO";
      case LogLevel.Debug:
        return "DEBUG";
    }
  }
}

console.log(LogLevel.toString(LogLevel.Error)); // "ERROR"
```

---

## 装饰器

### 装饰器基础

装饰器是一种特殊类型的声明，它能够被附加到类声明、方法、访问符、属性或参数上。

**注意：使用装饰器需要在 tsconfig.json 中启用 experimentalDecorators 选项**

```json
{
  "compilerOptions": {
    "experimentalDecorators": true
  }
}
```

### 类装饰器

```typescript
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class Greeter {
  greeting: string;
  constructor(message: string) {
    this.greeting = message;
  }
  greet() {
    return `Hello, ${this.greeting}`;
  }
}
```

### 方法装饰器

```typescript
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with args:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`${propertyKey} returned:`, result);
    return result;
  };

  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number): number {
    return a + b;
  }

  @log
  multiply(a: number, b: number): number {
    return a * b;
  }
}

let calc = new Calculator();
calc.add(5, 3); // 输出调用日志
```

### 属性装饰器

```typescript
function format(formatString: string) {
  return function (target: any, propertyKey: string) {
    let value: string;

    const getter = () => {
      return `${formatString}${value}`;
    };

    const setter = (newValue: string) => {
      value = newValue;
    };

    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true,
    });
  };
}

class Person {
  @format("Hello, ")
  name: string;
}

let person = new Person();
person.name = "Alice";
console.log(person.name); // "Hello, Alice"
```

### 参数装饰器

```typescript
function logParameter(
  target: any,
  propertyKey: string,
  parameterIndex: number,
) {
  console.log(
    `Parameter at index ${parameterIndex} in method ${propertyKey} is being logged`,
  );
}

class User {
  greet(@logParameter name: string, @logParameter age: number): string {
    return `Hello ${name}, you are ${age} years old`;
  }
}
```

### 装饰器工厂

```typescript
function factory(value: string) {
  return function (target: any) {
    console.log(`Decorator factory called with: ${value}`);
  };
}

@factory("Hello")
class MyClass {
  constructor() {
    console.log("MyClass instantiated");
  }
}
```

### 组合装饰器

```typescript
function first() {
  console.log("first(): factory evaluated");
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    console.log("first(): called");
  };
}

function second() {
  console.log("second(): factory evaluated");
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    console.log("second(): called");
  };
}

class Example {
  @first()
  @second()
  method() {}
}

// 输出顺序：
// first(): factory evaluated
// second(): factory evaluated
// second(): called
// first(): called
```

---

## 总结

TypeScript 提供了强大的类型系统和面向对象编程特性：

1. **基础语法**：变量声明、函数定义、箭头函数等
2. **类型定义**：基本类型、数组、元组、联合类型、类型别名等
3. **接口**：定义对象的结构，支持继承和混合类型
4. **类**：支持访问修饰符、继承、抽象类、静态成员等
5. **枚举**：定义命名常量集合，支持数字和字符串枚举
6. **装饰器**：用于修改类、方法、属性等行为的元编程特性

通过掌握这些基础知识，你可以编写更加类型安全、可维护的 TypeScript 代码。
