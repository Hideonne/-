# 脚手架迁移实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use executing-plans to implement this plan task-by-task.

**Goal:** 将 yliu-sc-web 和 yliu-sc-jsvr 的基础设施代码迁移到 meeting-room-booking，严格对齐需求文档版本，产出 backend/ 和 frontend/ 可运行骨架。

**Architecture:** 按 Phase 1→2→3 顺序：先建项目骨架并版本对齐，再迁移后端 common/config/util，最后新建前端并迁移 request/config/router 逻辑。业务代码不迁移，按需求从零开发。

**Tech Stack:** Spring Boot 3.5.x + JDK 21 + MyBatis-Plus 3.5.9 + Sa-Token 1.44.0 + PostgreSQL | Vue 3.5.29 + Vite 6.2.x + Element Plus 2.9.x + Pinia 2.2.x

**设计文档:** `docs/plans/2026-03-06-scaffold-migration-design.md`

---

## Phase 1: 项目骨架与版本对齐

### Task 1: 创建 backend 目录与 pom.xml

**Files:**
- Create: `backend/pom.xml`

**Step 1: 创建 pom.xml**

参考 `yliu-sc-jsvr/pom.xml`，修改以下内容：
- `artifactId` → `meeting-room-booking-backend`
- `name` → `meeting-room-booking-backend`
- `description` → `会议室预订系统后端`
- MyBatis-Plus 版本 3.5.7 → **3.5.9**
- 其余依赖保持：Spring Boot 3.5.5、JDK 21、PostgreSQL、Lombok、SpringDoc 2.8.12、Sa-Token 1.44.0

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	<parent>
		<groupId>org.springframework.boot</groupId>
		<artifactId>spring-boot-starter-parent</artifactId>
		<version>3.5.5</version>
		<relativePath/>
	</parent>
	<groupId>com.yliu</groupId>
	<artifactId>meeting-room-booking-backend</artifactId>
	<version>0.0.1-SNAPSHOT</version>
	<name>meeting-room-booking-backend</name>
	<description>会议室预订系统后端</description>
	<properties>
		<java.version>21</java.version>
	</properties>
	<dependencies>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-web</artifactId>
		</dependency>
		<dependency>
			<groupId>com.baomidou</groupId>
			<artifactId>mybatis-plus-boot-starter</artifactId>
			<version>3.5.9</version>
			<exclusions>
				<exclusion>
					<groupId>org.mybatis</groupId>
					<artifactId>mybatis-spring</artifactId>
				</exclusion>
			</exclusions>
		</dependency>
		<dependency>
			<groupId>org.mybatis</groupId>
			<artifactId>mybatis-spring</artifactId>
			<version>3.0.4</version>
		</dependency>
		<dependency>
			<groupId>org.postgresql</groupId>
			<artifactId>postgresql</artifactId>
			<scope>runtime</scope>
		</dependency>
		<dependency>
			<groupId>org.projectlombok</groupId>
			<artifactId>lombok</artifactId>
			<optional>true</optional>
		</dependency>
		<dependency>
			<groupId>org.springframework.boot</groupId>
			<artifactId>spring-boot-starter-test</artifactId>
			<scope>test</scope>
		</dependency>
		<dependency>
			<groupId>org.springdoc</groupId>
			<artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
			<version>2.8.12</version>
		</dependency>
		<dependency>
			<groupId>cn.dev33</groupId>
			<artifactId>sa-token-spring-boot3-starter</artifactId>
			<version>1.44.0</version>
		</dependency>
	</dependencies>
	<build>
		<plugins>
			<plugin>
				<groupId>org.apache.maven.plugins</groupId>
				<artifactId>maven-compiler-plugin</artifactId>
				<configuration>
					<annotationProcessorPaths>
						<path>
							<groupId>org.projectlombok</groupId>
							<artifactId>lombok</artifactId>
						</path>
					</annotationProcessorPaths>
				</configuration>
			</plugin>
			<plugin>
				<groupId>org.springframework.boot</groupId>
				<artifactId>spring-boot-maven-plugin</artifactId>
			</plugin>
		</plugins>
	</build>
</project>
```

**Step 2: Commit**

```bash
git add backend/pom.xml && git commit -m "chore: add backend pom with aligned versions"
```

---

### Task 2: 创建 backend 主类与目录结构

**Files:**
- Create: `backend/src/main/java/com/yliu/meetingroom/Application.java`
- Create: `backend/src/main/resources/application.yml`

**Step 1: 创建 Application.java**

```java
package com.yliu.meetingroom;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

**Step 2: 创建 application.yml**

```yaml
server:
  port: 8080

spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/meeting_room
    username: postgres
    password: postgres
    driver-class-name: org.postgresql.Driver

mybatis-plus:
  configuration:
    map-underscore-to-camel-case: true
  global-config:
    db-config:
      logic-delete-field: deleted
      logic-delete-value: 1
      logic-not-delete-value: 0

sa-token:
  token-name: Authorization
  timeout: 86400
  is-concurrent: true
  is-share: true
```

