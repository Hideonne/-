# Python基础编程例题

> 本文档包含Python列表推导式、字典集合操作、异常处理、文件JSON处理、数据库操作等相关练习题，适用于二阶段Python基础理论学习考核。

练习方式，python代码可以 在pycharm/idea(需要Python插件)/vscode（需要pyhon插件）中运行。

下面我在vscode 当中运行的示例：
安装以下vscode插件，搜python，找到图中红框的安装即可

![vscode-python插件.png](../截图/vscode-python插件.png)

安装好插件之后，可以调试运行代码

因为脚本里面涉及一个数据库的操作，需要安装一个postgresql的数据库驱动，打开终端运行命令

```bash
pip install psycopg2-binary
```

之后选中脚本代码，右键运行即可

![vscode运行python.png](../截图/vscode运行python.png)





---

## 一、列表推导式与解包

### 题目1：列表推导式与解包

**题目描述：**
使用列表推导式和解包操作实现以下功能：

**代码框架：**
```python
# -*- coding: utf-8 -*-

def square_list():
    """生成1-10的平方列表 [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]"""
    # TODO: 使用列表推导式
    pass

def filter_even(numbers):
    """过滤出列表中的偶数"""
    # TODO: 使用列表推导式
    pass

def swap_variables():
    """交换两个变量的值（使用解包，不使用临时变量）"""
    a = 10
    b = 20
    # TODO: 使用解包交换 a, b = b, a
    pass

def merge_dict():
    """使用zip合并两个列表为字典"""
    keys = ['name', 'age', 'city']
    values = ['张三', 25, '北京']
    # TODO: 使用dict()和zip
    pass

def main():
    print(f"平方列表: {square_list()}")
    print(f"偶数: {filter_even([1, 2, 3, 4, 5, 6])}")

    a, b = 10, 20
    swap_variables()
    # 期望: a=20, b=10

    print(f"合并字典: {merge_dict()}")

if __name__ == "__main__":
    main()
```

**考核要点：**
- 列表推导式基本语法
- 条件过滤推导式
- 元组解包交换变量
- zip函数与字典构造

---

## 二、字典与集合操作

### 题目2：字典与集合操作

**题目描述：**
使用collections工具实现字典和集合操作：

**代码框架：**
```python
# -*- coding: utf-8 -*-
from collections import defaultdict, Counter

def word_frequency(text):
    """统计词频，返回字典"""
    # TODO: 使用defaultdict
    text = "apple banana apple orange banana apple"
    pass

def most_common_elements(items, n=3):
    """找出列表中最常见的n个元素"""
    # TODO: 使用Counter
    pass

def merge_dicts(d1, d2):
    """合并两个字典，后者覆盖前者"""
    # TODO: 使用解包合并
    pass

def group_by_length(words):
    """按单词长度分组，如 ['time', 'data', 'code'] -> {4: ['time', 'data'], 5: ['code']}"""
    # TODO: 使用defaultdict
    pass

def main():
    print(f"词频统计: {word_frequency('apple banana apple orange')}")

    items = [1, 2, 3, 1, 2, 1, 3, 4, 5]
    print(f"最常见的3个: {most_common_elements(items)}")

    d1 = {'a': 1, 'b': 2}
    d2 = {'b': 3, 'c': 4}
    print(f"合并字典: {merge_dicts(d1, d2)}")

    words = ['time', 'data', 'code', 'python', 'java']
    print(f"按长度分组: {group_by_length(words)}")

if __name__ == "__main__":
    main()
```

**考核要点：**
- defaultdict用法
- Counter常用方法（most_common）
- 字典推导式
- 字典解包合并 `{**d1, **d2}`

---

## 三、异常处理

### 题目3：异常处理

**题目描述：**
练习Python异常处理的基本用法：

**代码框架：**
```python
# -*- coding: utf-8 -*-

def safe_divide(a, b):
    """安全除法，除数为0时返回None，不抛出异常"""
    # TODO: try-except处理ZeroDivisionError
    pass

def read_and_parse(filename):
    """读取文件并解析，文件不存在时捕获异常"""
    # TODO: try-except-else-finally
    # - try: 打开文件读取内容
    # - except: 捕获FileNotFoundError
    # - else: 文件成功读取后执行
    # - finally: 不管成功失败都执行
    pass

def handle_multiple_exceptions(data):
    """处理多种异常类型"""
    # TODO: 捕获 KeyError 和 IndexError
    # data = {'a': 1}
    # 尝试访问 data['b'] 和 data[0]
    pass

def main():
    print(f"安全除法 10/2: {safe_divide(10, 2)}")
    print(f"安全除法 10/0: {safe_divide(10, 0)}")

    result = read_and_parse("not_exist.txt")
    print(f"文件不存在: {result}")

    result = read_and_parse(__file__)  # 读取自身
    print(f"读取成功，内容前50字符: {result[:50] if result else None}")

    handle_multiple_exceptions({'a': 1})

if __name__ == "__main__":
    main()
```

