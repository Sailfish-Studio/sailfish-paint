import React from 'react';
import messages from '../../lib/messages.ts';
import ToolSelectComponent from '../tool-select-base/tool-select-base.tsx';

import selectIcon from './select.svg';

interface SelectModeComponentProps {
    isSelected: boolean;
    onMouseDown: () => void;
}

const SelectModeComponent = (props: SelectModeComponentProps) => (
    <ToolSelectComponent
        imgDescriptor={messages.select}
        imgSrc={selectIcon}
        isSelected={props.isSelected}
        onMouseDown={props.onMouseDown}
        keybinding="S"
    />
);

export default SelectModeComponent;
