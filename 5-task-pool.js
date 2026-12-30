// Day 5: Task pool
//
// Four exports, six tasks. Tasks 1 and 2 are both promisePool,
// and tasks 5 and 6 are both createTokenBucket. Write your code
// in place of the throw lines, then press Check.
//
// A "task" today is a FUNCTION that starts some work and
// returns a value or a promise, like () => fetch(url). Holding
// the function, not the promise, is what lets you decide WHEN
// the work starts.

// Task 1 (interview question): a promise pool
//
// Run the tasks with at most limit of them running at once.
// Start limit tasks straight away; each time one finishes,
// start the next one that has not started yet. Resolve with
// all the results in the SAME ORDER as tasks (not the order
// they finished). A task may return a plain value.
//
//   Export:   promisePool(tasks, limit)
//   Returns:  a promise of an array of results
//   Example:  promisePool([() => 'a', async () => 'b'], 1)
//             gives ['a', 'b']
//   Edge:     no tasks gives []; a limit that is not a whole
//             number from 1 (0, 1.5, '2') rejects with a
//             RangeError
//
// The interviewer will ask: fetch 100 URLs, at most 5 at a
// time, results in order. Why is Promise.all not enough?
//
// Task 2: stop at the first failure
//
// If any task fails (rejects or throws), promisePool rejects
// with that first error, and NO new task starts after it, even
// when a slot frees up. Tasks already running may finish, but
// their results are not used.
//
// Stuck? Press "What do I do next?" under a task.
export async function promisePool(tasks, limit) {
    throw new Error('Not implemented');
}

// Task 3: run everything, report everything
//
// Like promisePool (same limit, same order, same RangeError),
// but every task runs and the promise never rejects. Each
// result is an object like Promise.allSettled gives:
// { status: 'fulfilled', value } or
// { status: 'rejected', reason }.
//
//   Export:   settlePool(tasks, limit)
//   Returns:  a promise of an array of result objects
//   Example:  settlePool([() => 1, () => { throw e; }], 2)
//             gives [{ status: 'fulfilled', value: 1 },
//                    { status: 'rejected', reason: e }]
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export async function settlePool(tasks, limit) {
    throw new Error('Not implemented');
}

// Task 4: a limiter you keep
//
// createLimiter(limit) returns a function, call it run. run(fn,
// ...args) returns a promise of fn(...args), but fn starts only
// when fewer than limit functions of this limiter are running.
// Otherwise the call waits in a queue: first in, first out.
// When fn throws straight away, the promise rejects and the
// slot is free again.
// The returned function also has two read-only properties:
// activeCount (running now) and pendingCount (waiting).
//
//   Export:   createLimiter(limit)
//   Returns:  a function with activeCount and pendingCount
//   Example:  const run = createLimiter(2);
//             run(getUser, 7) calls getUser(7) when a slot is
//             free and resolves with its result
//   Edge:     a bad limit throws a RangeError straight away
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function createLimiter(limit) {
    throw new Error('Not implemented');
}

// Task 5: a token bucket
//
// A bucket holds at most capacity tokens and starts full. It
// gains refillPerSecond tokens every second, bit by bit (half a
// token after half the time), never above capacity. Work the
// refill out from Date.now() when someone asks, no timers.
//
//   bucket.tokens       how many tokens there are now (may
//                       have a fraction)
//   bucket.tryTake(n)   takes n tokens (default 1) and returns
//                       true, or takes nothing and returns
//                       false when there are not enough
//
//   Export:   createTokenBucket({ capacity, refillPerSecond })
//   Example:  with capacity 3 and refillPerSecond 2, three
//             tryTake() calls give true, the fourth false, and
//             500 ms later one more gives true
//   Edge:     n of 0 or less, or more than capacity, throws a
//             RangeError (it could never work)
//
// Task 6: wait for a token
//
//   bucket.take(n)      returns a promise that resolves when n
//                       tokens (default 1) have been taken
//
// Waiters are served first come, first served: a small take
// never jumps ahead of a big one that is waiting, and tryTake
// returns false while anyone waits. Do not poll: set ONE timer
// for exactly when the first waiter can be served, and leave
// no timer behind when nobody waits. A count that could never
// work rejects with a RangeError.
//
//   Example:  capacity 2, refillPerSecond 2: four take() calls
//             resolve at 0, 0, 500 and 1000 ms
//
// Stuck? Press "What do I do next?" under a task.
export function createTokenBucket(options) {
    throw new Error('Not implemented');
}
