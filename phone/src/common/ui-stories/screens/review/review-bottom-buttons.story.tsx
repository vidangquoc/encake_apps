import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import point from '../../test-data/point.data';
import {BottomButtons} from '../../../ui/screens/review/bottom-buttons';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';
import {View} from 'react-native';

const props = () => { 
  return {
    point: point,
    stage: 'asking',
    firstListening: false,
    showReminding: false,
    assertingQuestion: 'Bạn đoán đúng không?',
    onAskingRemindButtonPress: action('Asking Remind Press'),
    onAskingNextButtonPress: action('Asking Next Press'),
    onAssertingNoButtonPress: action('Asserting No Press'),
    onAssertingYesButtonPress: action('Asserting Yes Press'),
    onActionButtonOnSkillPress: action('Action Button Press'),
    onFirstListeningPress: action('First Listening Press'),
    onReinforcingFinish: action('Reinforcing Press'),
  }
}

storiesOf('Review.BottomButtons', module)
.addDecorator(story => ReviewPageDecorator(story) )
.add('Asking Stage', () => ( 
  <BottomButtonsContainer {...props()} />
)).add('Asserting Stage', () => ( 
  <BottomButtonsContainer {...props()} stage={'asserting'} />
)).add('Reinforcing Stage', () => ( 
  <BottomButtonsContainer {...props()} stage={'reinforcing'} />
));

const BottomButtonsContainer = (props) => {
  return (
    <View style={{display: 'flex', flexDirection: 'column-reverse', height: '100%'}}>
      <BottomButtons {...props} />
    </View>
  );
}