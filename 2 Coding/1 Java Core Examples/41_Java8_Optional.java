/*
 * Topic: Java 8 - Optional
 * Core idea: Optional<T> is a container that either holds a value or is
 * empty. Returning Optional from a method makes "there may be no result"
 * part of the type, so callers are forced to deal with it instead of
 * hitting a NullPointerException. Use it for RETURN types - not for fields
 * or method parameters.
 */

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public class Java8Optional {

    static class User {
        final String name;
        final String email;     // may be null
        User(String name, String email) { this.name = name; this.email = email; }
        Optional<String> getEmail() { return Optional.ofNullable(email); }
    }

    static final Map<Integer, User> DB = new HashMap<>();
    static {
        DB.put(1, new User("Asha", "asha@mail.com"));
        DB.put(2, new User("Ravi", null));
    }

    static Optional<User> findUser(int id) {
        return Optional.ofNullable(DB.get(id));
    }

    public static void main(String[] args) {

        // Creating Optionals
        Optional<String> present = Optional.of("Java");          // value must NOT be null
        Optional<String> empty = Optional.empty();
        Optional<String> maybe = Optional.ofNullable(null);      // null -> empty
        System.out.println(present + " " + empty + " " + maybe);
        try {
            Optional.of(null);
        } catch (NullPointerException e) {
            System.out.println("Optional.of(null) throws NPE");
        }

        // isPresent / ifPresent  (isEmpty() was added later, in Java 11)
        System.out.println(present.isPresent() + " " + empty.isPresent());
        present.ifPresent(v -> System.out.println("Value is " + v));

        // Getting the value safely
        System.out.println(empty.orElse("default"));                              // always evaluates the argument
        System.out.println(empty.orElseGet(() -> "computed default"));           // lazy - only when empty
        try {
            empty.orElseThrow(() -> new IllegalStateException("No value"));
        } catch (IllegalStateException e) {
            System.out.println(e.getMessage());
        }
        // get() on an empty Optional throws NoSuchElementException - avoid get() without a check

        // map / filter / flatMap - transform without null checks
        System.out.println(present.map(String::toUpperCase).orElse("none"));
        System.out.println(present.filter(s -> s.startsWith("P")).orElse("filtered out"));

        // Chaining lookups that may each be missing
        System.out.println(findUser(1).flatMap(User::getEmail).orElse("no email"));
        System.out.println(findUser(2).flatMap(User::getEmail).orElse("no email"));
        System.out.println(findUser(99).map(u -> u.name).orElse("user not found"));

        // Before Java 8 the same lookup needed nested null checks:
        User u = DB.get(2);
        String email = "no email";
        if (u != null && u.email != null) email = u.email;
        System.out.println(email);

        // Streams return Optional from findFirst / max / min / reduce
        List<Integer> nums = Arrays.asList(3, 8, 12, 5);
        Optional<Integer> firstBig = nums.stream().filter(n -> n > 10).findFirst();
        Optional<Integer> firstHuge = nums.stream().filter(n -> n > 100).findFirst();
        System.out.println(firstBig.orElse(-1) + " " + firstHuge.orElse(-1));

        // ifPresentOrElse (Java 9) / or (Java 9) / stream (Java 9)
        firstHuge.ifPresentOrElse(
                n -> System.out.println("Found " + n),
                () -> System.out.println("Nothing above 100"));
        System.out.println(firstHuge.or(() -> Optional.of(0)).get());

        // Primitive versions avoid boxing
        System.out.println(java.util.OptionalInt.of(5).getAsInt());
    }
}
