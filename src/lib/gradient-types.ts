import keyMirror from './key-mirror.ts';

const GradientTypes = keyMirror({
    SOLID: null,
    HORIZONTAL: null,
    VERTICAL: null,
    RADIAL: null
});

export type GradientType = (typeof GradientTypes)[keyof typeof GradientTypes];

/** Type guard for gradient type strings. */
const isGradientType = (value: unknown): value is GradientType =>
    typeof value === 'string' && value in GradientTypes;

export {isGradientType};
export default GradientTypes;
