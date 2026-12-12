import React from 'react';
import Button from '../button/button.jsx';

class CustomFontButton extends React.Component {
    constructor (props) {
        super(props);
        this.handleMouseOver = this.handleMouseOver.bind(this);
    }
    handleMouseOver () {
        this.props.onMouseOver(this.props.font);
    }
    render () {
        return (
            <Button
                {...this.props}
                onMouseOver={this.handleMouseOver}
            >
                {this.props.children}
            </Button>
        );
    }
}

export default CustomFontButton;
