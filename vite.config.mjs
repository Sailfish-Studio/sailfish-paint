import {defineConfig} from 'vite';
import {webpackInlineLoaderCompat} from './vite-plugins/webpack-loader-compat.mjs';

// 库构建：CJS/ESM 源码打成 ESM + CJS 双格式，供不同消费方使用。
export default defineConfig({
    // @why 源码含 webpack inline loader，Rolldown 不认，需解析层翻译。
    plugins: [webpackInlineLoaderCompat()],
    // @why paint 的 21 处 CSS 全部是 `import styles from './x.css'`（CSS Modules），
    // 没有副作用式 import，因此可安全地把所有 .css 当模块处理。
    css: {modules: {include: /\.css$/}},
    build: {
        lib: {
            entry: 'src/index.js',
            formats: ['es', 'cjs'],
            fileName: (format) => 'paint.' + (format === 'es' ? 'mjs' : 'cjs')
        },
        rollupOptions: {
            // @why 依赖全部 external，交给消费方解析，避免重复实例与 webpack 专用 loader 被打包。
            external: ["@turbowarp/nanolog","@turbowarp/paper","classnames","keymirror","lodash.bindall","lodash.omit","parse-color","prop-types"]
        }
    }
});
