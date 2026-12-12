import React from 'react';
import {createPortal} from 'react-dom';

import styles from './popover.module.css';

/**
 * Minimal popover: renders `children` as the anchor and `body` in a portal
 * positioned next to it. Replaces `react-popover`, which is unmaintained and
 * relies on React APIs that no longer exist.
 */
const Popover = ({
    body,
    children,
    isOpen,
    preferPlace = 'below',
    onOuterAction,
    className
}) => {
    const anchorRef = React.useRef(null);
    const bodyRef = React.useRef(null);
    const [position, setPosition] = React.useState(null);

    const place = React.useCallback(() => {
        const anchor = anchorRef.current;
        if (!anchor) return;
        const rect = anchor.getBoundingClientRect();
        const next = {position: 'fixed'};
        switch (preferPlace) {
        case 'above':
            next.left = rect.left;
            next.top = rect.top;
            next.transform = 'translateY(-100%) translateY(-4px)';
            break;
        case 'left':
            next.right = window.innerWidth - rect.left + 4;
            next.top = rect.top;
            break;
        case 'right':
            next.left = rect.right + 4;
            next.top = rect.top;
            break;
        case 'below':
        default:
            next.left = rect.left;
            next.top = rect.bottom + 4;
            break;
        }
        setPosition(next);
    }, [preferPlace]);

    React.useLayoutEffect(() => {
        if (!isOpen) {
            setPosition(null);
            return undefined;
        }
        place();
        const reposition = () => place();
        const handlePointerDown = event => {
            if (bodyRef.current && bodyRef.current.contains(event.target)) return;
            if (anchorRef.current && anchorRef.current.contains(event.target)) return;
            if (onOuterAction) onOuterAction(event);
        };
        window.addEventListener('scroll', reposition, true);
        window.addEventListener('resize', reposition);
        document.addEventListener('mousedown', handlePointerDown, true);
        return () => {
            window.removeEventListener('scroll', reposition, true);
            window.removeEventListener('resize', reposition);
            document.removeEventListener('mousedown', handlePointerDown, true);
        };
    }, [isOpen, place, onOuterAction]);

    return (
        <React.Fragment>
            <span
                className={styles.anchor}
                ref={anchorRef}
            >{children}</span>
            {isOpen && position ? createPortal(
                <div
                    className={className || styles.body}
                    ref={bodyRef}
                    style={position}
                >{body}</div>,
                document.body
            ) : null}
        </React.Fragment>
    );
};

export default Popover;
