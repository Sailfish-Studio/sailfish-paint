import paper from '@sailfish/paper';
import {getSelectedLeafItems, getItems} from './selection.ts';
import {isPointTextItem} from './item.ts';
import {isGroup} from './group.ts';
import GradientTypes from '../lib/gradient-types.ts';
import type {GradientType} from '../lib/gradient-types.ts';
import {DEFAULT_COLOR} from '../reducers/fill-style.ts';
import {isCompoundPathChild} from './compound-path.ts';
import {colorToCSS, gradientGeometry, setColorGradient, setItemColor, toColor} from './paper-compat.ts';
import type {ColorLike} from './paper-compat.ts';
import type {ColorStyleState} from '../lib/make-color-style-reducer.ts';
import log from '../log/log.ts';

const MIXED = '@sailfish/paint/style-path/mixed';

/**
 * Style of the current selection (or of a color swatch), as returned by
 * {@link getColorsFromSelection}. Keys are optional because bitmap mode only
 * reports the fill-related state.
 */
export interface ColorState {
    fillColor?: string | null;
    fillColor2?: string | null;
    fillGradientType?: GradientType;
    strokeColor?: string | null;
    strokeColor2?: string | null;
    strokeGradientType?: GradientType;
    strokeWidth?: number | null;
    thickness?: number;
}

interface GradientColorState {
    gradientType: GradientType;
    primary: string | null;
    secondary: string | null;
}

/** Options for {@link styleShape}. */
export interface ShapeStyle {
    fillColor: ColorStyleState | null;
    strokeColor: ColorStyleState | null;
    strokeWidth?: number | null;
}

// Check if the item color matches the incoming color. If the item color is a gradient, we assume
// that the incoming color never matches, since we don't support gradients yet.
const _colorMatch = (itemColor: paper.Color | null | undefined, incomingColor: ColorLike): boolean => {
    if (itemColor && itemColor.type === 'gradient') return false;
    // Either both are null or both are the same color when converted to CSS.
    return Boolean((!itemColor && !incomingColor) ||
            (itemColor && incomingColor && colorToCSS(itemColor) === colorToCSS(toColor(incomingColor) ?? new paper.Color('black'))));
};

// Selected items and currently active text edit items respond to color changes.
const _getColorStateListeners = (textEditTargetId?: string | null): paper.Item[] => {
    const items = getSelectedLeafItems();
    if (textEditTargetId) {
        const matches: paper.Item[] = getItems({
            match: (item: paper.Item) => item.id === Number(textEditTargetId)
        });
        const match = matches[0];
        if (match) {
            items.push(match);
        }
    }
    return items;
};

/**
 * Transparent R, G, B values need to match the other color of the gradient
 * in order to form a smooth gradient, otherwise it fades through black. This
 * function gets the transparent color for a given color string.
 * @param colorToMatch CSS string of other color of gradient, or null for transparent
 * @return CSS string for matching color of transparent
 */
const getColorStringForTransparent = (colorToMatch: ColorLike): string => {
    const color = toColor(colorToMatch) ?? new paper.Color('black');
    color.alpha = 0;
    return colorToCSS(color);
};

/**
 * Generate a color that contrasts well with the passed-in color.
 * @param firstColor The "primary" color
 * @return CSS string for generated color
 */
const generateSecondaryColor = (firstColor?: ColorLike): string | null => {
    if (firstColor === MIXED) return null;
    const color = toColor(firstColor ?? null) ?? new paper.Color('black');
    if (!firstColor || color.alpha === 0) return DEFAULT_COLOR;

    color.type = 'hsb';
    const desaturated = color.saturation <= 0.15;
    // If the color is desaturated or dark enough that a hue shift would be hard to see, do a brightness shift.
    if (desaturated || color.brightness <= 0.4) {
        // Choose the shade that contrasts the most with the given color.
        // Use a brightness of 0.1 instead of 0 because if the brightness is 0, it's black and we lose the hue.
        color.brightness = (color.brightness < 0.55 ? 1 : 0.1);
    }
    // If the color was desaturated, don't do a hue shift, as it would be hard to see anyway.
    if (!desaturated) {
        color.hue -= 72;
    }
    // The returned color will be one of three things:
    // 1. If the color was bright and saturated (e.g. colorful), it will be that color, hue-shifted.
    // 2. If the color was dark and saturated, it will be that color, brightened and hue-shifted.
    // 3. If the color was not saturated, it will be that color, brightened or darkened as needed to contrast most.
    return colorToCSS(color, true /* hex */);
};

