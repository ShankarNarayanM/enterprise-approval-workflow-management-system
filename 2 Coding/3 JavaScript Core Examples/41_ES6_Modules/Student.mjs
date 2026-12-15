/*
 * Student.mjs - a module with a DEFAULT export (one main thing per file)
 * plus a named export alongside it.
 */

export default class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    grade() {
        return this.marks >= 90 ? "A" : this.marks >= 75 ? "B" : "C";
    }
}

export const PASS_MARK = 50;
