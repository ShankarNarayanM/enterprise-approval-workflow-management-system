/*
 * Topic: Java 8 - Method References (::)
 * Core idea: a method reference is a shorter lambda that ONLY calls an
 * existing method. There are four kinds, and the compiler picks the meaning
 * from the target functional interface:
 *   1. Static method            ClassName::staticMethod
 *   2. Method of a given object instance::method
 *   3. Method of ANY object     ClassName::instanceMethod  (first arg becomes `this`)
 *   4. Constructor              ClassName::new
 */

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.function.BiFunction;
import java.util.function.Function;
import java.util.function.Supplier;
import java.util.stream.Collectors;

public class Java8MethodReferences {

    static class Employee {
        private final String name;
        private final int salary;

        Employee(String name) { this(name, 30000); }
        Employee(String name, int salary) { this.name = name; this.salary = salary; }

        String getName() { return name; }
        int getSalary() { return salary; }

        static int compareBySalary(Employee a, Employee b) {
            return Integer.compare(a.salary, b.salary);
        }

        @Override
        public String toString() { return name + "(" + salary + ")"; }
    }

    static class Printer {
        private final String prefix;
        Printer(String prefix) { this.prefix = prefix; }
        void print(Object o) { System.out.println(prefix + o); }
    }

    static boolean isLong(String s) {
        return s.length() > 4;
    }

    public static void main(String[] args) {

        List<String> names = Arrays.asList("Asha", "Ravi", "Meena", "John");

        // 1. Static method reference
        //    lambda: s -> Java8MethodReferences.isLong(s)
        System.out.println(names.stream().filter(Java8MethodReferences::isLong).collect(Collectors.toList()));
        Function<String, Integer> parse = Integer::parseInt;   // s -> Integer.parseInt(s)
        System.out.println(parse.apply("42") + 1);

        // 2. Instance method of a PARTICULAR object
        //    lambda: x -> System.out.println(x)
        names.forEach(System.out::println);
        Printer arrow = new Printer("-> ");
        names.forEach(arrow::print);

        // 3. Instance method of an ARBITRARY object of a type
        //    lambda: s -> s.toUpperCase()   (the argument itself is the receiver)
        System.out.println(names.stream().map(String::toUpperCase).collect(Collectors.toList()));
        //    two args: (a, b) -> a.compareToIgnoreCase(b)
        List<String> sorted = new ArrayList<>(names);
        sorted.sort(String::compareToIgnoreCase);
        System.out.println(sorted);

        // 4. Constructor reference
        //    lambda: name -> new Employee(name)  - overload chosen by the interface's parameters
        Function<String, Employee> oneArg = Employee::new;
        BiFunction<String, Integer, Employee> twoArgs = Employee::new;
        Supplier<List<Employee>> listFactory = ArrayList::new;

        List<Employee> team = listFactory.get();
        team.add(oneArg.apply("Ravi"));
        team.add(twoArgs.apply("Meena", 90000));
        team.add(twoArgs.apply("Asha", 70000));
        System.out.println(team);

        // Array constructor reference
        Function<Integer, String[]> arrayMaker = String[]::new;
        System.out.println(arrayMaker.apply(3).length);
        String[] asArray = names.stream().toArray(String[]::new);
        System.out.println(Arrays.toString(asArray));

        // Method references as comparators / mappers
        team.sort(Employee::compareBySalary);                         // static, two args
        System.out.println(team);
        System.out.println(team.stream().map(Employee::getName).collect(Collectors.joining(", ")));
        System.out.println(team.stream().mapToInt(Employee::getSalary).sum());

        // When NOT to use them: extra logic needs a lambda
        names.forEach(n -> System.out.println("Hello " + n));
    }
}