/**
 * Convert params to a paper.Color gradient object
 * @param color1 CSS string, or null for transparent
 * @param color2 CSS string, or null for transparent
 * @param gradientType gradient type
 * @param bounds Bounds of the object
 * @param radialCenter Where the center of a radial gradient should be, if the gradient is radial.
 * Defaults to center of bounds.
 * @param minSize The minimum width/height of the gradient object.
 * @return Color object with gradient, may be null if the gradient type is solid
 */
const createGradientObject = function (
    color1: ColorLike,
    color2: ColorLike,
    gradientType: GradientType,
    bounds: paper.Rectangle,
    radialCenter?: paper.Point | null,
    minSize?: number | null
): paper.Color | null {
    if (gradientType === GradientTypes.SOLID) {
        return toColor(color1);
    }
    let firstColor: ColorLike = color1;
    let secondColor: ColorLike = color2;
    if (firstColor === null) {
        firstColor = getColorStringForTransparent(secondColor);
    }
    if (secondColor === null) {
        secondColor = getColorStringForTransparent(firstColor);
    }

    // Force gradients to have a minimum length. If the gradient start and end points are the same or very close
    // (e.g. applying a vertical gradient to a perfectly horizontal line or vice versa), the gradient will not appear.
    const gradientMinSize = minSize || 1e-2;

    let start: paper.Point;
    let end: paper.Point;
    if (gradientType === GradientTypes.HORIZONTAL) {
        // clone these points so that adding/subtracting doesn't affect actual bounds
        start = bounds.leftCenter.clone();
        end = bounds.rightCenter.clone();

        const gradientSize = Math.abs(end.x - start.x);
        if (gradientSize < gradientMinSize) {
            const sizeDiff = (gradientMinSize - gradientSize) / 2;
            end.x += sizeDiff;
            start.x -= sizeDiff;
        }
    } else if (gradientType === GradientTypes.VERTICAL) {
        // clone these points so that adding/subtracting doesn't affect actual bounds
        start = bounds.topCenter.clone();
        end = bounds.bottomCenter.clone();

        const gradientSize = Math.abs(end.y - start.y);
        if (gradientSize < gradientMinSize) {
            const sizeDiff = (gradientMinSize - gradientSize) / 2;
            end.y += sizeDiff;
            start.y -= sizeDiff;
        }
    } else {
        const halfLongestDimension = Math.max(bounds.width, bounds.height) / 2;
        start = radialCenter || bounds.center;
        end = start.add(new paper.Point(
            Math.max(halfLongestDimension, gradientMinSize / 2),
            0));
    }
    return new paper.Color({
        gradient: {
            stops: [firstColor, secondColor],
            radial: gradientType === GradientTypes.RADIAL
        },
        origin: start,
        destination: end
    });
};

/**
 * Called when setting an item's color
 * @param colorString color, css format, or null if completely transparent
 * @param colorIndex index of color being changed
 * @param isSolidGradient True if is solid gradient. Sometimes the item has a gradient but the color
 *     picker is set to a solid gradient. This happens when a mix of colors and gradient types is selected.
 *     When changing the color in this case, the solid gradient should override the existing gradient on the item.
 * @param applyToStroke True if changing the selection's stroke, false if changing its fill.
 * @param textEditTargetId paper.Item.id of text editing target, if any
 * @return Whether the color application actually changed visibly.
 */
