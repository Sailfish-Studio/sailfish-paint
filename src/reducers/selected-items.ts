import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_SELECTED_ITEMS = '@sailfish/paint/select/CHANGE_SELECTED_ITEMS';
const REDRAW_SELECTION_BOX = '@sailfish/paint/select/REDRAW_SELECTION_BOX';
const initialState: paper.Item[] = [];

const reducer = (state: paper.Item[] = initialState, action: PaintAction): paper.Item[] => {
    switch (action.type) {
    case REDRAW_SELECTION_BOX:
        if (state.length > 0) return state.slice(0); // Sends an update even though the items haven't changed
        return state;
    case CHANGE_SELECTED_ITEMS: {
        const selectedItems = action.selectedItems;
        if (!selectedItems || !Array.isArray(selectedItems)) {
            log.warn(`No selected items or wrong format provided: ${selectedItems}`);
            return state;
        }
        if (selectedItems.length > 1 && action.bitmapMode) {
            log.warn(`Multiselect should not be possible in bitmap mode: ${selectedItems}`);
            return state;
        }
        // If they are both empty, no change
        if (selectedItems.length === 0 && state.length === 0) {
            return state;
        }
        return selectedItems;
    }
    default:
        return state;
    }
};

// Action creators ==================================
/**
 * Set the selected item state to the given array of items
 * @param selectedItems from paper.project.selectedItems
 * @param bitmapMode True if the items are being selected in bitmap mode
 * @return Redux action to change the selected items.
 */
const setSelectedItems = (selectedItems: paper.Item[], bitmapMode?: boolean) => ({
    type: CHANGE_SELECTED_ITEMS,
    selectedItems: selectedItems,
    bitmapMode: bitmapMode
});
const clearSelectedItems = () => ({
    type: CHANGE_SELECTED_ITEMS,
    selectedItems: [] as paper.Item[]
});
const redrawSelectionBox = () => ({
    type: REDRAW_SELECTION_BOX
});

export {
    reducer as default,
    redrawSelectionBox,
    setSelectedItems,
    clearSelectedItems,
    CHANGE_SELECTED_ITEMS
};
