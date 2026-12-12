/**
 * Returns a shallow copy of `object` without `keys`.
 */
const omit = <T extends Record<string, unknown>>(object: T, keys: string | readonly string[]): Partial<T> => {
    const excluded = new Set(typeof keys === 'string' ? [keys] : keys);
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(object)) {
        if (!excluded.has(key)) out[key] = object[key];
    }
    return out as Partial<T>;
};

export default omit;
export {omit};
