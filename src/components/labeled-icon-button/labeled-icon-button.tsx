/* @todo This file should be pulled out into a shared library with scratch-gui,
consolidating this component with icon-button.jsx in gui.
See #13 */

import classNames from 'classnames';
import React from 'react';

import Button from '../button/button.tsx';
import TWRenderRecoloredImage from '../../tw-recolor/render.tsx';

import styles from './labeled-icon-button.module.css';

export interface LabeledIconButtonProps extends React.HTMLAttributes<HTMLSpanElement> {
    className?: string | undefined;
    hideLabel?: boolean | undefined;
    imgAlt?: string | undefined;
    imgSrc: string | (() => string);
    onClick?: React.MouseEventHandler<HTMLSpanElement> | undefined;
    title: string;
    gray?: boolean | undefined;
}

const LabeledIconButton = ({
    className,
    hideLabel,
    imgAlt,
    imgSrc,
    onClick,
    title,
    gray,
    ...props
}: LabeledIconButtonProps) => (
    <Button
        className={classNames(className, styles.modEditField)}
        onClick={onClick}
        {...props}
    >
        <TWRenderRecoloredImage
            alt={imgAlt || title}
            className={classNames(styles.editFieldIcon, gray && styles.gray)}
            draggable={false}
            src={imgSrc}
            title={title}
        />
        {!hideLabel && <span className={styles.editFieldTitle}>{title}</span>}
    </Button>
);

export default LabeledIconButton;
