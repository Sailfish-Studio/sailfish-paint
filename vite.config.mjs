import {defineConfig} from 'vite';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';
import {cssModulesCompat} from './vite-plugins/css-modules-compat.mjs';

// 库构建：CJS/ESM 源码打成 ESM + CJS 双格式，供不同消费方使用。
export default defineConfig({
    // @why React 16 + classic JSX：源码每处都显式 import React，不能用 automatic runtime 去找 react/jsx-runtime。
    esbuild: {jsx: 'transform'},
    // @why 源码含 webpack inline loader，Rolldown 不认，需解析层翻译。
    plugins: [webpackInlineLoaderCompat(), cssModulesCompat()],
    build: {
        lib: {
            entry: 'src/index.js',
            formats: ['es', 'cjs'],
            fileName: (format) => 'paint.' + (format === 'es' ? 'mjs' : 'cjs')
        },
        rollupOptions: {
            // @why 依赖全部 external，交给消费方解析，避免重复实例与 webpack 专用 loader 被打包。
            external: ["@sailfish/fonts", "@turbowarp/nanolog", "@turbowarp/paper", "classnames", "keymirror", "lodash.bindall", "lodash.omit", "parse-color", "prop-types", "react", "react-dom", "react-intl", "react-intl-redux", "react-popover", "react-redux", "react-responsive", "react-style-proptype", "react-tooltip", "redux"]
        }
    }
});
