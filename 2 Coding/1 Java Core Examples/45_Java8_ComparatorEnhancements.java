/*
 * Topic: Java 8 - Comparator Enhancements
 * Core idea: before Java 8 every sort rule was an anonymous class with a
 * compare() method. Java 8 added static factories (comparing,
 * comparingInt, naturalOrder, reverseOrder, nullsFirst) and default
 * combinators (thenComparing, reversed), so multi-level sort rules read like
 * a sentence: "by department, then by salary descending, then by name".
 */

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class Java8ComparatorEnhancements {

    static class Student {
        final String name, dept;
        final int marks;
        final Integer rank;   // may be null
        Student(String name, String dept, int marks, Integer rank) {
            this.name = name; this.dept = dept; this.marks = marks; this.rank = rank;
        }
        String getName() { return name; }
        String getDept() { return dept; }
        int getMarks() { return marks; }
        Integer getRank() { return rank; }
        @Override public String toString() { return name + "(" + dept + "," + marks + ")"; }
    }

    public static void main(String[] args) {

        List<Student> students = new ArrayList<>(Arrays.asList(
                new Student("Ravi", "CSE", 82, 3),
                new Student("Asha", "ECE", 95, 1),
                new Student("Meena", "CSE", 95, 2),
                new Student("John", "ECE", 70, null),
                new Student("Priya", "CSE", 82, null)));

        // Pre-Java 8: anonymous inner class
        Collections.sort(students, new Comparator<Student>() {
            @Override
            public int compare(Student a, Student b) {
                return a.getName().compareTo(b.getName());
            }
        });
        System.out.println(students);

        // Java 8: comparing(keyExtractor)
        students.sort(Comparator.comparing(Student::getName));
        System.out.println(students);

        // comparingInt - avoids boxing for int keys; reversed() flips the order
        students.sort(Comparator.comparingInt(Student::getMarks).reversed());
        System.out.println(students);

        // thenComparing - tie-breakers
        students.sort(Comparator.comparing(Student::getDept)
                .thenComparing(Student::getMarks, Comparator.reverseOrder())
                .thenComparing(Student::getName));
        System.out.println(students);

        // comparing with a key comparator - name by length, then alphabetically
        students.sort(Comparator.comparing(Student::getName, Comparator.comparingInt(String::length))
                .thenComparing(Student::getName));
        System.out.println(students);

        // nullsFirst / nullsLast - sort by a field that can be null without NPE
        students.sort(Comparator.comparing(Student::getRank, Comparator.nullsLast(Comparator.naturalOrder())));
        students.forEach(s -> System.out.print(s.getName() + ":" + s.getRank() + " "));
        System.out.println();

        // naturalOrder / reverseOrder for Comparable types
        List<String> words = new ArrayList<>(Arrays.asList("pear", "apple", "Fig", "banana"));
        words.sort(Comparator.naturalOrder());           // uppercase sorts before lowercase
        System.out.println(words);
        words.sort(String.CASE_INSENSITIVE_ORDER);
        System.out.println(words);
        words.sort(Comparator.reverseOrder());
        System.out.println(words);

        // Comparators with streams: max / min / sorted
        System.out.println(students.stream().max(Comparator.comparingInt(Student::getMarks)).get());
        System.out.println(students.stream()
                .sorted(Comparator.comparing(Student::getMarks).reversed().thenComparing(Student::getName))
                .limit(3)
                .map(Student::getName)
                .reduce((a, b) -> a + ", " + b).get());

        // Storing reusable comparators as constants
        Comparator<Student> byMarksDesc = Comparator.comparingInt(Student::getMarks).reversed();
        Comparator<Student> topper = byMarksDesc.thenComparing(Student::getName);
        students.sort(topper);
        System.out.println("Topper: " + students.get(0).getName());
    }
}
