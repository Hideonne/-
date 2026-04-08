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
        this.name = name;
        this.employeeId = employeeId;
        this.baseSalary = baseSalary;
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
        // 全职员工月薪 = 基本工资
        return baseSalary;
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
        this.hourlyRate = hourlyRate;
        this.hours = hours;
    }

    @Override
    public double calculateSalary() {
        // 兼职员工月薪 = 工作时数 × 时薪
        return hours * hourlyRate;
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
        this.salesAmount = salesAmount;
        this.commissionRate = commissionRate;
    }

    @Override
    public double calculateSalary() {
        // 销售员工月薪 = 基本工资 + 销售额 × 提成比例
        return baseSalary + salesAmount * commissionRate;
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
        double total = 0;
        for (Employee emp : employees) {
            total += emp.calculateSalary();
        }
        return total;
    }
}

/**
 * 测试类
 */
public class EmployeeSystem {
    public static void main(String[] args) {
        System.out.println("===== 员工管理系统测试 =====\n");

        EmployeeManager manager = new EmployeeManager();

        // 创建不同类型的员工对象
        Employee fullTimeEmp = new FullTimeEmployee("张三", "E001", 8000.0);
        Employee partTimeEmp = new PartTimeEmployee("李四", "E002", 50.0, 80.0);
        Employee salesEmp = new SalesEmployee("王五", "E003", 5000.0, 80000.0, 0.05);

        // 将员工添加到管理器
        manager.addEmployee(fullTimeEmp);
        manager.addEmployee(partTimeEmp);
        manager.addEmployee(salesEmp);

        // 显示所有员工信息
        manager.displayAllEmployees();

        // 计算并显示总工资支出
        double totalSalary = manager.calculateTotalSalary();
        System.out.printf("总工资支出: %.2f 元%n", totalSalary);
    }
}
