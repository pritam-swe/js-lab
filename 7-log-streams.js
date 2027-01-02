// Day 7: Log streams
//
// Read a huge log without loading it all. Five tasks, one
// export each. Write each one in place of its throw line,
// then press Check. Each task's function is an async
// generator (async function*) except summarize and
// slowErrors, which are plain async functions.
//
// sampleChunks() below is a pretend log file: it yields text
// chunks the way a file stream does, cutting lines anywhere.
// Try your code on it in the terminal, for example:
//   for await (const l of lines(sampleChunks())) console.log(l)
//
// A log line has five parts, split by single spaces:
//   2026-12-01T10:00:01Z INFO payments 120ms Paid order 101
//   time                 level service ms   message (the rest)

export async function* sampleChunks() {
    yield '2026-12-01T10:00:01Z INFO payments 120ms Paid order 101\n2026-12-01T10:00:02Z ERR';
    yield 'OR payments 2300ms Gateway timeout for order 102\n';
    yield '2026-12-01T10:00:03Z WARN search 640ms Slow query\n\nnot a log line\n';
    yield '2026-12-01T10:00:04Z ERROR auth 15ms Bad token';
}

// Task 1: chunks into lines
//
// Take an async iterable of text chunks and yield one line at
// a time, without the '\n'. A line cut across two or more
// chunks comes out whole. Remove one '\r' at the end of a
// line (Windows line endings). Blank lines in the middle are
// yielded as ''. After the last chunk, the text left over is
// yielded too, unless it is ''.
//
// Be lazy: yield each line as soon as you have it. The first
// line must come out after reading only the chunk it ends in.
//
//   Export:   lines(chunks)  (an async generator)
//   Yields:   strings
//   Example:  lines of ['alpha\nbe', 'ta\n'] are
//             'alpha', 'beta'
//   Edge:     'one\n\nthree' gives 'one', '', 'three'.
//             No chunks gives nothing.
//
// Careful: splitting each chunk on its own breaks every line
// that was cut between two chunks.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export async function* lines(chunks) {
    throw new Error('Not implemented');
}

// Task 2: lines into log entries
//
// Take an async iterable of lines. For every log line, yield
// { time, level, service, ms, message }. ms is a number
// (the digits before 'ms'). message is everything after the
// space that follows ms, kept exactly as it is.
// level must be DEBUG, INFO, WARN or ERROR. Skip every line
// that does not match the format (blank lines, junk, an
// unknown level, ms that is not digits).
//
//   Export:   parseLogs(source)  (an async generator)
//   Yields:   { time, level, service, ms, message }
//   Example:  '2026-12-01T10:00:01Z INFO payments 120ms Paid
//             order 101' gives { time: '2026-12-01T10:00:01Z',
//             level: 'INFO', service: 'payments', ms: 120,
//             message: 'Paid order 101' }
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export async function* parseLogs(source) {
    throw new Error('Not implemented');
}

// Task 3: totals
//
// Read every entry from an async iterable of entries and
// return { count, byLevel, slowest }. byLevel counts entries
// per level, with the levels in the order they first appear.
// slowest is the entry with the biggest ms (the same object,
// not a copy). On a tie, keep the first one.
//
//   Export:   summarize(entries)  (an async function)
//   Returns:  a promise of { count, byLevel, slowest }
//   Example:  for the sample file: { count: 4,
//             byLevel: { INFO: 1, ERROR: 2, WARN: 1 },
//             slowest: <the 2300ms entry> }
//   Edge:     no entries gives
//             { count: 0, byLevel: {}, slowest: null }
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export async function summarize(entries) {
    throw new Error('Not implemented');
}

// Task 4 (interview question): take the first n
//
// Yield the first n items of an async iterable, then stop.
// Read exactly n items from the source, never one more, and
// close the source when you stop, so its cleanup (its
// finally block) runs. If the source has fewer than n items,
// yield them all. n of 0 or less yields nothing and reads
// nothing.
//
//   Export:   take(source, n)  (an async generator)
//   Example:  take of 'a', 'b', 'c', 'd' with n 2 gives
//             'a', 'b', and the source reads only 2 items
//
// Careful: if the caller breaks out of its own loop early,
// your source must be closed too.
//
// The interviewer will ask: how does a for await loop close
// the iterator it reads from, and when?
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export async function* take(source, n) {
    throw new Error('Not implemented');
}

// Task 5: the first slow errors
//
// Join everything into one pipeline. From an async iterable
// of chunks, return an array of the first limit entries whose
// level is ERROR and whose ms is at least minMs, in log order.
// Stop reading chunks as soon as you have limit of them, and
// close the chunk source.
//
//   Export:   slowErrors(chunks, { minMs, limit })
//             (an async function)
//   Returns:  a promise of an array of entries
//   Example:  slowErrors(sampleChunks(),
//             { minMs: 1000, limit: 5 }) gives
//             [<the 2300ms ERROR entry>]
//   Edge:     no match gives []
//
// Careful: the check counts the chunks you read. Reading the
// whole file and then cutting the array does not pass.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export async function slowErrors(chunks, { minMs, limit }) {
    throw new Error('Not implemented');
}
