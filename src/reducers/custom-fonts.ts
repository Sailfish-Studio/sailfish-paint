import type {PaintAction} from './actions.ts';
import type {CustomFont} from '../lib/fonts.ts';

const SET_CUSTOM_FONTS = '@sailfish/paint/tw/custom-fonts/SET_CUSTOM_FONTS';
const initialState: CustomFont[] = [];

const reducer = (state: CustomFont[] = initialState, action: PaintAction): CustomFont[] => {
    switch (action.type) {
    case SET_CUSTOM_FONTS:
        return action.fonts || state;
    default:
        return state;
    }
};

const setCustomFonts = (fonts: CustomFont[]) => ({
    type: SET_CUSTOM_FONTS,
    fonts
});

export {
    reducer as default,
    setCustomFonts
};
