# SQL基础编程例题

> 本文档包含SQL基础查询、聚合函数、联表查询、子查询、增删改等相关的练习题，适用于二阶段SQL基础理论学习考核。
>
> **注意：** 本文档采用 PostgreSQL 语法。

---

## 练习环境准备

### 1. 启动数据库

打开终端，进入SQL练习目录，执行：

```bash
## 进入SQL练习目录
cd code/backend/sql

## 启动数据库容器
docker-compose up -d
```

第一次下载镜像会花点时间，确认,输出以下内容，即可确定数据库容器已经启动

```bash
 ✔ Network sql_default             Created                                                                                                                                                                                      0.0s
 ✔ Container sql-training-postgres Started 
```

### 2. 连接数据库

使用 DBeaver 或 psql 连接到 PostgreSQL：

| 配置项 | 值 |
|--------|-----|
| Host | localhost |
| Port | 54320 |
| Database | sql_training |
| Username | student |
| Password | student123 |

![dbeaver连接数据库.png](../截图/dbeave连接数据库.png)


### 3. 初始化数据

在 DBeaver 中新建 SQL 编辑器，执行初始化脚本：

- 初始化脚本：[init.sql](../../../code/backend/sql/init.sql)
- 执行方式：全选内容，Ctrl + X 可以批量执行


![执行sql.png](../截图/执行sql.png)

执行完毕后数据库即包含所有测试数据，可开始练习。

### 4. 查看答案

练习完成后，可对照答案文件验证：

- 答案：[answers.sql](../../../code/backend/sql/answers.sql)

---

## 一、基础查询

### 题目1：简单数据查询

**题目描述：**
假设有一张员工表 `employees`，结构如下：
```sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    department_id INT,
    salary DECIMAL(10, 2),
    hire_date DATE
);
```

编写SQL实现以下查询：
1. 查询所有员工的所有信息
2. 查询员工的姓名和邮箱
3. 查询工资大于8000的员工
4. 查询员工表中不重复的部门ID
5. 查询前5名工资最高的员工

**代码框架：**
```sql
-- 1. 查询所有员工的所有信息
-- TODO:


-- 2. 查询员工的姓名和邮箱
-- TODO:


-- 3. 查询工资大于8000的员工
-- TODO:


-- 4. 查询员工表中不重复的部门ID
-- TODO:


-- 5. 查询前5名工资最高的员工
-- TODO:


```

**考核要点：**
- SELECT 语句基本语法
- DISTINCT 去重
- ORDER BY 排序
- LIMIT 限制结果数量
- WHERE 条件过滤

---

### 题目2：条件查询与排序

**题目描述：**
继续使用 `employees` 表，编写SQL实现：
1. 查询部门ID为10的员工，按工资降序排列
2. 查询所有员工，按部门升序、工资降序排列
3. 查询工资在5000到10000之间的员工
4. 查询姓名以"张"开头的员工
5. 查询邮箱中包含"163"的员工

**代码框架：**
```sql
-- 1. 查询部门ID为10的员工，按工资降序排列
-- TODO:


-- 2. 查询所有员工，按部门升序、工资降序排列
-- TODO:


-- 3. 查询工资在5000到10000之间的员工
-- TODO:


-- 4. 查询姓名以"张"开头的员工
-- TODO:


-- 5. 查询邮箱中包含"163"的员工
-- TODO:


```

**考核要点：**
- ORDER BY 多字段排序
- BETWEEN ... AND ... 范围查询
- LIKE 模糊匹配（% 通配符）
- 列别名 AS

---

### 题目3：聚合函数与分组

**题目描述：**
有三张表：
```sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    department_id INT,
    salary DECIMAL(10, 2)
);

CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    location VARCHAR(100)
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    employee_id INT,
    customer_name VARCHAR(100),
    amount DECIMAL(10, 2),
    order_date DATE
);
```

编写SQL实现：
1. 统计员工总数
2. 计算平均工资
3. 统计每个部门的员工人数
4. 统计每个部门的平均工资
5. 找出平均工资最高的部门

**代码框架：**
```sql
-- 1. 统计员工总数
-- TODO:


-- 2. 计算平均工资
-- TODO:


-- 3. 统计每个部门的员工人数
-- TODO:


-- 4. 统计每个部门的平均工资
-- TODO:


-- 5. 找出平均工资最高的部门
-- TODO:


```