**Step 3: Commit**

```bash
git add backend/src && git commit -m "chore: add backend Application and application.yml"
```

---

### Task 3: 创建 frontend 项目骨架

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/vite.config.ts`
- Create: `frontend/tsconfig.json`
- Create: `frontend/index.html`
- Create: `frontend/src/main.ts`

**Step 1: 使用 Vite 创建 Vue 3 项目**

在 meeting-room-booking 根目录执行：

```bash
npm create vite@latest frontend-tmp -- --template vue-ts
```

然后将 `frontend-tmp` 重命名为 `frontend`，或手动创建以下文件。

**或手动创建 package.json（严格版本）：**

```json
{
  "name": "meeting-room-booking-frontend",
  "version": "0.0.1",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "vue": "^3.5.29",
    "vue-router": "^4.5.0",
    "pinia": "^2.2.6",
    "element-plus": "^2.9.1",
    "@element-plus/icons-vue": "^2.3.1",
    "echarts": "^5.6.0",
    "axios": "^1.7.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.2.1",
    "vite": "^6.2.0",
    "typescript": "~5.6.0",
    "vue-tsc": "^2.1.0"
  }
}
```

**Step 2: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
```

**Step 3: 创建 index.html、tsconfig.json、src/main.ts（标准 Vite+Vue3 模板）**

**Step 4: 验证**

```bash
cd frontend && npm install && npm run dev
```

预期：开发服务器启动，无报错。

**Step 5: Commit**

```bash
git add frontend/ && git commit -m "chore: add frontend skeleton with aligned versions"
```

---

## Phase 2: 后端基础设施迁移

### Task 4: 迁移 common 包

**Files:**
- Create: `backend/src/main/java/com/yliu/meetingroom/common/Result.java`
- Create: `backend/src/main/java/com/yliu/meetingroom/common/RespCode.java`
- Create: `backend/src/main/java/com/yliu/meetingroom/common/BusinessException.java`
- Create: `backend/src/main/java/com/yliu/meetingroom/common/GlobalExceptionHandler.java`

**Step 1: 复制并修改包名**

从 `yliu-sc-jsvr` 复制上述 4 个文件到 `backend/.../common/`，将包名 `com.yliu.sc.svr.common` 改为 `com.yliu.meetingroom.common`。代码逻辑保持不变。

**Step 2: Commit**

```bash
git add backend/src/main/java/com/yliu/meetingroom/common/ && git commit -m "feat(backend): migrate common Result, RespCode, BusinessException, GlobalExceptionHandler"
```

---

### Task 5: 迁移 entity 基类与 util

**Files:**
- Create: `backend/src/main/java/com/yliu/meetingroom/entity/domain/BaseDO.java`
- Create: `backend/src/main/java/com/yliu/meetingroom/util/PasswordUtil.java`

**Step 1: 复制 BaseDO**

从 yliu-sc-jsvr 复制 BaseDO，包名改为 `com.yliu.meetingroom.entity.domain`。注意：MyBatis-Plus 填充字段为 `createdAt`、`updatedAt`，与需求文档的 `created_at`、`updated_at` 需在实体上通过 `@TableField` 映射。BaseDO 保持驼峰即可，表字段在具体实体上配置。

**Step 2: 创建 PasswordUtil（BCrypt）**

需求文档要求 BCrypt，不使用 SHA256。创建：

```java
package com.yliu.meetingroom.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordUtil {

    private static final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public static String encryptPassword(String password) {
        return encoder.encode(password);
    }

    public static boolean verifyPassword(String rawPassword, String encodedPassword) {
        return encoder.matches(rawPassword, encodedPassword);
    }
}
```

需在 pom.xml 添加：

```xml
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-crypto</artifactId>
</dependency>
```

**Step 3: Commit**

```bash
git add backend/ && git commit -m "feat(backend): add BaseDO and PasswordUtil (BCrypt)"
```

---

### Task 6: 迁移 config 包

**Files:**
- Create: `backend/src/main/java/com/yliu/meetingroom/config/SaTokenConfig.java`
- Create: `backend/src/main/java/com/yliu/meetingroom/config/SaTokenInterceptorConfig.java`
- Create: `backend/src/main/java/com/yliu/meetingroom/config/MyBatisPlusConfig.java`

**Step 1: 复制并修改**

- SaTokenConfig：包名 `com.yliu.meetingroom.config`
- SaTokenInterceptorConfig：包名同上；将 `addPathPatterns("/test/**")` 改为 `addPathPatterns("/api/**")`，`excludePathPatterns("/test/hello")` 改为 `excludePathPatterns("/api/auth/login", "/api/auth/logout", "/swagger-ui/**", "/v3/api-docs/**")`
- MyBatisPlusConfig：包名同上；MetaObjectHandler 字段名 `createdAt`/`updatedAt` 保持与 BaseDO 一致

