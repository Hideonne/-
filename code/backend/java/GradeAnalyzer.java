public class GradeAnalyzer {
    /**
     * 分析学生成绩
     * @param grades 二维数组，grades[i][j]表示第i个学生的第j门课成绩
     */
    public static void analyzeGrades(int[][] grades) {
        int studentCount = grades.length;
        int courseCount = grades[0].length;

        // 1. 计算每个学生的平均分
        System.out.println("=== 每个学生的平均分 ===");
        for (int i = 0; i < studentCount; i++) {
            int sum = 0;
            for (int j = 0; j < courseCount; j++) {
                sum += grades[i][j];
            }
            double average = (double) sum / courseCount;
            System.out.println("学生" + (i + 1) + " 平均分: " + String.format("%.2f", average));
        }

        // 2. 计算每门课程的平均分
        System.out.println("\n=== 每门课程的平均分 ===");
        for (int j = 0; j < courseCount; j++) {
            int sum = 0;
            for (int i = 0; i < studentCount; i++) {
                sum += grades[i][j];
            }
            double average = (double) sum / studentCount;
            System.out.println("课程" + (j + 1) + " 平均分: " + String.format("%.2f", average));
        }

        // 3. 找出总分最高的学生
        System.out.println("\n=== 总分最高的学生 ===");
        int maxTotalSum = Integer.MIN_VALUE;
        int topStudentIndex = 0;

        for (int i = 0; i < studentCount; i++) {
            int sum = 0;
            for (int j = 0; j < courseCount; j++) {
                sum += grades[i][j];
            }
            if (sum > maxTotalSum) {
                maxTotalSum = sum;
                topStudentIndex = i;
            }
        }
        System.out.println("学生" + (topStudentIndex + 1) + " 总分最高: " + maxTotalSum);

        // 4. 找出每门课程的最高分
        System.out.println("\n=== 每门课程的最高分 ===");
        for (int j = 0; j < courseCount; j++) {
            int maxScore = grades[0][j];
            for (int i = 1; i < studentCount; i++) {
                if (grades[i][j] > maxScore) {
                    maxScore = grades[i][j];
                }
            }
            System.out.println("课程" + (j + 1) + " 最高分: " + maxScore);
        }
    }

    public static void main(String[] args) {
        int[][] studentGrades = {
            {80, 75, 90},
            {85, 90, 88},
            {78, 82, 85},
            {92, 88, 94},
            {76, 85, 80}
        };

        System.out.println("===== 学生成绩分析系统 =====\n");
        analyzeGrades(studentGrades);
    }
}
