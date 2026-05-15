# Python Web 基础特性编程例题

> 本文档包含 Python Web（FastAPI）基础语法、核心特性相关的编程练习题，适用于快速上手 Python Web 开发，掌握封装算法服务、暴露接口的能力。

## 目录

1. [基础与路由](#1-基础与路由)
2. [Pydantic 模型与数据校验](#2-pydantic-模型与数据校验)
3. [异常处理](#3-异常处理)
4. [配置管理](#4-配置管理)
5. [综合练习](#综合练习)

---

## 1. 基础与路由

**安装**：`pip install fastapi uvicorn python-dotenv pydantic-settings`

**启动**：`uvicorn main:app --reload --port 8080`

**自动文档**：访问 `http://127.0.0.1:8080/docs`（Swagger UI）

### 练习题

1. 创建 `app` 实例，编写 `GET /` 接口，返回 `{"status": "ok"}`
2. 编写 `GET /users/{user_id}` 路由，接收路径参数 `user_id`
3. 编写 `GET /products` 路由，支持查询参数 `category` 和 `page`
4. 访问 `/docs` 测试各接口

---

## 2. Pydantic 模型与数据校验

**关键类型**：`BaseModel`、`Field`

### 练习题

1. 创建 `DetectionRequest` 模型，字段：`image_url: str`、`model_name: str`、`confidence: float = Field(default=0.5, ge=0, le=1)`
2. 创建 `DetectionResult` 模型，字段：`label: str`、`confidence: float`、`bbox: list[float]`
3. 创建 `DetectionResponse` 模型，字段：`results: list[DetectionResult]`、`count: int`
4. 编写 `POST /detect` 接口，接收 `DetectionRequest`，返回 `DetectionResponse`

---

## 3. 异常处理

**关键类型**：`HTTPException`

### 练习题

1. 编写 `GET /item/{item_id}` 接口，id <= 0 抛 400，id > 100 抛 404
2. 定义 `Result` 工具函数 `success(data)` 和 `error(message, code)`，统一返回格式 `{code, message, data}`

---

## 4. 配置管理

**关键类型**：`pydantic_settings.BaseSettings`、`.env` 文件

### 练习题

1. 创建 `Settings` 类，配置 `app_name`、`port`、`model_dir`
2. 创建 `.env` 文件，设置 `APP_NAME` 和端口
3. 在路由中读取并返回配置值
4. 验证：修改 `.env` 后重启服务，配置是否生效

---

## 综合练习

### 图像检测 API 服务

**需求**：封装 YOLOv8 检测算法为 FastAPI 服务，支持图片 URL 输入，返回检测结果。

**接口列表**：

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /health | 健康检查 |
| POST | /detect | 接收图片 URL，返回检测结果 |
| GET | /models | 获取可用模型列表 |

**请求/响应示例**：

```json
// POST /detect
// Request
{"image_url": "https://example.com/image.jpg", "model": "yolov8n", "confidence": 0.5}

// Response
{
    "code": 200,
    "message": "success",
    "data": {
        "model": "yolov8n",
        "count": 2,
        "results": [
            {"label": "person", "confidence": 0.96, "bbox": [100, 120, 200, 350]},
            {"label": "dog", "confidence": 0.85, "bbox": [300, 200, 450, 400]}
        ]
    }
}
```

**验收标准**：
1. 服务可启动，访问 `/docs` 有 Swagger 文档
2. `/detect` 能正确处理图片 URL 并返回检测结果
3. 异常输入返回统一错误格式

