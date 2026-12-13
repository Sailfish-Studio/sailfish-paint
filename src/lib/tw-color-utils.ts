import parseColorLib from 'parse-color';

/**
 * A parsed color.
 */
export interface ParsedColor {
    /** red, green, and blue from 0-255, alpha from 0-1 */
    rgba: [number, number, number, number];
    /** Color in the format "#abc123", no alpha channel */
    hex: string;
}

const TRANSPARENT_BLACK: ParsedColor = {
    rgba: [0, 0, 0, 0],
    hex: '#000000'
};

/**
 * @param color Color in any format.
 * @returns Parsed color object.
 */
const parseColor = (color: string): ParsedColor => {
    const hexMatch = /^#[a-f0-9]{3,8}$/i.exec(color);
    if (hexMatch) {
        // parse-color does not handle opacity well in hex colors, so we will parse them ourselves.
        let hexPart = color.substring(1).toLowerCase();

        if (hexPart.length === 3 || hexPart.length === 4) {
            // Double each character, eg. 08A -> 0088AA
            hexPart = hexPart
                .split('')
                .map(char => char + char)
                .join('');
        }

        const red = parseInt(hexPart.substring(0, 2), 16);
        const green = parseInt(hexPart.substring(2, 4), 16);
        const blue = parseInt(hexPart.substring(4, 6), 16);
        let alpha = 1;
        if (hexPart.length === 8) {
            alpha = parseInt(hexPart.substring(6, 8), 16) / 255;
        }

        return {
            rgba: [red, green, blue, alpha],
            hex: `#${hexPart.substring(0, 6)}`
        };
    }

    const result = parseColorLib(color);
    if (!result.rgba) {
        return TRANSPARENT_BLACK;
    }
    const [red = 0, green = 0, blue = 0, alpha = 1] = result.rgba;
    return {
        rgba: [red, green, blue, alpha],
        hex: `#${result.hex.replace(/^#/, '').substring(0, 6)}`
    };
};

/**
 * @param alpha Alpha channel from 0-1
 * @returns String to use for creating an 8-digit hex color code.
 */
const makeAlphaComponent = (alpha: number): string => Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0');

/**
 * @param color Color in any format.
 * @returns Color as either a 6-digit hex code or 8-digit hex code if it has an alpha channel.
 */
const colorToHex = (color: string): string => {
    const parsed = parseColor(color);
    const hex = parsed.hex;
    const alpha = parsed.rgba[3];
    if (alpha < 1) {
        return `${hex}${makeAlphaComponent(alpha)}`;
    }
    return hex;
};

export {
    makeAlphaComponent,
    colorToHex
};
