import React from 'react';

import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';
import fillIcon from './fill.svg';

interface BitFillComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const BitFillComponent = (props: BitFillComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.fill}
        imgSrc={fillIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="F"
    />
);

export default BitFillComponent;
