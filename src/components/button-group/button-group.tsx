import classNames from 'classnames';
import React, {type ReactNode} from 'react';

import styles from './button-group.module.css';

export interface ButtonGroupProps {
    className?: string | undefined;
    children?: ReactNode;
}

const ButtonGroup = (props: ButtonGroupProps) => (
    <div className={classNames(props.className, styles.buttonGroup)}>
        {props.children}
    </div>
);

export default ButtonGroup;
