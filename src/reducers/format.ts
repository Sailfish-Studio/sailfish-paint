import Formats, {isFormat} from '../lib/format.ts';
import type {Format} from '../lib/format.ts';
import log from '../log/log.ts';
import {UNDO, REDO} from './undo.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_FORMAT = '@sailfish/paint/formats/CHANGE_FORMAT';
const initialState: Format | null = null;

const reducer = (state: Format | null = initialState, action: PaintAction): Format | null => {
    switch (action.type) {
    case UNDO:
    case REDO:
    case CHANGE_FORMAT: {
        const format = action.format;
        if (!format) return state;
        if (isFormat(format)) {
            return format;
        }
        log.warn(`Format does not exist: ${format}`);
        return state;
    }
    default:
        return state;
    }
};

// Action creators ==================================
const changeFormat = (format: Format) => ({
    type: CHANGE_FORMAT,
    format: format
});

export {
    reducer as default,
    changeFormat
};
