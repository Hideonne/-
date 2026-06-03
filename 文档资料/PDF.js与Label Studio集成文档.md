# PDF.js 集成文档

## 功能概述

本项目实现了 PDF 文件上传、渲染为图片，并集成 Label Studio 进行标注的功能。主要特性包括：

- PDF 文件选择与上传
- 使用 PDF.js 将 PDF 页面渲染为高质量图片
- 集成 Label Studio 实现可视化标注功能
- 支持矩形标注（标题、段落、图片、公式、表格）

## 安装与配置

### 1. 安装依赖

```bash
npm install pdfjs-dist label-studio
```

```bash
yarn add pdfjs-dist label-studio
```

### 2. 导入模块

```javascript
import LabelStudio from "label-studio";
import "label-studio/build/styles/main.css";
import * as pdfjsLib from "pdfjs-dist";
```

### 3. 配置 Worker

PDF.js 需要配置 Worker 来处理 PDF 文件，支持两种方式：

**方式一：CDN 引入（推荐）**

```javascript
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/build/pdf.worker.min.mjs`;
```

**方式二：本地文件**

```javascript
pdfjsLib.GlobalWorkerOptions.workerSrc = "/path/to/pdf.worker.min.mjs";
```

> **重要提示**：Worker 版本必须与 PDF.js 库版本一致，否则会报错：
> `The API version "5.6.205" does not match the Worker version "4.0.379"`

## 核心代码解析

### 1. 文件上传处理

```javascript
const fileInput = document.getElementById("pdf-upload");
const loadBtn = document.getElementById("load-btn");

loadBtn.addEventListener("click", () => {
  const file = fileInput.files[0];
  if (!file) {
    alert("请先选择PDF");
    return;
  }

  const reader = new FileReader();
  reader.onload = async (e) => {
    const arrayBuffer = e.target.result;
    await renderPDFAsImages(arrayBuffer);
  };
  reader.readAsArrayBuffer(file);
});
```

**说明**：

- 使用 `FileReader` 读取用户选择的 PDF 文件
- 将文件转换为 `ArrayBuffer` 格式传递给渲染函数

### 2. PDF 渲染函数

```javascript
async function renderPDFAsImages(arrayBuffer) {
  try {
    console.log("开始加载PDF...");

    // 加载 PDF 文档
    const loadingTask = pdfjsLib.getDocument(arrayBuffer);
    const pdf = await loadingTask.promise;

    // 获取第一页
    const page = await pdf.getPage(1);

    // 设置视口（scale 控制渲染质量）
    const viewport = page.getViewport({ scale: 1.5 });

    // 创建 Canvas 元素
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    // 渲染 PDF 页面到 Canvas
    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise;

    // 转换为 Base64 图片
    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    console.log("PDF渲染完成");

    // 初始化 Label Studio
    initLS(imgData);
  } catch (error) {
    console.error("PDF渲染失败:", error);
    alert("PDF渲染失败，请重试\n" + error.message);
  }
}
```

**关键参数说明**：

| 参数         | 说明                                         | 推荐值      |
| ------------ | -------------------------------------------- | ----------- |
| `scale`      | 渲染缩放比例，值越大图片越清晰但性能消耗越大 | 1.5 - 2.0   |
| `image/jpeg` | 输出图片格式                                 | jpeg 或 png |
| `0.95`       | 图片质量（0-1）                              | 0.9 - 0.95  |

### 3. Label Studio 初始化

```javascript
function initLS(imageData) {
  // 销毁已有实例
  if (lsInstance) {
    lsInstance.destroy();
    lsInstance = null;
  }

  // 配置标注界面
  const configXml = `
    <View>
      <Image name="image" value="$image"/>
      <RectangleLabels name="label" toName="image">
        <Label value="标题" background="#3498db"/>
        <Label value="段落" background="#2ecc71"/>
        <Label value="图片" background="#e74c3c"/>
        <Label value="公式" background="#9b59b6"/>
        <Label value="表格" background="#f1c40f"/>
      </RectangleLabels>
    </View>
  `;

  // 任务数据
  const tasks = [
    {
      id: 1,
      data: {
        image: imageData,
      },
    },
  ];

  // 创建 Label Studio 实例
  lsInstance = new LabelStudio(lsContainer, {
    config: configXml,
    tasks: tasks,
    user: { pk: 1 },
    project: { id: 1 },
  });
}
```

**配置说明**：

- `<Image>`：显示渲染后的 PDF 图片
- `<RectangleLabels>`：矩形标注工具
- `tasks`：必须是数组格式，数据嵌套在 `data` 对象中

## 常见问题与解决方案

### 1. Worker 版本不匹配

**错误信息**：

```
The API version "5.6.205" does not match the Worker version "4.0.379"
```

**解决方案**：确保 Worker 版本与 PDF.js 库版本一致

```javascript
// 正确示例
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/build/pdf.worker.min.mjs`;
```

### 2. Worker 文件 404 错误

**错误信息**：

```
GET pdf.worker.min.js 404 (Not Found)
```

**解决方案**：

- 使用可靠的 CDN（如 jsdelivr）
- 或将 Worker 文件放到项目静态资源目录

### 3. PDF 渲染模糊

**解决方案**：提高 `scale` 参数值

```javascript
const viewport = page.getViewport({ scale: 2.0 }); // 提高到 2.0
```

### 4. Label Studio 不显示内容

**可能原因**：

- 任务数据格式错误
- 配置 XML 语法错误

**正确格式**：

```javascript
// ✅ 正确
const tasks = [
  {
    id: 1,
    data: {
      image: imageData, // Base64 或 URL
    },
  },
];

// ❌ 错误
const task = {
  id: 1,
  image: imageData, // 缺少 data 嵌套
};
```

## 多页 PDF 处理

如需渲染多页 PDF，可使用以下代码：

```javascript
async function renderAllPages(arrayBuffer) {
  const loadingTask = pdfjsLib.getDocument(arrayBuffer);
  const pdf = await loadingTask.promise;
  const totalPages = pdf.numPages;

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 });

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise;

    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    // 处理每页图片...
  }
}
```

## API 参考

### pdfjsLib.getDocument(source)

加载 PDF 文档

**参数**：

- `source`: ArrayBuffer | string (URL) | TypedArray

**返回**：PDFDocumentLoadingTask

### page.getViewport(options)

获取页面视口

**参数**：

- `scale`: number - 缩放比例
- `rotation`: number - 旋转角度（可选）

### page.render(options)

渲染页面到 Canvas

**参数**：

- `canvasContext`: CanvasRenderingContext2D
- `viewport`: PageViewport

## 完整示例

查看 [main.js](./src/main.js) 获取完整实现代码。

## 相关资源

- [PDF.js 官方文档](https://mozilla.github.io/pdf.js/)
- [PDF.js GitHub](https://github.com/nickolay/versioned-pdfjs-dist)
- [Label Studio 文档](https://labelstud.io/guide/)
