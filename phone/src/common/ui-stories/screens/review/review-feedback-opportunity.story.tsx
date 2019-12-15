import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {FeedbackOpportunity} from '../../ui/review/feedback-opportunity';
import {ReviewPageDecorator} from '../decorators/decorators.deco';
import opportunity from '../test-data/opportunity.data';

function createProps(badgeType = 'diligent'){
  
  if( badgeType === 'diligent' ){
    opportunity.badgeType.badgeType = 'diligent';
    opportunity.badgeType.name = 'Siêng Năng Đồng';
    opportunity.nextBadgeType.badgeType = 'diligent';
    opportunity.nextBadgeType.name = 'Siêng Năng Bạc';
  }

  if( badgeType === 'warrior' ){
    opportunity.badgeType.badgeType = 'warrior';
    opportunity.badgeType.name = 'Chiến Binh Đồng';
    opportunity.nextBadgeType.badgeType = 'warrior';
    opportunity.nextBadgeType.name = 'Chiến Binh Bạc';
  }

  return {
    opportunity: opportunity,
    starNumbers: [5, 10, 15, 20],
    possibility: 20,
    stage: 'init',
    isWon: false,
    onOpportunityIgnored: action('Opportunity Ignored'),
    onOpportunityStartTaken: action('Opportunity Start Taken'),
    onOpportunityTaken: action('Opportunity Taken'),
    onNumberOfUsedLuckyStarsChange: action('Number Of Used Lucky Stars Change'),
    onFeedbackClose: action('Feedback close'),
    onFeedbackButtonsSet: action('Feedback buttons set'),
  }
};

storiesOf('Review.FeedbackOpportunity', module)
.addDecorator(ReviewPageDecorator)
.add('Diligent Init', () => {
  let props = createProps();
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Diligent Taking', () => {
  let props = createProps();
  props.stage = 'taking';
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Diligent Processing', () => {
  let props = createProps();
  props.stage = 'processing';
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Diligent Finished', () => {
  let props = createProps();
  props.stage = 'finished';
  props.isWon = true;
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Warrior Init', () => {
  let props = createProps('warrior');
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Warrior Taking', () => {
  let props = createProps('warrior');
  props.stage = 'taking';
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Warrior Processing', () => {
  let props = createProps('warrior');
  props.stage = 'processing';
  return ( 
    <FeedbackOpportunity {...props} />
)})
.add('Warriort Finished', () => {
  let props = createProps('warrior');
  props.stage = 'finished';
  props.isWon = true;
  return ( 
    <FeedbackOpportunity {...props} />
)})