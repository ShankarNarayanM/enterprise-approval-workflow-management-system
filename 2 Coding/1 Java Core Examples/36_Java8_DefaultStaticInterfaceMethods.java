/*
 * Topic: Java 8 - Default and Static Methods in Interfaces
 * Core idea: before Java 8, adding a method to an interface broke EVERY
 * class that implemented it. Default methods carry a body, so interfaces can
 * evolve without breaking implementers (that's how List got sort() and
 * Iterable got forEach()). Static methods let an interface hold its own
 * helper/factory methods. If two interfaces supply the same default, the
 * class MUST override it and pick one with Interface.super.method().
 */

public class Java8DefaultStaticInterfaceMethods {

    interface Vehicle {
        String name();                                  // abstract

        default String start() {                        // default - inherited, overridable
            return name() + " engine started";
        }

        default String honk() {
            return "Beep!";
        }

        static Vehicle of(String name) {                // static - called as Vehicle.of(...)
            return () -> name;                          // Vehicle is functional: lambda works
        }

        static boolean isValidPlate(String plate) {     // utility helper
            return plate.matches("[A-Z]{2}\\d{2}[A-Z]{1,2}\\d{4}");
        }
    }

    interface Alarm {
        default String honk() {
            return "WEE-OO!";
        }
    }

    // Uses the defaults as-is
    static class Bike implements Vehicle {
        public String name() { return "Bike"; }
    }

    // Overrides a default
    static class ElectricCar implements Vehicle {
        public String name() { return "Tesla"; }

        @Override
        public String start() {
            return name() + " powered on silently";
        }
    }

    // Diamond problem: both Vehicle and Alarm define honk() -> must resolve it
    static class PoliceCar implements Vehicle, Alarm {
        public String name() { return "Police car"; }

        @Override
        public String honk() {
            return Vehicle.super.honk() + " " + Alarm.super.honk();   // choose / combine
        }
    }

    // Rule: a class method always wins over an interface default
    static class BaseTruck {
        public String honk() { return "HONK (from class)"; }
    }
    static class Truck extends BaseTruck implements Vehicle {
        public String name() { return "Truck"; }
    }

    public static void main(String[] args) {

        System.out.println(new Bike().start());
        System.out.println(new Bike().honk());

        System.out.println(new ElectricCar().start());

        System.out.println(new PoliceCar().honk());

        System.out.println(new Truck().honk());

        // Static methods are called on the interface, NOT on instances or implementers
        Vehicle auto = Vehicle.of("Auto");
        System.out.println(auto.start());
        System.out.println(Vehicle.isValidPlate("TN09AB1234"));
        // Bike.isValidPlate("...")  -> compile error: static interface methods are not inherited

        // Real JDK examples of Java 8 default/static methods
        java.util.List<Integer> nums = new java.util.ArrayList<>(java.util.Arrays.asList(3, 1, 2));
        nums.sort(java.util.Comparator.naturalOrder());       // List.sort - default; naturalOrder - static
        nums.forEach(n -> System.out.print(n + " "));         // Iterable.forEach - default
        System.out.println();
        nums.removeIf(n -> n > 2);                            // Collection.removeIf - default
        System.out.println(nums);
    }
}
