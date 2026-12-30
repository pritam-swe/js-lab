// Day 4: Retry with back-off
//
// Two exports today. Task 1 is backoffDelay, a small pure
// function. Tasks 2 to 5 grow ONE function, retry, one feature
// at a time, and each task has its own Check. Write your code
// in place of the throw lines.
//
// The check uses fake timers, so use setTimeout and
// clearTimeout for every wait (no busy loops, no Date.now).

// Task 1: how long to wait after a failure
//
// After attempt number attempt (1, 2, 3 ...) fails, wait
// base * factor ** (attempt - 1) ms, but never more than max.
// With jitter true, wait a random WHOLE number of ms from 0 up
// to (not including) that delay instead: round random() times
// the delay down. random is a function giving a number from 0
// to 1, Math.random when not given.
//
//   Export:   backoffDelay(attempt, options)
//   Options:  base 100, factor 2, max Infinity, jitter false,
//             random Math.random (these are the defaults)
//   Returns:  a number of milliseconds
//   Example:  backoffDelay(1) gives 100, backoffDelay(3) 400
//             backoffDelay(5, { max: 500 }) gives 500
//             backoffDelay(3, { jitter: true,
//               random: () => 0.5 }) gives 200
//   Edge:     options may be missing completely
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function backoffDelay(attempt, options) {
    throw new Error('Not implemented');
}

// retry(fn, options) returns a promise. It calls fn until fn
// succeeds, and waits longer after each failure.
//
// Task 2 (interview question): try again, wait longer
//
// Call fn(attempt), with attempt counting from 1. fn may return
// a value, return a promise, or throw. If it succeeds, resolve
// with its value. If it fails and attempts are left, wait
// backoffDelay(attempt, options) ms (pass the same options
// through, so base, factor, max, jitter and random work), then
// try again. After options.attempts tries (default 3), reject
// with the LAST error.
//
//   Example:  with fn failing twice, then giving 'paid':
//             retry(fn) calls it at 0 ms, 100 ms and 300 ms,
//             and resolves with 'paid'
//   Edge:     attempts: 1 means no retry at all
//
// The interviewer will ask: why exponential back-off, and why
// add jitter when a thousand clients fail at once?
//
// Task 3: only retry what can succeed
//
// - options.retryIf(error, attempt): when it returns false,
//   reject with that error at once (a 400 Bad Request will
//   never succeed). Not given means retry every error.
// - options.onRetry(error, attempt, delay): call it just
//   before each wait, with the delay you are about to wait.
//   Never call it after the last attempt or when retryIf said
//   no.
//
// Task 4: a time limit per attempt
//
// - Every attempt gets its OWN AbortSignal: call
//   fn(attempt, signal). Make a new AbortController each time.
// - options.timeout (ms): if an attempt has not finished in
//   time, it fails with an Error whose name is 'TimeoutError'
//   and message is 'Attempt 2 timed out after 1000 ms' (with
//   the real numbers). Abort that attempt's signal with this
//   error. A late answer from that attempt is ignored.
// - Clear every timer you no longer need.
//
// Task 5: cancel from outside
//
// options.signal is the caller's AbortSignal. When it aborts,
// reject at once with options.signal.reason and stop: no more
// attempts, no waits left running.
// - Already aborted: reject without ever calling fn.
// - Aborted during a wait: clear the wait's timer.
// - Aborted during an attempt: abort that attempt's signal too,
//   with the same reason, and clear its time limit.
// - Aborted after retry finished: nothing happens.
//
// Stuck? Press "What do I do next?" under a task.
export async function retry(fn, options) {
    throw new Error('Not implemented');
}
