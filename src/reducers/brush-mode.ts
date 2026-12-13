import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_BRUSH_SIZE = '@sailfish/paint/brush-mode/CHANGE_BRUSH_SIZE';
const initialState = {brushSize: 10};

const reducer = (state: typeof initialState = initialState, action: PaintAction): typeof initialState => {
    switch (action.type) {
    case CHANGE_BRUSH_SIZE: {
        const brushSize = Number(action.brushSize);
        if (Number.isNaN(brushSize)) {
            log.warn(`Invalid brush size: ${action.brushSize}`);
            return state;
        }
        return {brushSize: Math.max(1, brushSize)};
    }
    default:
        return state;
    }
};

// Action creators ==================================
const changeBrushSize = (brushSize: number) => ({
    type: CHANGE_BRUSH_SIZE,
    brushSize: brushSize
});

export {
    reducer as default,
    changeBrushSize
};
