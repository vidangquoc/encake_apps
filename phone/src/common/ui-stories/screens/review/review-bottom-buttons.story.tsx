import React from 'react';
import {storiesOf} from '../../StoriesOf';
import { action } from '@storybook/addon-actions';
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
    onAskingRemindButtonClick: () => {console.log('Asking Remind Click')},
    onAskingNextButtonClick: () => {console.log('Asking Next Click')},
    onAssertingNoButtonClick: () => {console.log('Asserting No Click')},
    onAssertingYesButtonClick: () => {console.log('Asserting Yes Click')},
    onActionButtonOnSkillClick: () => {console.log('Action Button Click')},
    onFirstListeningClick: () => {console.log('First Listening Click')},
    onReinforcingFinish: () => {console.log('Reinforcing Click')},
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