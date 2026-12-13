import paper from '@sailfish/paper';
import Modes from '../lib/modes.ts';
import type {Mode} from '../lib/modes.ts';

import {getItemsGroup, isGroup} from './group.ts';
import {getRootItem, isCompoundPathItem, isBoundsItem, isPathItem, isPGTextItem} from './item.ts';
import {getItemsCompoundPath, isCompoundPath, isCompoundPathChild} from './compound-path.ts';
import {sortItemsByZIndex} from './math.ts';

export interface GetItemsOptions {
    class?: unknown;
    match?: ((item: paper.Item) => boolean) | undefined;
    [option: string]: unknown;
}

/**
 * Wrapper for paper.project.getItems that excludes our helper items
 * @param options See paper.js docs for paper.Item.getItems
 * @return items that match options
 */
const getItems = function (options: GetItemsOptions): paper.Item[] {
    const newMatcher = function (item: paper.Item): boolean {
        return !(item instanceof paper.Layer) &&
            Boolean(item.layer.data) && Boolean(item.layer.data.isPaintingLayer) &&
            !item.locked &&
            !item.isClipMask() &&
            !(item.data && item.data.isHelperItem) &&
            (!options.match || options.match(item));
    };
    const newOptions = {...options, match: newMatcher};
    return paper.project.getItems(newOptions);
};

/**
 * @param includeGuides True if guide layer items like the bounding box should
 *     be included in the returned items.
 * @return all top-level (direct descendants of a paper.Layer) items
 */
const getAllRootItems = function (includeGuides?: boolean): paper.Item[] {
    const allItems: paper.Item[] = [];
    for (const layer of paper.project.layers) {
        for (const child of layer.children) {
            // don't give guides back
            if (!includeGuides && child.guide) {
                continue;
            }
            allItems.push(child);
        }
    }
    return allItems;
};

const childrenOf = (item: paper.Item): paper.Item[] | null => {
    if (item instanceof paper.Group || item instanceof paper.CompoundPath) {
        return item.children;
    }
    return null;
};

/**
 * @return all top-level (direct descendants of a paper.Layer) items
 *     that aren't guide items or helper items.
 */
const getAllSelectableRootItems = function (): paper.Item[] {
    const allItems = getAllRootItems();
    const selectables: paper.Item[] = [];
    for (const item of allItems) {
        if (item.data && !item.data.isHelperItem) {
            selectables.push(item);
        }
    }
    return selectables;
};

const selectItemSegments = function (item: paper.Item, state: boolean): void {
    const children = childrenOf(item);
    if (children) {
        for (const child of children) {
            const grandChildren = childrenOf(child);
            if (grandChildren && grandChildren.length > 0) {
                selectItemSegments(child, state);
            } else if (child instanceof paper.PathItem) {
                child.fullySelected = state;
            }
        }
    } else if (item instanceof paper.Path) {
        for (const segment of item.segments) {
            segment.selected = state;
        }
    }
};

const _setGroupSelection = function (root: paper.Item, selected: boolean, fullySelected?: boolean): void {
    if (root instanceof paper.PathItem) {
        root.fullySelected = Boolean(fullySelected);
    }
    root.selected = selected;
    // select children of compound-path or group
    const children = childrenOf(root);
    if (children) {
        for (const child of children) {
            if (isGroup(child)) {
                _setGroupSelection(child, selected, fullySelected);
            } else {
                if (child instanceof paper.PathItem) {
                    child.fullySelected = Boolean(fullySelected);
                }
                child.selected = selected;
            }
        }
    }
};

const setItemSelection = function (item: paper.Item, state: boolean, fullySelected?: boolean): void {
    const parentGroup = getItemsGroup(item);
    const itemsCompoundPath = getItemsCompoundPath(item);

    // if selection is in a group, select group
    if (parentGroup) {
        // do it recursive
        setItemSelection(parentGroup, state, fullySelected);
    } else if (itemsCompoundPath) {
        _setGroupSelection(itemsCompoundPath, state, fullySelected);
    } else {
        if (item.data && item.data.noSelect) {
            return;
        }
        _setGroupSelection(item, state, fullySelected);
    }
};

/** @return true if anything was selected */
const selectAllItems = function (): boolean {
    const items = getAllSelectableRootItems();
    if (items.length === 0) return false;

    for (const item of items) {
        setItemSelection(item, true);
    }
    return true;
};

/** @return true if anything was selected */
const selectAllSegments = function (): boolean {
    const items = getAllSelectableRootItems();
    if (items.length === 0) return false;

    for (const item of items) {
        selectItemSegments(item, true);
    }
    return true;
};

