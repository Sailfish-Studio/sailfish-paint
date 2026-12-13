// undo functionality
// modifed from https://github.com/memononen/stylii
import paper from '@sailfish/paper';
import {hideGuideLayers, showGuideLayers, getRaster} from './layer.ts';
import {getSelectedLeafItems} from './selection.ts';
import Formats, {isVector, isBitmap} from '../lib/format.ts';
import type {Format} from '../lib/format.ts';
import log from '../log/log.ts';
import {exportProjectJSON, importProjectJSON} from './paper-compat.ts';
import type {UndoSnapshot} from '../reducers/actions.ts';
import type {UndoState} from '../reducers/undo.ts';

type UpdateImageCallback = (skipSnapshot?: boolean) => void;
type DispatchSnapshotCallback = (snapshot: UndoSnapshot) => void;

/**
 * Take an undo snapshot
 * @param dispatchPerformSnapshot Callback to dispatch a state update
 * @param format Either Formats.BITMAP or Formats.VECTOR
 */
const performSnapshot = function (
    dispatchPerformSnapshot: DispatchSnapshotCallback,
    format: Format | null
): void {
    if (!format) {
        log.error('Format must be specified.');
    }
    const guideLayers = hideGuideLayers();
    dispatchPerformSnapshot({
        json: exportProjectJSON(),
        paintEditorFormat: format as Format
    });
    showGuideLayers(guideLayers);
};

const _restore = function (
    entry: UndoSnapshot,
    setSelectedItems: () => void,
    onUpdateImage: UpdateImageCallback,
    isBitmapMode: boolean
): void {
    for (let i = paper.project.layers.length - 1; i >= 0; i--) {
        const layer = paper.project.layers[i];
        if (!layer) continue;
        if (!layer.data.isBackgroundGuideLayer &&
            !layer.data.isDragCrosshairLayer &&
            !layer.data.isOutlineLayer) {
            layer.removeChildren();
            layer.remove();
        }
    }
    importProjectJSON(entry.json);
    setSelectedItems();

    // Ensure that all rasters are loaded before updating storage with new image data.
    const rastersThatNeedToLoad: paper.Raster[] = [];
    const onLoad = (): void => {
        if (!getRaster().loaded) return;
        for (const raster of rastersThatNeedToLoad) {
            if (!raster.loaded) return;
        }
        onUpdateImage(true /* skipSnapshot */);
    };

    // Bitmap mode should have at most 1 selected item
    if (isBitmapMode) {
        const selectedItems = getSelectedLeafItems();
        const selectedItem = selectedItems[0];
        if (selectedItems.length === 1 && selectedItem instanceof paper.Raster) {
            rastersThatNeedToLoad.push(selectedItem);
            if (selectedItem.data && selectedItem.data.expanded instanceof paper.Raster) {
                rastersThatNeedToLoad.push(selectedItem.data.expanded);
            }
        }
    }

    getRaster().onLoad = onLoad;
    for (const raster of rastersThatNeedToLoad) {
        raster.onLoad = onLoad;
        if (raster.loaded && raster.onLoad) raster.onLoad();
    }
};

const performUndo = function (
    undoState: UndoState,
    dispatchPerformUndo: (format: Format | null) => void,
    setSelectedItems: () => void,
    onUpdateImage: UpdateImageCallback
): void {
    if (undoState.pointer > 0) {
        const state = undoState.stack[undoState.pointer - 1];
        if (!state) return;
        _restore(state, setSelectedItems, onUpdateImage, isBitmap(state.paintEditorFormat));
        const format = isVector(state.paintEditorFormat) ? Formats.VECTOR_SKIP_CONVERT :
            isBitmap(state.paintEditorFormat) ? Formats.BITMAP_SKIP_CONVERT : null;
        dispatchPerformUndo(format);
    }
};

const performRedo = function (
    undoState: UndoState,
    dispatchPerformRedo: (format: Format | null) => void,
    setSelectedItems: () => void,
    onUpdateImage: UpdateImageCallback
): void {
    if (undoState.pointer >= 0 && undoState.pointer < undoState.stack.length - 1) {
        const state = undoState.stack[undoState.pointer + 1];
        if (!state) return;
        _restore(state, setSelectedItems, onUpdateImage, isBitmap(state.paintEditorFormat));
        const format = isVector(state.paintEditorFormat) ? Formats.VECTOR_SKIP_CONVERT :
            isBitmap(state.paintEditorFormat) ? Formats.BITMAP_SKIP_CONVERT : null;
        dispatchPerformRedo(format);
    }
};

const shouldShowUndo = function (undoState: UndoState): boolean {
    return undoState.pointer > 0;
};

const shouldShowRedo = function (undoState: UndoState): boolean {
    return (undoState.pointer > -1 && undoState.pointer !== (undoState.stack.length - 1));
};

export {
    performSnapshot,
    performUndo,
    performRedo,
    shouldShowUndo,
    shouldShowRedo
};
