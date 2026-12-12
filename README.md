# @sailfish/paint

Vector and bitmap paint editor for Sailfish Studio: a fork of Scratch's paint
editor, reworked to run on React 19 with the current toolchain.

## Usage

The package ships TypeScript-friendly source: the `main` entry points at
`src/index.js`, so consumers (Vite, Vitest, Bun) transpile it directly instead
of depending on a prebuilt bundle.

```js
import PaintEditor, {ScratchPaintReducer} from '@sailfish/paint';
```

`PaintEditor` is a controlled React component: it takes the vector/bitmap state
and reports every change through `onUpdateProject`. `ScratchPaintReducer` owns
the editor state shape.

## Requirements

React 19, Redux 5, react-redux 9 and react-intl 12 are peer dependencies — the
host application decides which copies to use.

## Development

```bash
bun install
bun run typecheck   # tsc --noEmit
bun run test        # vitest run
bun run lint        # oxlint
bun run build       # ESM + CJS library bundle
```

## License

GNU General Public License version 3.0. See LICENSE for more information.