/** @param dispatchClearSelect Function to update the Redux select state */
const clearSelection = function (dispatchClearSelect: () => void): void {
    paper.project.deselectAll();
    dispatchClearSelect();
};

/**
 * This gets all selected non-grouped items and groups
 * (alternative to paper.project.selectedItems, which includes
 * group children in addition to the group)
 * @return in increasing Z order.
 */
const getSelectedRootItems = function (): paper.Item[] {
    const allItems = getAllSelectableRootItems();
    const items: paper.Item[] = [];

    for (const item of allItems) {
        if (item.selected) {
            items.push(item);
        } else if (item instanceof paper.CompoundPath) {
            // Consider a compound path selected if any of its paths are selected
            for (const child of item.children) {
                if (child.selected) {
                    items.push(item);
                    break;
                }
            }
        }
    }

    // sort items by index (0 at bottom)
    items.sort((a, b) => Number(a.index) - Number(b.index));
    return items;
};

/**
 * This gets all selected items that are as deeply nested as possible. Does not
 * return the parent groups.
 * @return in increasing Z order.
 */
const getSelectedLeafItems = function (): paper.Item[] {
    const allItems = paper.project.selectedItems;
    const items: paper.Item[] = [];

    for (const item of allItems) {
        if (!(item instanceof paper.Layer) && !isGroup(item) && item.data && !item.data.isSelectionBound) {
            items.push(item);
        }
    }
    items.sort((a, b) => sortItemsByZIndex(a, b) ?? 0);
    return items;
};

/**
 * This gets all selected path segments.
 * @return selected segments
 */
const getSelectedSegments = function (): paper.Segment[] {
    const selected = getSelectedLeafItems();
    const segments: paper.Segment[] = [];
    for (const item of selected) {
        if (!(item instanceof paper.Path)) {
            continue;
        }
        for (const segment of item.segments) {
            if (segment.selected) {
                segments.push(segment);
            }
        }
    }
    return segments;
};

const _deleteItemSelection = function (items: paper.Item[], onUpdateImage: () => void): boolean {
    // @todo: Update toolbar state on change
    if (items.length === 0) {
        return false;
    }
    for (const item of items) {
        item.remove();
    }
    onUpdateImage();
    return true;
};

// Return true if anything was removed
const _removeSelectedSegments = function (items: paper.Item[], onUpdateImage: () => void): boolean {
    const segmentsToRemove: paper.Segment[] = [];

    for (const item of items) {
        if (!(item instanceof paper.Path)) continue;
        for (const segment of item.segments) {
            if (segment.selected) {
                segmentsToRemove.push(segment);
            }
        }
    }

    let removedSegments = false;
    for (const segment of segmentsToRemove) {
        segment.remove();
        removedSegments = true;
    }
    if (removedSegments) {
        onUpdateImage();
    }
    return removedSegments;
};

// Return whether anything was deleted
const deleteSelection = function (mode: Mode, onUpdateImage: () => void): boolean {
    if (mode === Modes.RESHAPE) {
        const selectedItems = getSelectedLeafItems();
        // If there are points selected remove them. If not delete the item selected.
        if (_removeSelectedSegments(selectedItems, onUpdateImage)) {
            return true;
        }
        return _deleteItemSelection(selectedItems, onUpdateImage);
    }
    const selectedItems = getSelectedRootItems();
    return _deleteItemSelection(selectedItems, onUpdateImage);
};

const cloneSelection = function (recursive: boolean, onUpdateImage: () => void): void {
    const selectedItems = recursive ? getSelectedLeafItems() : getSelectedRootItems();
    for (const item of selectedItems) {
        item.clone();
        item.selected = false;
    }
    onUpdateImage();
};

const _checkBoundsItem = function (
    selectionRect: paper.Path,
    item: paper.Item,
    event: paper.ToolEvent
): boolean | undefined {
    const itemBounds = new paper.Path([
        item.localToGlobal(item.internalBounds.topLeft),
        item.localToGlobal(item.internalBounds.topRight),
        item.localToGlobal(item.internalBounds.bottomRight),
        item.localToGlobal(item.internalBounds.bottomLeft)
    ]);
    itemBounds.closed = true;
    itemBounds.guide = true;

    for (let i = 0; i < itemBounds.segments.length; i++) {
        const segment = itemBounds.segments[i];
        if (!segment) continue;
        if (selectionRect.contains(segment.point) ||
            (i === 0 && selectionRect.getIntersections(itemBounds).length > 0)) {
            if (event.modifiers.shift && item.selected) {
                setItemSelection(item, false);
            } else {
                setItemSelection(item, true);
            }
            itemBounds.remove();
            return true;
        }
    }

    itemBounds.remove();
    return undefined;
};

