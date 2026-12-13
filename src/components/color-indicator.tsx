import React from 'react';
import Popover from './popover/popover.tsx';

import ColorButton from './color-button/color-button.tsx';
import ColorPicker from '../containers/color-picker.jsx';
import InputGroup from './input-group/input-group.tsx';
import Label from './forms/label.tsx';

import type {GradientType} from '../lib/gradient-types.ts';

export interface ColorIndicatorComponentProps {
    className?: string | undefined;
    disabled?: boolean | undefined;
    color: string | null;
    color2: string | null;
    gradientType: GradientType;
    shouldShowGradientTools?: boolean | undefined;
    onChangeColor: (color: string | null, colorIndex?: number) => void;
    onChangeGradientType: (gradientType: GradientType) => void;
    onSwap: () => void;
    colorModalVisible: boolean;
    onCloseColor: () => void;
    onOpenColor: () => void;
    label: string;
    outline?: boolean | undefined;
}

const ColorIndicatorComponent = (props: ColorIndicatorComponentProps) => (
    <InputGroup
        className={props.className}
        disabled={props.disabled}
    >
        <Popover
            body={
                <ColorPicker
                    color={props.color}
                    color2={props.color2}
                    gradientType={props.gradientType}
                    shouldShowGradientTools={props.shouldShowGradientTools}
                    onChangeColor={props.onChangeColor}
                    onChangeGradientType={props.onChangeGradientType}
                    onSwap={props.onSwap}
                />
            }
            isOpen={props.colorModalVisible}
            preferPlace="below"
            onOuterAction={props.onCloseColor}
        >
            <Label text={props.label}>
                <ColorButton
                    color={props.color}
                    color2={props.color2}
                    gradientType={props.gradientType}
                    onClick={props.onOpenColor}
                    outline={props.outline}
                />
            </Label>
        </Popover>
    </InputGroup>
);

export default ColorIndicatorComponent;
