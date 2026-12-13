import classNames from 'classnames';
import React from 'react';
import type {MessageDescriptor} from 'react-intl';
import injectIntl, {type IntlProps} from '../../lib/inject-intl.tsx';

import Button from '../button/button.tsx';

import styles from './tool-select-base.module.css';

const formatWithKeyBinding = (description: string, keybinding?: string | null): string => {
    if (!keybinding) {
        return description;
    }
    return `${description} (${keybinding})`;
};

export interface ToolSelectProps extends IntlProps {
    className?: string | undefined;
    disabled?: boolean | undefined;
    imgDescriptor: MessageDescriptor;
    imgSrc: string;
    isSelected?: boolean | undefined;
    keybinding?: string | undefined;
    onMouseDown?: (() => void) | undefined;
}

const ToolSelectComponent = (props: ToolSelectProps) => (
    <Button
        className={
            classNames(props.className, styles.modToolSelect, props.isSelected && styles.isSelected)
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