const applyColorToSelection = function (
    colorString: ColorLike,
    colorIndex: number,
    isSolidGradient: boolean,
    applyToStroke?: boolean,
    textEditTargetId?: string | null
): boolean {
    const items = _getColorStateListeners(textEditTargetId);
    let changed = false;
    for (let item of items) {
        if (item.parent instanceof paper.CompoundPath) {
            item = item.parent;
        }

        const itemColorProp = applyToStroke ? 'strokeColor' : 'fillColor';
        const itemColor = item[itemColorProp];

        if (isSolidGradient || !itemColor || !itemColor.gradient) {
            // Applying a solid color
            if (!_colorMatch(itemColor, colorString)) {
                changed = true;
                if (isPointTextItem(item) && !colorString) {
                    // Allows transparent text to be hit
                    setItemColor(item, itemColorProp, 'rgba(0,0,0,0)');
                } else {
                    setItemColor(item, itemColorProp, colorString);
                }
            }
        } else {
            // Changing one color of an existing gradient
            const stops = itemColor.gradient.stops;
            const otherIndex = colorIndex === 0 ? 1 : 0;
            const stop = stops[colorIndex];
            const otherStop = stops[otherIndex];
            if (!stop || !otherStop) {
                log.warn(`Gradient has ${stops.length} stop(s)`);
                continue;
            }
            if (!_colorMatch(stop.color, colorString)) {
                changed = true;
                if (colorString === null) {
                    colorString = getColorStringForTransparent(colorToCSS(otherStop.color));
                }
                const colors: ColorLike[] = [null, null];
                colors[colorIndex] = colorString;
                // If the other color is transparent, its RGB values need to be adjusted for the gradient to be smooth
                if (otherStop.color.alpha === 0) {
                    colors[otherIndex] = getColorStringForTransparent(colorString);
                } else {
                    colors[otherIndex] = colorToCSS(otherStop.color);
                }
                // There seems to be a bug where setting colors on stops doesn't always update the view, so set gradient.
                setColorGradient(itemColor, colors, itemColor.gradient.radial);
            }
        }
    }
    return changed;
};

/**
 * Called to swap gradient colors
 * @param applyToStroke True if changing the selection's stroke, false if changing its fill.
 * @param textEditTargetId paper.Item.id of text editing target, if any
 * @return Whether the color application actually changed visibly.
 */
const swapColorsInSelection = function (applyToStroke?: boolean, textEditTargetId?: string | null): boolean {
    const items = _getColorStateListeners(textEditTargetId);
    let changed = false;
    for (const item of items) {
        // If an item is a child path, do not swap colors.
        // At some point, we'll iterate over its parent path, and we don't want to swap colors twice--
        // that would leave us right where we started.
        if (isCompoundPathChild(item)) continue;

        const itemColor = applyToStroke ? item.strokeColor : item.fillColor;
        if (!itemColor || !itemColor.gradient) {
            // Only one color; nothing to swap
            continue;
        }
        const firstStop = itemColor.gradient.stops[0];
        const secondStop = itemColor.gradient.stops[1];
        if (!firstStop || !secondStop) {
            // Only one color; nothing to swap
            continue;
        }
        if (!firstStop.color.equals(secondStop.color)) {
            // Changing one color of an existing gradient
            changed = true;
            const colors = [
                colorToCSS(secondStop.color),
                colorToCSS(firstStop.color)
            ];
            // There seems to be a bug where setting colors on stops doesn't always update the view, so set gradient.
            setColorGradient(itemColor, colors, itemColor.gradient.radial);
        }
    }
    return changed;
};

/**
 * Called when setting gradient type
 * @param gradientType gradient type
 * @param applyToStroke True if changing the selection's stroke, false if changing its fill.
 * @param textEditTargetId paper.Item.id of text editing target, if any
 * @return Whether the color application actually changed visibly.
 */
