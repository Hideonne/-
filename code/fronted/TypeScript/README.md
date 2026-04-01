# TypeScript学习指南

本指南按照前端学习路线的内容，介绍TypeScript的核心概念和使用方法。

## 目录结构

```
TypeScript/
├── index.html          # TypeScript学习指南主页面
└── README.md           # 本说明文件
```

## 学习内容

### 1. TypeScript简介

**什么是TypeScript？**
- TypeScript是JavaScript的超集，它添加了静态类型系统和其他特性，编译后生成纯JavaScript代码。

**TypeScript的优势**
- 类型安全：在编译时检测类型错误
- 更好的IDE支持：智能提示、代码导航
- 代码可维护性：类型注解使代码更清晰
- 渐进式：可以逐步将JavaScript代码迁移到TypeScript
- 现代JavaScript特性：支持ES6+特性

**安装TypeScript**
```bash
# 全局安装TypeScript
npm install -g typescript

# 验证安装
ts --version
```

**编译TypeScript**
```bash
# 编译单个文件
tsc hello.ts

# 编译整个项目
ts c
```

### 2. 基础语法

**类型注解**
```typescript
// 基本类型注解
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;

// 数组类型注解
let numbers: number[] = [1, 2, 3];
let names: string[] = ["Alice", "Bob"];

// 函数类型注解
function add(a: number, b: number): number {
    return a + b;
}

// 可选参数
function greet(name: string, age?: number): string {
    if (age) {
        return `Hello, ${name}! You are ${age} years old.`;
    }
    return `Hello, ${name}!`;
}
```

**类**
```typescript
class Person {
    // 属性
    name: string;
    age: number;
    
    // 构造函数
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    
    // 方法
    greet(): string {
        return `Hello, my name is ${this.name}.`;
    }
    
    // 静态方法
    static create(name: string, age: number): Person {
        return new Person(name, age);
    }
}
```

### 3. 类型系统

**基本类型**
- `string`：字符串
- `number`：数字
- `boolean`：布尔值
- `null`：空值
- `undefined`：未定义
- `symbol`：符号
- `bigint`：大整数

**联合类型**
```typescript
// 联合类型：可以是string或number
let value: string | number;
value = "Hello";
value = 42;

// 联合类型与类型保护
function processValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}
```

**交叉类型**
```typescript
// 交叉类型：同时具有两种类型的特性
interface Person {
    name: string;
    age: number;
}

interface Employee {
    employeeId: number;
    department: string;
}

// 交叉类型
type EmployeePerson = Person & Employee;

const employee: EmployeePerson = {
    name: "John",
    age: 30,
    employeeId: 12345,
    department: "Engineering"
};
```

**类型别名**
```typescript
// 类型别名：为类型创建一个新名称
type ID = string | number;
type Point = {
    x: number;
    y: number;
};

type Status = "active" | "inactive" | "pending";

// 使用类型别名
let userId: ID = 123;
let position: Point = { x: 10, y: 20 };
let userStatus: Status = "active";
```

### 4. 接口与抽象类

**接口**
```typescript
// 接口定义
interface Person {
    name: string;
    age: number;
    email?: string; // 可选属性
    readonly id: number; // 只读属性
}

// 实现接口
class User implements Person {
    name: string;
    age: number;
    readonly id: number;
    
    constructor(id: number, name: string, age: number) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
}

// 函数接口
interface GreetFunction {
    (name: string, age?: number): string;
}

const greet: GreetFunction = (name, age) => {
    if (age) {
        return `Hello, ${name}! You are ${age} years old.`;
    }
    return `Hello, ${name}!`;
};
```

**抽象类**
```typescript
// 抽象类
abstract class Animal {
    // 抽象属性
    abstract name: string;
    
    // 具体方法
    makeSound(): void {
        console.log("Some sound");
    }
    
    // 抽象方法
    abstract eat(): void;
}

// 继承抽象类
class Dog extends Animal {
    name: string;
    
    constructor(name: string) {
        super();
        this.name = name;
    }
    
    makeSound(): void {
        console.log("Woof! Woof!");
    }
    
    eat(): void {
        console.log("Dog is eating.");
    }
}
```

### 5. 泛型编程

**泛型参数命名约定**

