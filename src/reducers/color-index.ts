import log from '../log/log.ts';
import {CHANGE_FILL_GRADIENT_TYPE} from './fill-style.ts';
import {isGradientType} from '../lib/gradient-types.ts';
import GradientTypes from '../lib/gradient-types.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_COLOR_INDEX = '@sailfish/paint/color-index/CHANGE_COLOR_INDEX';
const initialState = 0;

const reducer = (state: number = initialState, action: PaintAction): number => {
    switch (action.type) {
    case CHANGE_COLOR_INDEX:
        if (action.index !== 1 && action.index !== 0) {
            log.warn(`Invalid color index: ${action.index}`);
            return state;
        }
        return action.index;
    case CHANGE_FILL_GRADIENT_TYPE:
        if (isGradientType(action.gradientType) && action.gradientType === GradientTypes.SOLID) return 0;
        return state;
    default:
        return state;
    }
};

// Action creators ==================================
const changeColorIndex = (index: number) => ({
    type: CHANGE_COLOR_INDEX,
    index: index
});

export {
    reducer as default,
    changeColorIndex
};
