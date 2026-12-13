import React, {type CSSProperties, type ReactNode} from 'react';
import {createPortal} from 'react-dom';

import styles from './tooltip.module.css';

const HIDE_EVENT = 'sailfish:tooltip-hide';
const SHOW_EVENT = 'sailfish:tooltip-show';

export type TooltipPlace = 'top' | 'right' | 'bottom' | 'left';

interface TooltipState {
    content: ReactNode;
    position: CSSProperties;
    targetPlace: TooltipPlace;
}

interface TooltipDetail {
    target?: EventTarget | null;
}

const positionFor = (target: Element, place: TooltipPlace): CSSProperties => {
    const rect = target.getBoundingClientRect();
    switch (place) {
    case 'top':
        return {
            left: rect.left + (rect.width / 2),
            top: rect.top - 8,
            transform: 'translate(-50%, -100%)'
        };
    case 'right':
        return {
            left: rect.right + 8,
            top: rect.top + (rect.height / 2),
            transform: 'translateY(-50%)'
        };
    case 'bottom':
        return {
            left: rect.left + (rect.width / 2),
            top: rect.bottom + 8,
            transform: 'translateX(-50%)'
        };
    case 'left':
    default:
        return {
            left: rect.left - 8,
            top: rect.top + (rect.height / 2),
            transform: 'translate(-100%, -50%)'
        };
    }
};

export interface TooltipProps {
    id: string;
    place?: TooltipPlace | undefined;
    className?: string | undefined;
    getContent?: (() => ReactNode) | undefined;
    afterShow?: (() => void) | undefined;
    afterHide?: (() => void) | undefined;
}

interface TooltipComponent {
    (props: TooltipProps): React.ReactElement | null;
    hide: (target?: EventTarget | null) => void;
    show: (target?: EventTarget | null) => void;
}

/**
 * Declarative tooltip driven by `data-tip` / `data-for` / `data-place`
 * attributes, replacing `react-tooltip`'s legacy API (which cannot run on
 * React 19).
 */
const Tooltip = (({
    id,
    place,
    className,
    getContent,
    afterShow,
    afterHide
}: TooltipProps): React.ReactElement | null => {
    const [state, setState] = React.useState<TooltipState | null>(null);

    React.useEffect(() => {
        const selector = `[data-for="${id}"]`;

        const show = (target: Element) => setState({
            content: getContent ? getContent() : target.getAttribute('data-tip'),
            position: positionFor(target, (target.getAttribute('data-place') || place || 'bottom') as TooltipPlace),
            targetPlace: (target.getAttribute('data-place') || place || 'bottom') as TooltipPlace
        });

        const hide = () => setState(null);

        const findTarget = (node: EventTarget | null): Element | null =>
            (node instanceof Element ? node.closest(selector) : null);

        const handleOver = (event: MouseEvent) => {
            const target = findTarget(event.target);
            if (target) show(target);
        };
        const handleOut = (event: MouseEvent) => {
            const target = findTarget(event.target);
            if (target) {
                const related = event.relatedTarget instanceof Node ? event.relatedTarget : null;
                if (!target.contains(related)) hide();
            }
        };
        const handleHideEvent = (event: Event) => {
            const target = (event as CustomEvent<TooltipDetail>).detail?.target;
            if (!target || (target instanceof Element && target.matches(selector))) hide();
        };
        const handleShowEvent = (event: Event) => {
            const target = (event as CustomEvent<TooltipDetail>).detail?.target;
            if (target instanceof Element && target.matches(selector)) show(target);
        };

        document.addEventListener('mouseover', handleOver, true);
        document.addEventListener('mouseout', handleOut, true);
        document.addEventListener(HIDE_EVENT, handleHideEvent);
        document.addEventListener(SHOW_EVENT, handleShowEvent);
        return () => {
            document.removeEventListener('mouseover', handleOver, true);
            document.removeEventListener('mouseout', handleOut, true);
            document.removeEventListener(HIDE_EVENT, handleHideEvent);
            document.removeEventListener(SHOW_EVENT, handleShowEvent);
        };
    }, [id, place, getContent]);

    const wasVisible = React.useRef(false);
    React.useEffect(() => {
        if (state && !wasVisible.current && afterShow) afterShow();
        if (!state && wasVisible.current && afterHide) afterHide();
        wasVisible.current = Boolean(state);
    }, [state, afterShow, afterHide]);

    if (!state) return null;
    return createPortal(
        <div
            className={className || styles.tooltip}
            data-place={state.targetPlace}
            style={state.position}
        >{state.content}</div>,
        document.body
    );
}) as TooltipComponent;

Tooltip.hide = (target?: EventTarget | null) =>
    document.dispatchEvent(new CustomEvent(HIDE_EVENT, {detail: {target}}));
Tooltip.show = (target?: EventTarget | null) =>
    document.dispatchEvent(new CustomEvent(SHOW_EVENT, {detail: {target}}));

export {Tooltip};
export default Tooltip;
