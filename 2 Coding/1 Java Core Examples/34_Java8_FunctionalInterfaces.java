/*
 * Topic: Java 8 - Functional Interfaces
 * Core idea: a functional interface has exactly ONE abstract method, which
 * makes it a valid target for a lambda or method reference. Java 8 shipped
 * ~40 ready-made ones in java.util.function, and they also carry default
 * methods (andThen, compose, and, or, negate) that let you COMBINE small
 * functions into bigger ones.
 */

import java.util.function.BiConsumer;
import java.util.function.BiFunction;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.IntPredicate;
import java.util.function.Predicate;
import java.util.function.Supplier;
import java.util.function.ToIntFunction;
import java.util.function.UnaryOperator;

public class Java8FunctionalInterfaces {

    // Custom functional interface - @FunctionalInterface makes the compiler
    // reject a second abstract method (default/static methods are still allowed)
    @FunctionalInterface
    interface DiscountRule {
        double apply(double price);

        default DiscountRule then(DiscountRule next) {
            return price -> next.apply(apply(price));
        }
    }

    public static void main(String[] args) {

        // Predicate<T> | test(T) -> boolean | combine: and(), or(), negate()
        Predicate<Integer> isEven = n -> n % 2 == 0;
        Predicate<Integer> isPositive = n -> n > 0;
        System.out.println(isEven.and(isPositive).test(4));     // true
        System.out.println(isEven.negate().test(4));            // false
        System.out.println(isEven.or(isPositive).test(-3));     // false
        System.out.println(Predicate.isEqual("java").test("java"));

        // Function<T, R> | apply(T) -> R | combine: andThen(), compose()
        Function<Integer, Integer> doubleIt = x -> x * 2;
        Function<Integer, Integer> addTen = x -> x + 10;
        System.out.println(doubleIt.andThen(addTen).apply(5));  // (5*2)+10 = 20
        System.out.println(doubleIt.compose(addTen).apply(5));  // (5+10)*2 = 30
        System.out.println(Function.<String>identity().apply("same"));

        // Consumer<T> | accept(T) -> void | combine: andThen()
        Consumer<String> log = s -> System.out.print("[LOG] " + s);
        Consumer<String> newline = s -> System.out.println(" (" + s.length() + " chars)");
        log.andThen(newline).accept("Order placed");

        // Supplier<T> | get() -> T | no input - used for lazy values / factories
        Supplier<Double> random = Math::random;
        Supplier<StringBuilder> builderFactory = StringBuilder::new;
        System.out.println(random.get() < 1.0);
        System.out.println(builderFactory.get().append("built lazily"));

        // UnaryOperator<T> - a Function whose input and output types are the same
        UnaryOperator<String> shout = s -> s.toUpperCase() + "!";
        System.out.println(shout.apply("hello"));

        // BiFunction<T, U, R> / BinaryOperator<T> / BiConsumer<T, U> - two inputs
        BiFunction<String, Integer, String> repeat = (s, n) -> s.repeat(n);
        BinaryOperator<Integer> max = BinaryOperator.maxBy(Integer::compare);
        BiConsumer<String, Integer> printPair = (k, v) -> System.out.println(k + " = " + v);
        System.out.println(repeat.apply("ab", 3) + " " + max.apply(7, 3));
        printPair.accept("age", 28);

        // Primitive specialisations avoid boxing int <-> Integer
        IntPredicate isOdd = n -> n % 2 != 0;
        ToIntFunction<String> length = String::length;
        System.out.println(isOdd.test(7) + " " + length.applyAsInt("Java 8"));

        // Custom functional interface with a default combinator method
        DiscountRule festive = p -> p * 0.9;     // 10% off
        DiscountRule coupon = p -> p - 100;      // flat 100 off
        System.out.println(festive.then(coupon).apply(1000));   // 800.0

        // Passing behaviour as a parameter
        System.out.println(applyTwice(x -> x * 3, 2));
    }

    static int applyTwice(Function<Integer, Integer> fn, int value) {
        return fn.apply(fn.apply(value));
    }
}
