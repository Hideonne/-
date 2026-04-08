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

        // 1. 转换为小写
        text = text.toLowerCase();

        // 2. 去除标点符号（保留字母、数字和空格）
        text = text.replaceAll("[^a-z0-9\\s]", " ");

        // 3. 按空格分词
        String[] words = text.split("\\s+");

        // 4. 统计每个单词出现的次数
        for (String word : words) {
            if (!word.isEmpty()) {
                wordMap.put(word, wordMap.getOrDefault(word, 0) + 1);
            }
        }

        return wordMap;
    }

    /**
     * 找出出现次数最多的前N个单词
     * @param wordMap 词频映射表
     * @param n 返回前N个
     * @return 按词频降序排列的Entry列表
     */
    public static List<Map.Entry<String, Integer>> topNWords(Map<String, Integer> wordMap, int n) {
        List<Map.Entry<String, Integer>> entryList = new ArrayList<>(wordMap.entrySet());

        // 按词频降序排序
        Collections.sort(entryList, (e1, e2) -> e2.getValue().compareTo(e1.getValue()));

        // 返回前N个
        if (entryList.size() <= n) {
            return entryList;
        }
        return entryList.subList(0, n);
    }

    /**
     * 按词频排序显示
     * @param wordMap 词频映射表
     */
    public static void displaySortedByCount(Map<String, Integer> wordMap) {
        System.out.println("=== 词频统计结果（按词频排序）===");
        List<Map.Entry<String, Integer>> sortedList = topNWords(wordMap, wordMap.size());
        for (Map.Entry<String, Integer> entry : sortedList) {
            System.out.println(entry.getKey() + ": " + entry.getValue() + "次");
        }
        System.out.println("================================");
    }

    public static void main(String[] args) {
        String text = "Hello world, hello Java, Java is great, World of programming";

        System.out.println("===== 词频统计系统测试 =====\n");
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
