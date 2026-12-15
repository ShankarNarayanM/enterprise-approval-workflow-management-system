/*
 * Topic: Java 8 - Stream API Basics
 * Core idea: a Stream is a pipeline over data, not a data structure. It has
 * three parts: a SOURCE (collection, array, generator), zero or more
 * INTERMEDIATE operations (filter, map, sorted ... - lazy, return a new
 * Stream) and ONE TERMINAL operation (collect, forEach, count ... - triggers
 * the work). Nothing runs until the terminal operation, and a stream can be
 * consumed only once.
 */

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Java8StreamBasics {

    public static void main(String[] args) {

        List<Integer> numbers = Arrays.asList(5, 3, 8, 1, 9, 2, 8, 6);

        // Before Java 8: external iteration
        int sumOfEvenSquares = 0;
        for (int n : numbers) {
            if (n % 2 == 0) sumOfEvenSquares += n * n;
        }
        System.out.println(sumOfEvenSquares);

        // Java 8: declarative pipeline - say WHAT, not HOW
        System.out.println(numbers.stream()
                .filter(n -> n % 2 == 0)
                .mapToInt(n -> n * n)
                .sum());

        // Creating streams
        Stream<String> fromValues = Stream.of("a", "b", "c");
        Stream<String> fromArray = Arrays.stream(new String[]{"x", "y"});
        Stream<Integer> iterated = Stream.iterate(1, n -> n * 2).limit(5);    // 1 2 4 8 16
        Stream<Double> generated = Stream.generate(Math::random).limit(2);
        System.out.println(fromValues.count() + " " + fromArray.count() + " "
                + iterated.collect(Collectors.toList()) + " " + generated.count());

        // filter(Predicate) | keeps matching elements
        System.out.println(numbers.stream().filter(n -> n > 5).collect(Collectors.toList()));

        // map(Function) | transforms each element
        List<String> words = Arrays.asList("java", "stream", "api");
        System.out.println(words.stream().map(String::toUpperCase).collect(Collectors.toList()));
        System.out.println(words.stream().map(String::length).collect(Collectors.toList()));

        // distinct / sorted / limit / skip
        System.out.println(numbers.stream().distinct().sorted().collect(Collectors.toList()));
        System.out.println(numbers.stream().sorted((a, b) -> b - a).limit(3).collect(Collectors.toList()));
        System.out.println(numbers.stream().skip(5).collect(Collectors.toList()));

        // Terminal operations
        numbers.stream().limit(3).forEach(n -> System.out.print(n + " "));
        System.out.println();
        System.out.println(numbers.stream().count());
        System.out.println(numbers.stream().max(Integer::compare).get());
        System.out.println(numbers.stream().min(Integer::compare).get());
        System.out.println(numbers.stream().anyMatch(n -> n > 8));    // short-circuits
        System.out.println(numbers.stream().allMatch(n -> n > 0));
        System.out.println(numbers.stream().noneMatch(n -> n > 100));
        System.out.println(numbers.stream().filter(n -> n > 5).findFirst().get());

        // Laziness - peek shows elements flow one at a time, and only as many as needed
        Stream.of("one", "two", "three", "four")
                .peek(s -> System.out.println("  filter sees: " + s))
                .filter(s -> s.length() > 3)
                .peek(s -> System.out.println("  map sees: " + s))
                .map(String::toUpperCase)
                .findFirst()
                .ifPresent(s -> System.out.println("Result: " + s));

        // A stream can be consumed only ONCE
        Stream<Integer> once = numbers.stream();
        once.count();
        try {
            once.count();
        } catch (IllegalStateException e) {
            System.out.println("Error: " + e.getMessage());
        }

        // Streams never modify the source
        System.out.println(numbers);
    }
}
