import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {FeedbackNoMorePoints} from '../../../ui/screens/review/feedback-no-more-points';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = () => {
  return {
    forMode: 'reviewing',
    onModeSwitch: action('Switch Mode'),
    onFeedbackClose: action('Feedback close!')
  }
};

storiesOf('Review.FeedbackNoMorePoints', module)
.addDecorator(ReviewPageDecorator)
.add('For Reviewing', () => <FeedbackNoMorePoints {...props()} forMode='reviewing' />)
.add('For Reviewing Early', () => <FeedbackNoMorePoints {...props()} forMode='reviewing_early' />)
.add('For Learning', () => <FeedbackNoMorePoints {...props()} forMode='learning' />)
.add('For None', () => <FeedbackNoMorePoints {...props()} forMode='none' />)