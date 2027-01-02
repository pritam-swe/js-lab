// Day 7: Log streams

/**
 * A pretend log file: an async iterable of text chunks, like the ones
 * a file stream gives you. Chunks cut lines anywhere.
 */
export async function* sampleChunks() {
    yield '2026-12-01T10:00:01Z INFO payments 120ms Paid order 101\n2026-12-01T10:00:02Z ERR';
    yield 'OR payments 2300ms Gateway timeout for order 102\n';
    yield '2026-12-01T10:00:03Z WARN search 640ms Slow query\n\nnot a log line\n';
    yield '2026-12-01T10:00:04Z ERROR auth 15ms Bad token';
}

/**
 * Turns text chunks into lines, one at a time, reading only as many
 * chunks as it needs. A line cut across two chunks comes out whole.
 *   lines(sampleChunks()) // '2026-12-01T10:00:01Z INFO payments 120ms Paid order 101', ...
 * @param {AsyncIterable<string>} chunks
 * @returns {AsyncGenerator<string>}
 */
export async function* lines(chunks) {
    let rest = '';
    for await (const chunk of chunks) {
        const parts = (rest + chunk).split('\n');
        rest = parts.pop();
        for (const line of parts) yield line.endsWith('\r') ? line.slice(0, -1) : line;
    }
    if (rest !== '') yield rest.endsWith('\r') ? rest.slice(0, -1) : rest;
}

const LINE = /^(\S+) (DEBUG|INFO|WARN|ERROR) (\S+) (\d+)ms (.*)$/;

/**
 * Turns lines into log entries and skips lines that are not log lines.
 *   { time: '2026-12-01T10:00:01Z', level: 'INFO', service: 'payments', ms: 120, message: 'Paid order 101' }
 * @param {AsyncIterable<string>} source
 */
export async function* parseLogs(source) {
    for await (const line of source) {
        const m = LINE.exec(line);
        if (!m) continue;
        const [, time, level, service, ms, message] = m;
        yield { time, level, service, ms: Number(ms), message };
    }
}

/**
 * Reads every entry and returns the totals.
 *   { count: 3, byLevel: { INFO: 1, ERROR: 2 }, slowest: <the entry with the most ms> }
 * @param {AsyncIterable<object>} entries
 */
export async function summarize(entries) {
    const byLevel = {};
    let count = 0;
    let slowest = null;
    for await (const entry of entries) {
        count++;
        byLevel[entry.level] = (byLevel[entry.level] ?? 0) + 1;
        if (!slowest || entry.ms > slowest.ms) slowest = entry;
    }
    return { count, byLevel, slowest };
}

/**
 * Yields the first n items of source, then stops and closes it.
 * Reads exactly n items, never one more.
 * @param {AsyncIterable<any>} source
 * @param {number} n
 */
export async function* take(source, n) {
    if (n <= 0) return;
    let given = 0;
    for await (const item of source) {
        yield item;
        if (++given >= n) return; // leaving the loop calls source.return(), so its finally runs
    }
}

async function* where(source, test) {
    for await (const item of source) if (test(item)) yield item;
}

/**
 * The first `limit` ERROR entries that took at least minMs, read lazily:
 * no chunk is read after the last one needed.
 * @param {AsyncIterable<string>} chunks
 * @param {{ minMs: number, limit: number }} options
 */
export async function slowErrors(chunks, { minMs, limit }) {
    const found = [];
    const errors = where(parseLogs(lines(chunks)), (e) => e.level === 'ERROR' && e.ms >= minMs);
    for await (const entry of take(errors, limit)) found.push(entry);
    return found;
}
