// Day 5: Task pool

const checkLimit = (limit) => {
    if (!Number.isInteger(limit) || limit < 1) throw new RangeError(`limit must be a whole number from 1, got ${limit}`);
};

/**
 * Runs tasks with at most `limit` running at once. Results come back in input order.
 * Rejects with the first error, and starts no new task after it.
 *   await promisePool([() => getUser(1), () => getUser(2), () => getUser(3)], 2)
 * @template T
 * @param {(() => T | Promise<T>)[]} tasks
 * @param {number} limit
 * @returns {Promise<T[]>}
 */
export async function promisePool(tasks, limit) {
    checkLimit(limit);
    const results = new Array(tasks.length);
    let next = 0;
    let failed = false;
    // Each worker takes the next task as soon as its last one is done.
    const worker = async () => {
        while (!failed && next < tasks.length) {
            const i = next++;
            try {
                results[i] = await tasks[i]();
            } catch (error) {
                failed = true;
                throw error;
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
    return results;
}

/**
 * Like promisePool, but every task runs and nothing rejects.
 * Results look like Promise.allSettled's, in input order.
 * @param {(() => any)[]} tasks
 * @param {number} limit
 * @returns {Promise<({ status: 'fulfilled', value: any } | { status: 'rejected', reason: any })[]>}
 */
export async function settlePool(tasks, limit) {
    checkLimit(limit);
    const results = new Array(tasks.length);
    let next = 0;
    const worker = async () => {
        while (next < tasks.length) {
            const i = next++;
            try {
                results[i] = { status: 'fulfilled', value: await tasks[i]() };
            } catch (reason) {
                results[i] = { status: 'rejected', reason };
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
    return results;
}

/**
 * A limiter you keep: limit(fn, ...args) runs fn(...args) when a slot is free.
 *   const limit = createLimiter(2);
 *   const users = await Promise.all(ids.map((id) => limit(getUser, id)));
 * @param {number} limit
 */
export function createLimiter(limit) {
    checkLimit(limit);
    let active = 0;
    const queue = [];

    const startNext = () => {
        if (active >= limit || queue.length === 0) return;
        active++;
        const { fn, args, resolve, reject } = queue.shift();
        const done = (settle, value) => {
            active--;
            settle(value);
            startNext();
        };
        (async () => fn(...args))().then(
            (value) => done(resolve, value),
            (error) => done(reject, error),
        );
    };

    const run = (fn, ...args) =>
        new Promise((resolve, reject) => {
            queue.push({ fn, args, resolve, reject });
            startNext();
        });

    Object.defineProperties(run, {
        activeCount: { get: () => active },
        pendingCount: { get: () => queue.length },
    });
    return run;
}

/**
 * A token bucket: holds up to `capacity` tokens and gains `refillPerSecond` every second.
 *   const bucket = createTokenBucket({ capacity: 5, refillPerSecond: 10 });
 *   bucket.tryTake() // true while tokens last
 *   await bucket.take() // waits for a token
 * @param {{ capacity: number, refillPerSecond: number }} options
 */
export function createTokenBucket({ capacity, refillPerSecond }) {
    let tokens = capacity;
    let last = Date.now();
    const waiting = []; // { n, resolve }, first come first served
    let timer = null;

    const refill = () => {
        const now = Date.now();
        tokens = Math.min(capacity, tokens + ((now - last) * refillPerSecond) / 1000);
        last = now;
    };

    const checkCount = (n) => {
        if (!(n > 0) || n > capacity) throw new RangeError(`Cannot take ${n} tokens from a bucket of ${capacity}`);
    };

    // Hands tokens to waiters in order, then sleeps until the next one can be served.
    const serve = () => {
        timer = null;
        refill();
        while (waiting.length > 0 && tokens >= waiting[0].n) {
            const { n, resolve } = waiting.shift();
            tokens -= n;
            resolve();
        }
        if (waiting.length > 0) {
            const ms = Math.ceil(((waiting[0].n - tokens) * 1000) / refillPerSecond);
            timer = setTimeout(serve, ms);
        }
    };

    return {
        get tokens() {
            refill();
            return tokens;
        },
        tryTake(n = 1) {
            checkCount(n);
            refill();
            // Waiters come first: no jumping the queue.
            if (waiting.length > 0 || tokens < n) return false;
            tokens -= n;
            return true;
        },
        take(n = 1) {
            try {
                checkCount(n);
            } catch (error) {
                return Promise.reject(error);
            }
            return new Promise((resolve) => {
                waiting.push({ n, resolve });
                if (timer === null) serve();
            });
        },
    };
}
