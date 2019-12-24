import React from 'react';
import {storiesOf} from '../../StoriesOf';

import point from '../../test-data/point.data';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';
import {AnswerList} from '../../../ui/screens/review/answer-list';

let props = {
  answers: point.question.answers,
  rightAnswerId: point.question.rightAnswerId,
}

storiesOf('Review.AnswerList', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('With an Answer', () => {
  return ( 
    <div className='grammar_question'>
        <AnswerList {...props} />
    </div>
)})
.add('Without an Answer', () => {
  return ( 
    <div className='grammar_question'>
        <AnswerList {...props} rightAnswerId={null} />
    </div>
)})