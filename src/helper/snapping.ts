import paper from '@sailfish/paper';
import {getItems} from './selection.ts';

/**
 * @param point1 point 1
 * @param point2 point 2
 * @param tolerance Distance allowed between points that are "touching"
 * @return true if points are within the tolerance distance.
 */
const touching = function (point1: paper.Point, point2: paper.Point, tolerance: number): boolean {
    return point1.getDistance(point2, true) < Math.pow(tolerance / paper.view.zoom, 2);
};

export interface EndPointHit {
    path: paper.Path;
    segment: paper.Segment;
    isFirst: boolean;
}

/**
 * @param point Point to check line endpoint hits against
 * @param tolerance Distance within which it counts as a hit
 * @param excludePath Path to exclude from hit test, if any. For instance, you
 *     are drawing a line and don't want it to snap to its own start point.
 * @return data about the end point of an unclosed path, if any such point is within the
 *     tolerance distance of the given point, or null if none exists.
 */
const endPointHit = function (
    point: paper.Point,
    tolerance: number,
    excludePath?: paper.Path | null
): EndPointHit | null {
    const lines = getItems({
        class: paper.Path
    }).filter((item): item is paper.Path => item instanceof paper.Path);
    // Prefer more recent lines
    for (let i = lines.length - 1; i >= 0; i--) {
        const line = lines[i];
        if (!line) continue;
        if (line.closed) {
            continue;
        }
        if (!(line.parent instanceof paper.Layer)) {
            // Don't connect to lines inside of groups
            continue;
        }
        if (excludePath && line === excludePath) {
            continue;
        }
        if (line.firstSegment && touching(line.firstSegment.point, point, tolerance)) {
            return {
                path: line,
                segment: line.firstSegment,
                isFirst: true
            };
        }
        if (line.lastSegment && touching(line.lastSegment.point, point, tolerance)) {
            return {
                path: line,
                segment: line.lastSegment,
                isFirst: false
            };
        }
    }
    return null;
};

export {
    endPointHit,
    touching
};
