/*
 * Topic: ES6 - Proxy and Reflect
 * Core idea: a Proxy wraps an object and lets you INTERCEPT basic
 * operations on it - reading, writing, deleting properties, `in`, function
 * calls - through "trap" functions in a handler. Reflect provides the
 * default behaviour of each operation as a function, so a trap can do its
 * extra work and then forward to Reflect. This is how Vue 3 reactivity and
 * many validation / logging libraries work.
 */

// ---------- Basic get / set traps ----------
const target = { name: "Asha", role: "admin" };
const logged = new Proxy(target, {
    get(obj, prop, receiver) {
        console.log(`  reading "${String(prop)}"`);
        return Reflect.get(obj, prop, receiver);     // default behaviour
    },
    set(obj, prop, value, receiver) {
        console.log(`  writing "${String(prop)}" = ${value}`);
        return Reflect.set(obj, prop, value, receiver);
    },
});
logged.name;
logged.city = "Chennai";
console.log(target.city);   // writes reach the real object

// ---------- Validation ----------
function createValidated(schema) {
    return new Proxy({}, {
        set(obj, prop, value) {
            const check = schema[prop];
            if (!check) throw new Error(`Unknown field "${prop}"`);
            if (!check(value)) throw new TypeError(`Invalid value for "${prop}": ${value}`);
            obj[prop] = value;
            return true;
        },
    });
}
const student = createValidated({
    name: v => typeof v === "string" && v.length > 0,
    age: v => Number.isInteger(v) && v >= 16 && v <= 60,
});
student.name = "Ravi";
student.age = 21;
for (const [field, value] of [["age", 5], ["salary", 100]]) {
    try {
        student[field] = value;
    } catch (e) {
        console.log(e.message);
    }
}
console.log(student);

// ---------- Default values for missing keys ----------
const withDefault = (obj, fallback) =>
    new Proxy(obj, { get: (o, p) => (p in o ? o[p] : fallback) });
const stock = withDefault({ apple: 10 }, 0);
console.log(stock.apple, stock.mango);   // 10 0 - like Java's getOrDefault

// ---------- Negative array indexes ----------
const negativeArray = arr => new Proxy(arr, {
    get(a, prop, r) {
        const i = Number(prop);
        return Number.isInteger(i) && i < 0 ? a[a.length + i] : Reflect.get(a, prop, r);
    },
});
const letters = negativeArray(["a", "b", "c", "d"]);
console.log(letters[-1], letters[-2], letters.length);

// ---------- Read-only view + hiding private fields ----------
const readOnly = obj => new Proxy(obj, {
    set() { throw new Error("This object is read-only"); },
    deleteProperty() { throw new Error("Cannot delete from a read-only object"); },
});
const hidePrivate = obj => new Proxy(obj, {
    has: (o, p) => !String(p).startsWith("_") && p in o,
    ownKeys: o => Reflect.ownKeys(o).filter(k => !String(k).startsWith("_")),
    get: (o, p) => (String(p).startsWith("_") ? undefined : o[p]),
});
const settings = readOnly({ theme: "dark" });
try {
    settings.theme = "light";
} catch (e) {
    console.log(e.message);
}
const account = hidePrivate({ user: "asha", _password: "secret" });
console.log(Object.keys(account), "_password" in account, account._password);

// ---------- apply trap - intercept function calls ----------
function slowSquare(n) { return n * n; }
const memoized = new Proxy(slowSquare, {
    cache: new Map(),
    apply(fn, thisArg, args) {
        const key = args.join(",");
        if (!this.cache.has(key)) {
            console.log(`  computing ${fn.name}(${key})`);
            this.cache.set(key, Reflect.apply(fn, thisArg, args));
        }
        return this.cache.get(key);
    },
});
console.log(memoized(9), memoized(9));

// ---------- Mini reactivity (the idea behind Vue 3) ----------
function reactive(obj, onChange) {
    return new Proxy(obj, {
        set(o, p, v) {
            const old = o[p];
            const ok = Reflect.set(o, p, v);
            if (old !== v) onChange(p, old, v);
            return ok;
        },
    });
}
const state = reactive({ count: 0 }, (key, oldV, newV) => console.log(`  re-render: ${key} ${oldV} -> ${newV}`));
state.count++;
state.count++;

// ---------- Reflect on its own - a tidy API for object operations ----------
const obj = { x: 1 };
console.log(Reflect.has(obj, "x"), Reflect.ownKeys(obj), Reflect.deleteProperty(obj, "x"), obj);
console.log(Reflect.defineProperty(Object.freeze({}), "y", { value: 1 }));   // false instead of throwing
