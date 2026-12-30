// Day 3: Undo and redo

/**
 * A history store with undo, redo, a size limit, batches, a timeline and listeners.
 *   const h = createHistory('');
 *   h.set('Hi'); h.set('Hi there');
 *   h.undo() // 'Hi'
 *   h.redo() // 'Hi there'
 * @template T
 * @param {T} initial
 * @param {{ limit?: number }} [options]
 */
export function createHistory(initial, { limit = Infinity } = {}) {
    // Private, kept alive by the closure: nothing outside can reach these.
    let past = [];
    let present = initial;
    let future = []; // the next redo is at the end
    const listeners = new Set();
    let batchDepth = 0;
    let batchStart;

    const notify = () => {
        for (const listener of [...listeners]) listener(present);
    };

    const record = (previous) => {
        past.push(previous);
        if (past.length > limit) past = past.slice(past.length - limit);
        future = [];
    };

    const notInBatch = (what) => {
        if (batchDepth > 0) throw new Error(`Cannot ${what} inside a batch`);
    };

    return {
        get present() {
            return present;
        },
        get canUndo() {
            return past.length > 0;
        },
        get canRedo() {
            return future.length > 0;
        },

        set(next) {
            const value = typeof next === 'function' ? next(present) : next;
            if (Object.is(value, present)) return present;
            if (batchDepth > 0) {
                present = value;
                return present;
            }
            record(present);
            present = value;
            notify();
            return present;
        },

        undo() {
            notInBatch('undo');
            if (past.length === 0) return present;
            future.push(present);
            present = past.pop();
            notify();
            return present;
        },

        redo() {
            notInBatch('redo');
            if (future.length === 0) return present;
            past.push(present);
            present = future.pop();
            notify();
            return present;
        },

        batch(fn) {
            if (batchDepth === 0) batchStart = present;
            batchDepth++;
            let result;
            try {
                result = fn();
            } catch (error) {
                batchDepth--;
                if (batchDepth === 0) present = batchStart;
                throw error;
            }
            batchDepth--;
            if (batchDepth === 0 && !Object.is(present, batchStart)) {
                record(batchStart);
                notify();
            }
            return result;
        },

        timeline() {
            return { states: [...past, present, ...future.toReversed()], index: past.length };
        },

        jump(index) {
            notInBatch('jump');
            const states = [...past, present, ...future.toReversed()];
            if (!Number.isInteger(index) || index < 0 || index >= states.length) {
                throw new RangeError(`No state at index ${index}`);
            }
            if (index === past.length) return present;
            past = states.slice(0, index);
            present = states[index];
            future = states.slice(index + 1).reverse();
            notify();
            return present;
        },

        subscribe(listener) {
            listeners.add(listener);
            return () => {
                listeners.delete(listener);
            };
        },
    };
}
