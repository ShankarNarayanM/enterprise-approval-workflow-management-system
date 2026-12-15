/*
 * Topic: Java 8 - StringJoiner, String.join, Base64 and other small additions
 * Core idea: Java 8 also added several small utilities that replaced common
 * hand-written code: StringJoiner / String.join for delimited strings,
 * java.util.Base64 for encoding (previously needed third-party libraries),
 * and overflow-safe math helpers like Math.addExact.
 */

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;
import java.util.StringJoiner;
import java.util.stream.Collectors;

public class Java8StringJoinerBase64 {

    public static void main(String[] args) {

        // StringJoiner(delimiter, prefix, suffix)
        StringJoiner joiner = new StringJoiner(", ", "[", "]");
        joiner.add("Java").add("Spring").add("React");
        System.out.println(joiner);
        System.out.println(joiner.length());

        // setEmptyValue - what to print when nothing was added
        StringJoiner empty = new StringJoiner(", ", "{", "}");
        empty.setEmptyValue("NO ITEMS");
        System.out.println(empty);

        // Old way - StringBuilder with "last comma" handling
        List<String> skills = Arrays.asList("Java", "SQL", "Git");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < skills.size(); i++) {
            sb.append(skills.get(i));
            if (i < skills.size() - 1) sb.append(" | ");
        }
        System.out.println(sb);

        // String.join(delimiter, elements) - the quickest form
        System.out.println(String.join(" | ", skills));
        System.out.println(String.join("-", "2026", "12", "15"));

        // Collectors.joining - uses StringJoiner internally
        System.out.println(skills.stream().map(String::toLowerCase).collect(Collectors.joining(",", "<", ">")));

        // CSV row building
        String csv = Arrays.asList(101, "Asha", 92.5).stream().map(String::valueOf).collect(Collectors.joining(","));
        System.out.println(csv);

        // ---------- Base64 ----------
        String credentials = "admin:secret123";

        // Basic encoder - e.g. HTTP Basic Auth header
        String encoded = Base64.getEncoder().encodeToString(credentials.getBytes(StandardCharsets.UTF_8));
        System.out.println("Authorization: Basic " + encoded);
        String decoded = new String(Base64.getDecoder().decode(encoded), StandardCharsets.UTF_8);
        System.out.println(decoded);

        // URL-safe encoder - uses - and _ instead of + and / (used inside JWT tokens)
        byte[] data = {(byte) 0xfb, (byte) 0xff, (byte) 0xfe};
        System.out.println(Base64.getEncoder().encodeToString(data) + " vs " + Base64.getUrlEncoder().encodeToString(data));

        // Decoding a JWT payload part (the middle section of a token)
        String payload = Base64.getUrlEncoder().withoutPadding()
                .encodeToString("{\"sub\":\"asha\",\"role\":\"ADMIN\"}".getBytes(StandardCharsets.UTF_8));
        System.out.println(payload);
        System.out.println(new String(Base64.getUrlDecoder().decode(payload), StandardCharsets.UTF_8));
        // Base64 is ENCODING, not encryption - anyone can decode it

        // ---------- Math exact methods - fail loudly on overflow ----------
        System.out.println(Integer.MAX_VALUE + 1);   // silently wraps to a negative number
        try {
            Math.addExact(Integer.MAX_VALUE, 1);
        } catch (ArithmeticException e) {
            System.out.println("addExact: " + e.getMessage());
        }
        System.out.println(Math.floorMod(-7, 3) + " vs " + (-7 % 3));   // always non-negative for positive divisor

        // Unsigned helpers and Integer.sum/max/min (handy as method references)
        System.out.println(Integer.toUnsignedString(-1) + " " + Integer.sum(3, 4) + " " + Integer.max(3, 4));
    }
}
