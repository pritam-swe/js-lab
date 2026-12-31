// Day 6: Schema validator
//
// Build a small Zod. Five tasks. The schemas come from one
// object, s, at the bottom of this file: s.string(),
// s.number(), s.boolean(), s.array(item), s.object(shape).
// Tasks 2 and 3 add methods to the schemas those functions
// return, so they have no throw line of their own.
//
// SchemaError and typeName below are ready for you. Use them.
//
// One way to start: a class Schema that keeps everything it
// knows (its type check, its rules, optional, default) in one
// object, with parse and the builder methods on it. Give
// strings and numbers their own small classes for min and max.
// Press Check when you are ready.

/**
 * The error parse throws. issues lists every problem found,
 * each { path, message }. Its message is one line per issue.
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

// Task 1: string, number and boolean
//
// s.string(), s.number() and s.boolean() each return a schema
// with a method parse(value). When the value has the right
// type (use typeName), parse returns it. Otherwise it throws
// a SchemaError with exactly one issue: path [] and the
// message 'Expected <type>, got <typeName(value)>'.
//
//   Export:   s.string(), s.number(), s.boolean()
//   Returns:  a schema with parse(value)
//   Example:  s.string().parse('Asha') gives 'Asha'
//             s.string().parse(42) throws a SchemaError with
//             issues [{ path: [], message:
//               'Expected string, got number' }]
//   Edge:     NaN is not a number here: 'Expected number,
//             got NaN'. Empty strings, 0 and false are fine.
//
// Stuck? Press "What do I do next?" under this task.

// Task 2: min, max and int
//
// String schemas get min(n) and max(n) (on the length).
// Number schemas get min(n), max(n) and int(). Both ends are
// allowed: min(3) accepts length 3. The messages:
//   string min  'Must be at least 3 characters'
//   string max  'Must be at most 10 characters'
//   number min  'Must be at least 18'
//   number max  'Must be at most 60'
//   int         'Must be a whole number'
//
//   Returns:  a NEW schema. The old one must not change:
//             after short = name.max(5), name still takes
//             long strings.
//   Example:  s.number().int().min(18).parse(2.5) throws
//             with two issues, in the order the rules were
//             added: whole number, then at least 18.
//   Edge:     a wrong type gives only the type issue. No
//             rule runs on it.
//
// Stuck? Press "What do I do next?" under this task.

// Task 3: safeParse, optional and default
//
// Every schema gets three more methods:
//   safeParse(value) never throws. It returns
//     { success: true, data } or
//     { success: false, error } (error is a SchemaError).
//   optional() returns a new schema where undefined passes
//     and parse gives undefined. null still fails.
//   default(v) returns a new schema where undefined is
//     replaced by v.
//
//   Example:  s.number().default(1).parse(undefined) gives 1
//             s.number().safeParse('5') gives { success:
//             false, error } with the usual issue
//   Edge:     optional works before or after rules:
//             s.string().optional().min(3) still lets
//             undefined through and still checks 'ab'.
//
// Stuck? Press "What do I do next?" under this task.

// Task 4: arrays
//
// s.array(item) checks that the value is an array ('Expected
// array, got object') and then checks every element with
// item. It reports every bad element, not only the first,
// with the element's index at the front of its path: [1],
// or [1, 1] for an array inside an array. parse returns a
// NEW array of the parsed elements (defaults filled in).
//
//   Example:  s.array(s.number().int())
//               .parse([1, 'two', 3.5])
//             throws with issues
//             [{ path: [1],
//                message: 'Expected number, got string' },
//              { path: [2],
//                message: 'Must be a whole number' }]
//   Edge:     [] is fine. optional, default and safeParse
//             work on arrays too.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line in s.array.

// Task 5: objects
//
// s.object(shape) checks that the value is a plain object
// ('Expected object, got null', 'got array') and then each
// key of shape with its schema, in shape order. A key's
// issues have the key at the front of the path:
// ['address', 'pin'], ['tags', 1]. All issues are reported.
//
// parse returns a NEW object with only the shape's keys
// (unknown keys such as password are dropped), each with its
// parsed value. A key whose parsed value is undefined (an
// optional key that is missing) is left out.
//
//   Example:  s.object({ name: s.string() }).parse({}) throws
//             with [{ path: ['name'],
//               message: 'Expected string, got undefined' }]
//   Edge:     objects inside objects, arrays inside objects
//             and defaults on keys all work.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line in s.object.

export const s = {
    string() {
        throw new Error('Not implemented');
    },
    number() {
        throw new Error('Not implemented');
    },
    boolean() {
        throw new Error('Not implemented');
    },
    array(item) {
        throw new Error('Not implemented');
    },
    object(shape) {
        throw new Error('Not implemented');
    },
};
