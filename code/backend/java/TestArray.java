import java.util.Arrays;

public class TestArray {


    private static void test1(){
        int[] arr = {5, 3, 8, 1, 4};
        int count = 0;
        for (int i = 0; i < arr.length - 1; i++) {
            if (arr[i] < arr[i + 1]) {
                count++;
            }
        }
        System.out.println(count);
    }

    private static void test2(){
        int num = 12345;
        int reversed = 0;
        while (num > 0) {
            int digit = num % 10;
            reversed = reversed * 10 + digit;
            num /= 10;
        }
        System.out.println(reversed);
    }

    private static void test3(){
        int[] numbers = {2, 4, 6, 8, 10};
        boolean found = false;
        int index = 0;
        while (!found && index < numbers.length) {
            if (numbers[index] % 3 == 0) {
                found = true;
            }
            index++;
        }
        System.out.println(index);
    }

    private static void test4(){
        int[] numbers = {2, 4, 6, 8, 10};
        boolean found = false;
        int index = 0;
        while (!found && index < numbers.length) {
            if (numbers[index] % 3 == 0) {
                found = true;
            }
            index++;
        }
        System.out.println(index);
    }

    private static void test6(){
        int[] arr = {1, 2, 3, 4, 5};
        int left = 0, right = 4;
        int swaps = 0;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            swaps++;
            left++;
            right--;
        }
        System.out.println(Arrays.toString(arr));
        System.out.println(swaps + arr[left]);
    }

    private static void test7(){
        int[] arr = {6, 7, 2, 3, 5};
        int count = 0;
        for (int i = 0; i < arr.length - 1; i++) {
            if (arr[i] < arr[i + 1]) {
                count++;
            }
        }
        System.out.println(count);
    }



    public static void main(String[] args) {
        test4();
    }
}


