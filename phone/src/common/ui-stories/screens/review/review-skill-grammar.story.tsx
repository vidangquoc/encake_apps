import React from 'react';
import {storiesOf} from '@storybook/react';
import { action } from '@storybook/addon-actions';

import {ReviewSkillGrammar} from '../../../ui/screens/review/review-skill-grammar';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

import point from '../../test-data/point.data';
const props = () => {
  return {
    point: point,
    showReminding: false,
    onAssertingQuestionSet: action('Asserting Question Set'),
  }
}

storiesOf('Review.ReviewSkillGrammar', module)
.addDecorator(story => ReviewPageDecorator(story))

.add('Asking Choosing', () => {
  const initProps = props();
  initProps.point.question.questionType='choosing';
  return (<ReviewSkillGrammar {...initProps} stage='asking' />)
})
.add('Asserting Choosing', () => {
  const initProps = props();
  initProps.point.question.questionType='choosing';
  return (<ReviewSkillGrammar {...initProps} stage='asserting' />)
})
.add('Asking Filling The Right Form', () => {
  const initProps = props();
  initProps.point.question.content = "She {...}(be) a doctor";
  initProps.point.question.questionType='filling_in_right_form';
  return  (<ReviewSkillGrammar {...initProps} stage='asking' />)
})
.add('Asserting Filling The Right Form', () => {
  const initProps = props();
  initProps.point.question.content = "She {...}(be) a doctor";
  initProps.point.question.questionType='filling_in_right_form';
  initProps.point.question.answer = 'is';
  return (<ReviewSkillGrammar {...initProps} stage='asserting' />)
})
.add('Asking Filling In', () => {
  const initProps = props();
  initProps.point.question.content = "She {...} a doctor";
  initProps.point.question.questionType='filling_in';
  return  (<ReviewSkillGrammar {...initProps} stage='asking' />)
})
.add('Asserting Filling In', () => {
  const initProps = props();
  initProps.point.question.content = "She {...} a doctor";
  initProps.point.question.questionType='filling_in';
  return  (<ReviewSkillGrammar {...initProps} stage='asserting' />)
})
;
