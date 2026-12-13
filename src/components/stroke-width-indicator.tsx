import React from 'react';

import Input from './forms/input.tsx';
import InputGroup from './input-group/input-group.tsx';
import LiveInputHOC from './forms/live-input-hoc.tsx';

import {MAX_STROKE_WIDTH} from '../reducers/stroke-width.ts';

const LiveInput = LiveInputHOC(Input);

export interface StrokeWidthIndicatorComponentProps {
    disabled?: boolean | undefined;
    strokeWidth: number | null;
    onChangeStrokeWidth: (strokeWidth: number) => void;
}

const StrokeWidthIndicatorComponent = (props: StrokeWidthIndicatorComponentProps) => (
    <InputGroup disabled={props.disabled}>
        <LiveInput
            range
            small
            disabled={props.disabled}
            max={MAX_STROKE_WIDTH}
            min="0"
            type="number"
            value={props.strokeWidth ? props.strokeWidth : 0}
            onSubmit={(value: number | string) => props.onChangeStrokeWidth(Number(value))}
        />
    </InputGroup>
);

export default StrokeWidthIndicatorComponent;
