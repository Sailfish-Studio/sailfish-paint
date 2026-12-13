import paper from '@sailfish/paper';
import {getGuideLayer} from './layer.ts';
import {getAllRootItems} from './selection.ts';

const GUIDE_BLUE = '#009dec';
const GUIDE_GREY = '#aaaaaa';

const setDefaultGuideStyle = function (item: paper.Item): void {
    item.strokeWidth = 1 / paper.view.zoom;
    item.opacity = 1;
    item.blendMode = 'normal';
    item.guide = true;
};

const hoverItem = function (item: paper.Path): paper.Path {
    const segments = item.segments;
    const clone = new paper.Path(segments);
    setDefaultGuideStyle(clone);
    if (item.closed) {
        clone.closed = true;
    }
    clone.parent = getGuideLayer();
    clone.position = item.position;
    clone.strokeColor = new paper.Color(GUIDE_BLUE);
    clone.fillColor = null;
    clone.data.isHelperItem = true;
    clone.data.origItem = item;
    clone.bringToFront();

    return clone;
};

const hoverBounds = function (item: paper.Item, expandBy?: number): paper.Path {
    let bounds = item.internalBounds;
    if (expandBy) {
        bounds = bounds.expand(expandBy);
    }
    const rect = new paper.Path.Rectangle(bounds);
    rect.matrix = item.matrix;
    setDefaultGuideStyle(rect);
    rect.parent = getGuideLayer();
    rect.strokeColor = new paper.Color(GUIDE_BLUE);
    rect.fillColor = null;
    rect.data.isHelperItem = true;
    rect.data.origItem = item;
    rect.bringToFront();

    return rect;
};

const rectSelect = function (
    event: {downPoint: paper.Point; point: paper.Point},
    color?: string | null
): paper.Path {
    const half = new paper.Point(0.5 / paper.view.zoom, 0.5 / paper.view.zoom);
    const start = event.downPoint.add(half);
    const end = event.point.add(half);
    const rect = new paper.Path.Rectangle(start, end);
    const zoom = 1.0 / paper.view.zoom;
    setDefaultGuideStyle(rect);
    rect.parent = getGuideLayer();
    rect.strokeColor = new paper.Color(color || GUIDE_GREY);
    rect.data.isRectSelect = true;
    rect.data.isHelperItem = true;
    rect.dashArray = [3.0 * zoom, 3.0 * zoom];
    return rect;
};

const getGuideColor = function (): string {
    return GUIDE_BLUE;
};

const _removePaperItemsByDataTags = function (tags: string[]): void {
    const allItems = getAllRootItems(true);
    for (const item of allItems) {
        for (const tag of tags) {
            if (item.data && item.data[tag]) {
                item.remove();
            }
        }
    }
};

const _removePaperItemsByTags = function (tags: string[]): void {
    const allItems = getAllRootItems(true);
    for (const item of allItems) {
        const properties = item as unknown as Record<string, unknown>;
        for (const tag of tags) {
            if (properties[tag]) {
                item.remove();
            }
        }
    }
};

const removeBoundsPath = function (): void {
    _removePaperItemsByDataTags(['isSelectionBound', 'isRotHandle', 'isScaleHandle']);
};

const removeBoundsHandles = function (): void {
    _removePaperItemsByDataTags(['isRotHandle', 'isScaleHandle']);
};

const removeAllGuides = function (): void {
    _removePaperItemsByTags(['guide']);
};

const removeHitPoint = function (): void {
    _removePaperItemsByDataTags(['isHitPoint']);
};

const drawHitPoint = function (point?: paper.Point | null): void {
    removeHitPoint();
    if (point) {
        const hitPoint = new paper.Path.Circle(point, 4 / paper.view.zoom /* radius */);
        hitPoint.strokeWidth = 1 / paper.view.zoom;
        hitPoint.strokeColor = new paper.Color(GUIDE_BLUE);
        hitPoint.fillColor = new paper.Color(1, 1, 1, 0.5);
        hitPoint.parent = getGuideLayer();
        hitPoint.data.isHitPoint = true;
        hitPoint.data.isHelperItem = true;
    }
};

export {
    hoverItem,
    hoverBounds,
    rectSelect,
    removeAllGuides,
    removeBoundsHandles,
    removeBoundsPath,
    drawHitPoint,
    removeHitPoint,
    getGuideColor,
    setDefaultGuideStyle
};
