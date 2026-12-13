import React, {type ImgHTMLAttributes} from 'react';
import {connect} from 'react-redux';

// This is a wrapper around <img> that forces re-render when theme state updates.

export interface TWRenderRecoloredImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
    src: string | (() => string);
}

interface HostState {
    scratchGui?: {theme?: {theme?: string} | undefined} | undefined;
}

interface StateProps {
    theme: string;
}

const TWRenderRecoloredImage = ({src, ...props}: TWRenderRecoloredImageProps) => (
    <img
        src={typeof src === 'function' ? src() : src}
        {...props}
    />
);

const mapStateToProps = (state: HostState): StateProps => ({
    theme: state.scratchGui && state.scratchGui.theme ? state.scratchGui.theme.theme || '' : ''
});

const mapDispatchToProps = () => ({});

export default connect<StateProps, Record<string, never>, TWRenderRecoloredImageProps, HostState>(
    mapStateToProps,
    mapDispatchToProps
)(TWRenderRecoloredImage);
