import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import {ReviewMode} from '../../ui/review/review-mode';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  mode: 'learning',
  numberOfTotalPoints: 1800,
  numberOfDuePoints: 50,
  onModeSwitch: action("Mode Switched"),
}

storiesOf('Review.ReviewMode', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Default', () => {
  return ( 
    <ReviewMode {...props} />
)})