/**
 * DOM操作与事件处理：选择元素、修改内容、添加/删除元素、事件监听
 */

// 注意：此代码需要在浏览器环境中运行

// 1. 选择元素
function selectElements() {
  // 通过ID选择
  const elementById = document.getElementById("myElement");

  // 通过类名选择
  const elementsByClass = document.getElementsByClassName("myClass");

  // 通过标签名选择
  const elementsByTag = document.getElementsByTagName("div");

  // 通过CSS选择器选择单个元素
  const elementBySelector = document.querySelector(".myClass");

  // 通过CSS选择器选择多个元素
  const elementsBySelectorAll = document.querySelectorAll(".myClass");

  console.log("元素选择示例");
}

// 2. 修改元素内容
function modifyContent() {
  // 修改文本内容
  const element = document.getElementById("myElement");
  element.textContent = "新的文本内容";

  // 修改HTML内容
  element.innerHTML = "<strong>加粗文本</strong>";

  // 修改属性
  element.setAttribute("title", "悬停提示");
  element.id = "newId";

  // 获取属性
  const title = element.getAttribute("title");

  console.log("内容修改示例");
}

// 3. 修改元素样式
function modifyStyle() {
  const element = document.getElementById("myElement");

  // 直接修改style属性
  element.style.color = "red";
  element.style.fontSize = "20px";
  element.style.backgroundColor = "lightblue";

  // 添加/移除类
  element.classList.add("highlight");
  element.classList.remove("oldClass");
  element.classList.toggle("active");

  // 检查类是否存在
  const hasClass = element.classList.contains("highlight");

  console.log("样式修改示例");
}

// 4. 添加元素
function addElements() {
  // 创建元素
  const newDiv = document.createElement("div");
  newDiv.textContent = "新创建的div";
  newDiv.className = "new-class";

  // 创建文本节点
  const textNode = document.createTextNode("文本节点");

  // 追加元素
  const container = document.getElementById("container");
  container.appendChild(newDiv);
  container.appendChild(textNode);

  // 在指定位置插入元素
  const existingElement = document.getElementById("existingElement");
  container.insertBefore(newDiv, existingElement);

  console.log("元素添加示例");
}

// 5. 删除元素
function removeElements() {
  const element = document.getElementById("elementToRemove");
  if (element) {
    element.remove();
  }

  // 或者通过父元素删除
  const parent = document.getElementById("parentElement");
  const child = document.getElementById("childElement");
  if (parent && child) {
    parent.removeChild(child);
  }

  console.log("元素删除示例");
}

// 6. 事件监听
function addEventListeners() {
  const button = document.getElementById("myButton");

  // 方法1：直接赋值
  button.onclick = function () {
    console.log("按钮被点击（onclick）");
  };

  // 方法2：addEventListener
  button.addEventListener("click", function () {
    console.log("按钮被点击（addEventListener）");
  });

  // 方法3：箭头函数
  button.addEventListener("click", () => {
    console.log("按钮被点击（箭头函数）");
  });

  // 事件对象
  button.addEventListener("click", function (event) {
    console.log("事件对象:", event);
    console.log("目标元素:", event.target);
    console.log("事件类型:", event.type);
  });

  console.log("事件监听示例");
}

// 7. 事件冒泡与捕获
function eventPropagation() {
  const outer = document.getElementById("outer");
  const inner = document.getElementById("inner");
  const button = document.getElementById("nestedButton");

  // 冒泡阶段（默认）
  outer.addEventListener("click", () => console.log("外层div被点击（冒泡）"));
  inner.addEventListener("click", () => console.log("内层div被点击（冒泡）"));
  button.addEventListener("click", () => console.log("按钮被点击（冒泡）"));

  // 捕获阶段
  outer.addEventListener(
    "click",
    () => console.log("外层div被点击（捕获）"),
    true,
  );
  inner.addEventListener(
    "click",
    () => console.log("内层div被点击（捕获）"),
    true,
  );
  button.addEventListener(
    "click",
    () => console.log("按钮被点击（捕获）"),
    true,
  );

  // 阻止冒泡
  button.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log("按钮被点击（阻止冒泡）");
  });

  // 阻止默认行为
  const link = document.getElementById("myLink");
  link.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("链接点击被阻止");
  });

  console.log("事件传播示例");
}

// 8. 常用事件类型
function commonEvents() {
  const element = document.getElementById("myElement");

  // 鼠标事件
  element.addEventListener("click", () => console.log("点击"));
  element.addEventListener("dblclick", () => console.log("双击"));
  element.addEventListener("mouseenter", () => console.log("鼠标进入"));
  element.addEventListener("mouseleave", () => console.log("鼠标离开"));
  element.addEventListener("mousemove", () => console.log("鼠标移动"));

  // 键盘事件
  document.addEventListener("keydown", (event) =>
    console.log("按键按下:", event.key),
  );
  document.addEventListener("keyup", (event) =>
    console.log("按键释放:", event.key),
  );

  // 表单事件
  const form = document.getElementById("myForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("表单提交");
  });

  const input = document.getElementById("myInput");
  input.addEventListener("input", () => console.log("输入内容变化"));
  input.addEventListener("change", () => console.log("输入内容改变"));

  // 窗口事件
  window.addEventListener("resize", () => console.log("窗口大小改变"));
  window.addEventListener("scroll", () => console.log("页面滚动"));

  console.log("常用事件示例");
}

// 9. 事件委托
function eventDelegation() {
  const list = document.getElementById("myList");

  // 事件委托：在父元素上监听事件
  list.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
      console.log("列表项被点击:", event.target.textContent);
    }
  });

  // 动态添加的元素也会触发事件
  const newItem = document.createElement("li");
  newItem.textContent = "新列表项";
  list.appendChild(newItem);

  console.log("事件委托示例");
}

// 10. 移除事件监听器
function removeEventListeners() {
  const button = document.getElementById("myButton");

  function handleClick() {
    console.log("按钮被点击");
  }

  // 添加事件监听器
  button.addEventListener("click", handleClick);

  // 移除事件监听器
  button.removeEventListener("click", handleClick);

  console.log("事件监听器移除示例");
}

// 11. DOM遍历
function traverseDOM() {
  const element = document.getElementById("myElement");

  // 父节点
  const parent = element.parentNode;

  // 子节点
  const children = element.children;

  // 第一个子节点
  const firstChild = element.firstChild;

  // 最后一个子节点
  const lastChild = element.lastChild;

  // 下一个兄弟节点
  const nextSibling = element.nextSibling;

  // 上一个兄弟节点
  const previousSibling = element.previousSibling;

  console.log("DOM遍历示例");
}

// 12. DOM操作性能优化
function optimizeDOM() {
  // 文档片段
  const fragment = document.createDocumentFragment();

  // 批量添加元素
  for (let i = 0; i < 1000; i++) {
    const div = document.createElement("div");
    div.textContent = `元素 ${i}`;
    fragment.appendChild(div);
  }

  document.getElementById("container").appendChild(fragment);

  // 样式批量修改
  const elements = document.querySelectorAll(".myClass");
  const style = document.createElement("style");
  style.textContent = ".myClass { color: red; }";
  document.head.appendChild(style);

  console.log("DOM性能优化示例");
}

// 示例调用（在浏览器中取消注释）
/*
selectElements();
modifyContent();
modifyStyle();
addElements();
removeElements();
addEventListeners();
eventPropagation();
commonEvents();
eventDelegation();
removeEventListeners();
traverseDOM();
optimizeDOM();
*/

console.log("DOM操作与事件处理示例完成");
