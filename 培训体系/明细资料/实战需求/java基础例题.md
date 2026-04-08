# Java基础编程例题

> 本文档包含Java基础语法、面向对象、集合框架相关的编程练习题，适用于一阶段基础理论学习考核。

---

## 一、基础语法与流程控制

### 题目1：数字分类统计

**题目描述：**
编写一个程序，从键盘输入10个整数，实现以下功能：
1. 判断每个数字是奇数还是偶数
2. 统计奇数和偶数的个数
3. 找出最大的奇数和最大的偶数
4. 计算所有数字的平均值

**代码框架：**
```java
import java.util.Scanner;

public class NumberClassifier {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // TODO: 实现数字输入和分类统计逻辑

        scanner.close();
    }
}
```

**考核要点：**
- Scanner类的使用
- 数组的声明和使用
- for循环遍历
- if-else条件判断
- 基本运算符

---

### 题目2：图形打印

**题目描述：**
使用嵌套循环打印以下菱形图案：
```
     *
    ***
   *****
  *******
   *****
    ***
     *
```

**代码框架：**
```java
public class DiamondPrinter {
    public static void main(String[] args) {
        int n = 4; // 菱形上半部分行数

        // TODO: 实现菱形打印逻辑
    }
}
```

**考核要点：**
- 嵌套循环的使用
- 空格和星号的数量规律
- 数学逻辑思维

---

### 题目3：数字特征判断

**题目描述：**
编写一个工具类，实现以下数字特征判断方法：
1. `isPrime(int num)` - 判断是否为质数
2. `isPalindrome(int num)` - 判断是否为回文数（如121）
3. `isPerfect(int num)` - 判断是否为完全数（如6=1+2+3）

**代码框架：**
```java
public class NumberChecker {
    /**
     * 判断一个数是否为质数
     * @param num 待判断的数字
     * @return 如果是质数返回true，否则返回false
     */
    public static boolean isPrime(int num) {
        // TODO: 实现质数判断逻辑
        return false;
    }

    /**
     * 判断一个数是否为回文数
     * @param num 待判断的数字
     * @return 如果是回文数返回true，否则返回false
     */
    public static boolean isPalindrome(int num) {
        // TODO: 实现回文数判断逻辑
        return false;
    }

    /**
     * 判断一个数是否为完全数
     * 完全数等于所有真因子之和，如6=1+2+3
     * @param num 待判断的数字
     * @return 如果是完全数返回true，否则返回false
     */
    public static boolean isPerfect(int num) {
        // TODO: 实现完全数判断逻辑
        return false;
    }

    public static void main(String[] args) {
        // 测试代码
        System.out.println("17是质数: " + isPrime(17));        // true
        System.out.println("121是回文数: " + isPalindrome(121)); // true
        System.out.println("6是完全数: " + isPerfect(6));       // true
        System.out.println("28是完全数: " + isPerfect(28));     // true
    }
}
```

**考核要点：**
- 方法的定义和调用
- 循环和条件判断的综合运用
- 算法逻辑思维

---

## 二、数组与数据结构

### 题目4：数组基本操作

**题目描述：**
实现一个数组工具类，包含以下基础方法：
1. `findMax(int[] arr)` - 找出数组中的最大值
2. `calculateSum(int[] arr)` - 计算数组元素总和
3. `countOccurrences(int[] arr, int target)` - 统计某个数字在数组中出现的次数
4. `reverseArray(int[] arr)` - 反转数组

