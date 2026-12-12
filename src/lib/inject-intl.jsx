import {useIntl} from 'react-intl';
import React from 'react';

/**
 * HOC counterpart of `useIntl`; react-intl 12 no longer ships `injectIntl`.
 */
const injectIntl = WrappedComponent => {
    const WithIntl = props => {
        const intl = useIntl();
        return <WrappedComponent
            {...props}
            intl={intl}
        />;
    };
    const name = WrappedComponent.displayName || WrappedComponent.name || 'Component';
    WithIntl.displayName = `injectIntl(${name})`;
    WithIntl.WrappedComponent = WrappedComponent;
    return WithIntl;
};

export {injectIntl};
export default injectIntl;
