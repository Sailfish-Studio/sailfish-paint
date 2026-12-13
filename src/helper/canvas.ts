/**
 * Returns a 2D context for `canvas`, throwing instead of returning null.
 *
 * The editor always draws to canvases it created itself, so a missing 2D
 * context means the environment cannot run the paint editor at all.
 */
export const getContext2D = (canvas: HTMLCanvasElement): CanvasRenderingContext2D => {
    const context = canvas.getContext('2d');
    if (!context) {
        throw new Error('Unable to create a 2D canvas context');
    }
    return context;
};
