import type {CustomFont, Font} from '../lib/fonts.ts';
import type {Cursor} from '../lib/cursors.ts';
import type {Format} from '../lib/format.ts';
import type {GradientType} from '../lib/gradient-types.ts';
import type {Mode} from '../lib/modes.ts';

/** An entry of the undo stack. */
export interface UndoSnapshot {
    /** Serialized paper.js project. */
    json: unknown;
    /** Format of the editor that produced the snapshot. */
    paintEditorFormat: Format;
}

/**
 * A Redux action understood (or at least tolerated) by the paint editor.
 *
 * The editor's action namespace is also addressable by other applications
 * (the GUI and its addons dispatch raw actions), so payloads are declared as
 * optional and each reducer validates what it consumes.
 */
export interface PaintAction {
    type: string;

    // Drawing tools.
    brushSize?: number;
    eraserSize?: number;
    strokeWidth?: number;

    // Color swatches.
    color?: string | null;
    gradientType?: GradientType;
    index?: number;

    // Selection.
    selectedItems?: paper.Item[];
    bitmapMode?: boolean;

    // Tools and modes.
    mode?: Mode;
    previousMode?: paper.Tool | null;
    callback?: ((color: string) => void) | undefined;

    // Undo/redo and formats.
    snapshot?: UndoSnapshot;
    format?: Format | null;

    // Layout, theme and modals.
    layout?: 'ltr' | 'rtl';
    theme?: string;
    modal?: string;

    // Fonts.
    font?: Font;
    fonts?: CustomFont[];

    // Item state.
    filled?: boolean;
    hoveredItemId?: number | null;
    textEditTargetId?: number | null;

    // Canvas state.
    viewBounds?: paper.Matrix;
    zoomLevel?: paper.Matrix;
    zoomLevelId?: string;
    clipboardItems?: paper.Item[];
    cursorString?: Cursor;
}
