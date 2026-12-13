/* DO NOT EDIT
@todo This file is copied from GUI and should be pulled out into a shared library.
See https://github.com/LLK/scratch-paint/issues/13 */

import React, {type CSSProperties, type ElementType, type ReactNode, type Ref} from 'react';

const getRandomColor = (function () {
    // In "DEBUG" mode this is used to output a random background color for each
    // box. The function gives the same "random" set for each seed, allowing re-
    // renders of the same content to give the same random display.
    const random = (function (seed: number) {
        let mW = seed;
        let mZ = 987654321;
        const mask = 0xffffffff;
        return function () {
            mZ = ((36969 * (mZ & 65535)) + (mZ >> 16)) & mask;
            mW = ((18000 * (mW & 65535)) + (mW >> 16)) & mask;
            let result = ((mZ << 16) + mW) & mask;
            result /= 4294967296;
            return result + 1;
        };
    }(601));
    return function () {
        const r = Math.max(parseInt(String(random() * 100), 10) % 256, 1);
        const g = Math.max(parseInt(String(random() * 100), 10) % 256, 1);
        const b = Math.max(parseInt(String(random() * 100), 10) % 256, 1);
        return `rgb(${r},${g},${b})`;
    };
}());

export interface BoxProps {
    alignContent?: string | undefined;
    alignItems?: string | undefined;
    alignSelf?: string | undefined;
    basis?: string | number | undefined;
    children?: ReactNode;
    className?: string | undefined;
    componentRef?: Ref<HTMLElement> | undefined;
    direction?: string | undefined;
    element?: ElementType | undefined;
    grow?: number | undefined;
    height?: string | number | undefined;
    justifyContent?: string | undefined;
    width?: string | number | undefined;
    wrap?: string | undefined;
    shrink?: number | undefined;
    style?: CSSProperties | undefined;
    [prop: string]: unknown;
}

const Box = (props: BoxProps) => {
    const {
        alignContent,
        alignItems,
        alignSelf,
        basis,
        children,
        className,
        componentRef,
        direction,
        element = 'div',
        grow,
        height,
        justifyContent,
        width,
        wrap,
        shrink,
        style,
        ...componentProps
    } = props;
    return React.createElement(element, {
        className: className,
        ref: componentRef,
        style: Object.assign(
            {
                alignContent: alignContent,
                alignItems: alignItems,
                alignSelf: alignSelf,
                flexBasis: basis,
                flexDirection: direction,
                flexGrow: grow,
                flexShrink: shrink,
                flexWrap: wrap,
                justifyContent: justifyContent,
                width: width,
                height: height
            },
            process.env.DEBUG ? {
                backgroundColor: getRandomColor(),
                outline: `1px solid black`
            } : {},
            style
        ),
        ...componentProps
    }, children);
};

export default Box;
