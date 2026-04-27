# Java Web 框架基础特性编程例题

> 本文档包含 Spring Boot + Spring MVC + MyBatis Plus 基础语法、核心特性、相关的编程练习题，适用于一阶段基础理论学习考核。

## 目录

1. [Spring IoC/DI](#1-spring-iocdi)
2. [Spring Bean 作用域与生命周期](#2-spring-bean-作用域与生命周期)
3. [Spring Boot 起步依赖与配置](#3-spring-boot-起步依赖与配置)
4. [Spring Boot 配置管理](#4-spring-boot-配置管理)
5. [Spring Boot 异常处理](#5-spring-boot-异常处理)
6. [Spring MVC 控制器](#6-spring-mvc-控制器)
7. [MyBatis Plus 基础 CRUD](#7-mybatis-plus-基础-crud)
8. [MyBatis Plus 分页与自定义 SQL](#8-mybatis-plus-分页与自定义-sql)
9. [综合练习](#综合练习)

---

## 1. Spring IoC/DI

### 特性说明

- **IoC（控制反转）**：将对象的创建权交给 Spring 容器管理，由容器控制对象之间的依赖关系
- **DI（依赖注入）**：Spring 容器在创建对象时，自动将依赖的对象注入到目标对象中
- **@Autowired**：Spring 提供的自动注入注解，按类型匹配
- **@RequiredArgsConstructor**：Lombok 注解，自动生成包含 `final` 字段的构造器（推荐方式）
- **@Resource**：按名称匹配注入

### 语法示例

```java
// UserService.java
@Service
public class UserService {
    // 方式1：@Autowired（不推荐）
    @Autowired
    private UserMapper userMapper;

    // 方式2：构造器注入（推荐）
    private final UserMapper userMapper;

    @Autowired
    public UserService(UserMapper userMapper) {
        this.userMapper = userMapper;
    }

    // 方式3：@RequiredArgsConstructor + final（Lombok，最推荐）
    private final UserMapper userMapper;
}
```

```java
// 等同于上方代码，使用 Lombok 自动生成构造器
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserMapper userMapper;
}
```

### 练习题

1. 创建一个 `UserService` 类，使用 `@Service` 注解标记为 Spring Bean
2. 在 `UserService` 中注入 `UserMapper`（使用 `@RequiredArgsConstructor`）
3. 创建一个 `OrderService` 类，注入 `UserService` 和 `OrderMapper`
4. 解释 IoC 和 DI 的关系，举例说明为什么使用 `@RequiredArgsConstructor` 比 `@Autowired` 更好

---

## 2. Spring Bean 作用域与生命周期

### 特性说明

- **@Component**：通用组件注解
- **@Service**：业务层组件注解
- **@Repository**：数据访问层组件注解
- **@Controller/@RestController**：控制器组件注解
- **@Scope**：设置 Bean 的作用域，默认 `singleton`（单例）
  - `singleton`：整个容器只有一个实例
  - `prototype`：每次获取创建新实例
  - `request`：每个请求创建一个实例（Web 环境）
  - `session`：每个会话创建一个实例（Web 环境）
- **@PostConstruct**：在构造器之后执行初始化
- **@PreDestroy**：在销毁之前执行清理

### 语法示例

```java
// 默认单例
@Service
public class UserService {
    public UserService() {
        System.out.println("UserService 创建了");
    }
}

// 每次获取创建新实例
@Service
@Scope("prototype")
public class PrototypeService {
    public PrototypeService() {
        System.out.println("PrototypeService 创建了");
    }
}

// 带有生命周期回调
@Service
public class LifecycleService {
    public LifecycleService() {
        System.out.println("构造函数");
    }

    @PostConstruct
    public void init() {
        System.out.println("初始化方法");
    }

    @PreDestroy
    public void destroy() {
        System.out.println("销毁方法");
    }
}
```

### 练习题

1. 创建两个 Service，分别使用 `singleton` 和 `prototype` 作用域
2. 在每个类的构造器中打印创建信息
3. 测试：获取两次 `prototype` 的 Bean，验证是否是不同实例
4. 为某个 Service 添加 `@PostConstruct` 和 `@PreDestroy` 方法，观察调用时机

---

## 3. Spring Boot 起步依赖与配置

### 特性说明

- **@SpringBootApplication**：组合注解，包含 `@Configuration`、`@EnableAutoConfiguration`、`@ComponentScan`
- **起步依赖（starter）**：通过 `spring-boot-starter-*` 快速引入依赖和自动配置
  - `spring-boot-starter-web`：Web 开发（内嵌 Tomcat、Spring MVC）
  - `spring-boot-starter-data-mybatis-plus`：MyBatis Plus 支持
  - `spring-boot-starter-validation`：参数校验
- **主类**：包含 `main` 方法的入口类

### 语法示例

```xml
<!-- pom.xml -->
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
</parent>

<dependencies>
    <!-- Web 开发起步依赖 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <!-- MyBatis Plus 起步依赖 -->
    <dependency>
        <groupId>com.baomidou</groupId>
        <artifactId>mybatis-plus-spring-boot3-starter</artifactId>
        <version>3.5.5</version>
    </dependency>

    <!-- PostgreSQL 驱动 -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
    </dependency>
</dependencies>
```

```java
// Application.java - 主入口类
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

### 练习题

1. 创建 `pom.xml`，引入 `spring-boot-starter-web` 和 `mybatis-plus-spring-boot3-starter`
2. 创建主类 `Application.java`，添加 `@SpringBootApplication`
3. 在 `application.yml` 中配置数据库连接和端口号
4. 验证：启动应用，访问 `http://localhost:8080` 能看到 Tomcat 启动日志

---

## 4. Spring Boot 配置管理

### 特性说明

- **@ConfigurationProperties**：将配置文件的属性绑定到 Java 对象（类型安全）
- **@Value**：注入单个配置项的值
- **application.yml / application.properties**：外部化配置文件
- **多环境配置**：`application-dev.yml`、`application-prod.yml`
- **@EnableConfigurationProperties**：启用配置属性类

### 语法示例

```yaml
# application.yml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/mydb
    username: postgres
    password: 123456
  profiles:
    active: dev

server:
  port: 8080

# 自定义配置
app:
  name: student-management
  version: 1.0.0
```

```java
// 配置属性类
@Component
@ConfigurationProperties(prefix = "app")
@Data
public class AppProperties {
    private String name;
    private String version;
    // getter/setter 自动生成（使用 Lombok @Data）
}
```

```java
// 单个值注入
@Value("${server.port}")
private int port;

@Value("${app.name:默认名称}")
private String appName;
```

### 练习题

1. 在 `application.yml` 中添加自定义配置项（应用名称、版本号、分页大小）
2. 创建配置属性类 `AppConfigProperties`，使用 `@ConfigurationProperties` 绑定配置
3. 在 Service 中注入配置值，分别使用 `@ConfigurationProperties` 和 `@Value`
4. 创建多环境配置文件 `application-dev.yml` 和 `application-prod.yml`，配置不同的数据库连接

---

## 5. Spring Boot 异常处理

### 特性说明

- **@ControllerAdvice**：全局异常处理器
- **@ExceptionHandler**：处理特定类型的异常
- **@RestControllerAdvice**：@ControllerAdvice + @ResponseBody
- **自定义异常**：继承 `RuntimeException`
- **统一响应**：通过 `Result<T>` 封装成功/失败的响应

### 语法示例

```java
// 自定义业务异常
public class BusinessException extends RuntimeException {
    private String code;

    public BusinessException(String message) {
        super(message);
    }

    public BusinessException(String code, String message) {
        super(message);
        this.code = code;
    }
}
```

```java
// 统一响应封装
@Data
public class Result<T> {
    private int code;
    private String message;
    private T data;

    public static <T> Result<T> success(T data) {
        Result<T> r = new Result<>();
        r.setCode(200);
        r.setMessage("success");
        r.setData(data);
        return r;
    }

    public static <T> Result<T> error(String message) {
        Result<T> r = new Result<>();
        r.setCode(500);
        r.setMessage(message);
        return r;
    }
}
```

```java
// 全局异常处理器
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public Result<Void> handleBusinessException(BusinessException e) {
        return Result.error(e.getMessage());
    }

    @ExceptionHandler(Exception.class)
    public Result<Void> handleException(Exception e) {
        return Result.error("系统异常：" + e.getMessage());
    }
}
```

### 练习题

1. 创建自定义异常 `BusinessException`
2. 创建统一响应类 `Result<T>`，包含成功和失败方法
3. 创建全局异常处理器 `GlobalExceptionHandler`
4. 在某个 Service 方法中抛出 `BusinessException`，验证异常被全局处理器捕获并返回统一响应格式

---

## 6. Spring MVC 控制器

### 特性说明

- **@RestController**：组合 `@Controller` + `@ResponseBody`，返回 JSON
- **@RequestMapping**：通用的请求映射注解
- **@GetMapping/@PostMapping/@PutMapping/@DeleteMapping**：具体HTTP方法的映射
- **参数绑定**：
  - `@PathVariable`：路径变量（如 `/user/{id}`）
  - `@RequestParam`：请求参数（如 `?name=xxx`）
  - `@RequestBody`：请求体（JSON 转对象）
  - `@ResponseBody`：直接返回 JSON（@RestController 已包含）
- **@Valid**：参数校验（需配合 `@NotNull`、`@NotBlank` 等）

### 语法示例

```java
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // GET /api/users?id=1
    @GetMapping
    public Result<User> getById(@RequestParam Long id) {
        return Result.success(userService.getById(id));
    }

    // GET /api/users/1
    @GetMapping("/{id}")
    public Result<User> getById2(@PathVariable Long id) {
        return Result.success(userService.getById(id));
    }

    // POST /api/users  body: {"name": "张三", "email": "xxx"}
    @PostMapping
    public Result<User> create(@RequestBody @Valid UserDTO dto) {
        return Result.success(userService.create(dto));
    }

    // PUT /api/users/1  body: {"name": "李四"}
    @PutMapping("/{id}")
    public Result<Void> update(@PathVariable Long id, @RequestBody @Valid UserDTO dto) {
        userService.update(id, dto);
        return Result.success(null);
    }

    // DELETE /api/users/1
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        userService.delete(id);
        return Result.success(null);
    }
}
```

```java
// DTO 类
@Data
public class UserDTO {
    @NotBlank(message = "姓名不能为空")
    private String name;

    @Email(message = "邮箱格式不正确")
    private String email;

    private Integer age;
}
```

### 练习题

1. 创建 `UserController`，实现以下接口：
   - `GET /api/users/{id}`：根据 ID 查询用户
   - `GET /api/users`：分页查询用户列表
   - `POST /api/users`：创建用户
   - `PUT /api/users/{id}`：更新用户
   - `DELETE /api/users/{id}`：删除用户
2. 创建 `UserDTO` 类，添加 `@NotBlank`、`@Email` 等校验注解
3. 在创建和更新接口中添加 `@Valid` 参数校验
4. 使用 Postman 测试各个接口，验证参数校验是否生效

---

## 7. MyBatis Plus 基础 CRUD

### 特性说明

- **BaseMapper<T>**：MyBatis Plus 提供的默认 Mapper，封装了常见的 CRUD 方法
  - `insert(T entity)`：插入
  - `deleteById(Serializable id)`：根据 ID 删除
  - `updateById(T entity)`：根据 ID 更新
  - `selectById(Serializable id)`：根据 ID 查询
  - `selectList(wrapper)`：条件查询列表
- **@TableName**：指定表名（默认类名转下划线）
- **@TableId**：标记主键字段
- **实体类继承 BaseDO**：自动包含 id、createdAt、updatedAt

### 语法示例

```java
// User.java - 实体类
@Data
@EqualsAndHashCode(callSuper = true)
@TableName("app_user")
public class User extends BaseDO {
    private String username;
    private String password;
    private String realName;
    private String email;
    private String role;
    private String status;
}
```

```java
// UserMapper.java
@Mapper
public interface UserMapper extends BaseMapper<User> {
    // 继承了大量 CRUD 方法，无需编写 SQL
}
```

```java
// UserService.java
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserMapper userMapper;

    public User getById(Long id) {
        return userMapper.selectById(id);
    }

    public List<User> getAll() {
        return userMapper.selectList(null); // null 表示无条件
    }

    public void save(User user) {
        userMapper.insert(user);
    }

    public void update(User user) {
        userMapper.updateById(user);
    }

    public void delete(Long id) {
        userMapper.deleteById(id);
    }
}
```

### 练习题

1. 创建 `Product` 实体类，包含 `id`、`name`、`price`、`stock`、`category`、`status` 字段
2. 创建 `ProductMapper` 继承 `BaseMapper<Product>`
3. 实现 Product 的增删改查 Service
4. 测试：插入商品、查询商品、更新库存、删除商品

---

## 8. MyBatis Plus 分页与自定义 SQL

### 特性说明

- **Page<T>**：MyBatis Plus 分页对象
- **分页插件配置**：在配置类中添加 `MybatisPlusInterceptor`
- **LambdaQueryWrapper**：使用 Lambda 表达式的条件构造器，类型安全
  - `eq(condition, column, value)`：等于
  - `ne(condition, column, value)`：不等于
  - `like(condition, column, value)`：模糊匹配
  - `in(condition, column, values)`：IN 查询
  - `orderByDesc(column)`：降序排列
- **自定义 SQL**：使用 `@Select` 注解或 XML 文件

### 语法示例

```java
// MyBatisPlusConfig.java - 分页插件配置
@Configuration
public class MyBatisPlusConfig {
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
        interceptor.addInnerInterceptor(new PaginationInnerInterceptor());
        return interceptor;
    }
}
```

```java
// 分页查询
public PageResult<User> getUserPage(int page, int size, String name) {
    Page<User> p = userMapper.selectPage(
        new Page<>(page, size),
        new LambdaQueryWrapper<User>()
            .like(name != null, User::getName, name)
            .eq(User::getStatus, "ACTIVE")
            .orderByDesc(User::getCreatedAt)
    );
    return new PageResult<>(p.getRecords(), p.getTotal(), p.getSize(), p.getCurrent(), p.getPages());
}
```

```java
// 自定义 SQL - 注解方式
@Mapper
public interface BookingMapper extends BaseMapper<Booking> {

    @Select("SELECT * FROM booking WHERE room_id = #{roomId} " +
            "AND booking_date = #{date} " +
            "AND status = 'ACTIVE' " +
            "AND ((start_time < #{endTime} AND end_time > #{startTime}))")
    List<Booking> selectOverlapping(@Param("roomId") Long roomId,
                                   @Param("date") LocalDate date,
                                   @Param("startTime") LocalTime startTime,
                                   @Param("endTime") LocalTime endTime);
}
```

```java
// LambdaQueryWrapper 常用方法
LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();

// 等于
wrapper.eq(User::getStatus, "ACTIVE");

// 不等于
wrapper.ne(User::getStatus, "DELETED");

// 模糊匹配
wrapper.like(User::getName, "张");

// IN 查询
wrapper.in(User::getId, List.of(1L, 2L, 3L));

// 多条件 AND
wrapper.eq(User::getStatus, "ACTIVE").gt(User::getAge, 18);

// 排序
wrapper.orderByDesc(User::getCreatedAt);
wrapper.orderByAsc(User::getName);

// 分页（第二个参数为 false 时不查询总数）
Page<User> p = userMapper.selectPage(new Page<>(1, 10), wrapper);
```

### 练习题

1. 配置 MyBatis Plus 分页插件
2. 创建 `ProductService`，实现分页查询商品接口，接收 `page`、`size`、`category`、`keyword` 参数
3. 使用 `LambdaQueryWrapper` 实现条件过滤（分类精确匹配、名称模糊搜索）
4. 编写自定义 SQL：查询某教室在指定时间段内所有已借出的图书（带时间重叠判断）
5. 验证分页查询返回的 `PageResult` 包含总记录数和总页数

---

## 综合练习

### 学生信息管理系统

**需求**：
- 实体：`Student(id, name, studentNo, gender, phone, email, classId, status, createdAt)`
  - `Class(id, name, grade, teacherName, roomNo)`
- 学生状态：`ACTIVE`（在读）、`GRADUATED`（已毕业）、`SUSPENDED`（休学）

**要求**：
1. 实现 Student 和 Class 的完整 CRUD 接口
2. 学生分页查询，支持按班级、姓名关键字搜索，按学号排序
3. 查询学生详情时关联返回班级名称
4. 统一异常处理，参数校验
5. 使用 `Result<T>` 统一响应格式

**接口列表**：

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/students | 分页查询学生列表 |
| GET | /api/students/{id} | 根据 ID 查询学生（含班级信息） |
| POST | /api/students | 创建学生 |
| PUT | /api/students/{id} | 更新学生 |
| DELETE | /api/students/{id} | 删除学生 |
| GET | /api/classes | 查询班级列表 |
| GET | /api/classes/{id} | 根据 ID 查询班级 |
| POST | /api/classes | 创建班级 |
| PUT | /api/classes/{id} | 更新班级 |
| DELETE | /api/classes/{id} | 删除班级 |

---

## 参考答案

### 1. Spring IoC/DI

```java
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserMapper userMapper;
}

@Service
@RequiredArgsConstructor
public class OrderService {
    private final UserService userService;
    private final OrderMapper orderMapper;
}
```

---

### 2. Spring Bean 作用域与生命周期

```java
@Service
public class SingletonService {
    public SingletonService() {
        System.out.println("SingletonService 创建");
    }
}

@Service
@Scope("prototype")
public class PrototypeService {
    public PrototypeService() {
        System.out.println("PrototypeService 创建");
    }
}

@Service
public class LifecycleService {
    @PostConstruct
    public void init() {
        System.out.println("初始化");
    }

    @PreDestroy
    public void destroy() {
        System.out.println("销毁");
    }
}
```

---

### 3. Spring Boot 起步依赖与配置

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.0</version>
</parent>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>com.baomidou</groupId>
        <artifactId>mybatis-plus-spring-boot3-starter</artifactId>
        <version>3.5.5</version>
    </dependency>
</dependencies>
```

```java
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

---

### 4. Spring Boot 配置管理

```yaml
# application.yml
app:
  name: my-app
  version: 1.0.0
  page-size: 10
```

```java
@Component
@ConfigurationProperties(prefix = "app")
@Data
public class AppProperties {
    private String name;
    private String version;
    private Integer pageSize = 10;
}
```

---

### 5. Spring Boot 异常处理

```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public Result<Void> handleBusinessException(BusinessException e) {
        return Result.error(e.getMessage());
    }

    @ExceptionHandler(Exception.class)
    public Result<Void> handleException(Exception e) {
        return Result.error("系统异常：" + e.getMessage());
    }
}
```

---

### 6. Spring MVC 控制器

```java
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/{id}")
    public Result<User> getById(@PathVariable Long id) {
        return Result.success(userService.getById(id));
    }

    @PostMapping
    public Result<User> create(@RequestBody @Valid UserDTO dto) {
        return Result.success(userService.create(dto));
    }
}
```

---

### 7. MyBatis Plus 基础 CRUD

```java
@Data
@EqualsAndHashCode(callSuper = true)
@TableName("product")
public class Product extends BaseDO {
    private String name;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String status;
}

@Mapper
public interface ProductMapper extends BaseMapper<Product> {
}

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductMapper productMapper;

    public Product getById(Long id) {
        return productMapper.selectById(id);
    }

    public void save(Product product) {
        productMapper.insert(product);
    }

    public void update(Product product) {
        productMapper.updateById(product);
    }

    public void delete(Long id) {
        productMapper.deleteById(id);
    }
}
```

---

### 8. MyBatis Plus 分页与自定义 SQL

```java
// 分页配置
@Configuration
public class MyBatisPlusConfig {
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
        interceptor.addInnerInterceptor(new PaginationInnerInterceptor());
        return interceptor;
    }
}

// 分页查询
public Page<Product> getProductPage(int page, int size, String category, String keyword) {
    return productMapper.selectPage(
        new Page<>(page, size),
        new LambdaQueryWrapper<Product>()
            .eq(category != null, Product::getCategory, category)
            .like(keyword != null, Product::getName, keyword)
            .orderByDesc(Product::getCreatedAt)
    );
}

// 自定义 SQL
@Select("SELECT * FROM booking WHERE room_id = #{roomId} " +
        "AND booking_date = #{date} " +
        "AND status = 'ACTIVE' " +
        "AND ((start_time < #{endTime} AND end_time > #{startTime}))")
List<Booking> selectOverlapping(@Param("roomId") Long roomId,
                                @Param("date") LocalDate date,
                                @Param("startTime") LocalTime startTime,
                                @Param("endTime") LocalTime endTime);
```
