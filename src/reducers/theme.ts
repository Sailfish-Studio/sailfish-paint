import type {PaintAction} from './actions.ts';

const SET_THEME = '@sailfish/paint/theme/SET_THEME';
const initialState = 'default';

const reducer = (state: string = initialState, action: PaintAction): string => {
    switch (action.type) {
    case SET_THEME:
        return action.theme || 'default';
    default:
        return state;
    }
};

const setTheme = (theme: string) => ({
    type: SET_THEME,
    theme
});

export {
    reducer as default,
    setTheme
};
