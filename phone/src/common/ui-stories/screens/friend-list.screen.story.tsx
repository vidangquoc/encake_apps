import React from 'react';
import {storiesOf} from '../StoriesOf';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {FriendListScreen} from '../../ui/screens/friend-list/friend-list.screen';
import {User} from '../../models/user';
import {UserAvatar} from '../../models/user-avatar';
import avatar_tiny from '../test-data/images/user-avatar/tiny.jpg';
import avatar_thumb from '../test-data/images/user-avatar/thumb.jpg';
import avatar_teaser from '../test-data/images/user-avatar/teaser.jpg';
import { Level } from '../../models/level';

const userAvatar = Object.assign(new UserAvatar() , {
  tinySource: avatar_tiny,
  thumbSource: avatar_thumb,
  teaserSource: avatar_teaser,
})

const level = Object.assign(new Level(), {
  position: 100,
  highestScore: 1000,
});

const friends = [
  Object.assign(new User(), {
    id: 1,
    firstName: 'Dung', 
    middleName: 'Van',
    lastName: 'Do',
    avatar: userAvatar,
    level: level,
  }),
  Object.assign(new User(),{
    id: 2,
    firstName: 'Loc',
    middleName: '',
    lastName: 'Ha',
    avatar: userAvatar,
    level: level,
  }),
  Object.assign(new User(),{
    id: 3,
    firstName: 'Dang',
    middleName: '',
    lastName: 'Tran',
    avatar: userAvatar,
    level: level,
  }),
  Object.assign(new User(),{
    id: 4, 
    firstName: 'Diep',
    middleName: 'Tran Thai',
    lastName: 'Nguyen',
    avatar: userAvatar,
    level: level,
  }),
];

const manyFriends = [];
for(let i = 1; i <= 150; i++){
  const friend = Object.assign(new User(),{
    id: 2,
    firstName: 'Loc',
    middleName: '',
    lastName: 'Ha',
    avatar: userAvatar,
    level: level,
  });
  friend.id = i;
  manyFriends.push(friend);
}

function props(){
  return {
    isLoading: false,
    friends: friends,
  }
};

storiesOf('Screens.FriendListScreen', module)
.addDecorator(LoggedLayoutDecorator)
.add('Default', () => {
  return <FriendListScreen {...props()} />
})
.add('Loading', () => {
  return <FriendListScreen {...props()} isLoading={true} />
})
.add('Has No Friends', () => {
  return <FriendListScreen {...props()} friends={[]} />
})
.add('Many Friends', () => {
  return <FriendListScreen {...props()} friends={manyFriends} />
})
.add('No Avatar', () => {
  const properties = props();
  properties.friends[0].avatar = null;
  return <FriendListScreen {...properties} />
})