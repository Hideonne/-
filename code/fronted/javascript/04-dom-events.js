/**
 * DOM操作与事件处理：选择元素、修改内容、添加/删除元素、事件监听
 *
 * 本文件展示了JavaScript中DOM操作和事件处理的各种方法，包括元素选择、
 * 内容修改、样式修改、元素添加/删除、事件监听、事件传播等。DOM操作是
 * 前端开发的核心，掌握这些内容对于构建交互式网页至关重要。
 */

// 注意：此代码需要在浏览器环境中运行

// 1. 选择元素
// 作用：从DOM中选择一个或多个元素
// 适用场景：需要对特定元素进行操作的情况
function selectElements() {
  // 通过ID选择：返回单个元素
  const elementById = document.getElementById("myElement");

  // 通过类名选择：返回HTMLCollection
  const elementsByClass = document.getElementsByClassName("myClass");

  // 通过标签名选择：返回HTMLCollection
  const elementsByTag = document.getElementsByTagName("div");

  // 通过CSS选择器选择单个元素：返回第一个匹配的元素
  const elementBySelector = document.querySelector(".myClass");

  // 通过CSS选择器选择多个元素：返回NodeList
  const elementsBySelectorAll = document.querySelectorAll(".myClass");

  console.log("元素选择示例");
}

// 2. 修改元素内容
// 作用：修改元素的文本内容、HTML内容和属性
// 适用场景：需要更新页面内容的情况
function modifyContent() {
  // 修改文本内容：设置纯文本，会转义HTML
  const element = document.getElementById("myElement");
  element.textContent = "新的文本内容";

  // 修改HTML内容：设置HTML，会解析HTML标签
  element.innerHTML = "<strong>加粗文本</strong>";

  // 修改属性：设置元素的属性值
  element.setAttribute("title", "悬停提示");
  element.id = "newId";

  // 获取属性：获取元素的属性值
  const title = element.getAttribute("title");

  console.log("内容修改示例");
}

// 3. 修改元素样式
// 作用：修改元素的样式
// 适用场景：需要动态改变元素外观的情况
function modifyStyle() {
  const element = document.getElementById("myElement");

  // 直接修改style属性：内联样式
  element.style.color = "red";
  element.style.fontSize = "20px";
  element.style.backgroundColor = "lightblue";

  // 添加/移除类：通过类名管理样式
  element.classList.add("highlight");
  element.classList.remove("oldClass");
  element.classList.toggle("active"); // 切换类的存在状态

  // 检查类是否存在：判断元素是否有特定类
  const hasClass = element.classList.contains("highlight");

  console.log("样式修改示例");
}

// 4. 添加元素
// 作用：创建和添加新元素到DOM中
// 适用场景：需要动态生成内容的情况
function addElements() {
  // 创建元素：创建新的DOM元素
  const newDiv = document.createElement("div");
  newDiv.textContent = "新创建的div";
  newDiv.className = "new-class";

  // 创建文本节点：创建纯文本节点
  const textNode = document.createTextNode("文本节点");

  // 追加元素：将元素添加到父元素的末尾
  const container = document.getElementById("container");
  container.appendChild(newDiv);
  container.appendChild(textNode);

  // 在指定位置插入元素：在现有元素之前插入
  const existingElement = document.getElementById("existingElement");
  container.insertBefore(newDiv, existingElement);

  console.log("元素添加示例");
}

// 5. 删除元素
// 作用：从DOM中删除元素
// 适用场景：需要移除不需要的元素的情况
function removeElements() {
  // 直接删除元素：调用元素的remove方法
  const element = document.getElementById("elementToRemove");
  if (element) {
    element.remove();
  }

  // 或者通过父元素删除：调用父元素的removeChild方法
  const parent = document.getElementById("parentElement");
  const child = document.getElementById("childElement");
  if (parent && child) {
    parent.removeChild(child);
  }

  console.log("元素删除示例");
}