const applyGradientTypeToSelection = function (
    gradientType: GradientType,
    applyToStroke?: boolean,
    textEditTargetId?: string | null
): boolean {
    const items = _getColorStateListeners(textEditTargetId);
    let changed = false;
    for (let item of items) {
        if (item.parent instanceof paper.CompoundPath) {
            item = item.parent;
        }

        const itemColorProp = applyToStroke ? 'strokeColor' : 'fillColor';
        const itemColor = item[itemColorProp];

        const hasGradient: boolean = Boolean(itemColor && itemColor.gradient);
        const stops = hasGradient && itemColor ? itemColor.gradient.stops : [];
        const firstStop = stops[0];
        const secondStop = stops[1];

        let itemColor1: ColorLike;
        if (!itemColor || itemColor.alpha === 0) {
            // Transparent
            itemColor1 = null;
        } else if (!hasGradient) {
            // Solid color
            itemColor1 = colorToCSS(itemColor);
        } else if (!firstStop || firstStop.color.alpha === 0) {
            // Gradient where first color is transparent
            itemColor1 = null;
        } else {
            // Gradient where first color is not transparent
            itemColor1 = colorToCSS(firstStop.color);
        }

        let itemColor2: ColorLike;
        if (!hasGradient || !secondStop) {
            // If item color is solid or a gradient that has no 2nd color, set the 2nd color based on the first color
            itemColor2 = generateSecondaryColor(itemColor1);
        } else if (secondStop.color.alpha === 0) {
            // Gradient has 2nd color which is transparent
            itemColor2 = null;
        } else {
            // Gradient has 2nd color which is not transparent
            itemColor2 = colorToCSS(secondStop.color);
        }

        if (gradientType === GradientTypes.SOLID) {
            if (itemColor && itemColor.gradient) {
                changed = true;
                setItemColor(item, itemColorProp, itemColor1);
            }
            continue;
        }

        // If this is a stroke, we don't display it as having a gradient in the color picker
        // if there's no stroke width. Then treat it as if it doesn't have a gradient.
        let hasDisplayGradient = hasGradient;
        if (applyToStroke) hasDisplayGradient = hasGradient && item.strokeWidth > 0;
        if (!hasDisplayGradient) {
            const noColorOriginally = !itemColor ||
                Boolean(firstStop && firstStop.color.alpha === 0);
            const addingStroke = Boolean(applyToStroke) && item.strokeWidth === 0;
            const hasGradientNow = itemColor1 || itemColor2;
            if ((noColorOriginally || addingStroke) && hasGradientNow) {
                if (applyToStroke) {
                    // Make outline visible
                    item.strokeWidth = 1;
                }
                // Make the gradient black to white
                itemColor1 = 'black';
                itemColor2 = 'white';
            }
        }

        if (itemColor1 === null) {
            itemColor1 = getColorStringForTransparent(itemColor2);
        }
        if (itemColor2 === null) {
            itemColor2 = getColorStringForTransparent(itemColor1);
        }

        let gradientTypeDiffers = false;
        // If the item's gradient type differs from the gradient type we want to apply, then we change it
        if (hasDisplayGradient && itemColor) {
            switch (gradientType) {
            case GradientTypes.RADIAL:
                gradientTypeDiffers = !itemColor.gradient.radial;
                break;
            case GradientTypes.HORIZONTAL: {
                const {origin, destination} = gradientGeometry(itemColor);
                gradientTypeDiffers = !itemColor.gradient.radial &&
                    Math.abs(origin.y - destination.y) < 1e-8;
                break;
            }
            case GradientTypes.VERTICAL: {
                const {origin, destination} = gradientGeometry(itemColor);
                gradientTypeDiffers = !itemColor.gradient.radial &&
                    Math.abs(origin.x - destination.x) < 1e-8;
                break;
            }
            default:
                break;
            }
        }

        if (gradientTypeDiffers) {
            changed = true;
            item[itemColorProp] = createGradientObject(
                itemColor1,
                itemColor2,
                gradientType,
                item.bounds,
                null, // radialCenter
                item.strokeWidth
            );
        }
    }
    return changed;
};

/**
 * Called when setting stroke width
 * @param value New stroke width
 * @param textEditTargetId paper.Item.id of text editing target, if any
 * @return Whether the color application actually changed visibly.
 */