**考核要点：**
- try-except基本语法
- 多个except分支
- else和finally子句
- 异常类型捕获

---

## 四、文件与JSON处理

### 题目4：文件与JSON处理

**题目描述：**
实现JSON和CSV文件的读写操作：

**代码框架：**
```python
# -*- coding: utf-8 -*-
import json
import csv
import os

def save_json(filename, data):
    """保存数据为JSON文件（格式化输出）"""
    # TODO: 使用json.dump，格式化缩进
    pass

def load_json(filename):
    """读取JSON文件"""
    # TODO: 使用json.load
    pass

def save_csv(filename, headers, rows):
    """写入CSV文件"""
    # TODO: 使用csv.writer
    pass

def load_csv(filename):
    """读取CSV文件，返回表头和数据的元组"""
    # TODO: 使用csv.reader
    pass

def main():
    # 测试JSON
    test_data = {
        'name': '张三',
        'age': 25,
        'scores': [85, 92, 78]
    }

    json_file = 'test.json'
    save_json(json_file, test_data)
    loaded = load_json(json_file)
    print(f"JSON读取: {loaded}")

    # 测试CSV
    csv_file = 'test.csv'
    headers = ['name', 'age', 'score']
    rows = [
        ['张三', 20, 85],
        ['李四', 22, 92],
        ['王五', 19, 78]
    ]

    save_csv(csv_file, headers, rows)
    h, r = load_csv(csv_file)
    print(f"CSV表头: {h}")
    print(f"CSV数据: {r}")

    # 清理测试文件
    os.remove(json_file)
    os.remove(csv_file)

if __name__ == "__main__":
    main()
```

**考核要点：**
- json.dump/json.load读写JSON
- csv.writer/csv.reader读写CSV
- 文件操作与异常处理结合
- os.remove清理临时文件

---

## 五、Python数据库小工具（综合应用）

### 题目5：数据库操作综合应用

**题目描述：**
编写一个Python脚本，连接PostgreSQL数据库，实现数据查询、处理和导出功能。

**前置要求：**
- 安装psycopg2：`pip install psycopg2-binary`
- 数据库配置见下方连接参数

**代码框架：**
```python
# -*- coding: utf-8 -*-
import csv
import psycopg2
from datetime import datetime

# 数据库连接配置
DB_CONFIG = {
    'host': 'localhost',
    'port': 54320,
    'user': 'student',
    'password': 'student123',
    'database': 'sql_training'
}

def get_connection():
    """获取数据库连接"""
    # TODO: 使用psycopg2.connect
    pass

def query_orders(start_date=None, end_date=None):
    """查询订单数据

    Args:
        start_date: 开始日期，格式 'YYYY-MM-DD'
        end_date: 结束日期，格式 'YYYY-MM-DD'

    Returns:
        list: 订单列表，每条记录是字典
    """
    # TODO:
    # 1. 连接数据库
    # 2. 执行SQL查询（关联users和ecom_orders表）
    # 3. 如果提供了日期范围，添加WHERE条件过滤
    # 4. 返回查询结果
    # 5. 关闭连接
    pass

def calculate_user_stats(orders):
    """统计每个用户的订单数量和总金额"""
    # TODO:
    # 1. 使用字典按用户分组统计
    # 2. 返回格式: [{'username': '用户甲', 'order_count': 2, 'total_amount': 15000}, ...]
    pass

def export_to_csv(data, filename):
    """导出数据到CSV文件"""
    # TODO:
    # 1. 如果data非空，提取表头（第一个字典的keys）
    # 2. 使用csv.writer写入
    # 3. 格式化总金额保留2位小数
    pass

def main():
    print("=" * 50)
    print("Python 数据库工具 - 订单数据处理")
    print("=" * 50)

    # 1. 查询所有订单
    print("\n[1] 查询所有订单...")
    orders = query_orders()
    print(f"共查询到 {len(orders)} 条订单")

    # 2. 统计用户订单
    print("\n[2] 统计用户订单...")
    stats = calculate_user_stats(orders)
    for s in stats:
        print(f"  {s['username']}: {s['order_count']}个订单, 总金额 {s['total_amount']:.2f}")

    # 3. 按日期范围查询
    print("\n[3] 查询2024年1月的订单...")
    jan_orders = query_orders(start_date='2024-01-01', end_date='2024-01-31')
    print(f"1月订单数: {len(jan_orders)}")

    # 4. 导出结果到CSV
    print("\n[4] 导出用户统计到CSV...")
    export_to_csv(stats, 'user_stats.csv')
    print("已导出到 user_stats.csv")

if __name__ == "__main__":
    main()
```

