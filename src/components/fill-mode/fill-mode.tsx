import React from 'react';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';
import fillIcon from './fill.svg';

interface FillModeComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const FillModeComponent = (props: FillModeComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.fill}
        imgSrc={fillIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="F"
    />
);

export default FillModeComponent;
