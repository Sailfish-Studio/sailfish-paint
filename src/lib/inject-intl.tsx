import {useIntl, type IntlShape} from 'react-intl';
import React, {type ComponentType, type FunctionComponent} from 'react';

/** Props injected by `injectIntl`. */
export interface IntlProps {
    intl: IntlShape;
}

interface IntlWrappedComponent<P extends object> extends FunctionComponent<P> {
    WrappedComponent?: ComponentType<P & IntlProps> | undefined;
}

/**
 * HOC counterpart of `useIntl`; react-intl 12 no longer ships `injectIntl`.
 * The wrapped component receives an `intl` prop and the result exposes the
 * original component as `WrappedComponent`, matching the old react-intl API.
 */
const injectIntl = <Props extends IntlProps>(
    WrappedComponent: ComponentType<Props>
): IntlWrappedComponent<Omit<Props, keyof IntlProps>> => {
    type OuterProps = Omit<Props, keyof IntlProps>;
    const WithIntl = (props: OuterProps): React.ReactElement => {
        const intl = useIntl();
        const allProps = {...props, intl} as Props;
        return <WrappedComponent {...allProps} />;
    };
    const name = WrappedComponent.displayName || WrappedComponent.name || 'Component';
    WithIntl.displayName = `injectIntl(${name})`;
    WithIntl.WrappedComponent = WrappedComponent as ComponentType<OuterProps & IntlProps>;
    return WithIntl;
};

export {injectIntl};
export default injectIntl;
