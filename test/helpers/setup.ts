// Loaded by vitest before every test file.
import {JSDOM} from 'jsdom';

// paper.js needs a DOM with a working 2D canvas context just to load. Paper uses
// the global `self` when it exists, so hand it a jsdom window without polluting
// the rest of the globals.
const {window} = new JSDOM('<!DOCTYPE html>');

// jsdom ships no canvas implementation; a no-op 2D context is enough for paper.js
// to initialise (the reducer tests never rasterise anything).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).HTMLCanvasElement.prototype.getContext = function () {
    if (!this._testContext) {
        const noop = () => undefined;
        this._testContext = {
            canvas: this,
            save: noop,
            restore: noop,
            clearRect: noop,
            fillRect: noop,
            getImageData: (x: number, y: number, w: number, h: number) => ({
                data: new Uint8ClampedArray(w * h * 4)
            })
        };
    }
    return this._testContext;
};

(globalThis as Record<string, unknown>).self = window;
