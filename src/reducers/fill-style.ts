import makeColorStyleReducer from '../lib/make-color-style-reducer.ts';
import type {GradientType} from '../lib/gradient-types.ts';

const CHANGE_FILL_COLOR = '@sailfish/paint/fill-style/CHANGE_FILL_COLOR';
const CHANGE_FILL_COLOR_2 = '@sailfish/paint/fill-style/CHANGE_FILL_COLOR_2';
const CHANGE_FILL_GRADIENT_TYPE = '@sailfish/paint/fill-style/CHANGE_FILL_GRADIENT_TYPE';
const CLEAR_FILL_GRADIENT = '@sailfish/paint/fill-style/CLEAR_FILL_GRADIENT';
const DEFAULT_COLOR = '#9966FF';

const reducer = makeColorStyleReducer({
    changePrimaryColorAction: CHANGE_FILL_COLOR,
    changeSecondaryColorAction: CHANGE_FILL_COLOR_2,
    changeGradientTypeAction: CHANGE_FILL_GRADIENT_TYPE,
    clearGradientAction: CLEAR_FILL_GRADIENT,
    defaultColor: DEFAULT_COLOR,
    selectionPrimaryColorKey: 'fillColor',
    selectionSecondaryColorKey: 'fillColor2',
    selectionGradientTypeKey: 'fillGradientType'
});

// Action creators ==================================
const changeFillColor = (fillColor: string | null) => ({
    type: CHANGE_FILL_COLOR,
    color: fillColor
});

const changeFillColor2 = (fillColor: string | null) => ({
    type: CHANGE_FILL_COLOR_2,
    color: fillColor
});

const changeFillGradientType = (gradientType: GradientType) => ({
    type: CHANGE_FILL_GRADIENT_TYPE,
    gradientType
});

const clearFillGradient = () => ({
    type: CLEAR_FILL_GRADIENT
});

export {
    reducer as default,
    changeFillColor,
    changeFillColor2,
    changeFillGradientType,
    clearFillGradient,
    DEFAULT_COLOR,
    CHANGE_FILL_GRADIENT_TYPE
};
