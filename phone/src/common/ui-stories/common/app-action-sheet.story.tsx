import React from 'react';
import {storiesOf} from '../StoriesOf';
import {View} from 'react-native';
import {AppActionSheet} from '../../ui/common/app-action-sheet';

storiesOf('Common', module)
.add('Buttons', () => {
  return (
    <View>
      <AppActionSheet />
    </View>
  )
})