// 6. 事件监听
// 作用：为元素添加事件监听器，响应用户交互
// 适用场景：需要响应用户操作的情况
function addEventListeners() {
  const button = document.getElementById("myButton");

  // 方法1：直接赋值：简单但只能添加一个监听器
  button.onclick = function () {
    console.log("按钮被点击（onclick）");
  };

  // 方法2：addEventListener：可以添加多个监听器
  button.addEventListener("click", function () {
    console.log("按钮被点击（addEventListener）");
  });

  // 方法3：箭头函数：更简洁的语法
  button.addEventListener("click", () => {
    console.log("按钮被点击（箭头函数）");
  });

  // 事件对象：包含事件相关信息
  button.addEventListener("click", function (event) {
    console.log("事件对象:", event);
    console.log("目标元素:", event.target);
    console.log("事件类型:", event.type);
  });

  console.log("事件监听示例");
}

// 7. 事件冒泡与捕获
// 作用：理解事件在DOM树中的传播机制
// 适用场景：需要控制事件传播的情况
function eventPropagation() {
  const outer = document.getElementById("outer");
  const inner = document.getElementById("inner");
  const button = document.getElementById("nestedButton");

  // 冒泡阶段（默认）：从目标元素向上传播
  outer.addEventListener("click", () => console.log("外层div被点击（冒泡）"));
  inner.addEventListener("click", () => console.log("内层div被点击（冒泡）"));
  button.addEventListener("click", () => console.log("按钮被点击（冒泡）"));

  // 捕获阶段：从根元素向下传播
  outer.addEventListener(
    "click",
    () => console.log("外层div被点击（捕获）"),
    true, // useCapture参数为true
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

  // 阻止冒泡：阻止事件向上传播
  button.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log("按钮被点击（阻止冒泡）");
  });

  // 阻止默认行为：阻止元素的默认行为
  const link = document.getElementById("myLink");
  link.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("链接点击被阻止");
  });

  console.log("事件传播示例");
}

// 8. 常用事件类型
// 作用：展示各种常用的事件类型
// 适用场景：需要处理不同类型用户交互的情况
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
    event.preventDefault(); // 阻止表单默认提交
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
// 作用：在父元素上监听事件，处理子元素的事件
// 适用场景：需要处理动态添加元素的事件或多个元素的相同事件
function eventDelegation() {
  const list = document.getElementById("myList");

  // 事件委托：在父元素上监听事件
  list.addEventListener("click", function (event) {
    // 检查点击的是否是列表项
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
// 作用：移除元素的事件监听器
// 适用场景：需要清理事件监听器以避免内存泄漏的情况
function removeEventListeners() {
  const button = document.getElementById("myButton");

  // 定义事件处理函数
  function handleClick() {
    console.log("按钮被点击");
  }

  // 添加事件监听器
  button.addEventListener("click", handleClick);

  // 移除事件监听器：需要使用与添加时相同的函数引用
  button.removeEventListener("click", handleClick);

  console.log("事件监听器移除示例");
}

// 11. DOM遍历
// 作用：遍历DOM树的节点
// 适用场景：需要在DOM树中导航的情况
function traverseDOM() {
  const element = document.getElementById("myElement");

  // 父节点：获取元素的父节点
  const parent = element.parentNode;

  // 子节点：获取元素的子元素集合
  const children = element.children;

  // 第一个子节点：获取元素的第一个子节点
  const firstChild = element.firstChild;

  // 最后一个子节点：获取元素的最后一个子节点
  const lastChild = element.lastChild;

  // 下一个兄弟节点：获取元素的下一个兄弟节点
  const nextSibling = element.nextSibling;

  // 上一个兄弟节点：获取元素的上一个兄弟节点
  const previousSibling = element.previousSibling;

  console.log("DOM遍历示例");
}

// 12. DOM操作性能优化
// 作用：优化DOM操作的性能
// 适用场景：需要处理大量DOM操作的情况
function optimizeDOM() {
  // 文档片段：在内存中构建DOM，减少重排
  const fragment = document.createDocumentFragment();

  // 批量添加元素：减少DOM操作次数
  for (let i = 0; i < 1000; i++) {
    const div = document.createElement("div");
    div.textContent = `元素 ${i}`;
    fragment.appendChild(div);
  }

  // 一次性添加到DOM：减少重排次数
  document.getElementById("container").appendChild(fragment);

  // 样式批量修改：通过添加样式表减少重绘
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
