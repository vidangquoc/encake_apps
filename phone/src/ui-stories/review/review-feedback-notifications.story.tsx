import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import FeedbackNotifications from '../../ui/review/feedback-notifications';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  numberOfRewardedLuckyStars: 5,
  scoreChange: 10,
  onFeedbackClose: action('Feedback close!')
};

storiesOf('Review.FeedbackNotifications', module)
.addDecorator(ReviewPageDecorator)
.add('Notifications', () => {
  return ( 
    <FeedbackNotifications {...props} />
)})