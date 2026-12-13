import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import postcssImport from 'postcss-import';
import postcssSimpleVars from 'postcss-simple-vars';
import autoprefixer from 'autoprefixer';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';

// @constraint 源码 CSS 已改为 .module.css 原生约定，CSS Modules 由 Vite 原生 css.modules 处理。
export default defineConfig({
    plugins: [react(), webpackInlineLoaderCompat()],
    css: {
        // 复刻 webpack css-loader {modules:true, camelCase:true}：保留原名 + - / __ 转驼峰别名
        modules: {
            localsConvention: (original, generated) => {
                const camel = original.replace(/([-_])+([a-zA-Z0-9])/g, (_, _s: string, ch: string) => ch.toUpperCase());
                return camel === original ? [generated] : [generated, camel];
            }
        },
        postcss: {plugins: [postcssImport(), postcssSimpleVars(), autoprefixer()]}
    },
    build: {
        lib: {
            entry: 'src/index.ts',
            formats: ['es', 'cjs'],
            fileName: (format) => 'paint.' + (format === 'es' ? 'mjs' : 'cjs')
        },
        rollupOptions: {
            external: ["@sailfish/fonts", "@sailfish/nanolog", "@sailfish/paper", "classnames", "parse-color", "react", "react-dom", "react-intl", "react-redux", "react-responsive", "redux"]
        }
    }
});
