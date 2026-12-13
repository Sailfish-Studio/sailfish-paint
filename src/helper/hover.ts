import paper from '@sailfish/paper';
import {isBoundsItem, getRootItem} from './item.ts';
import {hoverBounds, hoverItem} from './guides.ts';
import {isGroupChild} from './group.ts';
import {sortItemsByZIndex} from './math.ts';

export interface HoverHitOptions {
    match?: ((hitResult: paper.HitResult) => boolean) | undefined;
    [option: string]: unknown;
}

/**
 * @param event mouse event
 * @param hitOptions hit options to use
 * @param subselect Whether items within groups can be hovered. If false, the
 *    entire group should be hovered.
 * @return the hovered item or null if there is none
 */
const getHoveredItem = function (
    event: {point: paper.Point},
    hitOptions: HoverHitOptions,
    subselect?: boolean
): paper.Item | null {
    const oldMatch = hitOptions.match;
    hitOptions.match = (hitResult: paper.HitResult): boolean => {
        if (hitResult.item.data && hitResult.item.data.noHover) return false;
        return oldMatch ? oldMatch(hitResult) : true;
    };
    const hitResults = paper.project.hitTestAll(event.point, hitOptions);
    if (hitResults.length === 0) {
        return null;
    }

    // Get highest z-index result
    let hitResult: paper.HitResult | undefined;
    for (const result of hitResults) {
        if (!hitResult) {
            hitResult = result;
        } else {
            const zIndexComparison = sortItemsByZIndex(hitResult.item, result.item);
            if (zIndexComparison !== null && zIndexComparison < 0) {
                hitResult = result;
            }
        }
    }
    if (!hitResult) {
        return null;
    }
    const item = hitResult.item;
    // If the hovered item is already selected, then there should be no hovered item.
    if (!item || item.selected) {
        return null;
    }

    let hoverGuide: paper.Item;
    if (isBoundsItem(item)) {
        hoverGuide = hoverBounds(item);
    } else if (!subselect && isGroupChild(item)) {
        hoverGuide = hoverBounds(getRootItem(item));
    } else {
        hoverGuide = hoverItem(item as paper.Path);
    }
    hoverGuide.data.hitResult = hitResult;

    return hoverGuide;
};

export {
    getHoveredItem
};
