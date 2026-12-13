import log from '../log/log.ts';
import Cursors, {isCursor} from '../lib/cursors.ts';
import {ACTIVATE_EYE_DROPPER, DEACTIVATE_EYE_DROPPER} from './eye-dropper.ts';
import type {PaintAction} from './actions.ts';
import type {Cursor} from '../lib/cursors.ts';

const CHANGE_CURSOR = '@sailfish/paint/cursor/CHANGE_CURSOR';
const initialState = Cursors.DEFAULT;

const reducer = (state: Cursor = initialState, action: PaintAction): Cursor => {
    switch (action.type) {
    case CHANGE_CURSOR: {
        const cursorString = action.cursorString;
        if (typeof cursorString === 'undefined') {
            log.warn(`Cursor should not be set to undefined. Use 'default'.`);
            return state;
        }
        if (!isCursor(cursorString)) {
            log.warn(`Cursor should be a valid cursor string. Got: ${cursorString}`);
            return state;
        }
        return cursorString;
    }
    case ACTIVATE_EYE_DROPPER:
        return Cursors.NONE;
    case DEACTIVATE_EYE_DROPPER:
        return Cursors.DEFAULT;
    default:
        return state;
    }
};

// Action creators ==================================
/**
 * Set the mouse cursor state to the given string
 * @param cursorString The CSS cursor string.
 * @return Redux action to change the cursor.
 */
const setCursor = (cursorString: Cursor) => ({
    type: CHANGE_CURSOR,
    cursorString: cursorString
});

export {
    reducer as default,
    setCursor
};
