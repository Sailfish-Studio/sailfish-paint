import log from '../log/log.ts';
import {CHANGE_SELECTED_ITEMS} from '../reducers/selected-items.ts';
import {getColorsFromSelection, MIXED} from '../helper/style-path.ts';
import GradientTypes, {isGradientType} from './gradient-types.ts';
import type {GradientType} from './gradient-types.ts';
import type {PaintAction} from '../reducers/actions.ts';

/** State shared by the fill and stroke color style reducers. */
export interface ColorStyleState {
    primary: string | null;
    secondary: string | null;
    gradientType: GradientType;
}

/** The subset of `getColorsFromSelection`'s result this reducer understands. */
interface SelectionColors {
    fillColor?: string | null;
    fillColor2?: string | null;
    fillGradientType?: GradientType;
    strokeColor?: string | null;
    strokeColor2?: string | null;
    strokeGradientType?: GradientType;
}

export interface ColorStyleReducerConfig {
    /** Action name for changing the primary color */
    changePrimaryColorAction: string;
    /** Action name for changing the secondary color */
    changeSecondaryColorAction: string;
    /** Action name for changing the gradient type */
    changeGradientTypeAction: string;
    /** Action name for clearing the gradient */
    clearGradientAction: string;
    /** Initial color when not set */
    defaultColor: string;
    /**
     * The name of the property read from getColorsFromSelection to get the primary color,
     * e.g. `fillColor` or `strokeColor`.
     */
    selectionPrimaryColorKey: 'fillColor' | 'strokeColor';
    /**
     * The name of the property read from getColorsFromSelection to get the secondary color,
     * e.g. `fillColor2` or `strokeColor2`.
     */
    selectionSecondaryColorKey: 'fillColor2' | 'strokeColor2';
    /**
     * The name of the property read from getColorsFromSelection to get the gradient type,
     * e.g. `fillGradientType` or `strokeGradientType`.
     */
    selectionGradientTypeKey: 'fillGradientType' | 'strokeGradientType';
}

// Matches hex colors
const hexRegex = /^#[0-9a-f]{3,8}$/i;

const isValidHexColor = (color: unknown): color is string | null => {
    if (typeof color === 'string' && (hexRegex.test(color) || color === MIXED)) {
        return true;
    }
    if (color === null) {
        return true;
    }
    log.warn(`Invalid hex color code: ${String(color)}`);
    return false;
};

const makeColorStyleReducer = (config: ColorStyleReducerConfig): ((
    state: ColorStyleState | undefined,
    action: PaintAction
) => ColorStyleState) => {
    const {
        changePrimaryColorAction,
        changeSecondaryColorAction,
        changeGradientTypeAction,
        clearGradientAction,
        defaultColor,
        selectionPrimaryColorKey,
        selectionSecondaryColorKey,
        selectionGradientTypeKey
    } = config;

    return (state, action) => {
        if (typeof state === 'undefined') {
            state = {
                primary: defaultColor,
                secondary: null,
                gradientType: GradientTypes.SOLID
            };
        }
        switch (action.type) {
        case changePrimaryColorAction: {
            const color = action.color;
            if (!isValidHexColor(color)) return state;
            return {...state, primary: color};
        }
        case changeSecondaryColorAction: {
            const color = action.color;
            if (!isValidHexColor(color)) return state;
            return {...state, secondary: color};
        }
        case CHANGE_SELECTED_ITEMS: {
            // Don't change state if no selection
            if (!action.selectedItems || !action.selectedItems.length) {
                return state;
            }
            const colors: SelectionColors = getColorsFromSelection(action.selectedItems, action.bitmapMode);

            // Only set the primary color + gradient type if they exist in what getColorsFromSelection gave us.
            // E.g. in bitmap mode, getColorsFromSelection will not return stroke color/gradient type. This allows us to
            // preserve stroke swatch state across bitmap mode-- if getColorsFromSelection set them to null, then
            // selecting anything in bitmap mode would overwrite the stroke state.
            const newState = {...state};
            const primaryColor = colors[selectionPrimaryColorKey];
            if (primaryColor !== undefined) {
                newState.primary = primaryColor;
            }
            const gradientType = colors[selectionGradientTypeKey];
            if (isGradientType(gradientType)) {
                newState.gradientType = gradientType;
            }

            // Gradient type may be solid when multiple gradient types are selected.
            // In this case, changing the first color should not change the second color.
            const secondaryColor = colors[selectionSecondaryColorKey];
            if (
                secondaryColor !== undefined &&
                (colors[selectionGradientTypeKey] !== GradientTypes.SOLID ||
                secondaryColor === MIXED)
            ) {
                newState.secondary = secondaryColor;
            }
            return newState;
        }
        case changeGradientTypeAction: {
            const gradientType = action.gradientType;
            if (isGradientType(gradientType)) {
                return {...state, gradientType};
            }
            log.warn(`Gradient type does not exist: ${gradientType}`);
            return state;
        }
        case clearGradientAction:
            return {...state, secondary: null, gradientType: GradientTypes.SOLID};
        default:
            return state;
        }
    };
};

export default makeColorStyleReducer;
