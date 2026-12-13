/* DO NOT EDIT
@todo This file is copied from GUI and should be pulled out into a shared library.
See https://github.com/LLK/scratch-paint/issues/13 */

import bindAll from '../../lib/bind-all.ts';
import React, {type ComponentType} from 'react';

export interface BufferedInputProps {
    value?: string | number | undefined;
    max?: number | string | undefined;
    min?: number | string | undefined;
    onSubmit?: ((value: number | string) => void) | undefined;
    [prop: string]: unknown;
}

interface InputComponentProps {
    value?: string | number | undefined;
    max?: number | string | undefined;
    min?: number | string | undefined;
}

type InputComponent = ComponentType<InputComponentProps>;

interface BufferedInputState {
    value: string | null;
}

/**
 * Higher Order Component to manage inputs that submit on change and <enter>
 * @param Input text input that consumes onChange, onBlur, onKeyPress
 * @returns Live input that calls onSubmit on blur and <enter>
 */
export default function BufferedInputHOC (Input: InputComponent): ComponentType<BufferedInputProps> {
    class BufferedInput extends React.Component<BufferedInputProps, BufferedInputState> {
        constructor (props: BufferedInputProps) {
            super(props);
            bindAll(this, [
                'handleChange',
                'handleKeyPress',
                'handleFlush'
            ]);
            this.state = {
                value: null
            };
        }
        handleKeyPress (e: React.KeyboardEvent<HTMLInputElement>) {
            if (e.key === 'Enter') {
                this.handleFlush();
                (e.target as HTMLInputElement).blur();
            }
        }
        handleFlush () {
            const isNumeric = typeof this.props.value === 'number';
            const validatesNumeric = isNumeric ? !isNaN(Number(this.state.value)) : true;
            if (this.state.value !== null && validatesNumeric) {
                const output = isNumeric ? Number(this.state.value) : this.state.value;
                if (this.props.onSubmit) this.props.onSubmit(output);
            }
            this.setState({value: null});
        }
        handleChange (e: React.ChangeEvent<HTMLInputElement>) {
            this.setState({value: e.target.value});
        }
        override render () {
            const bufferedValue = this.state.value === null ? this.props.value : this.state.value;
            const inputProps = {
                ...this.props,
                value: bufferedValue,
                onBlur: this.handleFlush,
                onChange: this.handleChange,
                onKeyPress: this.handleKeyPress
            };
            return (
                <Input
                    {...inputProps}
                />
            );
        }
    }

    return BufferedInput;
}
