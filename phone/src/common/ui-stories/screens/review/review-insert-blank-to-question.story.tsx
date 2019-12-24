import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {InsertBlankToQuestion} from '../../../ui/screens/review/insert-blank-to-question';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

storiesOf('Review.InsertBlankToQuestion', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Without an answer', () => ( 
  <InsertBlankToQuestion question={"This is {...} blank."} answer='' />
)).add('With an answer', () => ( 
  <InsertBlankToQuestion question={"This is {...} blank."} answer={'is'} />
));