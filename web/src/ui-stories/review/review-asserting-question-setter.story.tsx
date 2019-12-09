import React from 'react';
import {storiesOf} from '@storybook/react';
import AssertingQuestionSetter from '../../ui/review/asserting-question-setter';

storiesOf('Review.AssertingQuestionSetter', module)
.add('Default', () => ( 
  <AssertingQuestionSetter 
    question={'What did you do last night?'} 
    onAssertingQuestionSet={() => {console.log('Asserting question set')}}
  />
))