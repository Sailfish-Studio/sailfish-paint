import {defineConfig} from 'vite';
import postcssImport from 'postcss-import';
import postcssSimpleVars from 'postcss-simple-vars';
import autoprefixer from 'autoprefixer';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';

// @why React 16 + classic JSX：源码每处都显式 import React，不能用 automatic runtime 去找 react/jsx-runtime。
// @constraint 源码 CSS 已改为 .module.css 原生约定，CSS Modules 由 Vite 原生 css.modules 处理。
export default defineConfig({
    esbuild: {jsx: 'transform'},
    plugins: [webpackInlineLoaderCompat()],
    css: {
        // 复刻 webpack css-loader {modules:true, camelCase:true}：保留原名 + - / __ 转驼峰别名
        modules: {
            localsConvention: (original, generated) => {
                const camel = original.replace(/([-_])+([a-zA-Z0-9])/g, (_, s, ch) => ch.toUpperCase());
                return camel === original ? [generated] : [generated, camel];
            }
        },
        postcss: {plugins: [postcssImport(), postcssSimpleVars(), autoprefixer()]}
    },
    build: {
        lib: {
            entry: 'src/index.js',
            formats: ['es', 'cjs'],
            fileName: (format) => 'paint.' + (format === 'es' ? 'mjs' : 'cjs')
        },
        rollupOptions: {
            external: ["@sailfish/fonts", "@turbowarp/nanolog", "@turbowarp/paper", "classnames", "keymirror", "lodash.bindall", "lodash.omit", "parse-color", "prop-types", "react", "react-dom", "react-intl", "react-intl-redux", "react-popover", "react-redux", "react-responsive", "react-style-proptype", "react-tooltip", "redux"]
        }
    }
});
