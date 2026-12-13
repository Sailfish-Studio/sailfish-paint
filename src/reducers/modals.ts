import type {PaintAction} from './actions.ts';

const OPEN_MODAL = '@sailfish/paint/modals/OPEN_MODAL';
const CLOSE_MODAL = '@sailfish/paint/modals/CLOSE_MODAL';

const MODAL_FILL_COLOR = 'fillColor';
const MODAL_STROKE_COLOR = 'strokeColor';

export interface ModalsState {
    fillColor: boolean;
    strokeColor: boolean;
}

const initialState: ModalsState = {
    [MODAL_FILL_COLOR]: false,
    [MODAL_STROKE_COLOR]: false
};

const reducer = (state: ModalsState = initialState, action: PaintAction): ModalsState => {
    switch (action.type) {
    case OPEN_MODAL:
        if (action.modal === undefined) return state;
        return Object.assign({}, initialState, {
            [action.modal]: true
        });
    case CLOSE_MODAL:
        if (action.modal === undefined) return state;
        return Object.assign({}, initialState, {
            [action.modal]: false
        });
    default:
        return state;
    }
};

const openModal = (modal: string) => ({
    type: OPEN_MODAL,
    modal: modal
});

const closeModal = (modal: string) => ({
    type: CLOSE_MODAL,
    modal: modal
});

// Action creators ==================================

const openFillColor = () => openModal(MODAL_FILL_COLOR);

const openStrokeColor = () => openModal(MODAL_STROKE_COLOR);

const closeFillColor = () => closeModal(MODAL_FILL_COLOR);

const closeStrokeColor = () => closeModal(MODAL_STROKE_COLOR);

export {
    reducer as default,
    openFillColor,
    openStrokeColor,
    closeFillColor,
    closeStrokeColor
};