**考核要点：**
- psycopg2连接PostgreSQL
- SQL查询与Python交互
- 字典列表的数据处理
- CSV文件导出
- 资源管理（连接关闭）

---

## 答案

### 题目1：列表推导式与解包

```python
def square_list():
    return [x**2 for x in range(1, 11)]

def filter_even(numbers):
    return [x for x in numbers if x % 2 == 0]

def swap_variables():
    global a, b
    a, b = b, a

def merge_dict():
    keys = ['name', 'age', 'city']
    values = ['张三', 25, '北京']
    return dict(zip(keys, values))
```

### 题目2：字典与集合操作

```python
from collections import defaultdict, Counter

def word_frequency(text):
    freq = defaultdict(int)
    for word in text.split():
        freq[word] += 1
    return dict(freq)

def most_common_elements(items, n=3):
    return Counter(items).most_common(n)

def merge_dicts(d1, d2):
    return {**d1, **d2}

def group_by_length(words):
    groups = defaultdict(list)
    for word in words:
        groups[len(word)].append(word)
    return dict(groups)
```

### 题目3：异常处理

```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

def read_and_parse(filename):
    try:
        f = open(filename, 'r', encoding='utf-8')
        content = f.read()
    except FileNotFoundError:
        return None
    else:
        return content
    finally:
        if 'f' in locals():
            f.close()

def handle_multiple_exceptions(data):
    try:
        result = data['b']
        result = data[0]
    except (KeyError, IndexError) as e:
        print(f"捕获异常: {type(e).__name__}")
```

### 题目4：文件与JSON处理

```python
import json
import csv

def save_json(filename, data):
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def load_json(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_csv(filename, headers, rows):
    with open(filename, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)

def load_csv(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        headers = next(reader)
        rows = list(reader)
    return headers, rows
```

### 题目5：数据库操作综合应用

```python
import csv
import psycopg2

DB_CONFIG = {
    'host': 'localhost',
    'port': 54320,
    'user': 'student',
    'password': 'student123',
    'database': 'sql_training'
}

def get_connection():
    return psycopg2.connect(**DB_CONFIG)

def query_orders(start_date=None, end_date=None):
    conn = get_connection()
    cur = conn.cursor()

    sql = """
        SELECT u.username, o.order_id, o.order_date, o.status,
               COALESCE(SUM(oi.quantity * oi.unit_price), 0) as amount
        FROM ecom_orders o
        INNER JOIN users u ON o.user_id = u.user_id
        LEFT JOIN order_items oi ON o.order_id = oi.order_id
    """
    params = []

    if start_date and end_date:
        sql += " WHERE o.order_date BETWEEN %s AND %s"
        params = [start_date, end_date]

    sql += " GROUP BY u.username, o.order_id, o.order_date, o.status ORDER BY o.order_date"

    cur.execute(sql, params)
    columns = [desc[0] for desc in cur.description]
    results = [dict(zip(columns, row)) for row in cur.fetchall()]

    cur.close()
    conn.close()

    return results

def calculate_user_stats(orders):
    user_stats = {}
    for order in orders:
        username = order['username']
        if username not in user_stats:
            user_stats[username] = {'username': username, 'order_count': 0, 'total_amount': 0}
        user_stats[username]['order_count'] += 1
        user_stats[username]['total_amount'] += float(order['amount'])
    return list(user_stats.values())

def export_to_csv(data, filename):
    if not data:
        return
    headers = list(data[0].keys())
    with open(filename, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        for row in data:
            writer.writerow([row[h] for h in headers])
```

二阶段Python基础学习要求：列表推导式、字典集合操作、异常处理、文件JSON处理、数据库增删改查。
