import log from '../log/log.ts';
import {CHANGE_SELECTED_ITEMS} from './selected-items.ts';
import {getColorsFromSelection} from '../helper/style-path.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_STROKE_WIDTH = '@sailfish/paint/stroke-width/CHANGE_STROKE_WIDTH';
const MAX_STROKE_WIDTH = 100;
const initialState = 4;

const reducer = (state: number | null = initialState, action: PaintAction): number | null => {
    switch (action.type) {
    case CHANGE_STROKE_WIDTH: {
        const strokeWidth = Number(action.strokeWidth);
        if (Number.isNaN(strokeWidth)) {
            log.warn(`Invalid brush size: ${action.strokeWidth}`);
            return state;
        }
        return Math.min(MAX_STROKE_WIDTH, Math.max(0, strokeWidth));
    }
    case CHANGE_SELECTED_ITEMS:
        // Don't change state if no selection
        if (!action.selectedItems || !action.selectedItems.length) {
            return state;
        }
        // Bitmap mode doesn't have stroke width
        if (action.bitmapMode) {
            return state;
        }
        {
            const strokeWidth = getColorsFromSelection(action.selectedItems, action.bitmapMode).strokeWidth;
            return typeof strokeWidth === 'number' || strokeWidth === null ? strokeWidth : state;
        }
    default:
        return state;
    }
};

// Action creators ==================================
const changeStrokeWidth = (strokeWidth: number) => ({
    type: CHANGE_STROKE_WIDTH,
    strokeWidth: strokeWidth
});

export {
    reducer as default,
    changeStrokeWidth,
    CHANGE_STROKE_WIDTH,
    MAX_STROKE_WIDTH
};
