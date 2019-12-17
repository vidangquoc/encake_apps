import React from 'react';
import { storiesOf } from '@storybook/react';
//import { action } from '@storybook/addon-actions';

//import PaddingDecorator from '../decorators/padding.deco';
//import TrackedLink from '../../common/tracked-link';
//import TrackedSpan from '../../common/tracked-span';
//import TrackedLinkButton from '../../common/tracked-link-button';
import {AppLoader} from '../../ui/common/app-loader'
//import Layer from '../../common/layer';

//let props = {
//  trackedAction: 'An action',
//  trackedData: {id: 1, message: 'A test message'},
//  onClick: action('Trackable clicked')
//}

storiesOf('Common', module)
//.addDecorator(story => PaddingDecorator(story))
//.add('Tracked Link', () => <TrackedLink {...props} >I'm tracked!</TrackedLink>)
//.add('Tracked Span', () => <TrackedSpan {...props} >I'm tracked!</TrackedSpan>)
//.add('Tracked Link Button', () => <TrackedLinkButton {...props} >I'm tracked!</TrackedLinkButton>)
.add('Loader', () => <AppLoader/>)
//.add('Layer', () => <Layer><span>This is on a layer</span></Layer> )