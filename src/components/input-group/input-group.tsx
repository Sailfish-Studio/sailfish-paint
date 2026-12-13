import classNames from 'classnames';
import React, {type ReactNode} from 'react';

import styles from './input-group.module.css';

export interface InputGroupProps {
    className?: string | undefined;
    disabled?: boolean | undefined;
    rtl?: boolean | undefined;
    children?: ReactNode;
}

const InputGroup = (props: InputGroupProps) => (
    <div
        className={classNames(props.className, styles.inputGroup, props.disabled && styles.disabled)}
        dir={props.rtl ? 'rtl' : ''}
    >
        {props.children}
    </div>
);

export default InputGroup;
