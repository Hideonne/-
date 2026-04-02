# 数据库初始化步骤

> 基于 PostgreSQL 16，使用 Docker 运行，不包含 pgvector、zhparser 等扩展。

---

## 一、前置条件

- 已安装 [Docker](https://docs.docker.com/get-docker/) 和 [Docker Compose](https://docs.docker.com/compose/install/)
- 本地 5432 端口未被占用

---

## 二、目录结构

```
meeting-room-booking/
├── deploy/                     # 部署配置
│   ├── docker-compose.yml      # PostgreSQL 服务编排
│   ├── .env.example            # 环境变量模板
│   ├── init-scripts/           # 首次启动时自动执行的 SQL
│   │   ├── 01-schema.sql       # 表结构（app_user、meeting_room、booking）
│   │   └── 02-data.sql         # 初始数据（测试用户、会议室）
│   └── README.md               # 部署说明
└── docs/
    └── database-init.md        # 本文档
```

---

## 三、启动数据库

### 3.1 使用默认配置

```bash
# 在 meeting-room-booking 根目录执行
cd deploy
docker compose --profile db up -d
```

默认配置：
- **端口**：5432
- **数据库**：meeting_room
- **用户**：postgres
- **密码**：postgres

### 3.2 使用环境变量（可选）

在 `deploy/` 目录创建 `.env` 文件覆盖默认值：

```env
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=meeting_room
POSTGRES_CONTAINER_NAME=meeting_room_postgres
POSTGRES_VOLUME_NAME=meeting_room_postgres_data
```

---

## 四、验证

### 4.1 检查容器状态

```bash
cd deploy
docker compose --profile db ps
```

预期：`meeting_room_postgres` 状态为 `running`，健康为 `healthy`。

### 4.2 连接数据库

```bash
# 使用 docker exec 连接
docker exec -it meeting_room_postgres psql -U postgres -d meeting_room -c "\dt"
```

预期输出：

```
          List of relations
 Schema |    Name     | Type  |  Owner
--------+-------------+-------+----------
 public | app_user    | table | postgres
 public | booking     | table | postgres
 public | meeting_room| table | postgres
```

### 4.3 校验初始数据

```bash
docker exec -it meeting_room_postgres psql -U postgres -d meeting_room -c "SELECT username, real_name, role FROM app_user;"
```

预期：

```
 username | real_name | role
----------+-----------+-------
 user     | 张三      | USER
 admin    | 管理员    | ADMIN
```

---

## 五、与后端配置对应

`backend/src/main/resources/application.yml` 中数据源配置需与 Docker 一致：

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/meeting_room
    username: postgres
    password: postgres
    driver-class-name: org.postgresql.Driver
```

如通过 `.env` 修改了端口或密码，同步更新 `application.yml`。

---

## 六、常用命令

| 操作       | 命令                                        |
|------------|---------------------------------------------|
| 启动       | `cd deploy && docker compose --profile db up -d`         |
| 停止       | `cd deploy && docker compose --profile db down`          |
| 查看日志   | `cd deploy && docker compose --profile db logs -f`      |
| 进入 psql  | `docker exec -it meeting_room_postgres psql -U postgres -d meeting_room` |
| 删除数据卷 | `cd deploy && docker compose --profile db down -v`       |

---

## 七、初始化脚本说明

- **01-schema.sql**：创建 `app_user`、`meeting_room`、`booking` 表及索引
- **02-data.sql**：插入测试用户（user/123456、admin/123456）和 4 个会议室

**注意**：`/docker-entrypoint-initdb.d` 中的脚本仅在**首次**创建数据卷时执行。若数据卷已存在，修改脚本后需删除卷重新创建：

```bash
cd deploy
docker compose --profile db down -v
docker compose --profile db up -d
```
