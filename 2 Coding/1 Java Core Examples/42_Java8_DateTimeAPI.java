/*
 * Topic: Java 8 - Date and Time API (java.time)
 * Core idea: the old java.util.Date / Calendar were mutable, not
 * thread-safe, and had 0-based months. java.time classes are IMMUTABLE
 * (every "change" returns a new object), thread-safe, and split by purpose:
 * LocalDate (date only), LocalTime (time only), LocalDateTime (both, no
 * zone), ZonedDateTime (with zone), Instant (machine timestamp),
 * Period (date-based gap) and Duration (time-based gap).
 */

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Month;
import java.time.Period;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.time.temporal.TemporalAdjusters;

public class Java8DateTimeAPI {

    public static void main(String[] args) {

        // Creating dates and times
        LocalDate today = LocalDate.now();
        LocalDate joining = LocalDate.of(2024, Month.JUNE, 15);       // months are 1-based / enum
        LocalTime classStart = LocalTime.of(9, 30);
        LocalDateTime meeting = LocalDateTime.of(2026, 3, 10, 14, 0);
        System.out.println(joining + " | " + classStart + " | " + meeting);
        System.out.println("Today is a " + today.getDayOfWeek());

        // Getting parts
        System.out.println(joining.getYear() + " " + joining.getMonth() + " " + joining.getDayOfMonth()
                + " | leap year? " + joining.isLeapYear() + " | days in month: " + joining.lengthOfMonth());

        // Immutable arithmetic - plus/minus return NEW objects
        LocalDate probationEnd = joining.plusMonths(6);
        System.out.println(joining + " -> " + probationEnd);
        System.out.println(classStart.plusMinutes(90) + " " + meeting.minusDays(1));

        // Comparisons
        System.out.println(joining.isBefore(probationEnd) + " " + joining.isAfter(probationEnd)
                + " " + joining.equals(LocalDate.of(2024, 6, 15)));

        // Period - difference in years/months/days (human calendar)
        LocalDate dob = LocalDate.of(1998, 8, 20);
        Period age = Period.between(dob, LocalDate.of(2026, 12, 15));
        System.out.println("Age: " + age.getYears() + "y " + age.getMonths() + "m " + age.getDays() + "d");

        // Duration - difference in hours/minutes/seconds
        Duration lecture = Duration.between(LocalTime.of(9, 30), LocalTime.of(11, 15));
        System.out.println(lecture + " = " + lecture.toMinutes() + " minutes");

        // ChronoUnit.between - total count in one unit
        System.out.println(ChronoUnit.DAYS.between(joining, probationEnd) + " days");

        // Formatting and parsing
        DateTimeFormatter indian = DateTimeFormatter.ofPattern("dd-MM-yyyy");
        DateTimeFormatter pretty = DateTimeFormatter.ofPattern("EEEE, dd MMM yyyy hh:mm a");
        System.out.println(joining.format(indian));
        System.out.println(meeting.format(pretty));
        System.out.println(LocalDate.parse("25-12-2026", indian));
        try {
            LocalDate.parse("2026/12/25");
        } catch (DateTimeParseException e) {
            System.out.println("Bad format: " + e.getParsedString());
        }

        // TemporalAdjusters - "first day of next month", "next Monday" ...
        LocalDate d = LocalDate.of(2026, 12, 15);
        System.out.println(d.with(TemporalAdjusters.firstDayOfNextMonth()));
        System.out.println(d.with(TemporalAdjusters.lastDayOfMonth()));
        System.out.println(d.with(TemporalAdjusters.next(DayOfWeek.MONDAY)));

        // Time zones
        ZonedDateTime chennai = ZonedDateTime.of(meeting, ZoneId.of("Asia/Kolkata"));
        ZonedDateTime newYork = chennai.withZoneSameInstant(ZoneId.of("America/New_York"));
        System.out.println(chennai + "\n" + newYork);

        // Instant - a UTC timestamp, good for logs and measuring time
        Instant start = Instant.now();
        long sum = 0;
        for (int i = 0; i < 1_000_000; i++) sum += i;
        System.out.println("Loop took " + Duration.between(start, Instant.now()).toMillis() + " ms (sum " + sum + ")");

        // Due-date example: 15 working days from a date (skipping weekends)
        LocalDate due = d;
        int added = 0;
        while (added < 15) {
            due = due.plusDays(1);
            if (due.getDayOfWeek() != DayOfWeek.SATURDAY && due.getDayOfWeek() != DayOfWeek.SUNDAY) added++;
        }
        System.out.println("Due date: " + due.format(indian));
    }
}
