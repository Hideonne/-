# -*- coding: utf-8 -*-
"""
Python基础例题答案
题目1-5对应 python基础例题.md
"""

import os
import csv
import json
from collections import defaultdict, Counter


# ============================================
# 题目1：列表推导式与解包
# ============================================

def square_list():
    """生成1-10的平方列表"""
    return [x**2 for x in range(1, 11)]


def filter_even(numbers):
    """过滤列表中的偶数"""
    return [x for x in numbers if x % 2 == 0]


def swap_variables(a, b):
    """交换两个变量的值（使用解包）"""
    a, b = b, a
    return a, b


def merge_dict():
    """使用zip合并两个列表为字典"""
    keys = ['name', 'age', 'city']
    values = ['张三', 25, '北京']
    return dict(zip(keys, values))


def test_question_1():
    """测试题目1"""
    print("=" * 50)
    print("题目1：列表推导式与解包")
    print("=" * 50)
    print(f"平方列表: {square_list()}")
    print(f"过滤偶数: {filter_even([1, 2, 3, 4, 5, 6])}")

    a, b = 10, 20
    a, b = swap_variables(a, b)
    print(f"交换变量: a={a}, b={b}")

    print(f"合并字典: {merge_dict()}")


# ============================================
# 题目2：字典与集合操作
# ============================================

def word_frequency(text):
    """统计词频，返回字典"""
    freq = defaultdict(int)
    for word in text.split():
        freq[word] += 1
    return dict(freq)


def most_common_elements(items, n=3):
    """找出列表中最常见的n个元素"""
    return Counter(items).most_common(n)


def merge_dicts(d1, d2):
    """合并两个字典，后者覆盖前者"""
    return {**d1, **d2}


def group_by_length(words):
    """按单词长度分组"""
    groups = defaultdict(list)
    for word in words:
        groups[len(word)].append(word)
    return dict(groups)


def test_question_2():
    """测试题目2"""
    print("=" * 50)
    print("题目2：字典与集合操作")
    print("=" * 50)
    print(f"词频统计: {word_frequency('apple banana apple orange banana apple')}")
    print(f"最常见的3个: {most_common_elements([1, 2, 3, 1, 2, 1, 3, 4, 5])}")
    print(f"合并字典: {merge_dicts({'a': 1, 'b': 2}, {'b': 3, 'c': 4})}")
    print(f"按长度分组: {group_by_length(['time', 'data', 'code', 'python', 'java'])}")


# ============================================
# 题目3：异常处理
# ============================================

def safe_divide(a, b):
    """安全除法，除数为0时返回None"""
    try:
        return a / b
    except ZeroDivisionError:
        print("除数不能为0")
        return None


def read_and_parse(filename):
    """读取文件并解析，文件不存在时捕获异常"""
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
    """处理多种异常类型"""
    try:
        result = data['b']
        result = data[0]
    except (KeyError, IndexError) as e:
        print(f"捕获异常: {type(e).__name__}")


def test_question_3():
    """测试题目3"""
    print("=" * 50)
    print("题目3：异常处理")
    print("=" * 50)
    print(f"安全除法 10/2: {safe_divide(10, 2)}")
    print(f"安全除法 10/0: {safe_divide(10, 0)}")
    print(f"文件不存在: {read_and_parse('not_exist.txt')}")
    content = read_and_parse(__file__)
    print(f"读取自身: {content[:50] if content else None}")
    handle_multiple_exceptions({'a': 1})


# ============================================
# 题目4：文件与JSON处理
# ============================================

def save_json(filename, data):
    """保存数据为JSON文件（格式化输出）"""
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def load_json(filename):
    """读取JSON文件"""
    with open(filename, 'r', encoding='utf-8') as f:
        return json.load(f)


def save_csv(filename, headers, rows):
    """写入CSV文件"""
    with open(filename, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)


def load_csv(filename):
    """读取CSV文件，返回表头和数据的元组"""
    with open(filename, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        headers = next(reader)
        rows = list(reader)
    return headers, rows


def test_question_4():
    """测试题目4"""
    print("=" * 50)
    print("题目4：文件与JSON处理")
    print("=" * 50)

    # 测试JSON
    test_data = {'name': '张三', 'age': 25, 'scores': [85, 92, 78]}
    save_json('test.json', test_data)
    print(f"JSON读取: {load_json('test.json')}")

    # 测试CSV
    csv_file = 'test.csv'
    headers = ['name', 'age', 'score']
    rows = [['张三', 20, 85], ['李四', 22, 92], ['王五', 19, 78]]
    save_csv(csv_file, headers, rows)
    h, r = load_csv(csv_file)
    print(f"CSV表头: {h}")
    print(f"CSV数据: {r}")

    # 清理
    os.remove('test.json')
    os.remove('test.csv')


# ============================================
# 题目5：Python数据库小工具（综合应用）
# ============================================

import psycopg2


DB_CONFIG = {
    'host': 'localhost',
    'port': 54320,
    'user': 'student',
    'password': 'student123',
    'database': 'sql_training'
}


def get_connection():
    """获取数据库连接"""
    return psycopg2.connect(**DB_CONFIG)


def query_orders(start_date=None, end_date=None):
    """查询订单数据

    Args:
        start_date: 开始日期，格式 'YYYY-MM-DD'
        end_date: 结束日期，格式 'YYYY-MM-DD'

    Returns:
        list: 订单列表，每条记录是字典
    """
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

    print(f"执行的sql: {sql} 参数: {params}")

    cur.execute(sql, params)
    columns = [desc[0] for desc in cur.description]
    results = [dict(zip(columns, row)) for row in cur.fetchall()]

    cur.close()
    conn.close()

    return results


def calculate_user_stats(orders):
    """统计每个用户的订单数量和总金额"""
    user_stats = {}
    for order in orders:
        username = order['username']
        if username not in user_stats:
            user_stats[username] = {
                'username': username,
                'order_count': 0,
                'total_amount': 0
            }
        user_stats[username]['order_count'] += 1
        user_stats[username]['total_amount'] += float(order['amount'])
    return list(user_stats.values())


def export_to_csv(data, filename):
    """导出数据到CSV文件"""
    if not data:
        print("没有数据可导出")
        return

    headers = list(data[0].keys())
    with open(filename, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        for row in data:
            writer.writerow([row[h] for h in headers])


def test_question_5():
    """测试题目5"""
    print("=" * 50)
    print("题目5：Python数据库小工具")
    print("=" * 50)

    # 1. 查询所有订单
    print("\n[1] 查询所有订单...")
    orders = query_orders()
    print(f"共查询到 {len(orders)} 条订单")
    for o in orders:
        print(f"  {o['username']} - 订单{o['order_id']} - {o['order_date']} - {o['status']} - 金额:{o['amount']}")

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

    # 清理
    # if os.path.exists('user_stats.csv'):
    #     os.remove('user_stats.csv')


# ============================================
# 主入口
# ============================================

def main():
    """运行所有测试"""
    test_question_1()
    test_question_2()
    test_question_3()
    test_question_4()
    test_question_5()


if __name__ == "__main__":
    # 单独测试某个题目，取消对应注释
    # test_question_1()
    # test_question_2()
    # test_question_3()
    # test_question_4()
    test_question_5()

    # 运行所有测试
    # main()
