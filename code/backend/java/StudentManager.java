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
        this.id = id;
        this.name = name;
        this.age = age;
        this.score = score;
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
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
    }

    @Override
    public String toString() {
        return String.format("学号:%s, 姓名:%s, 年龄:%d, 成绩:%.1f, 等级:%s",
                           id, name, age, score, getGrade());
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Student student = (Student) obj;
        return Objects.equals(id, student.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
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
        for (Student s : students) {
            if (s.getId().equals(student.getId())) {
                System.out.println("学号 " + student.getId() + " 已存在，添加失败！");
                return false;
            }
        }
        students.add(student);
        System.out.println("学生 " + student.getName() + " 添加成功！");
        return true;
    }

    /**
     * 根据学号删除学生
     */
    public boolean removeStudent(String id) {
        Iterator<Student> iterator = students.iterator();
        while (iterator.hasNext()) {
            Student student = iterator.next();
            if (student.getId().equals(id)) {
                iterator.remove();
                System.out.println("学号 " + id + " 的学生删除成功！");
                return true;
            }
        }
        System.out.println("学号 " + id + " 不存在，删除失败！");
        return false;
    }

    /**
     * 根据学号查找学生
     */
    public Student findStudent(String id) {
        for (Student student : students) {
            if (student.getId().equals(id)) {
                return student;
            }
        }
        return null;
    }

    /**
     * 查找成绩在指定区间的学生
     */
    public List<Student> findByScoreRange(double min, double max) {
        List<Student> result = new ArrayList<>();
        for (Student student : students) {
            if (student.getScore() >= min && student.getScore() <= max) {
                result.add(student);
            }
        }
        return result;
    }

    /**
     * 按学号排序
     */
    public void sortById() {
        students.sort(Comparator.comparing(Student::getId));
        System.out.println("已按学号升序排序！");
    }

    /**
     * 按成绩排序（降序）
     */
    public void sortByScore() {
        students.sort((s1, s2) -> Double.compare(s2.getScore(), s1.getScore()));
        System.out.println("已按成绩降序排序！");
    }

    /**
     * 显示所有学生信息
     */
    public void displayAll() {
        System.out.println("=== 学生列表 ===");
        if (students.isEmpty()) {
            System.out.println("暂无学生数据！");
        } else {
            for (Student student : students) {
                System.out.println(student);
            }
        }
        System.out.println("===============");
    }

    public static void main(String[] args) {
        System.out.println("===== 学生信息管理系统测试 =====\n");

        StudentManager manager = new StudentManager();

        // 1. 添加多个学生（包括重复学号的情况）
        System.out.println("=== 添加学生 ===");
        manager.addStudent(new Student("S001", "张三", 18, 85.5));
        manager.addStudent(new Student("S002", "李四", 19, 92.0));
        manager.addStudent(new Student("S003", "王五", 20, 78.5));
        manager.addStudent(new Student("S004", "赵六", 18, 65.0));
        manager.addStudent(new Student("S005", "钱七", 19, 88.0));
        manager.addStudent(new Student("S001", "孙八", 20, 95.0)); // 重复学号
        System.out.println();

        // 2. 查找学生
        System.out.println("=== 查找学生 ===");
        Student student = manager.findStudent("S002");
        if (student != null) {
            System.out.println("找到学生: " + student);
        } else {
            System.out.println("学生不存在！");
        }
        System.out.println();

        // 3. 按成绩区间查找
        System.out.println("=== 成绩区间查找(80-95) ===");
        List<Student> rangeStudents = manager.findByScoreRange(80.0, 95.0);
        for (Student s : rangeStudents) {
            System.out.println(s);
        }
        System.out.println();

        // 4. 删除学生
        System.out.println("=== 删除学生 ===");
        manager.removeStudent("S004");
        System.out.println();

        // 5. 排序操作
        System.out.println("=== 排序操作 ===");
        manager.sortById();
        manager.displayAll();
        System.out.println();
        manager.sortByScore();
        manager.displayAll();
    }
}
