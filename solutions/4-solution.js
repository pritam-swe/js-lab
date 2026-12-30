// Day 4: Retry with back-off

/**
 * How long to wait after a failed attempt: base * factor ** (attempt - 1), at most max.
 * With jitter, a random whole number from 0 up to (not including) that delay.
 *   backoffDelay(3) // 400
 *   backoffDelay(3, { jitter: true, random: () => 0.5 }) // 200
 * @param {number} attempt the attempt that just failed, from 1
 * @param {{ base?: number, factor?: number, max?: number, jitter?: boolean, random?: () => number }} [options]
 * @returns {number} milliseconds
 */
export function backoffDelay(attempt, { base = 100, factor = 2, max = Infinity, jitter = false, random = Math.random } = {}) {
    const delay = Math.min(max, base * factor ** (attempt - 1));
    return jitter ? Math.floor(random() * delay) : delay;
}

// A promise that resolves after ms, or rejects at once when signal aborts.
function wait(ms, signal) {
    return new Promise((resolve, reject) => {
        const onAbort = () => {
            clearTimeout(timer);
            reject(signal.reason);
        };
        const timer = setTimeout(() => {
            signal?.removeEventListener('abort', onAbort);
            resolve();
        }, ms);
        signal?.addEventListener('abort', onAbort, { once: true });
    });
}

// Runs one attempt with its own AbortSignal, a time limit and the caller's signal.
function runAttempt(fn, attempt, timeout, signal) {
    return new Promise((resolve, reject) => {
        const controller = new AbortController();
        let timer;
        const finish = (settle, value) => {
            clearTimeout(timer);
            signal?.removeEventListener('abort', onAbort);
            settle(value);
        };
        const onAbort = () => {
            controller.abort(signal.reason);
            finish(reject, signal.reason);
        };
        if (timeout !== undefined) {
            timer = setTimeout(() => {
                const error = new Error(`Attempt ${attempt} timed out after ${timeout} ms`);
                error.name = 'TimeoutError';
                controller.abort(error);
                finish(reject, error);
            }, timeout);
        }
        signal?.addEventListener('abort', onAbort, { once: true });
        try {
            // A late result after a time-out or abort is ignored: a promise settles only once.
            Promise.resolve(fn(attempt, controller.signal)).then(
                (value) => finish(resolve, value),
                (error) => finish(reject, error),
            );
        } catch (error) {
            finish(reject, error);
        }
    });
}

/**
 * Calls fn until it succeeds, waiting longer after each failure.
 *   await retry((attempt, signal) => fetchInvoice(42, { signal }), { attempts: 4, timeout: 2000 })
 * @template T
 * @param {(attempt: number, signal: AbortSignal) => T | Promise<T>} fn
 * @param {{ attempts?: number, base?: number, factor?: number, max?: number, jitter?: boolean,
 *   random?: () => number, retryIf?: (error: any, attempt: number) => boolean,
 *   onRetry?: (error: any, attempt: number, delay: number) => void,
 *   timeout?: number, signal?: AbortSignal }} [options]
 * @returns {Promise<T>}
 */
export async function retry(fn, options = {}) {
    const { attempts = 3, retryIf = () => true, onRetry, timeout, signal, ...backoff } = options;
    if (signal?.aborted) throw signal.reason;
    for (let attempt = 1; ; attempt++) {
        try {
            return await runAttempt(fn, attempt, timeout, signal);
        } catch (error) {
            if (signal?.aborted) throw signal.reason;
            if (attempt >= attempts || !retryIf(error, attempt)) throw error;
            const delay = backoffDelay(attempt, backoff);
            onRetry?.(error, attempt, delay);
            await wait(delay, signal);
        }
    }
}
