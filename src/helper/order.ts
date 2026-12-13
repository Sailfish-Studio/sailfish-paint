import {getSelectedRootItems} from './selection.ts';

const bringToFront = function (onUpdateImage: () => void): void {
    const items = getSelectedRootItems();
    for (const item of items) {
        item.bringToFront();
    }
    onUpdateImage();
};

const sendToBack = function (onUpdateImage: () => void): void {
    const items = getSelectedRootItems();
    for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        if (item) item.sendToBack();
    }
    onUpdateImage();
};

const bringForward = function (onUpdateImage: () => void): void {
    const items = getSelectedRootItems();
    const lastItem = items[items.length - 1];
    // Already at front
    if (!lastItem || !lastItem.nextSibling) {
        return;
    }

    const nextSibling = lastItem.nextSibling;
    for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        if (item) item.insertAbove(nextSibling);
    }
    onUpdateImage();
};

const sendBackward = function (onUpdateImage: () => void): void {
    const items = getSelectedRootItems();
    const firstItem = items[0];
    // Already at front
    if (!firstItem || !firstItem.previousSibling) {
        return;
    }

    const previousSibling = firstItem.previousSibling;
    for (const item of items) {
        item.insertBelow(previousSibling);
    }
    onUpdateImage();
};

const shouldShowSendBackward = function (): boolean {
    const items = getSelectedRootItems();
    const firstItem = items[0];
    if (!firstItem || !firstItem.previousSibling) {
        return false;
    }
    return true;
};

const shouldShowBringForward = function (): boolean {
    const items = getSelectedRootItems();
    const lastItem = items[items.length - 1];
    if (!lastItem || !lastItem.nextSibling) {
        return false;
    }
    return true;
};

export {
    bringToFront,
    sendToBack,
    bringForward,
    sendBackward,
    shouldShowBringForward,
    shouldShowSendBackward
};
