import classNames from 'classnames';
import React from 'react';

import styles from './button-group.module.css';

const ButtonGroup = props => (
    <div className={classNames(props.className, styles.buttonGroup)}>
        {props.children}
    </div>
);

export default ButtonGroup;
