/*
 * Topic: Java 8 - Collection and Map Enhancements
 * Core idea: Java 8 added default methods to the existing collection
 * interfaces so everyday tasks no longer need hand-written loops:
 * Iterable.forEach, Collection.removeIf, List.replaceAll, List.sort, and on
 * Map: getOrDefault, putIfAbsent, computeIfAbsent, computeIfPresent, merge,
 * replaceAll and forEach. They make counting and grouping one-liners.
 */

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Java8CollectionMapEnhancements {

    public static void main(String[] args) {

        // ---------- Collections ----------
        List<String> names = new ArrayList<>(Arrays.asList("ravi", "asha", "meena", "john", "al"));

        // forEach(Consumer) | Iterable
        names.forEach(n -> System.out.print(n + " "));
        System.out.println();

        // removeIf(Predicate) | Collection | safe removal - no ConcurrentModificationException
        names.removeIf(n -> n.length() < 3);
        System.out.println(names);

        // replaceAll(UnaryOperator) | List | transform in place
        names.replaceAll(n -> Character.toUpperCase(n.charAt(0)) + n.substring(1));
        System.out.println(names);

        // sort(Comparator) | List | no need for Collections.sort
        names.sort(Comparator.naturalOrder());
        System.out.println(names);
        names.sort(Comparator.comparing(String::length).thenComparing(Comparator.reverseOrder()));
        System.out.println(names);

        // ---------- Map ----------
        Map<String, Integer> stock = new HashMap<>();
        stock.put("apple", 50);
        stock.put("banana", 20);

        // getOrDefault(key, default)
        System.out.println(stock.getOrDefault("mango", 0));

        // putIfAbsent(key, value) - only adds when the key is missing
        stock.putIfAbsent("apple", 999);
        stock.putIfAbsent("mango", 35);
        System.out.println(stock);

        // merge(key, value, remapping) - THE counting one-liner
        String[] words = "the cat and the hat and the bat".split(" ");
        Map<String, Integer> freq = new TreeMap<>();
        for (String w : words) freq.merge(w, 1, Integer::sum);
        System.out.println(freq);

        // compare with the pre-Java 8 way
        Map<String, Integer> oldWay = new TreeMap<>();
        for (String w : words) {
            if (oldWay.containsKey(w)) oldWay.put(w, oldWay.get(w) + 1);
            else oldWay.put(w, 1);
        }
        System.out.println(oldWay.equals(freq));

        // computeIfAbsent(key, mappingFn) - THE grouping one-liner (creates the list on first use)
        String[] languages = {"java", "go", "rust", "c", "python", "ruby", "kotlin"};
        Map<Integer, List<String>> byLength = new TreeMap<>();
        for (String w : languages) byLength.computeIfAbsent(w.length(), k -> new ArrayList<>()).add(w);
        System.out.println(byLength);

        // computeIfPresent(key, remapping) - update only existing keys; returning null removes the key
        stock.computeIfPresent("banana", (k, v) -> v - 20 == 0 ? null : v - 20);
        stock.computeIfPresent("kiwi", (k, v) -> v + 1);   // no-op: key absent
        System.out.println(stock);

        // compute(key, remapping) - always runs, v is null when the key is absent
        stock.compute("apple", (k, v) -> v == null ? 1 : v + 10);
        System.out.println(stock.get("apple"));

        // replaceAll(BiFunction) - transform every value
        stock.replaceAll((k, v) -> v * 2);
        System.out.println(stock);

        // forEach(BiConsumer) - iterate key and value together
        stock.forEach((fruit, qty) -> System.out.println(fruit + " -> " + qty));

        // Map.Entry comparators - sort entries by value
        freq.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .limit(2)
                .forEach(e -> System.out.println("Top: " + e.getKey() + "=" + e.getValue()));
    }
}
