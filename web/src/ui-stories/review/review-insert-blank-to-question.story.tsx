import React from 'react';
import {storiesOf} from '@storybook/react';
import InsertBlank from '../../ui/review/insert-blank-to-question';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

storiesOf('Review.InsertBlankToQuestion', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Without an answer', () => ( 
  <InsertBlank question={"This is {...} blank."} answer='' />
)).add('With an answer', () => ( 
  <InsertBlank question={"This is {...} blank."} answer={'is'} />
));