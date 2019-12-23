import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import {FeedbackNewLevel} from '../../ui/review/feedback-new-level';
import {Level} from '../../logic';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  newLevel: new Level({position: 2}),
  onFeedbackClose: action('Feedback close!')
};

storiesOf('Review.FeedbackNewLevel', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => {
  return ( 
    <FeedbackNewLevel {...props} />
)})