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
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.price = price;
        this.quantity = quantity;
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
        this.quantity += amount;
    }

    /**
     * 减少库存
     */
    public boolean decreaseQuantity(int amount) {
        if (quantity >= amount) {
            quantity -= amount;
            return true;
        }
        return false;
    }

    @Override
    public String toString() {
        return String.format("ISBN:%s, 书名:%s, 作者:%s, 价格:%.2f, 库存:%d",
                           isbn, title, author, price, quantity);
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Book book = (Book) obj;
        return Objects.equals(isbn, book.isbn);
    }

    @Override
    public int hashCode() {
        return Objects.hash(isbn);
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
        if (books.containsKey(isbn)) {
            // 图书已存在，增加库存
            books.get(isbn).addQuantity(quantity);
            System.out.println("图书《" + title + "》已存在，库存增加 " + quantity + " 本！");
            return true;
        } else {
            // 创建新图书
            Book book = new Book(isbn, title, author, price, quantity);
            books.put(isbn, book);
            System.out.println("图书《" + title + "》添加成功！");
            return true;
        }
    }

    /**
     * 借书
     */
    public boolean borrowBook(String isbn, String borrowerName) {
        Book book = books.get(isbn);

        // 1. 检查图书是否存在
        if (book == null) {
            System.out.println("图书不存在！借阅失败！");
            return false;
        }

        // 2. 检查库存是否充足
        if (!book.isAvailable()) {
            System.out.println("图书《" + book.getTitle() + "》库存不足！借阅失败！");
            return false;
        }

        // 3. 减少库存
        book.decreaseQuantity(1);

        // 4. 创建借阅记录
        BorrowRecord record = new BorrowRecord(isbn, book.getTitle(), borrowerName);
        records.add(record);
        System.out.println(borrowerName + " 成功借阅《" + book.getTitle() + "》！");
        return true;
    }

    /**
     * 还书
     */
    public boolean returnBook(String isbn, String borrowerName) {
        // 1. 查找未归还的借阅记录
        BorrowRecord targetRecord = null;
        for (BorrowRecord record : records) {
            if (!record.isReturned() &&
                record.getBookIsbn().equals(isbn) &&
                record.getBorrowerName().equals(borrowerName)) {
                targetRecord = record;
                break;
            }
        }

        if (targetRecord == null) {
            System.out.println("未找到对应的借阅记录！还书失败！");
            return false;
        }

        // 2. 增加图书库存
        books.get(isbn).addQuantity(1);

        // 3. 更新借阅记录的归还状态
        targetRecord.returnBook();
        System.out.println(borrowerName + " 成功归还图书！");
        return true;
    }

    /**
     * 查找图书（按书名模糊匹配）
     */
    public List<Book> searchBooks(String keyword) {
        List<Book> result = new ArrayList<>();
        for (Book book : books.values()) {
            if (book.getTitle().contains(keyword)) {
                result.add(book);
            }
        }
        return result;
    }

    /**
     * 显示所有图书（按书名排序）
     */
    public void displayAllBooks() {
        System.out.println("=== 图书库存 ===");
        if (books.isEmpty()) {
            System.out.println("暂无图书数据！");
        } else {
            List<Book> bookList = new ArrayList<>(books.values());
            bookList.sort(Comparator.comparing(Book::getTitle));
            for (Book book : bookList) {
                System.out.println(book);
            }
        }
        System.out.println("===============");
    }

    /**
     * 显示借阅记录
     */
    public void displayBorrowRecords() {
        System.out.println("=== 借阅记录 ===");
        if (records.isEmpty()) {
            System.out.println("暂无借阅记录！");
        } else {
            for (BorrowRecord record : records) {
                System.out.println(record);
            }
        }
        System.out.println("===============");
    }

    /**
     * 获取系统统计信息
     */
    public void displayStatistics() {
        System.out.println("=== 系统统计 ===");
        System.out.println("图书种类数: " + books.size());

        int totalQuantity = 0;
        for (Book book : books.values()) {
            totalQuantity += book.getQuantity();
        }
        System.out.println("总库存数量: " + totalQuantity);

        System.out.println("借阅记录数: " + records.size());

        int unreturnedCount = 0;
        for (BorrowRecord record : records) {
            if (!record.isReturned()) {
                unreturnedCount++;
            }
        }
        System.out.println("未归还记录数: " + unreturnedCount);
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

        // 添加测试图书数据
        System.out.println("=== 添加图书 ===");
        library.addBook("978-7-111", "Java编程思想", "Bruce Eckel", 108.0, 3);
        library.addBook("978-7-302", "设计模式", "GoF", 89.0, 2);
        library.addBook("978-7-115", "算法导论", "CLRS", 128.0, 1);
        System.out.println();

        // 显示所有图书
        library.displayAllBooks();
        System.out.println();

        // 测试借书功能
        System.out.println("=== 借书测试 ===");
        library.borrowBook("978-7-111", "张三");   // 张三借阅"Java编程思想"
        library.borrowBook("978-7-115", "李四");   // 李四借阅"算法导论"
        library.borrowBook("978-7-115", "王五");   // 王五尝试借阅"算法导论"（库存不足）
        System.out.println();

        // 显示借阅记录
        library.displayBorrowRecords();
        System.out.println();

        // 显示图书库存
        library.displayAllBooks();
        System.out.println();

        // 测试还书功能
        System.out.println("=== 还书测试 ===");
        library.returnBook("978-7-115", "李四");   // 李四归还"算法导论"
        library.borrowBook("978-7-115", "王五");   // 王五再次尝试借阅"算法导论"（应该成功）
        System.out.println();

        // 显示借阅记录
        library.displayBorrowRecords();
        System.out.println();

        // 测试图书搜索
        System.out.println("=== 图书搜索测试 ===");
        List<Book> searchResult = library.searchBooks("Java");
        System.out.println("搜索\"Java\"关键字:");
        for (Book book : searchResult) {
            System.out.println(book);
        }
        System.out.println();

        // 显示最终统计信息
        library.displayStatistics();
    }
}