**代码框架：**
```java
public class ArrayUtils {
    /**
     * 找出数组中的最大值
     * @param arr 整数数组
     * @return 最大值
     */
    public static int findMax(int[] arr) {
        // TODO: 实现查找最大值逻辑
        return Integer.MIN_VALUE;
    }

    /**
     * 计算数组元素总和
     * @param arr 整数数组
     * @return 总和
     */
    public static int calculateSum(int[] arr) {
        // TODO: 实现求和逻辑
        return 0;
    }

    /**
     * 统计某个数字在数组中出现的次数
     * @param arr 整数数组
     * @param target 目标数字
     * @return 出现次数
     */
    public static int countOccurrences(int[] arr, int target) {
        // TODO: 实现统计逻辑
        return 0;
    }

    /**
     * 反转数组
     * @param arr 待反转的数组
     */
    public static void reverseArray(int[] arr) {
        // TODO: 实现数组反转逻辑
    }

    public static void main(String[] args) {
        int[] testArray = {5, 2, 8, 2, 9, 1, 5};

        System.out.println("最大值: " + findMax(testArray));
        System.out.println("总和: " + calculateSum(testArray));
        System.out.println("数字2出现的次数: " + countOccurrences(testArray, 2));

        int[] arrToReverse = {1, 2, 3, 4, 5};
        reverseArray(arrToReverse);
        System.out.println("反转后: " + java.util.Arrays.toString(arrToReverse));
    }
}
```

**考核要点：**
- 数组的遍历和基本操作
- 循环和条件判断的综合应用
- 数组元素访问和修改
- 基本的逻辑思维

---

### 题目5：学生成绩统计

**题目描述：**
有5个学生，每个学生有3门课程成绩，使用二维数组实现：
1. 计算每个学生的平均分
2. 计算每门课程的平均分
3. 找出总分最高的学生
4. 找出每门课程的最高分

**代码框架：**
```java
public class GradeAnalyzer {
    /**
     * 分析学生成绩
     * @param grades 二维数组，grades[i][j]表示第i个学生的第j门课成绩
     */
    public static void analyzeGrades(int[][] grades) {
        // TODO: 1. 计算每个学生的平均分

        // TODO: 2. 计算每门课程的平均分

        // TODO: 3. 找出总分最高的学生

        // TODO: 4. 找出每门课程的最高分
    }

    public static void main(String[] args) {
        int[][] studentGrades = {
            {80, 75, 90},
            {85, 90, 88},
            {78, 82, 85},
            {92, 88, 94},
            {76, 85, 80}
        };

        analyzeGrades(studentGrades);
    }
}
```

**考核要点：**
- 二维数组的使用
- 多层数组的遍历
- 统计计算逻辑

---

## 三、面向对象编程

### 题目6：银行账户管理

**题目描述：**
设计一个银行账户系统，包含账户类和银行业务类。

**代码框架：**
```java
/**
 * 银行账户类
 */
class Account {
    private String accountNo;      // 账号
    private String accountName;    // 户名
    private double balance;        // 余额
    private String password;       // 密码

    /**
     * 构造方法
     * @param accountNo 账号
     * @param accountName 户名
     * @param initialBalance 初始余额
     * @param password 密码
     */
    public Account(String accountNo, String accountName, double initialBalance, String password) {
        // TODO: 初始化各个属性
    }

    // Getter方法
    public String getAccountNo() { return accountNo; }
    public String getAccountName() { return accountName; }
    public double getBalance() { return balance; }

    /**
     * 存款
     * @param amount 存款金额
     * @return 存款是否成功
     */
    public boolean deposit(double amount) {
        // TODO: 实现存款逻辑
        // 需要检查金额是否为正数
        return false;
    }

    /**
     * 取款
     * @param amount 取款金额
     * @param password 密码
     * @return 取款是否成功
     */
    public boolean withdraw(double amount, String password) {
        // TODO: 实现取款逻辑
        // 需要验证密码和检查余额是否充足
        return false;
    }

    /**
     * 转账
     * @param target 目标账户
     * @param amount 转账金额
     * @param password 密码
     * @return 转账是否成功
     */
    public boolean transfer(Account target, double amount, String password) {
        // TODO: 实现转账逻辑
        // 需要验证密码、检查余额、调用目标账户的存款方法
        return false;
    }

    /**
     * 查询余额
     * @return 当前余额
     */
    public double checkBalance() {
        return balance;
    }

    @Override
    public String toString() {
        return String.format("账号:%s, 户名:%s, 余额:%.2f", accountNo, accountName, balance);
    }
}

/**
 * 银行系统测试类
 */
public class BankSystem {
    public static void main(String[] args) {
        // TODO: 创建两个账户对象

        // TODO: 测试存款功能

        // TODO: 测试取款功能（包括密码错误和余额不足的情况）

        // TODO: 测试转账功能

        // TODO: 显示两个账户的最终信息
    }
}
```

