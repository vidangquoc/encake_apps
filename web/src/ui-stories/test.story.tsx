import React from 'react';
//import {storiesOf} from '@storybook/react';
import {storiesOf} from './StoriesOf';
import {View, Text} from 'react-native';
import {Test} from '../common/ui/test';

storiesOf('Test', module)
.add('with text', () => (
  <View>
    <Test/>
  </View>
))

