import React from 'react';
import {storiesOf} from '@storybook/react';
import {View, Text} from 'react-native';

import {Test} from '../common/ui/Test';

storiesOf('Test', module)
.add('with text', () => (
  <View>
    <Test/>
  </View>
))

