import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {FeedbackNotifications} from '../../../ui/screens/review/feedback-notifications';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = {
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