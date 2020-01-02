import React from 'react';
import {storiesOf} from '../../StoriesOf';
import {action} from '@storybook/addon-actions';
import {FeedbackFriendTeaser} from '../../../ui/screens/review/feedback-friend-teaser';
import {FriendTeaser} from '../../../models/friend-teaser';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';

const props = () => { 
  return {
    friendNames: ['Lan', 'Diep', 'Tony'],
    teasers: [
      Object.assign(new FriendTeaser(), {id: 1, teasingPhrase: 'Đá Đít'}),
      Object.assign(new FriendTeaser(), {id: 2, teasingPhrase: 'Búng Tai'}),
      Object.assign(new FriendTeaser(), {id: 3, teasingPhrase: 'Kí Đầu'})
    ],
    defaultSelectedTeaserId: 2,
    onTeaserUpdate: action('Teaser Update'),
  }
};

storiesOf('Review.FeedbackFriendTeaser', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => {
  return ( 
    <FeedbackFriendTeaser {...props()} />
)})