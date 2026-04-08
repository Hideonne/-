import java.util.Scanner;

public class NumberClassifier {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int[] numbers = new int[10];
        int oddCount = 0;
        int evenCount = 0;
        int maxOdd = Integer.MIN_VALUE;
        int maxEven = Integer.MIN_VALUE;
        int sum = 0;

        System.out.println("请输入10个整数：");
        for (int i = 0; i < 10; i++) {
            numbers[i] = scanner.nextInt();
            sum += numbers[i];

            if (numbers[i] % 2 == 0) {
                evenCount++;
                if (numbers[i] > maxEven) {
                    maxEven = numbers[i];
                }
                System.out.println(numbers[i] + " 是偶数");
            } else {
                oddCount++;
                if (numbers[i] > maxOdd) {
                    maxOdd = numbers[i];
                }
                System.out.println(numbers[i] + " 是奇数");
            }
        }

        System.out.println("\n=== 统计结果 ===");
        System.out.println("奇数个数: " + oddCount);
        System.out.println("偶数个数: " + evenCount);
        if (maxOdd != Integer.MIN_VALUE) {
            System.out.println("最大奇数: " + maxOdd);
        }
        if (maxEven != Integer.MIN_VALUE) {
            System.out.println("最大偶数: " + maxEven);
        }
        System.out.println("平均值: " + (double) sum / 10);

        scanner.close();
    }
}
