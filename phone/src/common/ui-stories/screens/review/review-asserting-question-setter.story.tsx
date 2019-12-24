import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {AssertingQuestionSetter} from '../../../ui/screens/review/asserting-question-setter';

storiesOf('Review.AssertingQuestionSetter', module)
.add('Default', () => ( 
  <AssertingQuestionSetter 
    question={'What did you do last night?'} 
    onAssertingQuestionSet={action('Asserting question set')}
  />
))