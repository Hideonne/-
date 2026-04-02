# 部署配置

## 数据库（PostgreSQL 16）

### 启动

```bash
cd deploy
docker compose --profile db up -d
```

### 停止

```bash
cd deploy
docker compose --profile db down
```

### 验证

```bash
docker exec -it meeting_room_postgres psql -U postgres -d meeting_room -c "\dt"
```

详细说明见 [docs/database-init.md](../docs/database-init.md)。
