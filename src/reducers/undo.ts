import log from '../log/log.ts';
import type {UndoSnapshot} from './actions.ts';
import type {Format} from '../lib/format.ts';
import type {PaintAction} from './actions.ts';

const UNDO = '@sailfish/paint/undo/UNDO';
const REDO = '@sailfish/paint/undo/REDO';
const SNAPSHOT = '@sailfish/paint/undo/SNAPSHOT';
const CLEAR = '@sailfish/paint/undo/CLEAR';
const MAX_STACK_SIZE = 100;

export interface UndoState {
    stack: UndoSnapshot[];
    pointer: number;
}

const initialState: UndoState = {
    stack: [],
    pointer: -1
};

const reducer = (state: UndoState = initialState, action: PaintAction): UndoState => {
    switch (action.type) {
    case UNDO:
        if (state.pointer <= 0) {
            log.warn(`Can't undo, undo stack is empty`);
            return state;
        }
        return {
            stack: state.stack,
            pointer: state.pointer - 1
        };
    case REDO:
        if (state.pointer <= -1 || state.pointer === state.stack.length - 1) {
            log.warn(`Can't redo, redo stack is empty`);
            return state;
        }
        return {
            stack: state.stack,
            pointer: state.pointer + 1
        };
    case SNAPSHOT: {
        const snapshot = action.snapshot;
        if (!snapshot) {
            log.warn(`Couldn't create undo snapshot, no data provided`);
            return state;
        }
        // Overflowed or about to overflow
        if (state.pointer >= MAX_STACK_SIZE - 1) {
            return {
                // Make a stack of size MAX_STACK_SIZE, cutting off the oldest snapshots.
                stack: state.stack.slice(state.pointer - MAX_STACK_SIZE + 2, state.pointer + 1).concat(snapshot),
                pointer: MAX_STACK_SIZE - 1
            };
        }
        return {
            // Performing an action clears the redo stack
            stack: state.stack.slice(0, state.pointer + 1).concat(snapshot),
            pointer: state.pointer + 1
        };
    }
    case CLEAR:
        return initialState;
    default:
        return state;
    }
};

// Action creators ==================================
const undoSnapshot = (snapshot: UndoSnapshot) => ({
    type: SNAPSHOT,
    snapshot: snapshot
});
/**
 * @param format Either VECTOR_SKIP_CONVERT or BITMAP_SKIP_CONVERT
 * @return undo action
 */
const undo = (format: Format | null) => ({
    type: UNDO,
    format: format
});
/**
 * @param format Either VECTOR_SKIP_CONVERT or BITMAP_SKIP_CONVERT
 * @return undo action
 */
const redo = (format: Format | null) => ({
    type: REDO,
    format: format
});
const clearUndoState = () => ({
    type: CLEAR
});

export {
    reducer as default,
    undo,
    redo,
    undoSnapshot,
    clearUndoState,
    MAX_STACK_SIZE,
    UNDO,
    REDO
};
