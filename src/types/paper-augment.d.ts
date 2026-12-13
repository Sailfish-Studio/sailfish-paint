/**
 * Runtime members of the paper.js fork that the generated declarations omit.
 *
 * Kept in one place so the rest of the editor can treat them as regular
 * members instead of casting at every call site.
 */
declare namespace paper {
    interface Item {
        /** Whether the item is a guide (not exported, only hit-tested on demand). */
        guide: boolean;
        /** Whether the item is used as a clipping mask by its parent group. */
        isClipMask(): boolean;
    }

    interface PathItem {
        /** Whether all segments of the path item are selected. */
        fullySelected: boolean;
    }

    interface Item {
        /** Sets the item's position. */
        setPosition(position: Point | number[]): void;
        /** The size of the item's bounding box. */
        size: Size;
    }

    interface Raster {
        /** Returns the 2D context of the raster's canvas. */
        getContext(): CanvasRenderingContext2D;
    }

    interface Layer {
        /** Bounds of the drawn content of the layer. */
        drawnBounds: Rectangle;
    }

    interface Point {
        /** Length of the vector, equivalent to `magnitude`. */
        getLength(): number;
    }

    interface View {
        /** Scrolls the view by the given delta. */
        scrollBy(delta: Point): void;
    }

    interface Color {
        /** Origin point of a gradient color. */
        origin: Point;
        /** Destination point of a gradient color. */
        destination: Point;
    }
}
