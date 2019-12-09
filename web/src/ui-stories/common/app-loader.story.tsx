import React from 'react';
import {storiesOf} from '@storybook/react';
import {AppLoader} from '../../common/ui/common/app-loader';
import {AppRootDecorator} from '../decorators/decorators.deco';

storiesOf('Common.AppLoader', module)
.addDecorator(story => AppRootDecorator(story))
.add('Default', () => {
  return <AppLoader /> 
})
.add('Small', () => {
  return <AppLoader size='small' /> 
})