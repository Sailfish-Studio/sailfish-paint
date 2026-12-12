/**
 * Binds the listed methods of `instance` to itself, in place.
 */
const bindAll = <T extends object>(instance: T, methods: readonly (keyof T)[]): T => {
    for (const method of methods) {
        const value = instance[method];
        if (typeof value === 'function') {
            (instance as Record<keyof T, unknown>)[method] =
                (value as (...args: unknown[]) => unknown).bind(instance) as T[keyof T];
        }
    }
    return instance;
};

export default bindAll;
export {bindAll};
