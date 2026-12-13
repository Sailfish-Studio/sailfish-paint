import React from 'react';

import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';
import rectIcon from './rectangle.svg';

interface BitRectComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const BitRectComponent = (props: BitRectComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.rect}
        imgSrc={rectIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="R"
    />
);

export default BitRectComponent;
