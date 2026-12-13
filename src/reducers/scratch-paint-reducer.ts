import {combineReducers} from 'redux';
import modeReducer from './modes.ts';
import bitBrushSizeReducer from './bit-brush-size.ts';
import bitEraserSizeReducer from './bit-eraser-size.ts';
import brushModeReducer from './brush-mode.ts';
import eraserModeReducer from './eraser-mode.ts';
import colorReducer from './color.ts';
import clipboardReducer from './clipboard.ts';
import cursorReducer from './cursor.ts';
import customFontsReducer from './custom-fonts.ts';
import fillBitmapShapesReducer from './fill-bitmap-shapes.ts';
import fillModeReducer from './fill-mode.ts';
import fontReducer from './font.ts';
import formatReducer from './format.ts';
import hoverReducer from './hover.ts';
import layoutReducer from './layout.ts';
import modalsReducer from './modals.ts';
import selectedItemReducer from './selected-items.ts';
import textEditTargetReducer from './text-edit-target.ts';
import themeReducer from './theme.ts';
import viewBoundsReducer from './view-bounds.ts';
import undoReducer from './undo.ts';
import zoomLevelsReducer from './zoom-levels.ts';

const reducer = combineReducers({
    mode: modeReducer,
    bitBrushSize: bitBrushSizeReducer,
    bitEraserSize: bitEraserSizeReducer,
    brushMode: brushModeReducer,
    color: colorReducer,
    clipboard: clipboardReducer,
    cursor: cursorReducer,
    customFonts: customFontsReducer,
    eraserMode: eraserModeReducer,
    fillBitmapShapes: fillBitmapShapesReducer,
    fillMode: fillModeReducer,
    font: fontReducer,
    format: formatReducer,
    hoveredItemId: hoverReducer,
    layout: layoutReducer,
    modals: modalsReducer,
    selectedItems: selectedItemReducer,
    textEditTarget: textEditTargetReducer,
    theme: themeReducer,
    undo: undoReducer,
    viewBounds: viewBoundsReducer,
    zoomLevels: zoomLevelsReducer
});

/** Shape of the `scratchPaint` slice of the host application's Redux store. */
export type PaintState = ReturnType<typeof reducer>;

export default reducer;
