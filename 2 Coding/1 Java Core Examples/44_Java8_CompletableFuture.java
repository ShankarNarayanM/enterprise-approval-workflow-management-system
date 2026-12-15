/*
 * Topic: Java 8 - CompletableFuture
 * Core idea: the old Future could only block with get(). CompletableFuture
 * (Java 8) lets you describe what should happen WHEN a background task
 * finishes - transform it (thenApply), chain another async task
 * (thenCompose), combine two (thenCombine), wait for many (allOf) and
 * recover from errors (exceptionally / handle) - without blocking threads.
 * It is Java's counterpart to JavaScript Promises.
 */

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.stream.Collectors;

public class Java8CompletableFuture {

    static void sleep(long ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    static CompletableFuture<String> fetchUser(int id) {
        return CompletableFuture.supplyAsync(() -> {
            sleep(300);
            if (id <= 0) throw new IllegalArgumentException("Invalid user id " + id);
            return "User" + id;
        });
    }

    static CompletableFuture<Integer> fetchScore(String user) {
        return CompletableFuture.supplyAsync(() -> {
            sleep(300);
            return user.length() * 10;
        });
    }

    public static void main(String[] args) {

        // runAsync (no result) / supplyAsync (returns a result) - run on the common ForkJoin pool
        CompletableFuture<Void> task = CompletableFuture.runAsync(
                () -> System.out.println("Running in " + Thread.currentThread().getName()));
        task.join();   // join() waits like get(), but throws unchecked exceptions

        // thenApply - transform the result (like map)
        String upper = fetchUser(1).thenApply(String::toUpperCase).join();
        System.out.println(upper);

        // thenCompose - chain a dependent async call (like flatMap)
        int score = fetchUser(7).thenCompose(Java8CompletableFuture::fetchScore).join();
        System.out.println("Score: " + score);

        // thenCombine - two INDEPENDENT tasks in parallel, then merge results
        long start = System.currentTimeMillis();
        String combined = fetchUser(1).thenCombine(fetchUser(2), (a, b) -> a + " & " + b).join();
        System.out.println(combined + " in ~" + (System.currentTimeMillis() - start) + "ms (parallel, not 600)");

        // thenAccept / thenRun - consume the result / run something after
        fetchUser(3).thenAccept(u -> System.out.println("Welcome " + u))
                .thenRun(() -> System.out.println("Notification sent"))
                .join();

        // allOf - wait for many tasks, then collect their results
        start = System.currentTimeMillis();
        List<CompletableFuture<String>> futures = Arrays.asList(fetchUser(1), fetchUser(2), fetchUser(3), fetchUser(4));
        CompletableFuture.allOf(futures.toArray(new CompletableFuture[0])).join();
        List<String> users = futures.stream().map(CompletableFuture::join).collect(Collectors.toList());
        System.out.println(users + " in ~" + (System.currentTimeMillis() - start) + "ms");

        // anyOf - first one to finish wins
        CompletableFuture<String> slow = CompletableFuture.supplyAsync(() -> { sleep(800); return "slow server"; });
        CompletableFuture<String> fast = CompletableFuture.supplyAsync(() -> { sleep(100); return "fast server"; });
        System.out.println("anyOf: " + CompletableFuture.anyOf(slow, fast).join());

        // exceptionally - fallback value on failure
        String safe = fetchUser(-1)
                .thenApply(String::toUpperCase)     // skipped because the stage above failed
                .exceptionally(ex -> "Guest (" + ex.getCause().getMessage() + ")")
                .join();
        System.out.println(safe);

        // handle - sees BOTH result and exception, always runs
        String handled = fetchUser(5).handle((result, ex) -> ex == null ? "OK: " + result : "Failed").join();
        System.out.println(handled);

        // Custom thread pool - keep blocking I/O off the shared common pool
        ExecutorService pool = Executors.newFixedThreadPool(3);
        CompletableFuture<String> onPool = CompletableFuture.supplyAsync(
                () -> "ran on " + Thread.currentThread().getName(), pool);
        System.out.println(onPool.join());
        pool.shutdown();

        // Manual completion - complete a future yourself (e.g. from a callback)
        CompletableFuture<String> manual = new CompletableFuture<>();
        new Thread(() -> { sleep(100); manual.complete("completed by another thread"); }).start();
        System.out.println(manual.join());
    }
}
