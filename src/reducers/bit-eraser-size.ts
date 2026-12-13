import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_BIT_ERASER_SIZE = '@sailfish/paint/eraser-mode/CHANGE_BIT_ERASER_SIZE';
const initialState = 40;

const reducer = (state: number = initialState, action: PaintAction): number => {
    switch (action.type) {
    case CHANGE_BIT_ERASER_SIZE: {
        const eraserSize = Number(action.eraserSize);
        if (Number.isNaN(eraserSize)) {
            log.warn(`Invalid eraser size: ${action.eraserSize}`);
            return state;
        }
        return Math.max(1, eraserSize);
    }
    default:
        return state;
    }
};

// Action creators ==================================
const changeBitEraserSize = (eraserSize: number) => ({
    type: CHANGE_BIT_ERASER_SIZE,
    eraserSize: eraserSize
});

export {
    reducer as default,
    changeBitEraserSize
};
