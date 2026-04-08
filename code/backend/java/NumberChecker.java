public class NumberChecker {
    /**
     * 判断一个数是否为质数
     * @param num 待判断的数字
     * @return 如果是质数返回true，否则返回false
     */
    public static boolean isPrime(int num) {
        if (num <= 1) {
            return false;
        }
        if (num == 2) {
            return true;
        }
        if (num % 2 == 0) {
            return false;
        }
        for (int i = 3; i * i <= num; i += 2) {
            if (num % i == 0) {
                return false;
            }
        }
        return true;
    }

    /**
     * 判断一个数是否为回文数
     * @param num 待判断的数字
     * @return 如果是回文数返回true，否则返回false
     */
    public static boolean isPalindrome(int num) {
        if (num < 0) {
            return false;
        }
        int original = num;
        int reversed = 0;

        while (num > 0) {
            reversed = reversed * 10 + num % 10;
            num /= 10;
        }

        return original == reversed;
    }

    /**
     * 判断一个数是否为完全数
     * 完全数等于所有真因子之和，如6=1+2+3
     * @param num 待判断的数字
     * @return 如果是完全数返回true，否则返回false
     */
    public static boolean isPerfect(int num) {
        if (num <= 1) {
            return false;
        }

        int sum = 0;
        for (int i = 1; i <= num / 2; i++) {
            if (num % i == 0) {
                sum += i;
            }
        }

        return sum == num;
    }

    public static void main(String[] args) {
        // 测试代码
        System.out.println("=== 数字特征判断测试 ===");
        System.out.println("17是质数: " + isPrime(17));        // true
        System.out.println("121是回文数: " + isPalindrome(121)); // true
        System.out.println("6是完全数: " + isPerfect(6));       // true
        System.out.println("28是完全数: " + isPerfect(28));     // true

        // 额外测试
        System.out.println("\n=== 额外测试 ===");
        System.out.println("2是质数: " + isPrime(2));          // true
        System.out.println("4是质数: " + isPrime(4));          // false
        System.out.println("123是回文数: " + isPalindrome(123)); // false
        System.out.println("496是完全数: " + isPerfect(496));   // true
    }
}
