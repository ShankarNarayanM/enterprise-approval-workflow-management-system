/*
 * Topic: Java 8 - Collectors
 * Core idea: collect(Collector) is the terminal operation that turns a
 * stream back into a result - a List, Set, Map, String or statistic. The
 * Collectors class is the SQL "GROUP BY" of Java: groupingBy and
 * partitioningBy accept a DOWNSTREAM collector, so you can count, sum,
 * average or map inside each group.
 */

import java.util.Arrays;
import java.util.DoubleSummaryStatistics;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Java8StreamCollectors {

    static class Employee {
        final String name, dept;
        final double salary;
        Employee(String name, String dept, double salary) {
            this.name = name; this.dept = dept; this.salary = salary;
        }
        String getName() { return name; }
        String getDept() { return dept; }
        double getSalary() { return salary; }
        @Override public String toString() { return name; }
    }

    public static void main(String[] args) {

        List<Employee> employees = Arrays.asList(
                new Employee("Asha", "IT", 72000),
                new Employee("Ravi", "HR", 45000),
                new Employee("Meena", "IT", 91000),
                new Employee("John", "Sales", 38000),
                new Employee("Priya", "HR", 52000)
        );

        // toList / toSet
        List<String> names = employees.stream().map(Employee::getName).collect(Collectors.toList());
        Set<String> depts = employees.stream().map(Employee::getDept).collect(Collectors.toSet());
        System.out.println(names + " " + depts);

        // joining(delimiter, prefix, suffix)
        System.out.println(employees.stream().map(Employee::getName).collect(Collectors.joining(", ", "[", "]")));

        // toMap(keyMapper, valueMapper) - throws on duplicate keys unless you pass a merge function
        Map<String, Double> salaryByName = employees.stream()
                .collect(Collectors.toMap(Employee::getName, Employee::getSalary));
        System.out.println(salaryByName.get("Meena"));

        Map<String, String> namesByDept = employees.stream()
                .collect(Collectors.toMap(Employee::getDept, Employee::getName, (a, b) -> a + "," + b));
        System.out.println(namesByDept);

        // groupingBy(classifier) -> Map<K, List<T>>
        Map<String, List<Employee>> byDept = employees.stream().collect(Collectors.groupingBy(Employee::getDept));
        System.out.println(byDept);

        // groupingBy with downstream collectors
        Map<String, Long> countByDept = employees.stream()
                .collect(Collectors.groupingBy(Employee::getDept, Collectors.counting()));
        System.out.println(countByDept);

        Map<String, Double> avgByDept = employees.stream()
                .collect(Collectors.groupingBy(Employee::getDept, Collectors.averagingDouble(Employee::getSalary)));
        System.out.println(avgByDept);

        // groupingBy into a sorted TreeMap, mapping values to names
        Map<String, List<String>> sortedNamesByDept = employees.stream()
                .collect(Collectors.groupingBy(Employee::getDept, TreeMap::new,
                        Collectors.mapping(Employee::getName, Collectors.toList())));
        System.out.println(sortedNamesByDept);

        // partitioningBy(predicate) -> Map<Boolean, List<T>> (always has both keys)
        Map<Boolean, List<Employee>> highEarners = employees.stream()
                .collect(Collectors.partitioningBy(e -> e.getSalary() > 50000));
        System.out.println("High: " + highEarners.get(true) + " | Low: " + highEarners.get(false));

        // summingDouble / averagingDouble / summarizingDouble
        double total = employees.stream().collect(Collectors.summingDouble(Employee::getSalary));
        DoubleSummaryStatistics stats = employees.stream().collect(Collectors.summarizingDouble(Employee::getSalary));
        System.out.println(total);
        System.out.println("min=" + stats.getMin() + " max=" + stats.getMax() + " avg=" + stats.getAverage());

        // maxBy inside groups - top earner per department
        employees.stream()
                .collect(Collectors.groupingBy(Employee::getDept,
                        Collectors.maxBy((a, b) -> Double.compare(a.getSalary(), b.getSalary()))))
                .forEach((dept, top) -> System.out.println(dept + " top: " + top.get()));

        // Word frequency - classic interview question in one pipeline
        String sentence = "the cat and the hat and the bat";
        Map<String, Long> freq = Arrays.stream(sentence.split(" "))
                .collect(Collectors.groupingBy(w -> w, TreeMap::new, Collectors.counting()));
        System.out.println(freq);

        // collectingAndThen - post-process the result (e.g. make it unmodifiable)
        List<String> fixed = employees.stream().map(Employee::getName)
                .collect(Collectors.collectingAndThen(Collectors.toList(), java.util.Collections::unmodifiableList));
        System.out.println(fixed.size());
    }
}
