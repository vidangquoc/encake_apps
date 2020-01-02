import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {FeedbackPointSearch} from '../../../ui/screens/review/feedback-point-search';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';
import {Point} from '../../../models/point';
import {interpret} from '../../test-data/point.data';

const returnedPoints = [];
for(let i = 1; i < 25; i ++ ){
  returnedPoints.push(Object.assign(interpret, {id: i})) ;
}

const defaultProps = {
  returnedPoints: returnedPoints,
  onFeedbackClose: action('Feedback close!'),
  onResetEffectivelyReviewedTimes: action("Reset Effectively Reviewed Time"),
  resettingEffectivelyReviewedTimesPointId: -1,
  onSearch: action("Searching"),
  searchedKey: "love",
  isSearching: false,
};

storiesOf('Review.FeedbackPointSearch', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => {
  return ( 
    <FeedbackPointSearch {...defaultProps} />
)})
.add('Searching', () => {
  return ( 
    <FeedbackPointSearch {...defaultProps} isSearching={true} />
)})
.add('Re-Scheduling Point', () => {
  return ( 
    <FeedbackPointSearch {...defaultProps} resettingEffectivelyReviewedTimesPointId={returnedPoints[0].id} />
)})
.add('No Points', () => {
  return ( 
    <FeedbackPointSearch {...defaultProps} returnedPoints={[]} />
)})