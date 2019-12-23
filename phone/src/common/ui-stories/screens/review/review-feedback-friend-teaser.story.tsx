import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {FeedbackFriendTeaser} from '../../ui/review/feedback-friend-teaser';
//import FeedbackFriendTeaserHoc from '../../ui/review-old/feedback-friend-teaser';
import {FriendTeaser} from '../../logic';
import {ReviewPageDecorator} from '../decorators/decorators.deco';

let no_hoc_props = {
  friendNames: ['Lan', 'Diep', 'Tony'],
  teasers: [
    new FriendTeaser({id: 1, teasingPhase: 'Đá Đít'}),
    new FriendTeaser({id: 2, teasingPhase: 'Búng Tai'}),
    new FriendTeaser({id: 3, teasingPhase: 'Kí Đầu'})
  ],
  selectedTeaserId: 2,
  onTeaserUpdate: action('Teaser Update'),
};

storiesOf('Review.FeedbackFriendTeaser', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => {
  return ( 
    <FeedbackFriendTeaser {...no_hoc_props} />
)})