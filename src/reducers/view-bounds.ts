import paper from '@sailfish/paper';
import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const UPDATE_VIEW_BOUNDS = '@sailfish/paint/view/UPDATE_VIEW_BOUNDS';
const initialState = new paper.Matrix(); // Identity

const reducer = (state: paper.Matrix = initialState, action: PaintAction): paper.Matrix => {
    switch (action.type) {
    case UPDATE_VIEW_BOUNDS: {
        const viewBounds = action.viewBounds;
        if (!(viewBounds instanceof paper.Matrix)) {
            log.warn(`View bounds should be a paper.Matrix.`);
            return state;
        }
        return viewBounds;
    }
    default:
        return state;
    }
};

// Action creators ==================================
/**
 * Set the view bounds, which defines the zoom and scroll of the paper canvas.
 * @param matrix The matrix applied to the view
 * @return Redux action to set the view bounds
 */
const updateViewBounds = (matrix: paper.Matrix) => ({
    type: UPDATE_VIEW_BOUNDS,
    viewBounds: matrix.clone()
});

export {
    reducer as default,
    updateViewBounds
};
