import {combineReducers} from 'redux';
import eyeDropperReducer from './eye-dropper.ts';
import fillColorReducer from './fill-style.ts';
import strokeColorReducer from './stroke-style.ts';
import strokeWidthReducer from './stroke-width.ts';

export default combineReducers({
    eyeDropper: eyeDropperReducer,
    fillColor: fillColorReducer,
    strokeColor: strokeColorReducer,
    strokeWidth: strokeWidthReducer
});
