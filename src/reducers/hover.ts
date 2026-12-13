import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const CHANGE_HOVERED = '@sailfish/paint/hover/CHANGE_HOVERED';
const initialState: number | null = null;

const reducer = (state: number | null = initialState, action: PaintAction): number | null => {
    switch (action.type) {
    case CHANGE_HOVERED: {
        const hoveredItemId = action.hoveredItemId;
        if (typeof hoveredItemId === 'undefined') {
            log.warn(`Hovered item should not be set to undefined. Use null.`);
            return state;
        }
        if (Number.isNaN(Number(hoveredItemId))) {
            log.warn(`Hovered item should be an item ID number. Got: ${hoveredItemId}`);
            return state;
        }
        return hoveredItemId;
    }
    default:
        return state;
    }
};

// Action creators ==================================
/**
 * Set the hovered item state to the given item ID
 * @param hoveredItemId The paper.Item ID of the hover indicator item.
 * @return Redux action to change the hovered item.
 */
const setHoveredItem = (hoveredItemId: number | null) => ({
    type: CHANGE_HOVERED,
    hoveredItemId: hoveredItemId
});

const clearHoveredItem = () => ({
    type: CHANGE_HOVERED,
    hoveredItemId: null
});

export {
    reducer as default,
    setHoveredItem,
    clearHoveredItem
};
