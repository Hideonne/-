/**
 * 面向对象编程：Class类、原型链与继承
 */

// 1. 构造函数
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// 原型方法
Person.prototype.greet = function() {
  return `Hello, my name is ${this.name}.`;
};

Person.prototype.getAge = function() {
  return this.age;
};

// 2. 实例化
const person1 = new Person("张三", 25);
const person2 = new Person("李四", 30);

// 3. ES6 Class
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // 实例方法
  speak() {
    return `${this.name} makes a sound.`;
  }

  // getter
  get info() {
    return `${this.name} is ${this.age} years old.`;
  }

  // setter
  set age(newAge) {
    if (newAge > 0) {
      this._age = newAge;
    }
  }

  get age() {
    return this._age;
  }

  // 静态方法
  static species() {
    return "Animal";
  }
}

// 4. 继承
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age); // 调用父类构造函数
    this.breed = breed;
  }

  // 重写方法
  speak() {
    return `${this.name} barks.`;
  }

  // 新增方法
  fetch() {
    return `${this.name} fetches the ball.`;
  }

  // 静态方法
  static species() {
    return "Dog";
  }
}

// 5. 实例化子类
const dog = new Dog("旺财", 3, "金毛");

// 6. 原型链
console.log(dog instanceof Dog); // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Object); // true

// 7. 原型链检查
console.log(Dog.prototype instanceof Animal); // true
console.log(Animal.prototype instanceof Object); // true

// 8. Object.create
const personProto = {
  greet() {
    return `Hello, my name is ${this.name}.`;
  }
};

const person3 = Object.create(personProto);
person3.name = "王五";
person3.age = 35;

// 9. 多重继承（使用混入）
const canFly = {
  fly() {
    return `${this.name} can fly.`;
  }
};

const canSwim = {
  swim() {
    return `${this.name} can swim.`;
  }
};

class Bird extends Animal {
  constructor(name, age) {
    super(name, age);
  }
}

// 混入
Object.assign(Bird.prototype, canFly);

const bird = new Bird("麻雀", 1);

// 10. 私有属性（使用Symbol）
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
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

class Observer {
  update(data) {
    console.log(`收到通知: ${data}`);
  }
}

// 16. 装饰器模式（模拟）
function withLogging(target, name, descriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function(...args) {
    console.log(`调用方法 ${name} 传入参数:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`方法 ${name} 返回结果:`, result);
    return result;
  };
  return descriptor;
}

class DecoratedClass {
  @withLogging
  add(a, b) {
    return a + b;
  }
}

// 17. 原型继承
function Parent() {
  this.parentProp = "父类属性";
}

Parent.prototype.parentMethod = function() {
  return "父类方法";
};

function Child() {
  Parent.call(this); // 调用父类构造函数
  this.childProp = "子类属性";
}

// 继承原型
Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;

Child.prototype.childMethod = function() {
  return "子类方法";
};

// 18. 方法重写
Child.prototype.parentMethod = function() {
  return "重写的父类方法";
};

// 19. 多态
function makeSound(animal) {
  return animal.speak();
}

// 20.  instanceof 操作符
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

console.log("面向对象编程示例完成");