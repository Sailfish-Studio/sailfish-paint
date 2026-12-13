import React from 'react';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';
import rectIcon from './rectangle.svg';

interface RectModeComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const RectModeComponent = (props: RectModeComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.rect}
        imgSrc={rectIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="R"
    />
);

export default RectModeComponent;
