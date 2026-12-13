import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const SET = '@sailfish/paint/clipboard/SET';
const INCREMENT_PASTE_OFFSET = '@sailfish/paint/clipboard/INCREMENT_PASTE_OFFSET';
const CLEAR_PASTE_OFFSET = '@sailfish/paint/clipboard/CLEAR_PASTE_OFFSET';

interface ClipboardState {
    items: paper.Item[];
    pasteOffset: number;
}

const initialState: ClipboardState = {
    items: [],
    pasteOffset: 0
};

const reducer = (state: ClipboardState = initialState, action: PaintAction): ClipboardState => {
    switch (action.type) {
    case SET: {
        const clipboardItems = action.clipboardItems;
        if (!clipboardItems || !Array.isArray(clipboardItems) || clipboardItems.length === 0) {
            log.warn(`Invalid clipboard item format`);
            return state;
        }
        return {
            items: clipboardItems,
            pasteOffset: 1
        };
    }
    case INCREMENT_PASTE_OFFSET:
        return {
            items: state.items,
            pasteOffset: state.pasteOffset + 1
        };
    case CLEAR_PASTE_OFFSET:
        return {
            items: state.items,
            pasteOffset: 0
        };
    default:
        return state;
    }
};

// Action creators ==================================
const setClipboardItems = (clipboardItems: paper.Item[]) => ({
    type: SET,
    clipboardItems: clipboardItems
});

const incrementPasteOffset = () => ({
    type: INCREMENT_PASTE_OFFSET
});

const clearPasteOffset = () => ({
    type: CLEAR_PASTE_OFFSET
});

export {
    reducer as default,
    setClipboardItems,
    incrementPasteOffset,
    clearPasteOffset
};
