/// <reference types="vite/client" />

/**
 * `?recolor` adds the `tw-recolor` loader emulation from
 * `vite-plugins/webpack-loader-compat.mjs`: the module exports a function that
 * produces a themed data URI for the SVG.
 */
declare module '*.svg?recolor' {
    const getSrc: () => string;
    export default getSrc;
}
