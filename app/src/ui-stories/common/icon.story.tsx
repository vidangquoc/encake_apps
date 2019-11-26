import React from 'react';
import { storiesOf } from '@storybook/react';

import PaddingDecorator from '../decorators/padding.deco';
import Icon from '../../ui/common/icon';
import { send } from 'ionicons/icons';

storiesOf('Common', module)
.addDecorator(story => PaddingDecorator(story))
.add('Icon', () => {
  return <Icon showSpinner={false} icon={send} /> 
})
.add('Icon Loading', () => {
  return <Icon icon={send} showSpinner={true} spinnerName="circles" /> 
});