TypeScript中常用的泛型参数命名约定：
- **T**：Type（类型）的缩写，通常用于表示任意类型
- **K**：Key（键）的缩写，通常用于表示对象的键类型
- **V**：Value（值）的缩写，通常用于表示对象的值类型
- **E**：Element（元素）的缩写，通常用于表示集合中的元素类型

这些只是约定，你可以使用任何字母或名称作为泛型参数，比如 A、B、C 或者更具描述性的名称。

**泛型函数**
```typescript
// 泛型函数
function identity<T>(value: T): T {
    return value;
}

// 使用泛型函数
const stringValue = identity<string>("Hello");
const numberValue = identity<number>(42);

// 泛型约束
interface Lengthwise {
    length: number;
}

function loggingIdentity<T extends Lengthwise>(arg: T): T {
    console.log(arg.length);
    return arg;
}

// 使用带约束的泛型函数
loggingIdentity("Hello"); // 正确，字符串有length属性
loggingIdentity([1, 2, 3]); // 正确，数组有length属性
```

**泛型类**
```typescript
// 泛型类
class Box<T> {
    private value: T;
    
    constructor(value: T) {
        this.value = value;
    }
    
    getValue(): T {
        return this.value;
    }
    
    setValue(value: T): void {
        this.value = value;
    }
}

// 使用泛型类
const stringBox = new Box<string>("Hello");
const numberBox = new Box<number>(42);

// 泛型接口
interface Pair<K, V> {
    key: K;
    value: V;
}

const pair: Pair<string, number> = {
    key: "age",
    value: 30
};
```

### 6. 高级类型

**条件类型**

条件类型允许根据类型关系进行类型选择。

```typescript
// 条件类型
// 语法：T extends U ? X : Y

type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false

// 条件类型与泛型
interface Animal {
    name: string;
}

interface Dog extends Animal {
    bark(): void;
}

interface Cat extends Animal {
    meow(): void;
}

type AnimalSound<T> = T extends Dog ? 'bark' : T extends Cat ? 'meow' : 'unknown';

type DogSound = AnimalSound<Dog>; // 'bark'
type CatSound = AnimalSound<Cat>; // 'meow'
```

**映射类型**

映射类型允许基于现有类型创建新类型。

```typescript
// 映射类型
interface Person {
    name: string;
    age: number;
    email: string;
}

// 使所有属性变为可选
type PartialPerson = {
    [K in keyof Person]?: Person[K];
};

// 使所有属性变为只读
type ReadonlyPerson = {
    readonly [K in keyof Person]: Person[K];
};

// 映射类型与条件类型
type NullablePerson = {
    [K in keyof Person]: Person[K] | null;
};
```

**模板字面量类型**

模板字面量类型允许使用模板字符串语法创建类型。

```typescript
// 模板字面量类型
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<'click'>; // 'onClick'
type MouseEvent = EventName<'mouseDown'>; // 'onMouseDown'

// 模板字面量类型与联合类型
type Direction = 'left' | 'right' | 'up' | 'down';
type DirectionEvent = `on${Capitalize<Direction>}`; // 'onLeft' | 'onRight' | 'onUp' | 'onDown'

// 模板字面量类型与映射类型
interface ButtonProps {
    onClick: () => void;
    onHover: () => void;
    onFocus: () => void;
}

type EventHandlers = {
    [K in keyof ButtonProps as `handle${Capitalize<string & K>}`]: ButtonProps[K];
};
// 结果：{ handleOnClick: () => void; handleOnHover: () => void; handleOnFocus: () => void; }
```

**索引类型**

索引类型允许使用索引访问类型和keyof操作符。

```typescript
// 索引类型
interface Person {
    name: string;
    age: number;
    email: string;
}

// keyof 操作符：获取对象的所有键的联合类型
type PersonKeys = keyof Person; // 'name' | 'age' | 'email'

// T[K] 索引访问类型：获取对象的属性类型
type NameType = Person['name']; // string
type AgeType = Person['age']; // number

// 索引类型与泛型
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const person: Person = {
    name: 'John',
    age: 30,
    email: 'john@example.com'
};

const name = getProperty(person, 'name'); // string
const age = getProperty(person, 'age'); // number
```

