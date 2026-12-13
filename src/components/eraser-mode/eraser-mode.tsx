import React from 'react';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';
import eraserIcon from './eraser.svg';

interface EraserModeComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const EraserModeComponent = (props: EraserModeComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.eraser}
        imgSrc={eraserIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="E"
    />
);

export default EraserModeComponent;
