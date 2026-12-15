/*
 * Topic: Java 8 - Primitive Streams and Parallel Streams
 * Core idea: Stream<Integer> boxes every value into an Integer object.
 * IntStream / LongStream / DoubleStream work on raw primitives - faster, and
 * they add math helpers (sum, average, range, summaryStatistics). Parallel
 * streams split the work across CPU cores via the ForkJoin pool - useful for
 * big, CPU-heavy, stateless work, harmful for small data or shared state.
 */

import java.util.Arrays;
import java.util.IntSummaryStatistics;
import java.util.List;
import java.util.OptionalDouble;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import java.util.stream.LongStream;

public class Java8PrimitiveAndParallelStreams {

    public static void main(String[] args) {

        // range (end exclusive) / rangeClosed (end inclusive) - replaces counting for-loops
        IntStream.range(0, 5).forEach(i -> System.out.print(i + " "));
        System.out.println();
        System.out.println(IntStream.rangeClosed(1, 100).sum());

        // Math helpers built in
        int[] marks = {72, 95, 88, 61, 79};
        System.out.println(Arrays.stream(marks).max().getAsInt());
        OptionalDouble avg = Arrays.stream(marks).average();
        System.out.println(avg.getAsDouble());

        // summaryStatistics - count, sum, min, max, average in ONE pass
        IntSummaryStatistics stats = Arrays.stream(marks).summaryStatistics();
        System.out.println(stats);

        // Converting between object and primitive streams
        List<String> words = Arrays.asList("java", "is", "fun");
        int totalLength = words.stream().mapToInt(String::length).sum();          // Stream -> IntStream
        List<Integer> squares = IntStream.rangeClosed(1, 5).map(n -> n * n)
                .boxed().collect(Collectors.toList());                            // IntStream -> Stream<Integer>
        System.out.println(totalLength + " " + squares);

        // mapToObj - build objects from ints
        System.out.println(IntStream.rangeClosed(1, 3).mapToObj(i -> "Item-" + i).collect(Collectors.toList()));

        // chars() - a String as an IntStream of character codes
        long vowels = "Stream API in Java".toLowerCase().chars().filter(c -> "aeiou".indexOf(c) >= 0).count();
        System.out.println(vowels);

        // Prime check and factorial with primitive streams
        int n = 29;
        boolean isPrime = n > 1 && IntStream.rangeClosed(2, (int) Math.sqrt(n)).noneMatch(i -> n % i == 0);
        System.out.println(n + " prime? " + isPrime);
        System.out.println(LongStream.rangeClosed(1, 20).reduce(1, (a, b) -> a * b));

        // Parallel streams - same API, work split across cores
        System.out.println("Cores: " + Runtime.getRuntime().availableProcessors());
        long start = System.currentTimeMillis();
        long seqCount = LongStream.rangeClosed(1, 5_000_000).filter(Java8PrimitiveAndParallelStreams::isPrimeNum).count();
        long seqTime = System.currentTimeMillis() - start;

        start = System.currentTimeMillis();
        long parCount = LongStream.rangeClosed(1, 5_000_000).parallel().filter(Java8PrimitiveAndParallelStreams::isPrimeNum).count();
        long parTime = System.currentTimeMillis() - start;
        System.out.println("Primes: " + seqCount + "/" + parCount + " | sequential " + seqTime + "ms, parallel " + parTime + "ms");

        // Order is not guaranteed with forEach on a parallel stream - use forEachOrdered
        IntStream.rangeClosed(1, 8).parallel().forEach(i -> System.out.print(i + " "));
        System.out.println(" <- forEach (any order)");
        IntStream.rangeClosed(1, 8).parallel().forEachOrdered(i -> System.out.print(i + " "));
        System.out.println(" <- forEachOrdered");

        // DANGER: shared mutable state in a parallel stream gives wrong results
        int[] unsafeCounter = {0};
        IntStream.range(0, 100_000).parallel().forEach(i -> unsafeCounter[0]++);   // race condition
        System.out.println("Unsafe counter (should be 100000): " + unsafeCounter[0]);
        System.out.println("Safe count: " + IntStream.range(0, 100_000).parallel().count());
    }

    static boolean isPrimeNum(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }
}
