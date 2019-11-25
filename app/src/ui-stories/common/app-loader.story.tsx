import React from 'react';
import {storiesOf} from '@storybook/react';

//import PaddingDecorator from '../decorators/padding.deco';
import {AppLoader} from '../../common/ui';

storiesOf('Common', module)
//.addDecorator(story => PaddingDecorator(story))
.add('Default', () => {
  return <AppLoader /> 
})
.add('Small', () => {
  return <AppLoader size='small' /> 
})