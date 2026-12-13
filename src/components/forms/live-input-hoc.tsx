import bindAll from '../../lib/bind-all.ts';
import React, {type ComponentType} from 'react';

export interface LiveInputProps {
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

interface LiveInputState {
    value: string | null;
}

/**
 * Higher Order Component to manage inputs that submit on change and <enter>
 * @param Input text input that consumes onChange, onBlur, onKeyPress
 * @returns Live input that calls onSubmit on change and <enter>
 */
export default function LiveInputHOC (Input: InputComponent): ComponentType<LiveInputProps> {
    class LiveInput extends React.Component<LiveInputProps, LiveInputState> {
        constructor (props: LiveInputProps) {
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
                this.handleChange(e);
                (e.target as HTMLInputElement).blur();
            }
        }
        handleFlush () {
            this.setState({value: null});
        }
        handleChange (e: React.ChangeEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>) {
            const target = e.target as HTMLInputElement;
            const isNumeric = typeof this.props.value === 'number';
            const validatesNumeric = isNumeric ? !isNaN(Number(target.value)) : true;
            if (target.value !== null && validatesNumeric) {
                let val: number | string = isNumeric ? Number(target.value) : target.value;
                if (typeof this.props.max !== 'undefined' && Number(val) > Number(this.props.max)) {
                    val = Number(this.props.max);
                }
                if (typeof this.props.min !== 'undefined' && Number(val) < Number(this.props.min)) {
                    val = Number(this.props.min);
                }
                if (this.props.onSubmit) this.props.onSubmit(val);
            }
            this.setState({value: target.value});
        }
        override render () {
            const liveValue = this.state.value === null ? this.props.value : this.state.value;
            const inputProps = {
                ...this.props,
                value: liveValue,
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

    return LiveInput;
}
