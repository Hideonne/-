public class ArrayUtils {
    /**
     * 找出数组中的最大值
     * @param arr 整数数组
     * @return 最大值
     */
    public static int findMax(int[] arr) {
        if (arr == null || arr.length == 0) {
            return Integer.MIN_VALUE;
        }

        int max = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > max) {
                max = arr[i];
            }
        }
        return max;
    }

    /**
     * 计算数组元素总和
     * @param arr 整数数组
     * @return 总和
     */
    public static int calculateSum(int[] arr) {
        if (arr == null || arr.length == 0) {
            return 0;
        }

        int sum = 0;
        for (int num : arr) {
            sum += num;
        }
        return sum;
    }

    /**
     * 统计某个数字在数组中出现的次数
     * @param arr 整数数组
     * @param target 目标数字
     * @return 出现次数
     */
    public static int countOccurrences(int[] arr, int target) {
        if (arr == null || arr.length == 0) {
            return 0;
        }

        int count = 0;
        for (int num : arr) {
            if (num == target) {
                count++;
            }
        }
        return count;
    }

    /**
     * 反转数组
     * @param arr 待反转的数组
     */
    public static void reverseArray(int[] arr) {
        if (arr == null || arr.length == 0) {
            return;
        }

        int left = 0;
        int right = arr.length - 1;

        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }

    public static void main(String[] args) {
        int[] testArray = {5, 2, 8, 2, 9, 1, 5};

        System.out.println("=== 数组工具类测试 ===");
        System.out.println("数组: " + java.util.Arrays.toString(testArray));
        System.out.println("最大值: " + findMax(testArray));
        System.out.println("总和: " + calculateSum(testArray));
        System.out.println("数字2出现的次数: " + countOccurrences(testArray, 2));
        System.out.println("数字5出现的次数: " + countOccurrences(testArray, 5));

        int[] arrToReverse = {1, 2, 3, 4, 5};
        System.out.println("\n反转前: " + java.util.Arrays.toString(arrToReverse));
        reverseArray(arrToReverse);
        System.out.println("反转后: " + java.util.Arrays.toString(arrToReverse));
    }
}
