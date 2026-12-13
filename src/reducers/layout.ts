import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const SET_LAYOUT = '@sailfish/paint/layout/SET_LAYOUT';
const initialState = {rtl: false};

const layouts = ['ltr', 'rtl'] as const;

const reducer = (state: typeof initialState = initialState, action: PaintAction): typeof initialState => {
    switch (action.type) {
    case SET_LAYOUT: {
        const layout = action.layout;
        if (layout === undefined || !layouts.some(candidate => candidate === layout)) {
            log.warn(`Unrecognized layout provided: ${layout}`);
            return state;
        }
        return {rtl: layout === 'rtl'};
    }
    default:
        return state;
    }
};

// Action creators ==================================
/**
 * Change the layout to the new layout
 * @param layout either 'ltr' or 'rtl'
 * @return Redux action to change the selected items.
 */
const setLayout = (layout: 'ltr' | 'rtl') => ({
    type: SET_LAYOUT,
    layout: layout
});

export {
    reducer as default,
    setLayout,
    SET_LAYOUT
};
