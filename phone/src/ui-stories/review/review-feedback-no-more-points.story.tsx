import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {FeedbackNoMorePoints} from '../../ui/review/feedback-no-more-points';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let createProps = () => {
  return {
    forMode: 'reviewing',
    onModeSwitch: action('Switch Mode'),
    onFeedbackClose: action('Feedback close!')
  }
};

storiesOf('Review.FeedbackNoMorePoints', module)
.addDecorator(ReviewPageDecorator)
.add('For Reviewing', () => <FeedbackNoMorePoints {...createProps()} forMode='reviewing' />)
.add('For Reviewing Early', () => <FeedbackNoMorePoints {...createProps()} forMode='reviewing_early' />)
.add('For Learning', () => <FeedbackNoMorePoints {...createProps()} forMode='learning' />)