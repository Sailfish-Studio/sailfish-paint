/* DO NOT EDIT
@todo This file is copied from GUI and should be pulled out into a shared library.
See https://github.com/LLK/scratch-paint/issues/13 */

import React, {type ReactNode} from 'react';

import styles from './label.module.css';

export interface LabelProps {
    text: string;
    secondary?: boolean | undefined;
    children?: ReactNode;
}

const Label = ({secondary = false, text, children}: LabelProps) => (
    <label className={styles.inputGroup}>
        <span className={secondary ? styles.inputLabelSecondary : styles.inputLabel}>
            {text}
        </span>
        {children}
    </label>
);

export default Label;
