import React from 'react';
import { storiesOf } from '../../StoriesOf';
import { action } from '@storybook/addon-actions';

import point from '../../test-data/point.data';
import pointTypes from '../../test-data/point-types.data';
import {ReviewPane} from '../../../ui/screens/review/review-pane';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = () => { 
  return {
    stage: 'asking',
    showExample: false,
    showReminding: false,
    firstListening: false,
    point: point,
    pointTypes: pointTypes,  
    onExamplePress: action("Example clicked."),
    onActionButtonOnSkillPress: action("Action button on skill clicked"),
    onFirstListeningPress: action("Start listening"),
    onAssertingQuestionSet: action("Assering Question Set"),
  }
}

storiesOf('Review.ReviewPane', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('Interpret Asking', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'interpret';
  return <ReviewPane {...initProps} stage='asking' />
})
.add('Interpret Asserting', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'interpret';
  return <ReviewPane {...initProps} stage='asserting' />
})
.add('Grammar Choosing Asking', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'grammar';
  initProps.point.question.questionType = 'choosing';
  return <ReviewPane {...initProps} stage='asking' />
})
.add('Grammar Choosing Asserting', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'grammar';
  initProps.point.question.questionType = 'choosing';
  return <ReviewPane {...initProps} stage='asserting' />
})
.add('Grammar Filling In Asking', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'grammar';
  initProps.point.question.content = 'She is {...} (be) a doctor';
  initProps.point.question.answer = 'is';
  initProps.point.question.questionType = 'filling_in';
  return <ReviewPane {...initProps} stage='asking' />
})
.add('Grammar Filling In Asserting', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'grammar';
  initProps.point.question.content = 'She is {...} (be) a doctor';
  initProps.point.question.answer = 'is';
  initProps.point.question.questionType = 'filling_in';
  return <ReviewPane {...initProps} stage='asserting' />
})
.add('Grammar Filling The Rigth Form Asking', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'grammar';
  initProps.point.question.content = 'She is {...} a doctor';
  initProps.point.question.answer = 'is';
  initProps.point.question.questionType = 'filling_in_right_form';
  return <ReviewPane {...initProps} stage='asking' />
})
.add('Grammar Filling The Rigth Form Asserting', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'grammar';
  initProps.point.question.content = 'She is {...} a doctor';
  initProps.point.question.answer = 'is';
  initProps.point.question.questionType = 'filling_in_right_form';
  return <ReviewPane {...initProps} stage='asserting' />
})
.add('Sentence Dictate Asking', () => {
  const initProps = props();
  initProps.point.reviewedSkill = 'sentence_dictate';
  return <ReviewPane {...initProps} stage='asking' />
})
.add('Sentence Listen And Repeat Asking', () => {
  const initProps = props();
  initProps.firstListening = true;
  initProps.stage = 'asking';
  initProps.point.reviewedSkill = 'sentence_listen_and_repeat';
  return <ReviewPane {...initProps} stage='asking' />
})
.add('Sentence Listen And Repeat Asserting', () => {
  const initProps = props();
  initProps.firstListening = true;
  initProps.point.reviewedSkill = 'sentence_listen_and_repeat';
  return <ReviewPane {...initProps} stage='asserting' />
})
;