// Day 2: Immutable paths

// A small app state, like the one a Redux store or a React
// component keeps.
export const state = {
    user: { name: 'Asha Kulkarni', city: 'Pune' },
    cart: {
        items: [
            { sku: 'TEA-250', qty: 1, price: 180 },
            { sku: 'MUG-01', qty: 2, price: 250 },
        ],
        coupon: null,
    },
    settings: { theme: 'dark' },
};

/**
 * Turns a path into an array of keys. Bracket numbers become numbers.
 *   toPath('cart.items[1].qty') // ['cart', 'items', 1, 'qty']
 * @param {string | (string | number)[]} path
 * @returns {(string | number)[]}
 */
export function toPath(path) {
    if (Array.isArray(path)) return [...path];
    const keys = [];
    for (const [, word, index] of path.matchAll(/([^.[\]]+)|\[(\d+)\]/g)) {
        keys.push(index !== undefined ? Number(index) : word);
    }
    return keys;
}

const isObject = (v) => typeof v === 'object' && v !== null;

/**
 * Reads a value by path. Missing on the way, or undefined at the end, gives the fallback.
 *   getIn(state, 'cart.items[0].sku') // 'TEA-250'
 * @param {any} obj
 * @param {string | (string | number)[]} path
 * @param {any} [fallback]
 */
export function getIn(obj, path, fallback) {
    let current = obj;
    for (const key of toPath(path)) {
        if (current === null || current === undefined) return fallback;
        current = current[key];
    }
    return current === undefined ? fallback : current;
}

/**
 * Freezes an object and everything inside it. Safe with cycles.
 * @template T
 * @param {T} value
 * @returns {T} the same value
 */
export function deepFreeze(value, seen = new WeakSet()) {
    if (!isObject(value) || seen.has(value)) return value;
    seen.add(value);
    for (const key of Reflect.ownKeys(value)) deepFreeze(value[key], seen);
    return Object.freeze(value);
}

// A shallow copy that stays an array when it was one.
const copy = (v) => (Array.isArray(v) ? [...v] : { ...v });

/**
 * Changes the value at path with fn, copying only the containers on the path.
 * Everything else is shared with the old object. No change gives back obj itself.
 * @param {any} obj
 * @param {string | (string | number)[]} path
 * @param {(current: any) => any} fn
 */
export function updateIn(obj, path, fn) {
    const keys = toPath(path);
    const step = (node, i) => {
        if (i === keys.length) return fn(node);
        const key = keys[i];
        // Missing or not a container: start a new one, an array when the next key is a number.
        const container = isObject(node) ? node : typeof key === 'number' ? [] : {};
        const before = container[key];
        const after = step(before, i + 1);
        if (Object.is(before, after) && container === node) return node;
        const next = copy(container);
        next[key] = after;
        return next;
    };
    return step(obj, 0);
}

/**
 * Sets the value at path without changing obj. Unchanged branches are shared.
 *   setIn(state, 'cart.items[1].qty', 3).user === state.user // true
 * @param {any} obj
 * @param {string | (string | number)[]} path
 * @param {any} value
 */
export function setIn(obj, path, value) {
    return updateIn(obj, path, () => value);
}

/**
 * Removes the key at the end of path. In an array the later items move down.
 * A path that is not there gives back obj itself.
 * @param {any} obj
 * @param {string | (string | number)[]} path
 */
export function removeIn(obj, path) {
    const keys = toPath(path);
    if (keys.length === 0) return undefined;
    const step = (node, i) => {
        if (!isObject(node) || !Object.hasOwn(node, keys[i])) return node;
        const key = keys[i];
        if (i === keys.length - 1) {
            if (Array.isArray(node)) return node.toSpliced(key, 1);
            const { [key]: _removed, ...rest } = node;
            return rest;
        }
        const after = step(node[key], i + 1);
        if (after === node[key]) return node;
        const next = copy(node);
        next[key] = after;
        return next;
    };
    return step(obj, 0);
}
