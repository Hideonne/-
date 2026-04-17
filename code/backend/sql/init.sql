-- ============================================
-- SQL训练数据库初始化脚本 (PostgreSQL)
-- ============================================

-- 删除所有表（按依赖顺序，从有外键的开始）
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS ecom_orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS emp;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS departments;

-- 基础表（按依赖顺序）
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    location VARCHAR(100)
);

CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    department_id INT REFERENCES departments(id),
    salary DECIMAL(10, 2),
    hire_date DATE
);

-- 自连接测试用
CREATE TABLE emp (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    manager_id INT REFERENCES emp(id),
    department_id INT,
    salary DECIMAL(10, 2)
);

-- 业务订单表（与employees关联）
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    employee_id INT,
    customer_name VARCHAR(100),
    amount DECIMAL(10, 2),
    order_date DATE
);

-- 电商表（按依赖顺序）
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    register_date DATE
);

CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL
);

CREATE TABLE products (
    product_id SERIAL PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category_id INT REFERENCES categories(category_id),
    price DECIMAL(10, 2),
    stock INT
);

CREATE TABLE ecom_orders (
    order_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(user_id),
    order_date DATE,
    status VARCHAR(20)
);

-- order_items要在ecom_orders之后创建
CREATE TABLE order_items (
    item_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES ecom_orders(order_id),
    product_id INT REFERENCES products(product_id),
    quantity INT,
    unit_price DECIMAL(10, 2)
);

-- ============================================
-- 插入测试数据 - 基础表
-- ============================================
INSERT INTO departments (name, location) VALUES
('技术部', '北京'), ('销售部', '上海'), ('人事部', '广州');

INSERT INTO employees (name, email, department_id, salary, hire_date) VALUES
('张三', 'zhangsan@163.com', 1, 8500, '2022-01-15'),
('李四', 'lisi@163.com', 1, 9200, '2022-03-20'),
('王五', 'wangwu@qq.com', 2, 7800, '2021-06-10'),
('赵六', 'zhaoliu@qq.com', 2, 10500, '2020-09-05'),
('钱七', 'qianqi@126.com', 3, 6500, '2023-02-15'),
('孙八', 'sunba@126.com', 1, 8800, '2021-11-20');

-- 自连接测试数据
INSERT INTO emp (name, manager_id, department_id, salary) VALUES
('吴总', NULL, 1, 20000),
('张三', 1, 1, 10000),
('李四', 1, 1, 9500),
('王五', 2, 2, 9000),
('赵六', 2, 2, 8500);

INSERT INTO orders (employee_id, customer_name, amount, order_date) VALUES
(1, '客户A', 15000, '2024-01-15'),
(1, '客户B', 8000, '2024-02-20'),
(2, '客户C', 12000, '2024-01-25'),
(3, '客户A', 20000, '2024-03-10'),
(4, '客户D', 5000, '2024-02-05');

-- ============================================
-- 插入测试数据 - 电商表
-- ============================================
INSERT INTO users (username, email, register_date) VALUES
('用户甲', 'jiayi@163.com', '2023-01-15'),
('用户乙', 'yihuo@163.com', '2023-02-20'),
('用户丙', 'bing@qq.com', '2023-03-10'),
('用户丁', 'ding@qq.com', '2023-04-05'),
('用户戊', 'wuwu@126.com', '2023-05-15');

INSERT INTO categories (category_name) VALUES
('手机'), ('电脑'), ('服装'), ('食品');

INSERT INTO products (product_name, category_id, price, stock) VALUES
('iPhone15', 1, 6999.00, 100),
('小米14', 1, 3999.00, 150),
('MacBook Pro', 2, 12999.00, 50),
('ThinkPad', 2, 8999.00, 80),
('T恤', 3, 99.00, 500),
('牛仔裤', 3, 199.00, 300),
('苹果', 4, 5.00, 1000),
('香蕉', 4, 3.00, 800);

INSERT INTO ecom_orders (user_id, order_date, status) VALUES
(1, '2024-01-10', '已完成'),
(1, '2024-02-15', '已完成'),
(2, '2024-01-20', '已完成'),
(2, '2024-03-10', '已完成'),
(3, '2024-02-05', '已完成'),
(4, '2024-03-15', '处理中'),
(5, '2024-01-25', '已完成');

INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 6999.00),
(1, 7, 10, 5.00),
(2, 2, 1, 3999.00),
(3, 3, 1, 12999.00),
(3, 5, 5, 99.00),
(4, 4, 2, 8999.00),
(5, 6, 3, 199.00),
(6, 8, 2, 3.00),
(7, 7, 20, 5.00);
