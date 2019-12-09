import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import ReviewSkillGrammar from '../../ui/review/review-skill-grammar';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

import point from '../test-data/point.data';
let props = {
  stage: 'asking',
  point: point,
  onAssertingQuestionSet: action('Asserting Question Set'),
}

storiesOf('Review.ReviewSkillGrammar', module)
.addDecorator(story => ReviewPageDecorator(story))

.add('Asking Choosing', () => {
  props.stage = 'asking';
  props.point.question.questionType='choosing';
  return (<ReviewSkillGrammar {...props} />)
})
.add('Asserting Choosing', () => {
  props.stage = 'asserting';
  return (<ReviewSkillGrammar {...props} />)
})
.add('Asking Filling The Right Form', () => {
  props.point.question.content = "She {...}(be) a doctor";
  props.stage = 'asking';
  props.point.question.questionType='filling_in_right_form';
  return  (<ReviewSkillGrammar {...props} />)
})
.add('Asserting Filling The Right Form', () => {
  props.point.question.content = "She {...}(be) a doctor";
  props.stage = 'asserting';
  props.point.question.questionType='filling_in_right_form';
  props.point.question.answer = 'is';
  return (<ReviewSkillGrammar {...props} />)
})
.add('Asking Filling In', () => {
  props.point.question.content = "She {...} a doctor";
  props.stage = 'asking';
  props.point.question.questionType='filling_in';
  return  (<ReviewSkillGrammar {...props} />)
})
.add('Asserting Filling In', () => {
  props.point.question.content = "She {...} a doctor";
  props.stage = 'asserting';
  props.point.question.questionType='filling_in';
  return  (<ReviewSkillGrammar {...props} />)
})
;
