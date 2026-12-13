import classNames from 'classnames';
import React from 'react';
import injectIntl from '../../lib/inject-intl.tsx';

import Button from '../button/button.jsx';

import styles from './tool-select-base.module.css';

const formatWithKeyBinding = (description, keybinding) => {
    if (!keybinding) {
        return description;
    }
    return `${description} (${keybinding})`;
};

const ToolSelectComponent = props => (
    <Button
        className={
            classNames(props.className, styles.modToolSelect, {
                [styles.isSelected]: props.isSelected
            })
        }
        disabled={props.disabled}
        title={formatWithKeyBinding(props.intl.formatMessage(props.imgDescriptor), props.keybinding)}
        onClick={props.onMouseDown}
    >
        <img
            alt={props.intl.formatMessage(props.imgDescriptor)}
            className={styles.toolSelectIcon}
            draggable={false}
            src={props.imgSrc}
        />
    </Button>
);

export default injectIntl(ToolSelectComponent);
