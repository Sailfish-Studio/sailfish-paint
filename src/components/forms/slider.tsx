import React from 'react';
import bindAll from '../../lib/bind-all.ts';
import classNames from 'classnames';
import {getEventXY} from '../../lib/touch-utils.ts';
import type {EventWithTouches} from '../../lib/touch-utils.ts';

import styles from './slider.module.css';

const CONTAINER_WIDTH = 150;
const HANDLE_WIDTH = 26;

type SliderEvent =
    | React.MouseEvent<HTMLDivElement>
    | React.TouchEvent<HTMLDivElement>
    | MouseEvent
    | TouchEvent;

export interface SliderComponentProps {
    value: number;
    onChange: (value: number) => void;
    lastSlider?: boolean | undefined;
    background?: string | undefined;
}

class SliderComponent extends React.Component<SliderComponentProps> {
    // Distance from the left edge of the slider handle to the mouse down/click event
    handleClickOffset = 0;
    background: HTMLDivElement | null = null;
    handle: HTMLDivElement | null = null;

    constructor (props: SliderComponentProps) {
        super(props);
        bindAll(this, [
            'handleMouseDown',
            'handleMouseUp',
            'handleMouseMove',
            'handleClickBackground',
            'setBackground',
            'setHandle'
        ]);
    }

    handleMouseDown (event: SliderEvent) {
        event.preventDefault();
        document.addEventListener('mousemove', this.handleMouseMove as EventListener);
        document.addEventListener('mouseup', this.handleMouseUp);
        document.addEventListener('touchmove', this.handleMouseMove as EventListener, {passive: false} as AddEventListenerOptions);
        document.addEventListener('touchend', this.handleMouseUp);

        if (!this.handle) return;
        this.handleClickOffset = getEventXY(event as EventWithTouches).x - this.handle.getBoundingClientRect().left;
    }

    handleMouseUp () {
        document.removeEventListener('mousemove', this.handleMouseMove as EventListener);
        document.removeEventListener('mouseup', this.handleMouseUp);
        document.removeEventListener('touchmove', this.handleMouseMove as EventListener, {passive: false} as EventListenerOptions);
        document.removeEventListener('touchend', this.handleMouseUp);
    }

    handleMouseMove (event: SliderEvent) {
        event.preventDefault();
        this.props.onChange(this.scaleMouseToSliderPosition(event));
    }

    handleClickBackground (event: React.MouseEvent<HTMLDivElement>) {
        // Because the slider handle is a child of the "background" element this handler is registered to, it calls this
        // when clicked as well. We only want to change the slider value if the user clicked on the background itself.
        if (event.target !== this.background) return;
        // Move slider handle's center to the cursor
        this.handleClickOffset = HANDLE_WIDTH / 2;
        this.props.onChange(this.scaleMouseToSliderPosition(event));
    }

    scaleMouseToSliderPosition (event: SliderEvent) {
        const {x} = getEventXY(event as EventWithTouches);
        if (!this.background) return 0;
        const backgroundBBox = this.background.getBoundingClientRect();
        const scaledX = x - backgroundBBox.left - this.handleClickOffset;
        return Math.max(0, Math.min(100, 100 * scaledX / (backgroundBBox.width - HANDLE_WIDTH)));
    }

    setBackground (ref: HTMLDivElement | null) {
        this.background = ref;
    }

    setHandle (ref: HTMLDivElement | null) {
        this.handle = ref;
    }

    override render () {
        const halfHandleWidth = HANDLE_WIDTH / 2;
        const pixelMin = halfHandleWidth;
        const pixelMax = CONTAINER_WIDTH - halfHandleWidth;
        const handleOffset = pixelMin +
            ((pixelMax - pixelMin) * (this.props.value / 100)) -
            halfHandleWidth;
        return (
            <div
                className={classNames(styles.container, this.props.lastSlider && styles.last)}
                ref={this.setBackground}
                style={{
                    backgroundImage: this.props.background
                }}
                onClick={this.handleClickBackground}
            >
                <div
                    className={styles.handle}
                    ref={this.setHandle}
                    style={{
                        left: `${handleOffset}px`
                    }}
                    onMouseDown={this.handleMouseDown}
                    onTouchStart={this.handleMouseDown}
                />
            </div>
        );
    }
}

export default SliderComponent;
export {CONTAINER_WIDTH, HANDLE_WIDTH};