const applyStrokeWidthToSelection = function (value: number, textEditTargetId?: string | null): boolean {
    let changed = false;
    const items = _getColorStateListeners(textEditTargetId);
    for (let item of items) {
        if (item.parent instanceof paper.CompoundPath) {
            item = item.parent;
        }
        if (isGroup(item)) {
            continue;
        } else if (item.strokeWidth !== value) {
            item.strokeWidth = value;
            changed = true;
        }
    }
    return changed;
};

const _colorStateFromGradient = (gradient: paper.Gradient): GradientColorState => {
    const colorState = {
        primary: null,
        secondary: null,
        gradientType: GradientTypes.SOLID
    } as GradientColorState;
    // Scratch only recognizes 2 color gradients
    const firstStop = gradient.stops[0];
    const secondStop = gradient.stops[1];
    if (gradient.stops.length === 2 && firstStop && secondStop) {
        if (gradient.radial) {
            colorState.gradientType = GradientTypes.RADIAL;
        } else {
            // Always use horizontal for linear gradients, since horizontal and vertical gradients
            // are the same with rotation. We don't want to show MIXED just because anything is rotated.
            colorState.gradientType = GradientTypes.HORIZONTAL;
        }
        colorState.primary = firstStop.color.alpha === 0 ?
            null :
            colorToCSS(firstStop.color);
        colorState.secondary = secondStop.color.alpha === 0 ?
            null :
            colorToCSS(secondStop.color);
    } else {
        if (gradient.stops.length < 2) log.warn(`Gradient has ${gradient.stops.length} stop(s)`);

        colorState.primary = MIXED;
        colorState.secondary = MIXED;
    }

    return colorState;
};

/**
 * Get state of colors and stroke width for selection
 * @param selectedItems Selected paper items
 * @param bitmapMode True if the item is being selected in bitmap mode
 * @return Object of strokeColor, strokeWidth, fillColor, thickness of the selection.
 *     Gives MIXED when there are mixed values for a color, and null for transparent.
 *     Gives null when there are mixed values for stroke width.
 *     Thickness is line thickness, used in the bitmap editor
 */
