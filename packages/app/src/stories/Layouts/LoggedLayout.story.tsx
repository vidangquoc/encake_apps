import React from 'react';
import {storiesOf} from '@storybook/react';
import {LoggedLayout} from '../../common/ui';

storiesOf('Layout.LoggedLayout', module)
.add('Default', () => (
  <LoggedLayout/>
))