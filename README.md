# Notes and Files
1. [Pipelines - Closures](./1-pipelines.js)
2. [Immutable Paths - ](./2-immutable-paths.js)
3. [Undo Redo](./3-undo-redo.js)
4. [Retry with backoff and jitter](./4-retry-with-backoff.js)
5. [Task Pool](./5-task-pool.js)

---

All Notes: [Here](https://drive.google.com/drive/folders/1ffR27y7fYtBIoli6RbK7u9q0SbhLn9Qq)


# Chapter 4: Retry with Back-off — Tasks
- Retry Timing Rules: Full Backoff and Jitter
## 1. `backoffDelay`: how long to wait after a failure

Write `backoffDelay(attempt, options)`. `attempt` is the number of the attempt that just failed, from 1. Return `base` times `factor` to the power of `(attempt minus 1)`, but never more than `max`. The options and their defaults are: `base` `100`, `factor` `2`, `max` `Infinity`, `jitter` `false`, `random` `Math.random`. `options` may be missing completely.

With `jitter` `true`, return a random whole number from `0` up to, but not including, that delay: `random()` times the delay, rounded down. `random` is a function giving a number from `0` to `1`.

So `backoffDelay(1)` is `100`, `backoffDelay(3)` is `400`, `backoffDelay(5, { max: 500 })` is `500`, and `backoffDelay(3, { jitter: true, random: a function giving 0.5 })` is `200`.

### Task 1 Starter Comments (`exercise.js`)

```js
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
```

---

## 2. [Interview] `retry`, try again and wait longer

Write `retry(fn, options)`. It returns a promise. Call `fn(attempt)`, with `attempt` counting from `1`. `fn` may return a value, return a promise, or throw. When it succeeds, resolve with its value.

When it fails and attempts are left, wait `backoffDelay(attempt, options)` ms with `setTimeout`, passing the same options so `base`, `factor`, `max`, `jitter` and `random` work, then try again. After `options.attempts` tries (default `3`), reject with the last error. `attempts` `1` means no retry at all. `options` may be missing.

For example, with an `fn` that fails twice and then gives `paid`, `retry(fn)` calls it at `0 ms`, `100 ms` and `300 ms` and resolves with `paid`.

---

## 3. `retry`: only retry what can succeed

Add two options to `retry`.

- `options.retryIf(error, attempt)`: when it returns `false`, reject with that error at once, with no wait and no more attempts. Without `retryIf`, every error is retried.
- `options.onRetry(error, attempt, delay)`: call it just before each wait, with the error, the number of the attempt that failed, and the delay you are about to wait (with jitter, the real jittered delay). Never call `onRetry` after the last attempt, or when `retryIf` said no.

---

## 4. `retry`: a signal and a time limit per attempt

Give every attempt its own `AbortSignal` from a new `AbortController`, and call `fn(attempt, signal)`.

With `options.timeout` (ms), an attempt that has not finished in time fails with an `Error` whose name is `TimeoutError` and whose message is like `Attempt 2 timed out after 1000 ms`, with the real numbers. Abort that attempt's signal with this same error. A late answer from a timed-out attempt is ignored. Without a timeout, `fn` still gets a signal, which is never aborted.

Clear every timer you no longer need: when `retry` has finished, no timer of yours may be left waiting.

---

## 5. `retry`: cancel from outside with an `AbortSignal`

Support `options.signal`, the caller's `AbortSignal`. When it aborts, reject at once with `options.signal.reason` and stop: no more attempts and no timers left running.

If it is already aborted, reject without ever calling `fn`. If it aborts during a wait, clear the wait's timer. If it aborts during an attempt, abort that attempt's own signal too, with the same reason, and clear the attempt's time limit. An abort after `retry` has finished changes nothing.