**考核要点：**
- COUNT、SUM、AVG、MAX、MIN 聚合函数
- GROUP BY 分组
- HAVING 子句过滤分组

---

## 二、联表查询

### 题目4：内连接与外连接

**题目描述：**
使用前面定义的三张表，编写SQL实现：
1. 查询所有员工及其部门名称（内连接）
2. 查询所有部门及员工信息，包括没有员工的部门（左连接）
3. 找出从未下过订单的员工
4. 统计每个部门的订单总金额

**代码框架：**
```sql
-- 1. 查询所有员工及其部门名称
-- TODO:


-- 2. 查询所有部门及员工信息（包括没有员工的部门）
-- TODO:


-- 3. 找出从未下过订单的员工
-- TODO:


-- 4. 统计每个部门的订单总金额
-- TODO:


```

**考核要点：**
- INNER JOIN、LEFT JOIN
- IS NULL 判断空值
- NOT IN / NOT EXISTS

---

### 题目5：自连接

**题目描述：**
有员工表 `emp`：
```sql
CREATE TABLE emp (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    manager_id INT,
    department_id INT,
    salary DECIMAL(10, 2)
);
```

编写SQL实现：
1. 查询每个员工的姓名及其上级领导姓名
2. 找出所有有下属的员工
3. 找出所有员工及其上级领导姓名（包括没有领导的）

**代码框架：**
```sql
-- 1. 查询每个员工的姓名及其上级领导姓名
-- TODO:


-- 2. 找出所有有下属的员工
-- TODO:


-- 3. 找出所有员工及其上级领导姓名（包括没有领导的）
-- TODO:


```

**考核要点：**
- 自连接（Self Join）
- 表的别名
- 关联子查询

---

## 三、子查询

### 题目6：子查询应用

**题目描述：**
编写SQL实现：
1. 找出工资大于平均工资的员工
2. 找出工资最高的员工
3. 找出每个部门工资最高的员工
4. 找出有至少2个订单的客户

**代码框架：**
```sql
-- 1. 找出工资大于平均工资的员工
-- TODO:


-- 2. 找出工资最高的员工
-- TODO:


-- 3. 找出每个部门工资最高的员工
-- TODO:


-- 4. 找出有至少2个订单的客户
-- TODO:


```

**考核要点：**
- 标量子查询
- 列子查询
- HAVING 与子查询结合

---

## 四、增删改操作

### 题目7：INSERT、UPDATE、DELETE

**题目描述：**
编写SQL实现：
1. 插入一条新员工记录
2. 将员工ID为1的工资上调10%
3. 删除工资低于3000的员工记录
4. 删除没有订单的员工记录

**代码框架：**
```sql
-- 1. 插入一条新员工记录
-- TODO:


-- 2. 将员工ID为1的工资上调10%
-- TODO:


-- 3. 删除工资低于3000的员工记录
-- TODO:


-- 4. 删除没有订单的员工记录
-- TODO:


```

**考核要点：**
- INSERT INTO ... VALUES
- UPDATE ... SET ... WHERE
- DELETE FROM ... WHERE
- DELETE 与子查询结合

---

## 五、综合应用

### 题目8：电商数据查询

**题目描述：**
有电商数据库：
```sql
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50),
    email VARCHAR(100),
    register_date DATE
);

CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(50)
);

CREATE TABLE products (
    product_id SERIAL PRIMARY KEY,
    product_name VARCHAR(100),
    category_id INT,
    price DECIMAL(10, 2),
    stock INT
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    user_id INT,
    order_date DATE,
    status VARCHAR(20)
);

CREATE TABLE order_items (
    item_id SERIAL PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    unit_price DECIMAL(10, 2)
);
```

完成以下查询：
1. 查询所有订单，显示订单ID、用户名、下单时间、订单状态
2. 查询每个用户的订单数量和总消费金额
3. 查询销量前5的商品
4. 查询2024年每个月的销售额
5. 查询购买了"手机"分类商品的用户

**代码框架：**
```sql
-- 1. 查询所有订单及用户信息
-- TODO:


-- 2. 查询每个用户的订单数量和总消费金额
-- TODO:


-- 3. 查询销量前5的商品
-- TODO:


-- 4. 查询2024年每个月的销售额
-- TODO:


-- 5. 查询购买了"手机"分类商品的用户
-- TODO:


```

**考核要点：**
- 多表连接
- 聚合函数与分组
- 日期函数（EXTRACT、DATE_TRUNC）
- 子查询综合运用

---
