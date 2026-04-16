/**
 * 面向对象编程：Class类、原型链与继承
 *
 * 本文件展示了JavaScript中面向对象编程的各种概念和方法，包括构造函数、
 * ES6 Class、继承、原型链、混入、设计模式等。面向对象编程是一种重要的
 * 编程范式，它将数据和行为封装在对象中，提高代码的可复用性和可维护性。
 */

// 1. 构造函数
// 作用：创建对象的函数，用于初始化对象的属性
// 适用场景：ES6之前创建对象的方式
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// 原型方法：在构造函数的原型上定义方法，所有实例共享
Person.prototype.greet = function () {
  return `Hello, my name is ${this.name}.`;
};

Person.prototype.getAge = function () {
  return this.age;
};

// 2. 实例化
// 作用：创建构造函数的实例
// 适用场景：需要创建具体对象的情况
const person1 = new Person("张三", 25);
const person2 = new Person("李四", 30);

// 3. ES6 Class
// 作用：提供更简洁的类定义语法
// 适用场景：现代JavaScript中创建类的方式
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // 实例方法：在类的实例上调用的方法
  speak() {
    return `${this.name} makes a sound.`;
  }

  // getter：用于获取属性值
  get info() {
    return `${this.name} is ${this.age} years old.`;
  }

  // setter：用于设置属性值，可添加验证逻辑
  set age(newAge) {
    if (newAge > 0) {
      this._age = newAge;
    }
  }

  get age() {
    return this._age;
  }

  // 静态方法：在类本身上调用的方法
  static species() {
    return "Animal";
  }
}

// 4. 继承
// 作用：创建一个新类，继承现有类的属性和方法
// 适用场景：需要扩展现有类的功能的情况
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age); // 调用父类构造函数
    this.breed = breed;
  }

  // 重写方法：改变方法的行为
  speak() {
    return `${this.name} barks.`;
  }

  // 新增方法：添加子类特有的方法
  fetch() {
    return `${this.name} fetches the ball.`;
  }

  // 静态方法
  static species() {
    return "Dog";
  }
}

// 5. 实例化子类
// 作用：创建子类的实例
// 适用场景：需要使用子类特有功能的情况
const dog = new Dog("旺财", 3, "金毛");

// 6. 原型链
// 作用：JavaScript中实现继承的机制
// 适用场景：理解对象之间的继承关系
console.log(dog instanceof Dog); // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Object); // true

// 7. 原型链检查
// 作用：检查原型链的继承关系
// 适用场景：理解原型链的结构
console.log(Dog.prototype instanceof Animal); // true
console.log(Animal.prototype instanceof Object); // true

// 8. Object.create
// 作用：创建一个新对象，使用现有对象作为新对象的原型
// 适用场景：需要基于现有对象创建新对象的情况
const personProto = {
  greet() {
    return `Hello, my name is ${this.name}.`;
  },
};

const person3 = Object.create(personProto);
person3.name = "王五";
person3.age = 35;

// 9. 多重继承（使用混入）
// 作用：通过混入实现多重继承
// 适用场景：需要从多个源对象继承功能的情况
const canFly = {
  fly() {
    return `${this.name} can fly.`;
  },
};

const canSwim = {
  swim() {
    return `${this.name} can swim.`;
  },
};

class Bird extends Animal {
  constructor(name, age) {
    super(name, age);
  }
}

// 混入：将canFly的方法添加到Bird原型
Object.assign(Bird.prototype, canFly);

const bird = new Bird("麻雀", 1);

// 10. 私有属性（使用Symbol）
// 作用：创建私有属性
// 适用场景：需要隐藏对象内部状态的情况
const _privateField = Symbol("privateField");

class PrivateClass {
  constructor() {
    this[_privateField] = "私有值";
  }

  getPrivateValue() {
    return this[_privateField];
  }
}

// 11. 私有属性（使用#）
// 作用：创建真正的私有属性和方法
// 适用场景：需要完全隐藏对象内部状态和方法的情况
class PrivateClass2 {
  #privateField = "私有值";

  getPrivateValue() {
    return this.#privateField;
  }

  #privateMethod() {
    return "私有方法";
  }

  callPrivateMethod() {
    return this.#privateMethod();
  }
}

// 12. 抽象类（模拟）
// 作用：定义接口，要求子类实现特定方法
// 适用场景：需要为子类提供统一接口的情况
class AbstractClass {
  constructor() {
    if (new.target === AbstractClass) {
      throw new Error("不能直接实例化抽象类");
    }
  }

