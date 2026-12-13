import keyMirror from './key-mirror.ts';

const vectorModesObj = {
    BRUSH: null,
    ERASER: null,
    LINE: null,
    FILL: null,
    SELECT: null,
    RESHAPE: null,
    OVAL: null,
    RECT: null,
    ROUNDED_RECT: null,
    TEXT: null
};
const bitmapModesObj = {
    BIT_BRUSH: null,
    BIT_LINE: null,
    BIT_OVAL: null,
    BIT_RECT: null,
    BIT_TEXT: null,
    BIT_FILL: null,
    BIT_ERASER: null,
    BIT_SELECT: null
};
const VectorModes = keyMirror(vectorModesObj);
const BitmapModes = keyMirror(bitmapModesObj);
const Modes = keyMirror({...vectorModesObj, ...bitmapModesObj});

const GradientToolsModes = keyMirror({
    FILL: null,
    SELECT: null,
    RESHAPE: null,
    OVAL: null,
    RECT: null,
    LINE: null,

    BIT_OVAL: null,
    BIT_RECT: null,
    BIT_SELECT: null,
    BIT_FILL: null,

    TEXT: null
});

export type Mode = (typeof Modes)[keyof typeof Modes];

/** Type guard for mode strings. */
const isMode = (value: unknown): value is Mode =>
    typeof value === 'string' && value in Modes;
export type VectorMode = (typeof VectorModes)[keyof typeof VectorModes];
export type BitmapMode = (typeof BitmapModes)[keyof typeof BitmapModes];

export {
    Modes as default,
    isMode,
    VectorModes,
    BitmapModes,
    GradientToolsModes
};
