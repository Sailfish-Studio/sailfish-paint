import paper from '@sailfish/paper';

const getRootItem = function (item: paper.Item): paper.Item {
    if (item.parent.className === 'Layer') {
        return item;
    }
    return getRootItem(item.parent);
};

const isBoundsItem = function (item: paper.Item): boolean {
    if (item.className === 'PointText' ||
        item.className === 'Shape' ||
        item.className === 'PlacedSymbol' ||
        item.className === 'Raster') {
        return true;
    }
    return false;
};

const isPathItem = function (item: paper.Item): item is paper.Path {
    return item.className === 'Path';
};

const isCompoundPathItem = function (item: paper.Item): item is paper.CompoundPath {
    return item.className === 'CompoundPath';
};

const isGroupItem = function (item: paper.Item | null | undefined): item is paper.Group {
    return Boolean(item && item.className && item.className === 'Group');
};

const isPointTextItem = function (item: paper.Item): item is paper.PointText {
    return item.className === 'PointText';
};

const isPGTextItem = function (item: paper.Item): boolean {
    return Boolean(getRootItem(item).data.isPGTextItem);
};

const setPivot = function (item: paper.Item, point: paper.Point): void {
    if (isBoundsItem(item)) {
        item.pivot = item.globalToLocal(point);
    } else {
        item.pivot = point;
    }
};

const getPositionInView = function (item: paper.Item): paper.Point {
    const itemPos = new paper.Point(0, 0);
    itemPos.x = item.position.x - paper.view.bounds.x;
    itemPos.y = item.position.y - paper.view.bounds.y;
    return itemPos;
};

const setPositionInView = function (item: paper.Item, pos: paper.Point): void {
    item.position.x = paper.view.bounds.x + pos.x;
    item.position.y = paper.view.bounds.y + pos.y;
};

export {
    isBoundsItem,
    isPathItem,
    isCompoundPathItem,
    isGroupItem,
    isPointTextItem,
    isPGTextItem,
    setPivot,
    getPositionInView,
    setPositionInView,
    getRootItem
};
