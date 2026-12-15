/*
 * Topic: Java 8 - flatMap and reduce
 * Core idea: map() is one-to-one; flatMap() is one-to-MANY - each element
 * becomes a stream and all those streams are flattened into one (a list of
 * lists becomes a single list). reduce() is the general "combine everything
 * into one value" operation that sum(), max() and count() are special cases of.
 */

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Java8StreamFlatMapReduce {

    static class Order {
        final String customer;
        final List<String> items;
        Order(String customer, String... items) {
            this.customer = customer;
            this.items = Arrays.asList(items);
        }
        List<String> getItems() { return items; }
    }

    public static void main(String[] args) {

        // map vs flatMap on nested lists
        List<List<Integer>> nested = Arrays.asList(Arrays.asList(1, 2), Arrays.asList(3, 4), Arrays.asList(5));
        System.out.println(nested.stream().map(List::size).collect(Collectors.toList()));        // [2, 2, 1]
        System.out.println(nested.stream().flatMap(List::stream).collect(Collectors.toList()));  // [1, 2, 3, 4, 5]

        // flatMap on objects - all distinct items across all orders
        List<Order> orders = Arrays.asList(
                new Order("Asha", "pen", "book"),
                new Order("Ravi", "book", "bag"),
                new Order("Meena", "pen", "laptop"));
        System.out.println(orders.stream()
                .flatMap(o -> o.getItems().stream())
                .distinct()
                .sorted()
                .collect(Collectors.toList()));

        // flatMap on strings - sentences -> words -> unique letters
        List<String> sentences = Arrays.asList("hello world", "java streams");
        System.out.println(sentences.stream()
                .flatMap(s -> Arrays.stream(s.split(" ")))
                .collect(Collectors.toList()));
        System.out.println(sentences.stream()
                .flatMap(s -> s.chars().mapToObj(c -> (char) c))
                .filter(Character::isLetter)
                .distinct()
                .count());

        // reduce(identity, accumulator) - identity is the starting value and the result for an empty stream
        List<Integer> nums = Arrays.asList(4, 7, 1, 9, 3);
        int sum = nums.stream().reduce(0, (a, b) -> a + b);
        int product = nums.stream().reduce(1, (a, b) -> a * b);
        System.out.println(sum + " " + product);
        System.out.println(nums.stream().reduce(0, Integer::sum));

        // reduce(accumulator) without identity returns Optional - the stream might be empty
        Optional<Integer> max = nums.stream().reduce(Integer::max);
        System.out.println(max.get());
        Optional<Integer> emptyMax = Stream.<Integer>empty().reduce(Integer::max);
        System.out.println(emptyMax.isPresent());

        // reduce on strings
        System.out.println(Stream.of("J", "a", "v", "a").reduce("", String::concat));
        System.out.println(Stream.of("apple", "kiwi", "watermelon")
                .reduce((a, b) -> a.length() >= b.length() ? a : b).get());

        // reduce(identity, accumulator, combiner) - change type while reducing
        int totalChars = Stream.of("one", "three", "five")
                .reduce(0, (count, word) -> count + word.length(), Integer::sum);
        System.out.println(totalChars);

        // Factorial with reduce
        System.out.println(Stream.iterate(1, n -> n + 1).limit(5).reduce(1, (a, b) -> a * b));

        // Flatten a matrix then sum
        int[][] matrix = {{1, 2, 3}, {4, 5, 6}};
        System.out.println(Arrays.stream(matrix).flatMapToInt(Arrays::stream).sum());
    }
}
