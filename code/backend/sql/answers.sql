-- ============================================
-- SQL基础例题答案
-- ============================================

-- ============================================
-- 一、基础查询
-- ============================================

-- 题目1：简单数据查询

-- 1. 查询所有员工的所有信息
SELECT * FROM employees;

-- 2. 查询员工的姓名和邮箱
SELECT name, email FROM employees;

-- 3. 查询工资大于8000的员工
SELECT * FROM employees WHERE salary > 8000;

-- 4. 查询员工表中不重复的部门ID
SELECT DISTINCT department_id FROM employees;

-- 5. 查询前5名工资最高的员工
SELECT * FROM employees ORDER BY salary DESC LIMIT 5;


-- 题目2：条件查询与排序

-- 1. 查询部门ID为1的员工，按工资降序排列
SELECT * FROM employees WHERE department_id = 1 ORDER BY salary DESC;

-- 2. 查询所有员工，按部门升序、工资降序排列
SELECT * FROM employees ORDER BY department_id ASC, salary DESC;

-- 3. 查询工资在5000到10000之间的员工
SELECT * FROM employees WHERE salary BETWEEN 5000 AND 10000;

-- 4. 查询姓名以"张"开头的员工
SELECT * FROM employees WHERE name LIKE '张%';

-- 5. 查询邮箱中包含"163"的员工
SELECT * FROM employees WHERE email LIKE '%163%';


-- 题目3：聚合函数与分组

-- 1. 统计员工总数
SELECT COUNT(*) FROM employees;

-- 2. 计算平均工资
SELECT AVG(salary) FROM employees;

-- 3. 统计每个部门的员工人数
SELECT department_id, COUNT(*) FROM employees GROUP BY department_id;

-- 4. 统计每个部门的平均工资
SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;

-- 5. 找出平均工资最高的部门
SELECT department_id, AVG(salary) as avg_salary
FROM employees
GROUP BY department_id
ORDER BY avg_salary DESC
LIMIT 1;


-- ============================================
-- 二、联表查询
-- ============================================

-- 题目4：内连接与外连接

-- 1. 查询所有员工及其部门名称（内连接）
SELECT e.name, e.salary, d.name as department_name
FROM employees e
INNER JOIN departments d ON e.department_id = d.id;

-- 2. 查询所有部门及员工信息，包括没有员工的部门（左连接）
SELECT d.name as department_name, e.name as employee_name, e.salary
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id;

-- 3. 找出从未下过订单的员工
SELECT e.name
FROM employees e
LEFT JOIN orders o ON e.id = o.employee_id
WHERE o.id IS NULL;

-- 或者使用NOT EXISTS
SELECT e.name
FROM employees e
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.employee_id = e.id
);

-- 4. 统计每个部门的订单总金额
SELECT d.name, SUM(o.amount) as total_amount
FROM departments d
LEFT JOIN employees e ON d.id = e.department_id
LEFT JOIN orders o ON e.id = o.employee_id
GROUP BY d.id, d.name;


-- 题目5：自连接

-- 1. 查询每个员工的姓名及其上级领导姓名
SELECT e.name as employee_name, m.name as manager_name
FROM emp e
LEFT JOIN emp m ON e.manager_id = m.id;

-- 2. 找出所有有下属的员工
SELECT DISTINCT m.name as manager_name
FROM emp e
INNER JOIN emp m ON e.manager_id = m.id;

-- 3. 找出所有员工及其上级领导姓名（包括没有领导的）
SELECT e.name as employee_name, e.salary as emp_salary,
       m.name as manager_name, m.salary as mgr_salary
FROM emp e
LEFT JOIN emp m ON e.manager_id = m.id;


-- ============================================
-- 三、子查询
-- ============================================

-- 题目6：子查询应用

-- 1. 找出工资大于平均工资的员工
SELECT * FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- 2. 找出工资最高的员工
SELECT * FROM employees
WHERE salary = (SELECT MAX(salary) FROM employees);

-- 3. 找出每个部门工资最高的员工
SELECT e.name, e.department_id, e.salary
FROM employees e
WHERE e.salary = (
    SELECT MAX(salary) FROM employees WHERE department_id = e.department_id
);

-- 4. 找出有至少2个订单的客户
SELECT customer_name, COUNT(*) as order_count
FROM orders
GROUP BY customer_name
HAVING COUNT(*) >= 2;


-- ============================================
-- 四、增删改操作
-- ============================================

-- 题目7：INSERT、UPDATE、DELETE

-- 1. 插入一条新员工记录
INSERT INTO employees (name, email, department_id, salary, hire_date)
VALUES ('周九', 'zhoujiu@163.com', 1, 7500, '2024-06-01');

-- 2. 将员工ID为1的工资上调10%
UPDATE employees SET salary = salary * 1.1 WHERE id = 1;

-- 3. 删除工资低于3000的员工记录
DELETE FROM employees WHERE salary < 3000;

-- 4. 删除没有订单的员工记录
DELETE FROM employees
WHERE id NOT IN (SELECT DISTINCT employee_id FROM orders WHERE employee_id IS NOT NULL);


-- ============================================
-- 五、综合应用（电商查询）
-- ============================================

-- 题目8：电商数据查询

-- 1. 查询所有订单，显示订单ID、用户名、下单时间、订单状态
SELECT o.order_id, u.username, o.order_date, o.status
FROM ecom_orders o
INNER JOIN users u ON o.user_id = u.user_id;

-- 2. 查询每个用户的订单数量和总消费金额
SELECT u.username,
       COUNT(o.order_id) as order_count,
       COALESCE(SUM(oi.quantity * oi.unit_price), 0) as total_amount
FROM users u
LEFT JOIN ecom_orders o ON u.user_id = o.user_id
LEFT JOIN order_items oi ON o.order_id = oi.order_id
GROUP BY u.user_id, u.username;

-- 3. 查询销量前5的商品
SELECT p.product_name, SUM(oi.quantity) as total_sold
FROM products p
INNER JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY p.product_id, p.product_name
ORDER BY total_sold DESC
LIMIT 5;

-- 4. 查询2024年每个月的销售额
SELECT DATE_TRUNC('month', o.order_date) as month,
       SUM(oi.quantity * oi.unit_price) as monthly_sales
FROM ecom_orders o
INNER JOIN order_items oi ON o.order_id = oi.order_id
WHERE o.order_date >= '2024-01-01' AND o.order_date < '2025-01-01'
GROUP BY DATE_TRUNC('month', o.order_date)
ORDER BY month;

-- 或者使用EXTRACT
SELECT EXTRACT(YEAR FROM o.order_date) as year,
       EXTRACT(MONTH FROM o.order_date) as month,
       SUM(oi.quantity * oi.unit_price) as monthly_sales
FROM ecom_orders o
INNER JOIN order_items oi ON o.order_id = oi.order_id
WHERE EXTRACT(YEAR FROM o.order_date) = 2024
GROUP BY EXTRACT(YEAR FROM o.order_date), EXTRACT(MONTH FROM o.order_date)
ORDER BY month;

-- 5. 查询购买了"手机"分类商品的用户
SELECT DISTINCT u.username
FROM users u
INNER JOIN ecom_orders o ON u.user_id = o.user_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id
INNER JOIN categories c ON p.category_id = c.category_id
WHERE c.category_name = '手机';