**考核要点：**
- 类的设计和封装
- 构造方法的使用
- getter方法的使用
- 业务逻辑的封装
- 条件判断和异常处理
- 对象之间的交互

---

### 题目7：员工管理系统

**题目描述：**
设计一个员工管理系统，支持不同类型员工的工资计算。

**代码框架：**
```java
/**
 * 员工抽象类
 */
abstract class Employee {
    protected String name;          // 姓名
    protected String employeeId;    // 工号
    protected double baseSalary;    // 基本工资

    /**
     * 构造方法
     */
    public Employee(String name, String employeeId, double baseSalary) {
        // TODO: 初始化属性
    }

    /**
     * 计算月薪（抽象方法，由子类实现）
     * @return 月薪
     */
    public abstract double calculateSalary();

    /**
     * 显示员工信息
     */
    public void displayInfo() {
        System.out.printf("工号:%s, 姓名:%s, 基本工资:%.2f, 实发工资:%.2f%n",
                         employeeId, name, baseSalary, calculateSalary());
    }

    // Getter方法
    public String getName() { return name; }
    public String getEmployeeId() { return employeeId; }
}

/**
 * 全职员工类
 */
class FullTimeEmployee extends Employee {
    public FullTimeEmployee(String name, String employeeId, double baseSalary) {
        super(name, employeeId, baseSalary);
    }

    @Override
    public double calculateSalary() {
        // TODO: 全职员工月薪 = 基本工资
        return 0;
    }
}

/**
 * 兼职员工类
 */
class PartTimeEmployee extends Employee {
    private double hourlyRate;  // 时薪
    private double hours;       // 工作时数

    public PartTimeEmployee(String name, String employeeId, double hourlyRate, double hours) {
        super(name, employeeId, 0); // 兼职员工没有基本工资
        // TODO: 初始化时薪和工作时数
    }

    @Override
    public double calculateSalary() {
        // TODO: 兼职员工月薪 = 工作时数 × 时薪
        return 0;
    }
}

/**
 * 销售员工类
 */
class SalesEmployee extends Employee {
    private double salesAmount;    // 销售额
    private double commissionRate; // 提成比例

    public SalesEmployee(String name, String employeeId, double baseSalary,
                        double salesAmount, double commissionRate) {
        super(name, employeeId, baseSalary);
        // TODO: 初始化销售额和提成比例
    }

    @Override
    public double calculateSalary() {
        // TODO: 销售员工月薪 = 基本工资 + 销售额 × 提成比例
        return 0;
    }
}

/**
 * 员工管理类
 */
class EmployeeManager {
    private java.util.List<Employee> employees;

    public EmployeeManager() {
        employees = new java.util.ArrayList<>();
    }

    /**
     * 添加员工
     */
    public void addEmployee(Employee emp) {
        employees.add(emp);
    }

    /**
     * 显示所有员工信息
     */
    public void displayAllEmployees() {
        System.out.println("=== 员工信息列表 ===");
        for (Employee emp : employees) {
            emp.displayInfo();
        }
        System.out.println("==================");
    }

    /**
     * 计算总工资支出
     */
    public double calculateTotalSalary() {
        // TODO: 计算所有员工的工资总和
        return 0;
    }
}

/**
 * 测试类
 */
public class EmployeeSystem {
    public static void main(String[] args) {
        EmployeeManager manager = new EmployeeManager();

        // TODO: 创建不同类型的员工对象
        // - 全职员工：张三，工号E001，基本工资8000
        // - 兼职员工：李四，工号E002，时薪50，工作80小时
        // - 销售员工：王五，工号E003，基本工资5000，销售额80000，提成比例0.05

        // TODO: 将员工添加到管理器

        // TODO: 显示所有员工信息

        // TODO: 计算并显示总工资支出
    }
}
```

