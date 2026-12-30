// Day 1: Pipelines
//
// Five tasks, one function each. Write each function in place
// of its throw line, then press Check. rawOrders below is a
// messy export you can try your code on in the terminal.

// A messy export from the payments dashboard: extra spaces,
// amounts as text, a cancelled order and a duplicate from a
// webhook retry.
export const rawOrders = [
    { id: 'A101', customer: '  priya   sharma ', amount: '₹1,250', status: 'paid' },
    { id: 'A102', customer: 'Rahul Verma', amount: 499, status: ' CANCELLED ' },
    { id: 'A103', customer: 'anita RAO', amount: '₹ 2,000', status: 'paid' },
    { id: 'A101', customer: 'Priya Sharma', amount: '₹1,250', status: 'paid' },
    { id: 'A104', customer: 'imran khan', amount: 'N/A', status: 'paid' },
    { id: 'A105', customer: ' meera  iyer', amount: '₹89.50', status: 'Paid' },
];

// The placeholder for curryWithGaps (task 5): a value nobody
// passes by accident. Use it as it is.
export const __ = Symbol('placeholder');

// Task 1: join functions left to right
//
// pipe takes any number of functions and returns ONE new
// function. Calling it runs the steps from left to right: the
// first step gets every argument of the call, and each later
// step gets the value the step before it returned. The last
// step's value is the result.
//
//   Export:   pipe(...fns)
//   Returns:  a function
//   Example:  pipe((s) => s.trim(), (s) => s.toUpperCase())
//             called with '  chai ' gives 'CHAI'
//             pipe(Math.max, (n) => n * 2) called with
//             (1, 5, 3) gives 10
//   Edge:     pipe() with no steps returns a function that
//             gives back its first argument unchanged
//
// Careful: if any step is not a function, pipe itself throws a
// TypeError straight away, before anything is called.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function pipe(...fns) {
    throw new Error('Not implemented');
}

// Task 2: join functions right to left
//
// compose is pipe the other way round: compose(f, g, h) called
// with x gives f(g(h(x))). The LAST step gets every argument of
// the call, and the first step's value is the result.
//
//   Export:   compose(...fns)
//   Returns:  a function
//   Example:  compose((n) => n + 1, (n) => n * 10) called
//             with 2 gives 21
//   Edge:     compose() gives back its first argument, and a
//             step that is not a function throws a TypeError
//             when compose is called
//
// Careful: do not change the array of steps you were given (a
// composed function is called many times).
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function compose(...fns) {
    throw new Error('Not implemented');
}

// Task 3: clean a messy orders list
//
// Take a list like rawOrders and return a clean new list. Do
// these five steps, in this order:
//   1. Drop orders whose status is cancelled. Ignore case and
//      spaces around it (' CANCELLED ' is cancelled too).
//   2. Turn amount into a number of rupees. A number stays as
//      it is. Text like '₹1,250' or '₹ 2,000' loses its ₹,
//      commas and spaces ('₹89.50' gives 89.5). If the result
//      is not a real number ('N/A', ''), drop the order.
//   3. If an id appears more than once, keep only the first.
//   4. Tidy the customer name: no spaces around it, one space
//      between words, each word with a capital first letter
//      and the rest small ('  priya   sharma ' gives
//      'Priya Sharma').
//   5. Sort by amount, highest first. Equal amounts keep the
//      order they had.
// Each order in the result is a NEW object with exactly three
// keys: id, customer and amount. Do not change the input.
//
//   Export:   cleanOrders(orders)
//   Returns:  an array of { id, customer, amount }
//   Example:  cleanOrders(rawOrders) gives
//             [{ id: 'A103', customer: 'Anita Rao',
//                amount: 2000 },
//              { id: 'A101', customer: 'Priya Sharma',
//                amount: 1250 },
//              { id: 'A105', customer: 'Meera Iyer',
//                amount: 89.5 }]
//   Edge:     an empty list gives []
//
// Build it as a pipe of small steps, one function per step. The
// check only tests the result, but you will see why this is
// the easy way.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function cleanOrders(orders) {
    throw new Error('Not implemented');
}

// Task 4 (interview question): curry
//
// curry(fn) returns a curried version of fn. It collects
// arguments over one or more calls, in any groups. As soon as
// it has at least fn.length arguments, it calls fn with ALL of
// them (extras too) and returns fn's result. Until then each
// call returns a new function that waits for more.
//
//   Export:   curry(fn)
//   Returns:  a function
//   Example:  const volume = curry((l, w, h) => l * w * h);
//             volume(2)(3)(4), volume(2, 3)(4) and
//             volume(2, 3, 4) all give 24
//   Edge:     a call with no arguments just waits; a function
//             with no parameters runs on the first call
//
// Careful: partials must be reusable. After byTwo = volume(2),
// byTwo(3)(4) gives 24 and byTwo(5)(1) gives 10, in any order,
// as many times as you like. Never keep the arguments in one
// shared array.
//
// The interviewer will ask: where are the arguments kept
// between calls, and why does a shared array break reuse?
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function curry(fn) {
    throw new Error('Not implemented');
}

// Task 5: curry with placeholders
//
// Like curry, but any argument can be the placeholder __ (the
// export above). A placeholder holds a place for an argument
// that comes later. When a call arrives, its arguments first
// fill the holes from left to right, and any left over go on
// the end. A new argument that is itself __ leaves its hole
// open. fn runs once the first fn.length places are all filled
// with real values (never with __).
//
//   Export:   curryWithGaps(fn)
//   Returns:  a function
//   Example:  const join3 = curryWithGaps(
//               (a, b, c) => `${a}-${b}-${c}`);
//             join3(__, 'b')('a', 'c') gives 'a-b-c'
//             join3(__, __, 'c')('a')('b') gives 'a-b-c'
//             join3(__, 'b')(__, 'c')('a') gives 'a-b-c'
//   Edge:     join3(__, __, __) still waits; partials can be
//             reused like in task 4
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function curryWithGaps(fn) {
    throw new Error('Not implemented');
}
