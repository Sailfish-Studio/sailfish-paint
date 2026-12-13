import React from 'react';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';
import messages from '../../lib/messages.ts';
import ovalIcon from './oval.svg';

interface BitOvalComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const BitOvalComponent = (props: BitOvalComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.oval}
        imgSrc={ovalIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="C"
    />
);

export default BitOvalComponent;
