import React, {type MouseEventHandler, type ReactNode, type TouchEventHandler} from 'react';

import styles from './scrollable-canvas.module.css';

export interface ScrollableCanvasComponentProps {
    style?: string | undefined;
    children?: ReactNode;
    horizontalScrollLengthPercent: number;
    horizontalScrollStartPercent: number;
    verticalScrollLengthPercent: number;
    verticalScrollStartPercent: number;
    hideScrollbars?: boolean | undefined;
    onHorizontalScrollbarMouseDown?: MouseEventHandler<HTMLDivElement> | undefined;
    onVerticalScrollbarMouseDown?: MouseEventHandler<HTMLDivElement> | undefined;
}

const ScrollableCanvasComponent = (props: ScrollableCanvasComponentProps) => {
    const onHorizontalScrollbarTouchStart: TouchEventHandler<HTMLDivElement> | undefined =
        props.onHorizontalScrollbarMouseDown as unknown as TouchEventHandler<HTMLDivElement> | undefined;
    const onVerticalScrollbarTouchStart: TouchEventHandler<HTMLDivElement> | undefined =
        props.onVerticalScrollbarMouseDown as unknown as TouchEventHandler<HTMLDivElement> | undefined;
    return (
        <div
            className={props.style}
        >
            {props.children}
            <div
                className={styles.horizontalScrollbarWrapper}
                style={{pointerEvents: 'none'}}
            >
                <div
                    className={styles.horizontalScrollbarHitbox}
                    style={{
                        width: `${props.horizontalScrollLengthPercent}%`,
                        left: `${props.horizontalScrollStartPercent}%`,
                        pointerEvents: 'auto',
                        display: `${props.hideScrollbars ||
                            Math.abs(props.horizontalScrollLengthPercent - 100) < 1e-8 ? 'none' : 'block'}`
                    }}
                    onMouseDown={props.onHorizontalScrollbarMouseDown}
                    onTouchStart={onHorizontalScrollbarTouchStart}
                >
                    <div
                        className={styles.horizontalScrollbar}
                    />
                </div>
            </div>
            <div
                className={styles.verticalScrollbarWrapper}
                style={{pointerEvents: 'none'}}
            >
                <div
                    className={styles.verticalScrollbarHitbox}
                    style={{
                        height: `${props.verticalScrollLengthPercent}%`,
                        top: `${props.verticalScrollStartPercent}%`,
                        pointerEvents: 'auto',
                        display: `${props.hideScrollbars ||
                            Math.abs(props.verticalScrollLengthPercent - 100) < 1e-8 ? 'none' : 'block'}`
                    }}
                    onMouseDown={props.onVerticalScrollbarMouseDown}
                    onTouchStart={onVerticalScrollbarTouchStart}
                >
                    <div
                        className={styles.verticalScrollbar}
                    />
                </div>
            </div>
        </div>
    );
};

export default ScrollableCanvasComponent;
