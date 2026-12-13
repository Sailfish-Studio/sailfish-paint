import bindAll from '../../lib/bind-all.ts';
import classNames from 'classnames';
import Popover from '../popover/popover.tsx';
import React, {type ReactNode} from 'react';

import styles from './dropdown.module.css';

import dropdownIcon from './dropdown-caret.svg?recolor';
import TWRenderRecoloredImage from '../../tw-recolor/render.tsx';

export interface DropdownProps {
    children?: ReactNode;
    className?: string | undefined;
    onOpen?: (() => void) | undefined;
    onOuterAction?: (() => void) | undefined;
    popoverContent?: ReactNode;
}

interface DropdownState {
    isOpen: boolean;
}

class Dropdown extends React.Component<DropdownProps, DropdownState> {
    constructor (props: DropdownProps) {
        super(props);
        bindAll(this, [
            'handleClosePopover',
            'handleToggleOpenState',
            'isOpen'
        ]);
        this.state = {
            isOpen: false
        };
    }
    handleClosePopover () {
        this.setState({
            isOpen: false
        });
    }
    handleToggleOpenState () {
        const newState = !this.state.isOpen;
        this.setState({
            isOpen: newState
        });
        if (newState && this.props.onOpen) {
            this.props.onOpen();
        }
    }
    isOpen () {
        return this.state.isOpen;
    }
    override render () {
        return (
            <Popover
                body={this.props.popoverContent}
                isOpen={this.state.isOpen}
                preferPlace="below"
                onOuterAction={this.props.onOuterAction ?
                    this.props.onOuterAction : this.handleClosePopover}
                {...this.props}
            >
                <div
                    className={classNames(
                        styles.dropdown,
                        this.props.className,
                        this.state.isOpen && styles.modOpen,
                        !this.state.isOpen && styles.modClosed
                    )}
                    onClick={this.handleToggleOpenState}
                >
                    {this.props.children}
                    <TWRenderRecoloredImage
                        className={classNames(styles.dropdownIcon, this.state.isOpen && styles.modCaretUp)}
                        draggable={false}
                        src={dropdownIcon}
                    />
                </div>
            </Popover>
        );
    }
}

export default Dropdown;
