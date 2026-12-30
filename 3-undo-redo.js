// Day 3: Undo and redo
//
// Today you build ONE tool, createHistory, and the five tasks
// add to it one feature at a time. Each task has its own
// Check, so finish task 1, press Check, then go on. Replace the
// throw line with your code.
//
// createHistory(initial, options) returns a history object for
// any value: text in an editor, a form, a drawing. Keep its
// stacks private inside the function (in the closure), not as
// properties anyone can change.
//
// Task 1 (interview question): undo and redo
//
//   h.present     the current value (a getter)
//   h.set(value)  makes value the present, returns it
//   h.undo()      goes one step back, returns the present
//   h.redo()      goes one step forward, returns the present
//   h.canUndo     true when there is something to undo
//   h.canRedo     true when there is something to redo
//
//   Example:  const h = createHistory('');
//             h.set('Hi'); h.set('Hi there');
//             h.undo() gives 'Hi', h.redo() gives 'Hi there'
//   Edge:     undo with nothing to undo (and redo with nothing
//             to redo) changes nothing and returns the present
//
// Careful: a new set after an undo drops everything you could
// have redone (like any editor). Values are kept as they are,
// never copied. Two histories never share anything.
//
// The interviewer will ask: design undo and redo. Why are two
// stacks enough?
//
// Task 2: updater functions, no empty steps, a limit
//
// - set also takes a function: h.set((n) => n + 1) calls it
//   with the present and uses what it returns.
// - If the new value is the same as the present (Object.is),
//   set records nothing, keeps the redo stack, and returns the
//   present.
// - options.limit is the most undo steps kept. When there are
//   more, the oldest are dropped. No limit given means no
//   limit. limit 0 keeps no undo steps at all.
//
//   Example:  const l = createHistory(0, { limit: 3 });
//             after l.set(1) ... l.set(6), you can undo only
//             three times: to 5, 4 and 3
//
// Task 3: batches
//
//   h.batch(fn)   calls fn() and returns what fn returns
//
// Every set inside fn changes the present straight away, but
// the whole batch becomes ONE undo step. A batch inside a
// batch is part of the outer one. If the present at the end is
// the same as at the start (Object.is), nothing is recorded.
// If fn throws, the present goes back to what it was before the
// batch, nothing is recorded, and the error is thrown on.
// undo, redo and jump inside a batch throw an Error.
//
//   Example:  h.batch(() => { h.set(a); h.set(b); });
//             then ONE undo goes back to before a
//
// Task 4: a timeline you can jump around
//
//   h.timeline()  returns { states, index }: states is a NEW
//                 array of every state, oldest first (undo
//                 steps, the present, then redo steps), and
//                 index is where the present is in it
//   h.jump(i)     makes states[i] the present and returns it;
//                 the states before i can be undone, the ones
//                 after can be redone
//
//   Example:  set 'v1', 'v2', 'v3' on createHistory('v0'),
//             then undo: timeline() gives
//             { states: ['v0', 'v1', 'v2', 'v3'], index: 2 }
//   Edge:     jump to an index that is not a whole number in
//             range throws a RangeError
//
// Task 5: listeners
//
//   h.subscribe(listener)  returns an unsubscribe function
//
// Call every listener with the present after each REAL change:
// a set that records, undo, redo, a jump to a different index,
// and the end of a batch (once, only if it changed). Never call
// them for changes that do nothing, during a batch, or for a
// batch that threw. Calling unsubscribe twice is fine.
//
// Stuck? Press "What do I do next?" under a task.
export function createHistory(initial, options) {
    throw new Error('Not implemented');
}
