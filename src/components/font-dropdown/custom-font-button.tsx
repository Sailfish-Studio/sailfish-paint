import React, {type ComponentProps, type ReactNode} from 'react';
import Button from '../button/button.tsx';

export interface CustomFontButtonProps extends Omit<ComponentProps<typeof Button>, 'onMouseOver'> {
    font: string;
    onMouseOver: (font: string) => void;
    children?: ReactNode;
}

const CustomFontButton = ({font, onMouseOver, children, ...props}: CustomFontButtonProps) => {
    const handleMouseOver = (): void => {
        onMouseOver(font);
    };
    return (
        <Button
            {...props}
            onMouseOver={handleMouseOver}
        >
            {children}
        </Button>
    );
};

export default CustomFontButton;
