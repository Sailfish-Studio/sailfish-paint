import React from 'react';
import bindAll from '../../lib/bind-all.ts';
import Input from '../forms/input.tsx';
import BufferedInputHOC from '../forms/buffered-input-hoc.tsx';

import styles from './tw-color-readout.module.css';

const BufferedInput = BufferedInputHOC(Input);

export interface TWColorReadoutProps {
    value: number;
    onChange: (value: number) => void;
}

class TWColorReadout extends React.Component<TWColorReadoutProps> {
    constructor (props: TWColorReadoutProps) {
        super(props);
        bindAll(this, [
            'handleSubmit'
        ]);
    }
    handleSubmit (value: string | number) {
        if (!Number.isNaN(Number(value))) {
            this.props.onChange(Math.min(100, Math.max(0, Number(value) || 0)));
        }
    }
    override render () {
        return (
            <BufferedInput
                className={styles.readout}
                onSubmit={this.handleSubmit}
                value={Math.round(this.props.value * 10) / 10}
                type="number"
                step="any"
                min={0}
                max={100}
            />
        );
    }
}

export default TWColorReadout;