### 7. 与JavaScript互操作

**类型断言**
```typescript
// 类型断言
let someValue: unknown = "this is a string";
let strLength: number = (someValue as string).length;

// 另一种语法
let strLength2: number = (<string>someValue).length;

// 类型断言与DOM操作
const element = document.getElementById("myElement") as HTMLInputElement;
element.value = "Hello";
```

**类型守卫**
```typescript
// 类型守卫
function isString(value: unknown): value is string {
    return typeof value === "string";
}

function processValue(value: unknown): void {
    if (isString(value)) {
        // 这里value被推断为string类型
        console.log(value.toUpperCase());
    } else {
        console.log("Not a string");
    }
}

// 内置类型守卫
function processArray(value: unknown): void {
    if (Array.isArray(value)) {
        // 这里value被推断为any[]类型
        console.log(value.length);
    }
}
```

**any类型**
```typescript
// any类型：可以表示任何类型
let anyValue: any = "Hello";
anyValue = 42;
anyValue = true;

// 与JavaScript代码互操作时使用
// 当TypeScript无法推断类型时
let dynamicValue: any = JSON.parse('{"name": "John", "age": 30}');
console.log(dynamicValue.name); // 不会报错
```

### 8. 类型声明文件

**什么是类型声明文件？**
- 类型声明文件（.d.ts）包含了TypeScript类型信息，用于为JavaScript库提供类型支持。

**使用第三方库的类型声明**
```bash
// 安装第三方库的类型声明
npm install --save-dev @types/react
npm install --save-dev @types/node
```

**创建自定义类型声明文件**
```typescript
// custom.d.ts
// 声明全局变量
declare const API_BASE_URL: string;

// 声明模块
declare module 'my-module' {
    export function greet(name: string): string;
    export const version: string;
}

// 声明命名空间
declare namespace MyLib {
    interface Options {
        timeout: number;
        retries: number;
    }
    
    function fetchData(url: string, options?: Options): Promise<any>;
}
```

### 9. TypeScript配置

**tsconfig.json**
```json
{
  "compilerOptions": {
    "target": "ES2020", // 编译目标
    "module": "commonjs", // 模块系统
    "lib": ["ES2020", "DOM"], // 包含的库
    "strict": true, // 启用所有严格类型检查
    "esModuleInterop": true, // 启用ES模块互操作
    "skipLibCheck": true, // 跳过库类型检查
    "forceConsistentCasingInFileNames": true, // 强制文件名大小写一致
    "outDir": "./dist", // 输出目录
    "rootDir": "./src", // 源文件目录
    "declaration": true, // 生成类型声明文件
    "sourceMap": true, // 生成源映射文件
    "removeComments": false, // 保留注释
    "noEmitOnError": true // 有错误时不输出
  },
  "include": ["src/**/*"], // 包含的文件
  "exclude": ["node_modules", "dist"] // 排除的文件
}
```

**常用配置选项**
- `target`：指定ECMAScript目标版本
- `module`：指定模块系统（commonjs、es2015等）
- `strict`：启用所有严格类型检查选项
- `outDir`：指定输出目录
- `rootDir`：指定源文件目录
- `declaration`：是否生成类型声明文件
- `sourceMap`：是否生成源映射文件

### 10. 与前端框架集成

**Vue 3 + TypeScript**
```bash
// 创建Vue 3 + TypeScript项目
npm create vite@latest my-vue-app -- --template vue-ts
```

**React + TypeScript**
```bash
// 创建React + TypeScript项目
npm create vite@latest my-react-app -- --template react-ts
```

## 如何使用本指南

1. 打开 `index.html` 文件，查看TypeScript的详细介绍
2. 根据学习路线的顺序，依次学习各个知识点
3. 尝试在自己的项目中使用TypeScript
4. 参考配置文件，了解如何配置TypeScript

## 学习建议

- 先掌握JavaScript基础，再学习TypeScript
- 从基础语法开始，逐步学习高级特性
- 多实践，通过项目练习巩固TypeScript知识
- 利用TypeScript的类型系统来提高代码质量
- 与前端框架结合使用，体验TypeScript的优势

通过学习TypeScript，可以编写更安全、更可维护的代码，为大型前端项目打下坚实的基础。