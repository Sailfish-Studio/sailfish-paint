/**
 * Builds an object whose keys and values are the same string.
 */
const keyMirror = <const T extends Record<string, unknown>>(object: T): {[K in keyof T]: K} => {
    const out: Record<string, string> = {};
    for (const key of Object.keys(object)) {
        out[key] = key;
    }
    return out as {[K in keyof T]: K};
};

export default keyMirror;
export {keyMirror};
