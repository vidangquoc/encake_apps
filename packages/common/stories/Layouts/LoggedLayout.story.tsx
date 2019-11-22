import React from 'react';
import {storiesOf} from 'react-native';
import {LoggedLayout} from '../../ui';

storiesOf('Layout.LoggedLayout', module)
.add('Default', () => (
  <LoggedLayout/>
))