**考核要点：**
- 抽象类和抽象方法
- 继承和方法重写
- 多态性的应用
- List集合的使用
- 向上转型

---

## 四、集合框架

### 题目8：学生信息管理（ArrayList应用）

**题目描述：**
使用ArrayList实现学生信息管理系统。

**代码框架：**
```java
import java.util.*;

/**
 * 学生类
 */
class Student {
    private String id;      // 学号
    private String name;    // 姓名
    private int age;        // 年龄
    private double score;   // 成绩

    public Student(String id, String name, int age, double score) {
        // TODO: 初始化属性
    }

    // Getter和Setter方法
    public String getId() { return id; }
    public String getName() { return name; }
    public int getAge() { return age; }
    public double getScore() { return score; }

    public void setScore(double score) { this.score = score; }

    /**
     * 获取成绩等级
     * @return 等级（A/B/C/D/F）
     */
    public String getGrade() {
        // TODO: 根据成绩返回等级
        // A: 90-100, B: 80-89, C: 70-79, D: 60-69, F: 0-59
        return "";
    }

    @Override
    public String toString() {
        return String.format("学号:%s, 姓名:%s, 年龄:%d, 成绩:%.1f, 等级:%s",
                           id, name, age, score, getGrade());
    }

    @Override
    public boolean equals(Object obj) {
        // TODO: 重写equals方法，学号相同即为同一学生
        return false;
    }
}

/**
 * 学生管理类
 */
public class StudentManager {
    private List<Student> students;

    public StudentManager() {
        students = new ArrayList<>();
    }

    /**
     * 添加学生（学号不能重复）
     */
    public boolean addStudent(Student student) {
        // TODO: 检查学号是否重复，添加学生
        return false;
    }

    /**
     * 根据学号删除学生
     */
    public boolean removeStudent(String id) {
        // TODO: 查找并删除指定学号的学生
        return false;
    }

    /**
     * 根据学号查找学生
     */
    public Student findStudent(String id) {
        // TODO: 查找并返回指定学号的学生，不存在返回null
        return null;
    }

    /**
     * 查找成绩在指定区间的学生
     */
    public List<Student> findByScoreRange(double min, double max) {
        // TODO: 返回成绩在[min, max]区间内的学生列表
        return null;
    }

    /**
     * 按学号排序
     */
    public void sortById() {
        // TODO: 按学号升序排序
    }

    /**
     * 按成绩排序（降序）
     */
    public void sortByScore() {
        // TODO: 按成绩降序排序
    }

    /**
     * 显示所有学生信息
     */
    public void displayAll() {
        System.out.println("=== 学生列表 ===");
        for (Student student : students) {
            System.out.println(student);
        }
        System.out.println("===============");
    }

    public static void main(String[] args) {
        StudentManager manager = new StudentManager();

        // TODO: 测试所有功能
        // 1. 添加多个学生（包括重复学号的情况）
        // 2. 查找学生
        // 3. 按成绩区间查找
        // 4. 删除学生
        // 5. 排序操作
        // 6. 显示所有学生信息
    }
}
```

**考核要点：**
- ArrayList的基本操作
- 对象的equals方法重写
- Comparator接口的使用
- 集合的遍历
- 条件筛选

---

### 题目9：词频统计（HashMap应用）

**题目描述：**
编写一个程序，统计一段文本中每个单词出现的次数。

