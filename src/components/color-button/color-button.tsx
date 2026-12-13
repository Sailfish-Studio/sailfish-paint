import React from 'react';
import classNames from 'classnames';

import {MIXED} from '../../helper/style-path.ts';

import noFillIcon from './no-fill.svg';
import mixedFillIcon from './mixed-fill.svg';
import styles from './color-button.module.css';
import GradientTypes from '../../lib/gradient-types.ts';
import type {GradientType} from '../../lib/gradient-types.ts';
import log from '../../log/log.ts';

export interface ColorButtonProps {
    color: string | null;
    color2: string | null;
    gradientType: GradientType;
    outline?: boolean | undefined;
    onClick?: React.MouseEventHandler<HTMLDivElement> | undefined;
}

const colorToBackground = (color: string | null, color2: string | null, gradientType: GradientType): string => {
    if (color === MIXED || (gradientType !== GradientTypes.SOLID && color2 === MIXED)) return 'white';
    let firstColor = color;
    let secondColor = color2;
    if (firstColor === null) firstColor = 'white';
    if (secondColor === null) secondColor = 'white';
    switch (gradientType) {
    case GradientTypes.SOLID: return firstColor;
    case GradientTypes.HORIZONTAL: return `linear-gradient(to right, ${firstColor}, ${secondColor})`;
    case GradientTypes.VERTICAL: return `linear-gradient(${firstColor}, ${secondColor})`;
    case GradientTypes.RADIAL: return `radial-gradient(${firstColor}, ${secondColor})`;
    default:
        log.error(`Unrecognized gradient type: ${gradientType}`);
        return 'white';
    }
};

const ColorButtonComponent = ({outline = false, onClick, color, color2, gradientType}: ColorButtonProps) => (
    <div
        className={styles.colorButton}
        onClick={onClick}
    >
        <div
            className={classNames(styles.colorButtonSwatch, outline && !(color === MIXED) && styles.outlineSwatch)}
            style={{
                background: colorToBackground(color, color2, gradientType)
            }}
        >
            {color === null && (gradientType === GradientTypes.SOLID || color2 === null) ? (
                <img
                    className={styles.swatchIcon}
                    draggable={false}
                    src={noFillIcon}
                />
            ) : ((color === MIXED || (gradientType !== GradientTypes.SOLID && color2 === MIXED) ? (
                <img
                    className={styles.swatchIcon}
                    draggable={false}
                    src={mixedFillIcon}
                />
            ) : null))}
        </div>
        <div className={styles.colorButtonArrow}>▾</div>
    </div>
);

export default ColorButtonComponent;
