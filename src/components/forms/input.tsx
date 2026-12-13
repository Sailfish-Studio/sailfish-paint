/* DO NOT EDIT
@todo This file is copied from GUI and should be pulled out into a shared library.
See https://github.com/LLK/scratch-paint/issues/13 */

/* NOTE:
Edited to add range prop
*/

import React, {type InputHTMLAttributes} from 'react';
import classNames from 'classnames';

import styles from './input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    small?: boolean | undefined;
    range?: boolean | undefined;
    className?: string | undefined;
}

const Input = ({small = false, range = false, ...props}: InputProps) => (
    <input
        {...props}
        className={classNames(
            styles.inputForm,
            props.className,
            small && !range && styles.inputSmall,
            small && range && styles.inputSmallRange
        )}
    />
);

export default Input;
