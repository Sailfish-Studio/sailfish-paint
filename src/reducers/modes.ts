import Modes, {isMode} from '../lib/modes.ts';
import type {Mode} from '../lib/modes.ts';
import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_MODE = '@sailfish/paint/modes/CHANGE_MODE';
const initialState = Modes.SELECT;

const reducer = (state: Mode = initialState, action: PaintAction): Mode => {
    switch (action.type) {
    case CHANGE_MODE:
        if (isMode(action.mode)) {
            return action.mode;
        }
        log.warn(`Mode does not exist: ${action.mode}`);
        return state;
    default:
        return state;
    }
};

// Action creators ==================================
const changeMode = (mode: Mode) => ({
    type: CHANGE_MODE,
    mode: mode
});

export {
    reducer as default,
    changeMode
};
