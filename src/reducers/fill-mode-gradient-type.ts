// Gradient type shown in the fill tool. This is the last gradient type explicitly chosen by the user,
// and isn't overwritten by changing the selection.
import {isGradientType} from '../lib/gradient-types.ts';
import type {GradientType} from '../lib/gradient-types.ts';
import log from '../log/log.ts';
import {CHANGE_FILL_GRADIENT_TYPE} from './fill-style.ts';
import type {PaintAction} from './actions.ts';

const initialState: GradientType | null = null;

const reducer = (state: GradientType | null = initialState, action: PaintAction): GradientType | null => {
    switch (action.type) {
    case CHANGE_FILL_GRADIENT_TYPE:
        if (isGradientType(action.gradientType)) {
            return action.gradientType;
        }
        log.warn(`Gradient type does not exist: ${action.gradientType}`);
        return state;
    default:
        return state;
    }
};

// Action creators ==================================
// Use this for user-initiated gradient type selections only.
// See reducers/fill-style.ts for other ways gradient type changes.
const changeGradientType = (gradientType: GradientType) => ({
    type: CHANGE_FILL_GRADIENT_TYPE,
    gradientType: gradientType
});

export {
    reducer as default,
    changeGradientType
};
