import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

import point from '../../test-data/point.data';
import pointTypes from '../../test-data/point-types.data';
import ReviewPane from '../../ui/review/review-pane';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

let props = {
  stage: 'asking',
  showExample: false,
  showReminding: false,
  firstListening: false,
  point: point,
  pointTypes: pointTypes,  
  onExampleClick: action("Example clicked."),
  onActionButtonOnSkillClick: action("Action button on skill clicked"),
  onFirstListeningClick: action("Start listening"),
  onAssertingQuestionSet: action("Assering Question Set"),
}

storiesOf('Review.ReviewPane', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Interpret Asking', () => {
  props.stage = 'asking';
  props.point.reviewedSkill = 'interpret';
  return ( 
    <ReviewPane {...props} />
)})
.add('Interpret Asserting', () => {
  props.stage = 'asserting';
  props.point.reviewedSkill = 'interpret';
  return ( 
    <ReviewPane {...props} />
)})
.add('Grammar Choosing Asking', () => {
  props.stage = 'asking';
  props.point.reviewedSkill = 'grammar';
  props.point.question.questionType = 'choosing';
  return ( 
    <ReviewPane {...props} />
)})
.add('Grammar Choosing Asserting', () => {
  props.stage = 'asserting';
  props.point.reviewedSkill = 'grammar';
  props.point.question.questionType = 'choosing';
  return ( 
    <ReviewPane {...props} />
)})
.add('Grammar Filling In Asking', () => {
  props.stage = 'asking';
  props.point.reviewedSkill = 'grammar';
  props.point.question.content = 'She is {...} (be) a doctor';
  props.point.question.answer = 'is';
  props.point.question.questionType = 'filling_in';
  return ( 
    <ReviewPane {...props} />
)})
.add('Grammar Filling In Asserting', () => {
  props.stage = 'asserting';
  props.point.reviewedSkill = 'grammar';
  props.point.question.content = 'She is {...} (be) a doctor';
  props.point.question.answer = 'is';
  props.point.question.questionType = 'filling_in';
  return ( 
    <ReviewPane {...props} />
)})
.add('Grammar Filling The Rigth Form Asking', () => {
  props.stage = 'asking';
  props.point.reviewedSkill = 'grammar';
  props.point.question.content = 'She is {...} a doctor';
  props.point.question.answer = 'is';
  props.point.question.questionType = 'filling_in_right_form';
  return ( 
    <ReviewPane {...props} />
)})
.add('Grammar Filling The Rigth Form Asserting', () => {
  props.stage = 'asserting';
  props.point.reviewedSkill = 'grammar';
  props.point.question.content = 'She is {...} a doctor';
  props.point.question.answer = 'is';
  props.point.question.questionType = 'filling_in_right_form';
  return ( 
    <ReviewPane {...props} />
)})
.add('Sentence Dictate Asking', () => {
  props.stage = 'asking';
  props.point.reviewedSkill = 'sentence_dictate';
  return ( 
    <ReviewPane {...props} />
)})
.add('Sentence Listen And Repeat Asking', () => {
  props.firstListening = true;
  props.stage = 'asking';
  props.point.reviewedSkill = 'sentence_listen_and_repeat';
  return ( 
    <ReviewPane {...props} />
)})
.add('Sentence Listen And Repeat Asserting', () => {
  props.firstListening = true;
  props.stage = 'asserting';
  props.point.reviewedSkill = 'sentence_listen_and_repeat';
  return ( 
    <ReviewPane {...props} />
)})
;