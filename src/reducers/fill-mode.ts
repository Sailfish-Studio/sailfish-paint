import {combineReducers} from 'redux';
import fillModeGradientTypeReducer from './fill-mode-gradient-type.ts';
import colorIndexReducer from './color-index.ts';

export default combineReducers({
    gradientType: fillModeGradientTypeReducer,
    colorIndex: colorIndexReducer
});
