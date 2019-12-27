import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {FeedbackOpportunity} from '../../../ui/screens/review/feedback-opportunity';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';
import {opportunity} from '../../test-data/opportunity.data';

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
    starNumbers: [0, 5, 10, 15, 20],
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
.add('Diligent Init', () => <FeedbackOpportunity {...createProps()} stage='init' />)
.add('Diligent Taking', () => <FeedbackOpportunity {...createProps()} stage='taking' />)
.add('Diligent Processing', () => <FeedbackOpportunity {...createProps()} stage='processing' />)
.add('Diligent Finished', () => <FeedbackOpportunity {...createProps()} stage='finished' isWon={true} />)
.add('Warrior Init', () => <FeedbackOpportunity {...createProps('warrior')} stage='init' />)
.add('Warrior Taking', () => <FeedbackOpportunity {...createProps('warrior')} stage='taking' />)
.add('Warrior Processing', () => <FeedbackOpportunity {...createProps('warrior')} stage='processing' />)
.add('Warriort Finished', () => <FeedbackOpportunity {...createProps('warrior')} stage='finished' isWon={true} />)