const getColorsFromSelection = function (
    selectedItems: paper.Item[],
    bitmapMode?: boolean
): ColorState {
    // TODO: DRY out this code
    let selectionFillColorString: string | null | undefined;
    let selectionFillColor2String: string | null | undefined;
    let selectionStrokeColorString: string | null | undefined;
    let selectionStrokeColor2String: string | null | undefined;
    let selectionStrokeWidth: number | null | undefined;
    let selectionThickness: number | undefined;
    let selectionFillGradientType: GradientType | undefined;
    let selectionStrokeGradientType: GradientType | undefined;
    let firstChild = true;

    for (let item of selectedItems) {
        if (item.parent instanceof paper.CompoundPath) {
            // Compound path children inherit fill and stroke color from their parent.
            item = item.parent;
        }
        let itemFillColorString: string | null | undefined;
        let itemFillColor2String: string | null | undefined;
        let itemStrokeColorString: string | null | undefined;
        let itemStrokeColor2String: string | null | undefined;
        let itemFillGradientType: GradientType = GradientTypes.SOLID;
        let itemStrokeGradientType: GradientType = GradientTypes.SOLID;

        if (!isGroup(item)) {
            const fillColor = item.fillColor;
            if (fillColor) {
                // hack bc text items with null fill can't be detected by fill-hitTest anymore
                if (isPointTextItem(item) && fillColor.alpha === 0) {
                    itemFillColorString = null;
                } else if (fillColor.type === 'gradient') {
                    const {primary, secondary, gradientType} = _colorStateFromGradient(fillColor.gradient);
                    itemFillColorString = primary;
                    itemFillColor2String = secondary;
                    itemFillGradientType = gradientType;
                } else {
                    itemFillColorString = fillColor.alpha === 0 ?
                        null :
                        colorToCSS(fillColor);
                    itemFillColor2String = null;
                }
            }
            const strokeColor = item.strokeColor;
            if (strokeColor) {
                if (strokeColor.type === 'gradient') {
                    const {primary, secondary, gradientType} = _colorStateFromGradient(strokeColor.gradient);

                    let strokeColorString: string | null = primary;
                    const strokeColor2String: string | null = secondary;
                    let strokeGradientType: GradientType = gradientType;

                    // If the item's stroke width is 0, pretend the stroke color is null
                    if (!item.strokeWidth) {
                        strokeColorString = null;
                        // Hide the second color. This way if you choose a second color, remove
                        // the gradient, and re-add it, your second color selection is preserved.
                        strokeGradientType = GradientTypes.SOLID;
                    }

                    // Stroke color is fill color in bitmap
                    if (bitmapMode) {
                        itemFillColorString = strokeColorString;
                        itemFillColor2String = strokeColor2String;
                        itemFillGradientType = strokeGradientType;
                    } else {
                        itemStrokeColorString = strokeColorString;
                        itemStrokeColor2String = strokeColor2String;
                        itemStrokeGradientType = strokeGradientType;
                    }
                } else {
                    const strokeColorString = strokeColor.alpha === 0 || !item.strokeWidth ?
                        null :
                        colorToCSS(strokeColor);

                    // Stroke color is fill color in bitmap
                    if (bitmapMode) {
                        itemFillColorString = strokeColorString;
                    } else {
                        itemStrokeColorString = strokeColorString;
                    }
                }
            } else {
                itemStrokeColorString = null;
                itemStrokeColor2String = null;
            }
            // check every style against the first of the items
            if (firstChild) {
                firstChild = false;
                selectionFillColorString = itemFillColorString;
                selectionFillColor2String = itemFillColor2String;
                selectionStrokeColorString = itemStrokeColorString;
                selectionStrokeColor2String = itemStrokeColor2String;
                selectionFillGradientType = itemFillGradientType;
                selectionStrokeGradientType = itemStrokeGradientType;
                selectionStrokeWidth = itemStrokeColorString || itemStrokeColor2String ? item.strokeWidth : 0;
                if (item.strokeWidth && item.data && item.data.zoomLevel) {
                    selectionThickness = item.strokeWidth / item.data.zoomLevel;
                }
            }
            if (itemFillColorString !== selectionFillColorString) {
                selectionFillColorString = MIXED;
            }
            if (itemFillColor2String !== selectionFillColor2String) {
                selectionFillColor2String = MIXED;
            }
            if (itemFillGradientType !== selectionFillGradientType) {
                selectionFillGradientType = GradientTypes.SOLID;
                selectionFillColorString = MIXED;
                selectionFillColor2String = MIXED;
            }
            if (itemStrokeGradientType !== selectionStrokeGradientType) {
                selectionStrokeGradientType = GradientTypes.SOLID;
                selectionStrokeColorString = MIXED;
                selectionStrokeColor2String = MIXED;
            }
            if (itemStrokeColorString !== selectionStrokeColorString) {
                selectionStrokeColorString = MIXED;
            }
            if (itemStrokeColor2String !== selectionStrokeColor2String) {
                selectionStrokeColor2String = MIXED;
            }
            const itemStrokeWidth = itemStrokeColorString || itemStrokeColor2String ? item.strokeWidth : 0;
            if (selectionStrokeWidth !== itemStrokeWidth) {
                selectionStrokeWidth = null;
            }
        }
    }
    // Convert selection gradient type from horizontal to vertical if first item is exactly vertical
    // This is because up to this point, we assume all non-radial gradients are horizontal
    // Otherwise, if there were a mix of horizontal/vertical gradient types in the selection, they would show as MIXED
    // whereas we want them to show as horizontal (or vertical if the first item is vertical)
    if (selectedItems && selectedItems.length) {
        let firstItem = selectedItems[0];
        if (!firstItem) {
            return {};
        }
        if (firstItem.parent instanceof paper.CompoundPath) firstItem = firstItem.parent;

        if (selectionFillGradientType !== GradientTypes.SOLID) {
            // Stroke color is fill color in bitmap if fill color is missing
            // TODO: this whole "treat horizontal/vertical gradients specially" logic is janky; refactor at some point
            const firstItemColor = (bitmapMode && firstItem.strokeColor) ? firstItem.strokeColor : firstItem.fillColor;
            if (firstItemColor) {
                const {origin, destination} = gradientGeometry(firstItemColor);
                const direction = destination.subtract(origin);
                if (Math.abs(direction.angle) === 90) {
                    selectionFillGradientType = GradientTypes.VERTICAL;
                }
            }
        }

        if (selectionStrokeGradientType !== GradientTypes.SOLID) {
            const strokeColor = firstItem.strokeColor;
            if (strokeColor) {
                const {origin, destination} = gradientGeometry(strokeColor);
                const direction = destination.subtract(origin);
                if (Math.abs(direction.angle) === 90) {
                    selectionStrokeGradientType = GradientTypes.VERTICAL;
                }
            }
        }
    }
    if (bitmapMode) {
        return {
            fillColor: selectionFillColorString ? selectionFillColorString : null,
            fillColor2: selectionFillColor2String ? selectionFillColor2String : null,
            fillGradientType: selectionFillGradientType,
            thickness: selectionThickness
        };
    }
    return {
        fillColor: selectionFillColorString ? selectionFillColorString : null,
        fillColor2: selectionFillColor2String ? selectionFillColor2String : null,
        fillGradientType: selectionFillGradientType,
        strokeColor: selectionStrokeColorString ? selectionStrokeColorString : null,
        strokeColor2: selectionStrokeColor2String ? selectionStrokeColor2String : null,
        strokeGradientType: selectionStrokeGradientType,
        strokeWidth: typeof selectionStrokeWidth === 'number' || selectionStrokeWidth === null ? selectionStrokeWidth : 0
    };
};

