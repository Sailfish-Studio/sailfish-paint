/* DO NOT EDIT
@todo This file is copied from GUI and should be pulled out into a shared library.
See https://github.com/LLK/scratch-paint/issues/13 */

interface TouchLike {
    clientX: number;
    clientY: number;
}

interface EventWithTouches {
    touches?: ArrayLike<TouchLike> | undefined;
    changedTouches?: ArrayLike<TouchLike> | undefined;
    clientX?: number | undefined;
    clientY?: number | undefined;
}

const getEventXY = (e: EventWithTouches): {x: number; y: number} => {
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    if (touch) {
        return {x: touch.clientX, y: touch.clientY};
    }
    return {x: e.clientX || 0, y: e.clientY || 0};
};

export type {EventWithTouches};

export {
    getEventXY
};
