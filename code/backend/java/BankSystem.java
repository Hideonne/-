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
        this.accountNo = accountNo;
        this.accountName = accountName;
        this.balance = initialBalance;
        this.password = password;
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
        if (amount <= 0) {
            System.out.println("存款金额必须为正数！");
            return false;
        }
        balance += amount;
        System.out.println(accountName + " 存款 " + amount + " 元成功！当前余额: " + balance + " 元");
        return true;
    }

    /**
     * 取款
     * @param amount 取款金额
     * @param password 密码
     * @return 取款是否成功
     */
    public boolean withdraw(double amount, String password) {
        // 验证密码
        if (!this.password.equals(password)) {
            System.out.println("密码错误！取款失败！");
            return false;
        }

        // 检查金额
        if (amount <= 0) {
            System.out.println("取款金额必须为正数！");
            return false;
        }

        // 检查余额
        if (amount > balance) {
            System.out.println("余额不足！当前余额: " + balance + " 元");
            return false;
        }

        balance -= amount;
        System.out.println(accountName + " 取款 " + amount + " 元成功！当前余额: " + balance + " 元");
        return true;
    }

    /**
     * 转账
     * @param target 目标账户
     * @param amount 转账金额
     * @param password 密码
     * @return 转账是否成功
     */
    public boolean transfer(Account target, double amount, String password) {
        // 验证密码
        if (!this.password.equals(password)) {
            System.out.println("密码错误！转账失败！");
            return false;
        }

        // 检查余额
        if (amount > balance) {
            System.out.println("余额不足！转账失败！");
            return false;
        }

        // 扣除转出账户余额
        balance -= amount;
        // 增加目标账户余额
        target.balance += amount;

        System.out.println(accountName + " 向 " + target.accountName + " 转账 " + amount + " 元成功！");
        System.out.println(accountName + " 当前余额: " + balance + " 元");
        System.out.println(target.accountName + " 当前余额: " + target.balance + " 元");
        return true;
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
        System.out.println("===== 银行账户管理系统测试 =====\n");

        // 创建两个账户对象
        Account account1 = new Account("622202020001", "张三", 10000.0, "123456");
        Account account2 = new Account("622202020002", "李四", 5000.0, "654321");

        System.out.println("=== 初始账户信息 ===");
        System.out.println(account1);
        System.out.println(account2);
        System.out.println();

        // 测试存款功能
        System.out.println("=== 测试存款功能 ===");
        account1.deposit(5000.0);
        account2.deposit(2000.0);
        System.out.println();

        // 测试取款功能（包括密码错误和余额不足的情况）
        System.out.println("=== 测试取款功能 ===");
        account1.withdraw(3000.0, "123456");  // 正常取款
        account1.withdraw(30000.0, "123456"); // 余额不足
        account1.withdraw(1000.0, "wrong");   // 密码错误
        System.out.println();

        // 测试转账功能
        System.out.println("=== 测试转账功能 ===");
        account1.transfer(account2, 2000.0, "123456");  // 正常转账
        account2.transfer(account1, 10000.0, "654321"); // 余额不足
        System.out.println();

        // 显示两个账户的最终信息
        System.out.println("=== 最终账户信息 ===");
        System.out.println(account1);
        System.out.println(account2);
    }
}
