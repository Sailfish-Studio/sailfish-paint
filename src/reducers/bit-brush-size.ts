import log from '../log/log.ts';
import {CHANGE_SELECTED_ITEMS} from './selected-items.ts';
import {getColorsFromSelection} from '../helper/style-path.ts';
import type {PaintAction} from './actions.ts';

// Bit brush size affects bit brush width, circle/rectangle outline drawing width, and line width
// in the bitmap paint editor.
const CHANGE_BIT_BRUSH_SIZE = '@sailfish/paint/brush-mode/CHANGE_BIT_BRUSH_SIZE';
const initialState = 10;

const reducer = (state: number = initialState, action: PaintAction): number => {
    switch (action.type) {
    case CHANGE_BIT_BRUSH_SIZE: {
        const brushSize = Number(action.brushSize);
        if (Number.isNaN(brushSize)) {
            log.warn(`Invalid brush size: ${action.brushSize}`);
            return state;
        }
        return Math.max(1, brushSize);
    }
    case CHANGE_SELECTED_ITEMS:
    {
        // Don't change state if no selection
        if (!action.selectedItems || !action.selectedItems.length) {
            return state;
        }
        // Vector mode doesn't have bit width
        if (!action.bitmapMode) {
            return state;
        }
        const colorState = getColorsFromSelection(action.selectedItems, action.bitmapMode);
        if (colorState.thickness) return colorState.thickness;
        return state;
    }
    default:
        return state;
    }
};

// Action creators ==================================
const changeBitBrushSize = (brushSize: number) => ({
    type: CHANGE_BIT_BRUSH_SIZE,
    brushSize: brushSize
});

export {
    reducer as default,
    changeBitBrushSize
};
