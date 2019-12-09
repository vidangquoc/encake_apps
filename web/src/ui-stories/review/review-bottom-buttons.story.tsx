import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import point from '../test-data/point.data';
import {BottomButtons} from '../../ui/review/bottom-buttons';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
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

storiesOf('Review.BottomButtons', module)
.addDecorator(story => ReviewPageDecorator(story) )
.add('Asking Stage', () => ( 
  <BottomButtons {...props} />
)).add('Asserting Stage', () => ( 
  <BottomButtons {...props} stage={'asserting'} />
)).add('Reinforcing Stage', () => ( 
  <BottomButtons {...props} stage={'reinforcing'} />
));