**代码框架：**
```java
import java.util.*;

/**
 * 词频统计工具类
 */
public class WordCounter {

    /**
     * 统计词频
     * @param text 输入文本
     * @return 词频映射表
     */
    public static Map<String, Integer> countWords(String text) {
        Map<String, Integer> wordMap = new HashMap<>();

        if (text == null || text.trim().isEmpty()) {
            return wordMap;
        }

        // TODO: 实现词频统计逻辑
        // 1. 转换为小写
        // 2. 去除标点符号
        // 3. 按空格分词
        // 4. 统计每个单词出现的次数

        return wordMap;
    }

    /**
     * 找出出现次数最多的前N个单词
     * @param wordMap 词频映射表
     * @param n 返回前N个
     * @return 按词频降序排列的Entry列表
     */
    public static List<Map.Entry<String, Integer>> topNWords(Map<String, Integer> wordMap, int n) {
        // TODO: 找出出现次数最多的前N个单词
        // 提示：可以将Map.Entry转为List，然后使用Collections.sort
        return null;
    }

    /**
     * 按词频排序显示
     * @param wordMap 词频映射表
     */
    public static void displaySortedByCount(Map<String, Integer> wordMap) {
        // TODO: 按出现次数从高到低显示所有单词及其次数
        System.out.println("=== 词频统计结果（按词频排序）===");
        // 实现排序和显示逻辑
        System.out.println("================================");
    }

    public static void main(String[] args) {
        String text = "Hello world, hello Java, Java is great, World of programming";

        System.out.println("原始文本: " + text);
        System.out.println();

        Map<String, Integer> result = countWords(text);
        displaySortedByCount(result);

        System.out.println("\n出现最多的3个单词:");
        List<Map.Entry<String, Integer>> top3 = topNWords(result, 3);
        if (top3 != null) {
            for (Map.Entry<String, Integer> entry : top3) {
                System.out.println(entry.getKey() + ": " + entry.getValue() + "次");
            }
        }
    }
}
```

**考核要点：**
- HashMap的基本使用
- 字符串处理（大小写转换、去除标点、分割）
- Map的遍历
- List排序
- 集合框架的综合应用

---

## 五、综合应用

### 题目10：图书管理系统

**题目描述：**
结合面向对象和集合框架，实现一个简单的图书管理系统。

