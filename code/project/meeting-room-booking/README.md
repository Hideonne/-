# 会议室预订系统 (meeting-room-booking)

企业内部会议室预订管理平台，支持会议室查询、在线预订、冲突检测、使用统计。

## 技术栈

- **前端**：Vue 3 + Element Plus + Vite 6 + Pinia
- **后端**：Spring Boot 3.5 + JDK 21 + MyBatis-Plus + Sa-Token
- **数据库**：PostgreSQL 16 (Docker)

## 快速启动

```bash
# 1. 启动数据库
cd deploy && docker compose --profile db up -d

# 2. 启动后端（需 JDK 21、Maven 3.6.3+）
cd backend && mvn spring-boot:run

# 3. 启动前端
cd frontend && npm install && npm run dev
```

- 前端：http://localhost:5173
- 后端：http://localhost:8080
- API 文档：http://localhost:8080/swagger-ui.html
- 测试账号：user/123456、admin/123456

## 文档

| 文档 | 说明 |
|------|------|
| [docs/需求文档.md](docs/需求文档.md) | 功能、接口、验收标准 |
| [docs/项目结构与管理规范.md](docs/项目结构与管理规范.md) | 目录结构、Git 规范 |
| [docs/数据库设计.md](docs/数据库设计.md) | 表结构、ER 图 |
| [docs/部署手册.md](docs/部署手册.md) | 首次启动、常用命令 |
| [docs/开发指南.md](docs/开发指南.md) | 后续开发步骤与建议顺序 |
| [docs/database-init.md](docs/database-init.md) | 数据库初始化详细步骤 |

## 目录结构

```
├── backend/      # 后端代码
├── frontend/     # 前端代码
├── deploy/       # Docker 部署配置
└── docs/         # 项目文档
```
