import PaintEditor from './containers/tw-paint-editor-wrapper.jsx';
import ScratchPaintReducer from './reducers/scratch-paint-reducer.ts';

export type {PaintState} from './reducers/scratch-paint-reducer.ts';
export type {PaintAction, UndoSnapshot} from './reducers/actions.ts';

export {
    PaintEditor as default,
    ScratchPaintReducer
};
