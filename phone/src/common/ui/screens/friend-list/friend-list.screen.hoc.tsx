import React, {useContext, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {friendListScreenController} from './friend-list.screen.ctl';
import {FriendListScreen} from './friend-list.screen';

const FriendListScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(friendListScreenController);

  useEffect(() => {
    ctl.onScreenInit();
  }, [ctl]);


  return (
    <FriendListScreen
      isLoading = {ctl.isLoading}
      friends = {ctl.friends}
    />
  );
})

export {FriendListScreenHoc}