**Step 2: Commit**

```bash
git add backend/src/main/java/com/yliu/meetingroom/config/ && git commit -m "feat(backend): migrate SaToken and MyBatisPlus config"
```

---

### Task 7: 验证后端启动

**Step 1: 创建 TestController（临时）**

```java
package com.yliu.meetingroom.controller;

import com.yliu.meetingroom.common.Result;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/hello")
    public Result<String> hello() {
        return Result.success("ok");
    }
}
```

**Step 2: 启动并验证**

```bash
cd backend && mvn spring-boot:run
```

访问 http://localhost:8080/api/test/hello ，预期返回 `{"code":200,"data":"ok",...}`。

**Step 3: 删除 TestController 并 Commit**

```bash
git rm backend/src/main/java/com/yliu/meetingroom/controller/TestController.java
git commit -m "chore: remove temp TestController"
```

---

## Phase 3: 前端基础设施迁移

### Task 8: 创建 config 与 request 封装

**Files:**
- Create: `frontend/src/config/index.ts`
- Create: `frontend/src/services/request.ts`

**Step 1: 创建 config**

参考 yliu-sc-web `config/index.js`，改为 TS，API 端口 8080，代理已配置为 /api → localhost:8080。

```typescript
const config = {
  development: {
    apiBaseUrl: '/api',
    timeout: 10000,
    debug: true
  },
  production: {
    apiBaseUrl: '/api',
    timeout: 10000,
    debug: false
  }
}

const env = (import.meta.env.MODE || 'development') as keyof typeof config
export default config[env]
```

**Step 2: 创建 request.ts**

参考 yliu-sc-web `services/request.js`，将 Quasar 的 Loading/Notify 替换为 Element Plus 的 ElLoading/ElMessage。逻辑包括：
- axios 实例：baseURL、timeout
- 请求拦截：添加 Authorization header、可选 loading
- 响应拦截：业务 code!==200 提示、401 跳转登录、其他错误提示
- 401 处理：清除 token，跳转 /login（不做 SSO，简化）

**Step 3: Commit**

```bash
git add frontend/src/config frontend/src/services && git commit -m "feat(frontend): add config and axios request wrapper"
```

---

### Task 9: 创建 router 与路由守卫

**Files:**
- Create: `frontend/src/router/index.ts`
- Create: `frontend/src/router/routes.ts`
- Create: `frontend/src/views/LoginView.vue`（占位）
- Create: `frontend/src/views/HomeView.vue`（占位）

**Step 1: 创建 routes**

按需求文档 7.2 路由设计：`/login`、`/`（Layout）、`/booking`、`/my-bookings`、`/admin/rooms`、`/admin/bookings`、`/admin/stats`。先建占位组件。

**Step 2: 创建 router，添加 beforeEach 守卫**

- 未登录且路径不是 /login → 跳转 /login
- /admin 路径需校验 isAdmin（可从 localStorage 或 store 取 role）
- 设置 document.title

**Step 3: Commit**

```bash
git add frontend/src/router frontend/src/views && git commit -m "feat(frontend): add router and auth guard"
```

---

### Task 10: 创建 Layout 与 Pinia store

**Files:**
- Create: `frontend/src/layouts/MainLayout.vue`
- Create: `frontend/src/stores/user.ts`

**Step 1: MainLayout**

顶部导航（Logo、用户信息、登出）、侧边栏菜单（预订、我的预订、管理员子菜单）、router-view。

**Step 2: user store**

- state: token, userInfo
- actions: login, logout, fetchUser
- persist: 可选 pinia-plugin-persistedstate 或手动 localStorage

**Step 3: Commit**

```bash
git add frontend/src/layouts frontend/src/stores && git commit -m "feat(frontend): add MainLayout and user store"
```

---

### Task 11: 挂载 App 与验证前端启动

**Files:**
- Modify: `frontend/src/App.vue`
- Modify: `frontend/src/main.ts`

**Step 1: main.ts**

- 挂载 Element Plus、Pinia、Router
- 引入 Element Plus 样式

**Step 2: App.vue**

- router-view

**Step 3: 验证**

```bash
cd frontend && npm run dev
```

访问 http://localhost:5173 ，未登录应跳转 /login。

**Step 4: Commit**

```bash
git add frontend/src/App.vue frontend/src/main.ts && git commit -m "chore(frontend): mount router, pinia, element-plus"
```

---

## Phase 1-3 完成检查清单

- [ ] backend 可 `mvn spring-boot:run` 启动
- [ ] frontend 可 `npm run dev` 启动
- [ ] 版本严格对齐需求文档
- [ ] 所有迁移代码已 commit

---

## 文档变更记录

| 版本 | 日期 | 变更 |
|------|------|------|
| v1.0 | 2026-03-06 | 初始实施计划 |
