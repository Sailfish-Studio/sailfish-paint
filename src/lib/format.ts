import keyMirror from './key-mirror.ts';

const Formats = keyMirror({
    BITMAP: null,
    VECTOR: null,
    // Format changes which should not trigger conversions, for instance undo
    BITMAP_SKIP_CONVERT: null,
    VECTOR_SKIP_CONVERT: null
});

export type Format = (typeof Formats)[keyof typeof Formats];

/** Type guard for format strings. */
const isFormat = (value: unknown): value is Format =>
    typeof value === 'string' && value in Formats;

const isVector = (format: Format | null | undefined): boolean =>
    format === Formats.VECTOR || format === Formats.VECTOR_SKIP_CONVERT;

const isBitmap = (format: Format | null | undefined): boolean =>
    format === Formats.BITMAP || format === Formats.BITMAP_SKIP_CONVERT;

export {
    Formats as default,
    isFormat,
    isVector,
    isBitmap
};
