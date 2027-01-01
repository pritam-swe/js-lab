// Day 6: Schema validator

/**
 * The error parse throws. issues lists every problem found, each with a
 * path (the keys and indexes from the root to the bad value) and a message.
 */
export class SchemaError extends Error {
    constructor(issues) {
        super(issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('\n'));
        this.name = 'SchemaError';
        this.issues = issues;
    }
}

/** The name of a value's type, for messages: 'string', 'null', 'array', 'NaN', ... */
export function typeName(value) {
    if (value === null) return 'null';
    if (Array.isArray(value)) return 'array';
    if (Number.isNaN(value)) return 'NaN';
    return typeof value;
}

/**
 * One schema. def holds everything it knows, and is never changed:
 *   check(value, path) -> { value, issues }   the type check (and the
 *                                  children, for arrays and objects)
 *   rules: [{ test, message }]     extra rules such as min and max
 *   optional, hasDefault, defaultValue
 * Every builder method returns a new schema of the same class with a changed def.
 */
class Schema {
    constructor(def) {
        this.def = { rules: [], optional: false, hasDefault: false, ...def };
    }

    with(changes) {
        return new this.constructor({ ...this.def, ...changes });
    }

    rule(test, message) {
        return this.with({ rules: [...this.def.rules, { test, message }] });
    }

    optional() {
        return this.with({ optional: true });
    }

    default(value) {
        return this.with({ hasDefault: true, defaultValue: value });
    }

    /** Returns { value, issues }. Used by parse, safeParse, and by array and object for their children. */
    run(value, path) {
        const { def } = this;
        if (value === undefined && def.hasDefault) value = def.defaultValue;
        if (value === undefined && def.optional) return { value: undefined, issues: [] };
        const result = def.check(value, path);
        if (result.issues.length) return result;
        const issues = def.rules.filter((r) => !r.test(result.value)).map((r) => ({ path, message: r.message }));
        return { value: result.value, issues };
    }

    parse(value) {
        const { value: out, issues } = this.run(value, []);
        if (issues.length) throw new SchemaError(issues);
        return out;
    }

    safeParse(value) {
        const { value: out, issues } = this.run(value, []);
        return issues.length ? { success: false, error: new SchemaError(issues) } : { success: true, data: out };
    }
}

const typeCheck = (type) => (value, path) =>
    typeName(value) === type
        ? { value, issues: [] }
        : { value, issues: [{ path, message: `Expected ${type}, got ${typeName(value)}` }] };

class StringSchema extends Schema {
    min(n) {
        return this.rule((v) => v.length >= n, `Must be at least ${n} characters`);
    }
    max(n) {
        return this.rule((v) => v.length <= n, `Must be at most ${n} characters`);
    }
}

class NumberSchema extends Schema {
    min(n) {
        return this.rule((v) => v >= n, `Must be at least ${n}`);
    }
    max(n) {
        return this.rule((v) => v <= n, `Must be at most ${n}`);
    }
    int() {
        return this.rule((v) => Number.isInteger(v), 'Must be a whole number');
    }
}

export const s = {
    string: () => new StringSchema({ check: typeCheck('string') }),
    number: () => new NumberSchema({ check: typeCheck('number') }),
    boolean: () => new Schema({ check: typeCheck('boolean') }),

    array(item) {
        return new Schema({
            check(value, path) {
                const typed = typeCheck('array')(value, path);
                if (typed.issues.length) return typed;
                const out = [];
                const issues = [];
                value.forEach((v, i) => {
                    const r = item.run(v, [...path, i]);
                    out.push(r.value);
                    issues.push(...r.issues);
                });
                return { value: out, issues };
            },
        });
    },

    object(shape) {
        return new Schema({
            check(value, path) {
                const typed = typeCheck('object')(value, path);
                if (typed.issues.length) return typed;
                const out = {};
                const issues = [];
                for (const [key, schema] of Object.entries(shape)) {
                    const r = schema.run(value[key], [...path, key]);
                    if (r.value !== undefined) out[key] = r.value;
                    issues.push(...r.issues);
                }
                return { value: out, issues };
            },
        });
    },
};