  abstractMethod() {
    throw new Error("子类必须实现抽象方法");
  }
}

class ConcreteClass extends AbstractClass {
  abstractMethod() {
    return "实现了抽象方法";
  }
}

// 13. 单例模式
// 作用：确保类只有一个实例
// 适用场景：需要全局唯一实例的情况，如配置对象、数据库连接等
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
  }

  getInstance() {
    return Singleton.instance;
  }
}

// 14. 工厂模式
// 作用：创建对象的接口，根据不同条件创建不同对象
// 适用场景：需要根据不同类型创建不同对象的情况
class Product {
  constructor(name) {
    this.name = name;
  }
}

class ProductFactory {
  static createProduct(type) {
    switch (type) {
      case "A":
        return new Product("Product A");
      case "B":
        return new Product("Product B");
      default:
        throw new Error("未知产品类型");
    }
  }
}

// 15. 观察者模式
// 作用：定义对象间的一对多依赖关系，当一个对象状态改变时，所有依赖它的对象都得到通知
// 适用场景：需要实现事件监听、消息通知等功能的情况
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  notify(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

class Observer {
  update(data) {
    console.log(`收到通知: ${data}`);
  }
}

// 16. 装饰器模式（模拟）
// 作用：在不修改原类的情况下，为类的方法添加额外功能
// 适用场景：需要为现有方法添加横切关注点（如日志、性能监控等）的情况
function withLogging(fn) {
  return function (...args) {
    console.log(`调用方法 传入参数:`, args);
    const result = fn.apply(this, args);
    console.log(`方法 返回结果:`, result);
    return result;
  };
}

class DecoratedClass {
  add(a, b) {
    return a + b;
  }
}

// 手动应用装饰器
const decoratedInstance = new DecoratedClass();
decoratedInstance.add = withLogging(decoratedInstance.add);

// 17. 原型继承
// 作用：通过原型链实现继承
// 适用场景：ES6之前的继承方式，或需要更灵活的继承控制的情况
function Parent() {
  this.parentProp = "父类属性";
}

Parent.prototype.parentMethod = function () {
  return "父类方法";
};

function Child() {
  Parent.call(this); // 调用父类构造函数
  this.childProp = "子类属性";
}

// 继承原型
Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;

Child.prototype.childMethod = function () {
  return "子类方法";
};

// 18. 方法重写
// 作用：改变继承的方法的行为
// 适用场景：需要修改继承方法的行为的情况
Child.prototype.parentMethod = function () {
  return "重写的父类方法";
};

// 19. 多态
// 作用：不同对象对同一方法的不同实现
// 适用场景：需要处理不同类型对象的情况
function makeSound(animal) {
  return animal.speak(); // 调用对象的speak方法，根据对象类型执行不同实现
}

// 20. instanceof 操作符
// 作用：检查对象是否是某个类的实例
// 适用场景：需要判断对象类型的情况
console.log(person1 instanceof Person); // true
console.log(dog instanceof Animal); // true
console.log(bird instanceof Bird); // true

// 示例调用
console.log(person1.greet());
console.log(person1.getAge());
console.log(dog.speak());
console.log(dog.fetch());
console.log(dog.info);
console.log(Animal.species());
console.log(Dog.species());
console.log(person3.greet());
console.log(bird.fly());

const privateObj = new PrivateClass();
console.log(privateObj.getPrivateValue());

const privateObj2 = new PrivateClass2();
console.log(privateObj2.getPrivateValue());
console.log(privateObj2.callPrivateMethod());

const concrete = new ConcreteClass();
console.log(concrete.abstractMethod());

const singleton1 = new Singleton();
const singleton2 = new Singleton();
console.log(singleton1 === singleton2); // true

const productA = ProductFactory.createProduct("A");
const productB = ProductFactory.createProduct("B");
console.log(productA.name);
console.log(productB.name);

const subject = new Subject();
const observer1 = new Observer();
const observer2 = new Observer();
subject.subscribe(observer1);
subject.subscribe(observer2);
subject.notify("测试通知");

const child = new Child();
console.log(child.parentProp);
console.log(child.childProp);
console.log(child.parentMethod());
console.log(child.childMethod());

console.log(makeSound(dog));
console.log(makeSound(bird));

// 装饰器示例调用
console.log(decoratedInstance.add(2, 3));

console.log("面向对象编程示例完成");
