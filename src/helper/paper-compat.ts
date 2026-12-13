/**
 * Small adapters around the generated paper.js type declarations.
 *
 * The declarations model style properties as `paper.Color` objects, but the
 * paper.js runtime setters also accept CSS color strings and gradient
 * descriptions (that is how the editor has always set styles). These helpers
 * keep the conversion in one place instead of casting at every call site.
 */
import paper from '@sailfish/paper';

/** Anything paper.js accepts where a color is expected. */
export type ColorLike = string | paper.Color | null;

/** The editable properties that hold a color. */
export type ColorProp = 'fillColor' | 'strokeColor';

/** Converts a CSS color string to a `paper.Color`, leaving colors/null alone. */
export const toColor = (value: ColorLike): paper.Color | null => {
    if (value === null || value instanceof paper.Color) return value;
    return new paper.Color(value);
};

/** CSS string for a color; `hex` forces the hex representation. */
export const colorToCSS = (color: paper.Color, hex = false): string => color.toCSS(hex);

/**
 * The origin/destination points of a gradient color. The generated paper.js
 * declarations omit them (only the matching constructor parameters exist).
 */
export const gradientGeometry = (color: paper.Color): {origin: paper.Point; destination: paper.Point} => {
    const value = color as unknown as {origin?: paper.Point; destination?: paper.Point};
    return {
        origin: value.origin ?? new paper.Point(0, 0),
        destination: value.destination ?? new paper.Point(0, 0)
    };
};

/**
 * Serializes the current project. `asString: false` makes paper return the raw
 * JSON object, which is what the undo stack stores; the generated declarations
 * only describe the string form.
 */
export const exportProjectJSON = (): unknown => paper.project.exportJSON({asString: false}) as unknown;

/** Restores a project from the raw JSON object produced by {@link exportProjectJSON}. */
export const importProjectJSON = (json: unknown): void => {
    (paper.project.importJSON as (value: unknown) => paper.Item)(json);
};

/**
 * Exports the project as an SVG DOM element. The declaration allows a string
 * return value, which only happens when `asString` is true.
 */
export const exportProjectSVG = (options?: object): SVGElement => {
    const svg = paper.project.exportSVG(options);
    if (typeof svg === 'string') {
        throw new Error('Expected paper.js to return an SVG element');
    }
    return svg;
};

/** Sets `fillColor` or `strokeColor`, accepting a CSS color string. */
export const setItemColor = (item: paper.Item, prop: ColorProp, value: ColorLike): void => {
    item[prop] = toColor(value);
};

/** A color as a `{primary, secondary, gradientType}` style, as used by the tools. */
export interface ColorStyle {
    primary: ColorLike;
    secondary: ColorLike;
    gradientType: string;
}

/**
 * Replaces the gradient of `color` with the given stops. The declarations type
 * `gradient` as an already-built `paper.Gradient`, while the runtime setter
 * accepts the plain description used here.
 */
export const setColorGradient = (color: paper.Color, stops: ColorLike[], radial: boolean): void => {
    const gradient: unknown = {
        stops: stops.map(toColor),
        radial
    };
    (color as {gradient: unknown}).gradient = gradient;
};