**代码框架：**
```java
import java.util.*;
import java.time.*;

/**
 * 书籍类
 */
class Book {
    private String isbn;       // ISBN号
    private String title;      // 书名
    private String author;     // 作者
    private double price;      // 价格
    private int quantity;      // 库存数量

    public Book(String isbn, String title, String author, double price, int quantity) {
        // TODO: 初始化所有属性
    }

    // Getter方法
    public String getIsbn() { return isbn; }
    public String getTitle() { return title; }
    public String getAuthor() { return author; }
    public double getPrice() { return price; }
    public int getQuantity() { return quantity; }

    /**
     * 判断是否有库存
     */
    public boolean isAvailable() {
        return quantity > 0;
    }

    /**
     * 增加库存
     */
    public void addQuantity(int amount) {
        // TODO: 增加库存数量
    }

    /**
     * 减少库存
     */
    public boolean decreaseQuantity(int amount) {
        // TODO: 检查库存是否充足，减少库存
        return false;
    }

    @Override
    public String toString() {
        return String.format("ISBN:%s, 书名:%s, 作者:%s, 价格:%.2f, 库存:%d",
                           isbn, title, author, price, quantity);
    }

    @Override
    public boolean equals(Object obj) {
        // TODO: 重写equals方法，ISBN相同即为同一本书
        return false;
    }
}

/**
 * 借阅记录类
 */
class BorrowRecord {
    private String bookIsbn;
    private String bookTitle;
    private String borrowerName;
    private LocalDate borrowDate;
    private LocalDate returnDate;

    public BorrowRecord(String bookIsbn, String bookTitle, String borrowerName) {
        this.bookIsbn = bookIsbn;
        this.bookTitle = bookTitle;
        this.borrowerName = borrowerName;
        this.borrowDate = LocalDate.now();
        this.returnDate = null;
    }

    // Getter方法
    public String getBookIsbn() { return bookIsbn; }
    public String getBorrowerName() { return borrowerName; }
    public LocalDate getBorrowDate() { return borrowDate; }

    /**
     * 设置归还日期
     */
    public void returnBook() {
        this.returnDate = LocalDate.now();
    }

    /**
     * 判断是否已归还
     */
    public boolean isReturned() {
        return returnDate != null;
    }

    @Override
    public String toString() {
        String status = isReturned() ? "已归还" : "借阅中";
        return String.format("书名:%s, 借阅人:%s, 借阅日期:%s, 归还日期:%s, 状态:%s",
                           bookTitle, borrowerName, borrowDate,
                           returnDate != null ? returnDate.toString() : "未归还", status);
    }
}

/**
 * 图书管理类
 */
class LibraryManager {
    private Map<String, Book> books;       // 图书集合，key为ISBN
    private List<BorrowRecord> records;    // 借阅记录

    public LibraryManager() {
        books = new HashMap<>();
        records = new ArrayList<>();
    }

    /**
     * 添加图书
     */
    public boolean addBook(String isbn, String title, String author, double price, int quantity) {
        // TODO: 如果图书已存在，增加库存；否则创建新图书
        return false;
    }

    /**
     * 借书
     */
    public boolean borrowBook(String isbn, String borrowerName) {
        // TODO: 实现借书逻辑
        // 1. 检查图书是否存在
        // 2. 检查库存是否充足
        // 3. 减少库存
        // 4. 创建借阅记录
        return false;
    }

    /**
     * 还书
     */
    public boolean returnBook(String isbn, String borrowerName) {
        // TODO: 实现还书逻辑
        // 1. 查找未归还的借阅记录
        // 2. 增加图书库存
        // 3. 更新借阅记录的归还状态
        return false;
    }

    /**
     * 查找图书（按书名模糊匹配）
     */
    public List<Book> searchBooks(String keyword) {
        // TODO: 返回书名包含关键词的所有图书
        return null;
    }

    /**
     * 显示所有图书（按书名排序）
     */
    public void displayAllBooks() {
        // TODO: 将所有图书转为List，按书名排序后显示
        System.out.println("=== 图书库存 ===");
        // 实现显示逻辑
        System.out.println("===============");
    }

    /**
     * 显示借阅记录
     */
    public void displayBorrowRecords() {
        System.out.println("=== 借阅记录 ===");
        for (BorrowRecord record : records) {
            System.out.println(record);
        }
        System.out.println("===============");
    }

    /**
     * 获取系统统计信息
     */
    public void displayStatistics() {
        // TODO: 显示统计信息
        // - 图书种类数
        // - 总库存数量
        // - 借阅记录数
        // - 未归还记录数
        System.out.println("=== 系统统计 ===");
        // 实现统计逻辑
        System.out.println("===============");
    }
}

/**
 * 图书管理系统测试类
 */
public class LibrarySystem {
    public static void main(String[] args) {
        LibraryManager library = new LibraryManager();

        System.out.println("===== 图书管理系统测试 =====\n");

        // TODO: 添加测试图书数据
        // - Java编程思想 (978-7-111), 3本
        // - 设计模式 (978-7-302), 2本
        // - 算法导论 (978-7-115), 1本

        // TODO: 显示所有图书

        // TODO: 测试借书功能
        // - 张三借阅"Java编程思想"
        // - 李四借阅"算法导论"
        // - 王五尝试借阅"算法导论"（库存不足）

        // TODO: 显示借阅记录

        // TODO: 测试还书功能
        // - 李四归还"算法导论"
        // - 王五再次尝试借阅"算法导论"（应该成功）

        // TODO: 测试图书搜索
        // - 搜索"Java"关键字

        // TODO: 显示最终统计信息
    }
}
```

**考点：**
- 类的设计和对象关系
- HashMap和ArrayList的综合使用
- 业务逻辑的实现
- 对象的equals方法重写
- 日期处理（LocalDate）
- 异常情况的处理
- 系统设计的完整性

---

### 答案

所有题目都提供了完整的代码框架和TODO注释，学生需要：
1. 理解题目要求和业务逻辑
2. 补全TODO部分的代码
3. 确保代码能够正确编译和运行
4. 处理边界情况和异常情况

示例答案的代码，在路径[java](../../../code/backend/java)下面
需要按如下操作，将其设置为源码目录（右键点击目录），即可在Idea编辑器里面运行：
![java例题.png](../%E6%88%AA%E5%9B%BE/java%E4%BE%8B%E9%A2%98.png)

一阶段基础理论学习的Java基础要求：基础语法、流程控制、数据结构、面向对象和集合框架。