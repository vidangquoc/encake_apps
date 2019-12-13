import React from 'react';
import {storiesOf} from '../StoriesOf';
import {AppIcon} from '../../common/ui/common/app-icon';

storiesOf('Common', module)
.add('Icon', () => {
  return <AppIcon name='send' color='green' /> 
})