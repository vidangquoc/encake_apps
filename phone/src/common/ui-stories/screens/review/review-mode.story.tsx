import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import {ReviewMode} from '../../../ui/screens/review/review-mode';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = () => {
  return {
    mode: 'learning',
    numberOfTotalPoints: 1800,
    numberOfDuePoints: 50,
    onModeSwitch: action("Mode Switched"),
  }
}

storiesOf('Review.ReviewMode', module)
.addDecorator(ReviewPageDecorator)
.add('Learning', () => {
  return ( 
    <ReviewMode {...props()} mode='learning' />
)})
.add('Reviewing', () => {
  return ( 
    <ReviewMode {...props()} mode='reviewing' />
)})