export interface BlobStyleOptions {
    isEraser?: boolean;
    fillColor?: string | null;
}

const styleBlob = function (path: paper.Path, options: BlobStyleOptions): void {
    if (options.isEraser) {
        setItemColor(path, 'fillColor', 'white');
    } else if (options.fillColor) {
        setItemColor(path, 'fillColor', options.fillColor);
    } else {
        // Make sure something visible is drawn
        setItemColor(path, 'fillColor', 'black');
    }
};

const styleCursorPreview = function (path: paper.Path, options: BlobStyleOptions): void {
    if (options.isEraser) {
        setItemColor(path, 'fillColor', 'white');
        setItemColor(path, 'strokeColor', 'cornflowerblue');
        path.strokeWidth = 1;
    } else if (options.fillColor) {
        setItemColor(path, 'fillColor', options.fillColor);
    } else {
        // Make sure something visible is drawn
        setItemColor(path, 'fillColor', 'black');
    }
};

const styleShape = function (path: paper.Item, options: ShapeStyle): void {
    for (const colorKey of ['fillColor', 'strokeColor'] as const) {
        const colorStyle = options[colorKey];
        if (colorStyle === null) {
            setItemColor(path, colorKey, null);
        } else if (colorStyle.gradientType === GradientTypes.SOLID) {
            setItemColor(path, colorKey, colorStyle.primary);
        } else {
            const {primary, secondary, gradientType} = colorStyle;
            setItemColor(path, colorKey, createGradientObject(
                primary,
                secondary,
                gradientType,
                path.bounds,
                null, // radialCenter
                options.strokeWidth // minimum gradient size is stroke width
            ));
        }
    }
    if (typeof options.strokeWidth === 'number') path.strokeWidth = options.strokeWidth;
};

export {
    applyColorToSelection,
    applyGradientTypeToSelection,
    applyStrokeWidthToSelection,
    createGradientObject,
    getColorsFromSelection,
    generateSecondaryColor,
    MIXED,
    styleBlob,
    styleShape,
    styleCursorPreview,
    swapColorsInSelection
};
