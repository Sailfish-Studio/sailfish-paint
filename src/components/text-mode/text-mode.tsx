import React from 'react';
import messages from '../../lib/messages.ts';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';

import textIcon from './text.svg';

interface TextModeComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const TextModeComponent = (props: TextModeComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.text}
        imgSrc={textIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="T"
    />
);

export default TextModeComponent;
