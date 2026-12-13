import React from 'react';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';

import brushIcon from './brush.svg';

interface BitBrushModeComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const BitBrushModeComponent = (props: BitBrushModeComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.brush}
        imgSrc={brushIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="B"
    />
);

export default BitBrushModeComponent;
