import classNames from 'classnames';
import React from 'react';

import styles from './input-group.module.css';

const InputGroup = props => (
    <div
        className={classNames(props.className, styles.inputGroup, {
            [styles.disabled]: props.disabled
        })}
        dir={props.rtl ? 'rtl' : ''}
    >
        {props.children}
    </div>
);

export default InputGroup;
