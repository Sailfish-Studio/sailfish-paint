const Cursors = {
    DEFAULT: 'default',
    GRAB: 'grab',
    GRABBING: 'grabbing',
    NONE: 'none',
    RESIZE_EW: 'ew-resize',
    RESIZE_NS: 'ns-resize',
    RESIZE_NESW: 'nesw-resize',
    RESIZE_NWSE: 'nwse-resize'
} as const;

export type Cursor = (typeof Cursors)[keyof typeof Cursors];

/** Type guard for CSS cursor strings supported by the editor. */
const isCursor = (value: unknown): value is Cursor =>
    typeof value === 'string' && Object.values(Cursors).some(cursor => cursor === value);

export {isCursor};
export default Cursors;
