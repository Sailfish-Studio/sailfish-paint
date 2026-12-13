import type {PaintAction} from './actions.ts';

const ACTIVATE_EYE_DROPPER = '@sailfish/paint/eye-dropper/ACTIVATE_COLOR_PICKER';
const DEACTIVATE_EYE_DROPPER = '@sailfish/paint/eye-dropper/DEACTIVATE_COLOR_PICKER';

export interface EyeDropperState {
    active: boolean;
    /** this will either be `onChangeFillColor` or `onChangeOutlineColor` */
    callback: (color: string) => void;
    /** the tool that was previously active before eye dropper */
    previousTool: paper.Tool | null;
}

const noop = (): void => {
    // intentionally empty
};

const initialState: EyeDropperState = {
    active: false,
    callback: noop,
    previousTool: null
};

const reducer = (state: EyeDropperState = initialState, action: PaintAction): EyeDropperState => {
    switch (action.type) {
    case ACTIVATE_EYE_DROPPER:
        return Object.assign(
            {},
            state,
            {
                active: true,
                callback: action.callback || noop,
                previousTool: action.previousMode || null
            }
        );
    case DEACTIVATE_EYE_DROPPER:
        return Object.assign(
            {},
            state,
            {
                active: false,
                callback: noop,
                previousTool: null
            }
        );
    default:
        return state;
    }
};

const activateEyeDropper = (currentMode: paper.Tool | null, callback: (color: string) => void) => ({
    type: ACTIVATE_EYE_DROPPER,
    callback: callback,
    previousMode: currentMode
});
const deactivateEyeDropper = () => ({
    type: DEACTIVATE_EYE_DROPPER
});

export {
    reducer as default,
    activateEyeDropper,
    deactivateEyeDropper,
    ACTIVATE_EYE_DROPPER,
    DEACTIVATE_EYE_DROPPER
};
