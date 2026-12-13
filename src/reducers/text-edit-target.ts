import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_TEXT_EDIT_TARGET = '@sailfish/paint/text-tool/CHANGE_TEXT_EDIT_TARGET';
const initialState: number | null = null;

const reducer = (state: number | null = initialState, action: PaintAction): number | null => {
    switch (action.type) {
    case CHANGE_TEXT_EDIT_TARGET: {
        const textEditTargetId = action.textEditTargetId;
        if (typeof textEditTargetId === 'undefined') {
            log.warn(`Text edit target should not be set to undefined. Use null.`);
            return state;
        }
        if (Number.isNaN(Number(textEditTargetId))) {
            log.warn(`Text edit target should be an item ID number. Got: ${textEditTargetId}`);
            return state;
        }
        return textEditTargetId;
    }
    default:
        return state;
    }
};

// Action creators ==================================
/**
 * Set the currently-being-edited text field to the given item ID
 * @param textEditTargetId The paper.Item ID of the active text field.
 *     Leave empty if there is no text editing target.
 * @return Redux action to change the text edit target.
 */
const setTextEditTarget = (textEditTargetId: number | null | undefined) => ({
    type: CHANGE_TEXT_EDIT_TARGET,
    textEditTargetId: textEditTargetId ? textEditTargetId : null
});

export {
    reducer as default,
    setTextEditTarget
};
