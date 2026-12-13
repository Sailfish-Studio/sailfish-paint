import paper from '@sailfish/paper';
import {CHANGE_SELECTED_ITEMS} from './selected-items.ts';
import type {PaintAction} from './actions.ts';

const SET_FILLED = '@sailfish/paint/fill-bitmap-shapes/SET_FILLED';
const initialState = true;

const reducer = (state: boolean = initialState, action: PaintAction): boolean => {
    switch (action.type) {
    case SET_FILLED:
        return typeof action.filled === 'boolean' ? action.filled : state;
    case CHANGE_SELECTED_ITEMS: {
        const firstItem = action.selectedItems ? action.selectedItems[0] : undefined;
        if (action.bitmapMode && firstItem instanceof paper.Shape) {
            return firstItem.strokeWidth === 0;
        }
        return state;
    }
    default:
        return state;
    }
};

// Action creators ==================================
const setShapesFilled = (filled: boolean) => ({
    type: SET_FILLED,
    filled: filled
});

export {
    reducer as default,
    setShapesFilled
};
