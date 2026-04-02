# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

会议室预订系统，企业内部会议室管理平台。

## 技术栈

- **前端**：Vue 3 + Element Plus + Vite 6 + Pinia + Vue Router
- **后端**：Spring Boot 3.5 + JDK 21 + MyBatis-Plus 3.5 + Sa-Token 1.44
- **数据库**：PostgreSQL 16

## 开发命令

```bash
# 数据库（Docker）
cd deploy && docker compose --profile db up -d

# 后端（JDK 21、Maven 3.6.3+）
cd backend && mvn spring-boot:run

# 前端
cd frontend && npm install && npm run dev
```

测试账号：`user/123456`（用户）、`admin/123456`（管理员）

## 架构

### 后端（`backend/`）

包名：`com.yliu.meetingroom`

| 层次 | 说明 |
|------|------|
| `controller/` | REST 控制器，返回 `Result<T>` 统一响应 |
| `service/` | 业务逻辑 |
| `mapper/` | MyBatis-Plus Mapper 接口 |
| `entity/domain/` | 领域实体，继承 `BaseDO`（id + createdAt + updatedAt） |
| `entity/dto/` | 请求 DTO |
| `entity/vo/` | 响应 VO |
| `common/` | `Result<T>`、`RespCode`（业务错误码）、`BusinessException`、`GlobalExceptionHandler` |
| `config/` | `SaTokenConfig`（认证）、`MyBatisPlusConfig`、`StpInterfaceImpl`（认证数据源） |

**API 规范**：
- 统一响应：`Result<T>`，成功 `code=200`，失败 `code!=200`
- 认证：Sa-Token，token 通过 `Authorization` header 传递
- 表名映射：`@TableName("xxx")`，字段自动驼峰转换

### 前端（`frontend/src/`）

| 目录 | 说明 |
|------|------|
| `api/` | axios 封装，调用后端接口 |
| `stores/` | Pinia store（user.ts 等） |
| `views/` | 页面组件，`auth/`、`booking/`、`admin/` |
| `utils/request.ts` | axios 实例，全局拦截器（loading、token、错误处理） |
| `config/index.ts` | API base URL、timeout 配置 |

**路由守卫**：Token 校验 + 管理员角色校验（`meta.admin: true`）

### 数据库（PostgreSQL）

3 张核心表：`app_user`、`meeting_room`、`booking`

- `app_user.role`：USER / ADMIN
- `booking`：含时间冲突检测约束，`status` 为 ACTIVE / CANCELLED
- 初始化脚本：`deploy/init-scripts/01-schema.sql`、`02-data.sql`

## 关键配置

- 后端端口：8080
- 前端端口：5173，代理 `/api` 到 `localhost:8080`
- Sa-Token timeout：86400 秒（1 天）
- MyBatis-Plus 逻辑删除：`deleted` 字段
