import paper from '@sailfish/paper';
import log from '../log/log.ts';
import type {PaintAction} from './actions.ts';

const SAVE_ZOOM_LEVEL = '@sailfish/paint/zoom-levels/SAVE_ZOOM_LEVEL';
const SET_ZOOM_LEVEL_ID = '@sailfish/paint/zoom-levels/SET_ZOOM_LEVEL_ID';
const RESET_ZOOM_LEVELS = '@sailfish/paint/zoom-levels/RESET_ZOOM_LEVELS';

export interface ZoomLevelsState {
    currentZoomLevelId?: string | undefined;
    [zoomLevelId: string]: paper.Matrix | string | undefined;
}

const initialState: ZoomLevelsState = {};

const reducer = (state: ZoomLevelsState = initialState, action: PaintAction): ZoomLevelsState => {
    switch (action.type) {
    case SET_ZOOM_LEVEL_ID: {
        const zoomLevelId = action.zoomLevelId;
        if (zoomLevelId === 'currentZoomLevelId') {
            log.warn(`currentZoomLevelId is an invalid string for zoomLevel`);
            return state;
        }
        return Object.assign({}, state, {
            currentZoomLevelId: zoomLevelId
        });
    }
    case SAVE_ZOOM_LEVEL: {
        if (!action.zoomLevel) return state;
        return Object.assign({}, state, {
            [String(state.currentZoomLevelId)]: action.zoomLevel
        });
    }
    case RESET_ZOOM_LEVELS:
        return {};
    default:
        return state;
    }
};

// Action creators ==================================
const saveZoomLevel = (zoomLevel: paper.Matrix) => {
    if (!(zoomLevel instanceof paper.Matrix)) {
        log.warn(`Not a matrix: ${zoomLevel}`);
    }
    return {
        type: SAVE_ZOOM_LEVEL,
        zoomLevel: new paper.Matrix(zoomLevel)
    };
};
const setZoomLevelId = (zoomLevelId: string) => ({
    type: SET_ZOOM_LEVEL_ID,
    zoomLevelId: zoomLevelId
});
const resetZoomLevels = () => ({
    type: RESET_ZOOM_LEVELS
});

export {
    reducer as default,
    saveZoomLevel,
    setZoomLevelId,
    resetZoomLevels
};