const _handleRectangularSelectionItems = function (
    item: paper.Item,
    event: paper.ToolEvent,
    rect: paper.Path,
    mode: Mode,
    root: paper.Item
): boolean {
    if (isPathItem(item) && item instanceof paper.Path) {
        let segmentMode = false;

        // first round checks for segments inside the selectionRect
        for (const segment of item.segments) {
            if (rect.contains(segment.point)) {
                if (mode === Modes.RESHAPE) {
                    if (event.modifiers.shift && segment.selected) {
                        segment.selected = false;
                    } else {
                        segment.selected = true;
                    }
                    segmentMode = true;
                } else {
                    if (event.modifiers.shift && item.selected) {
                        setItemSelection(root, false);
                    } else {
                        setItemSelection(root, true, true /* fullySelected */);
                    }
                    return false;
                }
            }
        }

        // second round checks for path intersections
        const intersections = item.getIntersections(rect);
        if (intersections.length > 0 && !segmentMode) {
            // if in reshape mode, select the curves that intersect
            // with the selectionRect
            if (mode === Modes.RESHAPE) {
                for (let k = 0; k < intersections.length; k++) {
                    const curveLocation = intersections[k];
                    if (!curveLocation) continue;
                    const curve = curveLocation.curve;
                    // intersections contains every curve twice because
                    // the selectionRect intersects a circle always at
                    // two points. so we skip every other curve
                    if (k % 2 === 1) {
                        continue;
                    }

                    if (event.modifiers.shift) {
                        curve.selected = !curve.selected;
                    } else {
                        curve.selected = true;
                    }
                }
            } else {
                if (event.modifiers.shift && item.selected) {
                    setItemSelection(item, false);
                } else {
                    setItemSelection(item, true);
                }
                return false;
            }
        }
        // @todo: Update toolbar state on change

    } else if (isBoundsItem(item)) {
        if (_checkBoundsItem(rect, item, event)) {
            return false;
        }
    }
    return true;
};

interface GroupLikeItem extends paper.Item {
    children: paper.Item[];
}

// if the rectangular selection found a group, drill into it recursively
const _rectangularSelectionGroupLoop = function (
    group: GroupLikeItem,
    rect: paper.Path,
    root: paper.Item,
    event: paper.ToolEvent,
    mode: Mode
): boolean {
    for (const child of group.children) {
        if (isGroup(child) || isCompoundPathItem(child)) {
            _rectangularSelectionGroupLoop(child, rect, root, event, mode);
        } else {
            _handleRectangularSelectionItems(child, event, rect, mode, root);
        }
    }
    return true;
};

/**
 * Called after drawing a selection rectangle in a select mode. In reshape mode, this
 * selects all control points and curves within the rectangle. In select mode, this
 * selects all items and groups that intersect the rectangle
 * @param event The mouse event to draw the rectangle
 * @param rect The selection rectangle
 * @param mode The mode of the paint editor when drawing the rectangle
 */
const processRectangularSelection = function (event: paper.ToolEvent, rect: paper.Path, mode: Mode): void {
    const allItems = getAllSelectableRootItems();

    for (const item of allItems) {
        if (mode === Modes.RESHAPE && isPGTextItem(getRootItem(item))) {
            continue;
        }
        if (isGroup(item) || isCompoundPathItem(item)) {
            // check for item segment points inside
            _rectangularSelectionGroupLoop(item, rect, item, event, mode);
        } else {
            _handleRectangularSelectionItems(item, event, rect, mode, item);
        }
    }
};

/**
 * When switching to the select tool while having a child object of a
 * compound path selected, deselect the child and select the compound path
 * instead. (otherwise the compound path breaks because of scale-grouping)
 */
const selectRootItem = function (): void {
    const items = getSelectedLeafItems();
    for (const item of items) {
        if (isCompoundPathChild(item)) {
            const cp = getItemsCompoundPath(item);
            if (cp) setItemSelection(cp, true, true /* fullySelected */);
        }
        const rootItem = getRootItem(item);
        if (item !== rootItem) {
            setItemSelection(rootItem, true, true /* fullySelected */);
        }
    }
};

export {
    getItems,
    getAllRootItems,
    getAllSelectableRootItems,
    selectAllItems,
    selectAllSegments,
    clearSelection,
    deleteSelection,
    cloneSelection,
    setItemSelection,
    getSelectedLeafItems,
    getSelectedRootItems,
    getSelectedSegments,
    processRectangularSelection,
    selectRootItem
};
