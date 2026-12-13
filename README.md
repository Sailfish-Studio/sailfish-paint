# @sailfish/paint

Vector and bitmap paint editor for Sailfish Studio: a fork of Scratch's paint
editor, reworked to run on React 19 with the current toolchain.

## Usage

The package ships TypeScript source directly: the `main`, `module`, `types` and
`exports` entries all point at `src/index.ts`, so consumers (Vite, Vitest, Bun,
Node 22+ with type stripping) transpile it themselves instead of depending on a
prebuilt bundle.

```ts
import PaintEditor, {ScratchPaintReducer} from '@sailfish/paint';
```

`PaintEditor` is a controlled React component: it takes the vector/bitmap state
and reports every change through `onUpdateImage` / `onUpdateProject`.
`ScratchPaintReducer` owns the editor state shape and keeps the action
namespace that the GUI and its addons dispatch against
(`@sailfish/paint/<reducer>/<ACTION>`).

## Requirements

React 19, Redux 5, react-redux 9, react-intl 12 and react-responsive 10 are peer
dependencies — the host application decides which copies to use.

## Development

```bash
bun install
bun run typecheck   # tsc --noEmit (TypeScript 7, strict)
bun run test        # vitest 5 + jsdom + @testing-library/react
bun run lint        # oxlint
bun run build       # optional ESM + CJS library bundle (Vite 8)
```

Relative imports use explicit `.ts` / `.tsx` extensions, as required by the
shared Sailfish Studio modernization spec. See
`.tools/MODERNIZATION.md` in the studio checkout for the full conventions.

## License

GNU General Public License version 3.0. See LICENSE for more information.
