import React from 'react';
import { storiesOf } from '../../StoriesOf';
import { action } from '@storybook/addon-actions';

import {FeedbackNewLevel} from '../../../ui/screens/review/feedback-new-level';
import {Level} from '../../../models/level';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = {
  newLevel: Object.assign(new Level(), {position: 2}),
  onFeedbackClose: action('Feedback closed!')
};

storiesOf('Review.FeedbackNewLevel', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => <FeedbackNewLevel {...props} />)