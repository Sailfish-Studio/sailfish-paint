/* DO NOT EDIT
@todo This file is copied from GUI and should be pulled out into a shared library.
See #13 */

/* ACTUALLY, THIS IS EDITED ;)
THIS WAS CHANGED ON 10/25/2017 BY @mewtaylor TO ADD HANDLING FOR DISABLED STATES.*/

import classNames from 'classnames';
import React, {type HTMLAttributes, type ReactNode} from 'react';

import styles from './button.module.css';

export interface ButtonProps extends HTMLAttributes<HTMLSpanElement> {
    className?: string | undefined;
    highlighted?: boolean | undefined;
    onClick?: React.MouseEventHandler<HTMLSpanElement> | undefined;
    children?: ReactNode;
    disabled?: boolean | undefined;
}

const ButtonComponent = ({
    className,
    highlighted,
    children,
    ...props
}: ButtonProps) => {
    const disabled = props.disabled || false;
    const componentProps = {...props};
    if (disabled === false) {
        // if not disabled, add `onClick()` to be applied
        // in props. If disabled, don't add `onClick()`
        componentProps.onClick = props.onClick;
    }
    return (
        <span
            className={classNames(
                styles.button,
                className,
                disabled && styles.modDisabled,
                highlighted && styles.highlighted
            )}
            role="button"
            {...componentProps}
        >
            {children}
        </span>
    );
};

export default ButtonComponent;
