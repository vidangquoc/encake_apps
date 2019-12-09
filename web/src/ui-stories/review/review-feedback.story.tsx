import React from 'react';
import {storiesOf} from '@storybook/react';
import {Feedback} from '../../ui/review/feedback';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let props = {
  title: 'This is the feedback title',
  buttons: <button>ABC</button>
};

storiesOf('Review.Feedback', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => {
  return ( 
    <Feedback {...props} >
      This is the feedback body
    </Feedback>
)})