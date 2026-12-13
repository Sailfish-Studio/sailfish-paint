import Fonts from '../lib/fonts.ts';
import type {Font} from '../lib/fonts.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_FONT = '@sailfish/paint/fonts/CHANGE_FONT';
const initialState = Fonts.SANS_SERIF;

const reducer = (state: Font = initialState, action: PaintAction): Font => {
    switch (action.type) {
    case CHANGE_FONT:
        if (!action.font) return state;
        return action.font;
    default:
        return state;
    }
};

// Action creators ==================================
const changeFont = (font: Font) => ({
    type: CHANGE_FONT,
    font: font
});

export {
    reducer as default,
    changeFont
};
