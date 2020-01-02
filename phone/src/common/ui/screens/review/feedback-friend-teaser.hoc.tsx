import React, {useEffect, useState} from 'react';
import {FeedbackFriendTeaser} from './feedback-friend-teaser';
import {friendTeaserHttpService} from '../../../services/http/friend-teaser.service';
import { FriendTeaser } from '../../../models/friend-teaser';
import {AppLoader} from '../../common/app-loader';

interface FeedbackFriendTeaserHocProps{
  actionId: number;
  friendNames: string[];
  onFeedbackClose: () => void;
}

export const FeedbackFriendTeaserHoc: React.FC<FeedbackFriendTeaserHocProps> = ({
  actionId = 0, 
  friendNames = [], 
  onFeedbackClose
}) => {

  const [teasers, setTeasers] = useState([] as FriendTeaser[]);

  useEffect(() => {
    friendTeaserHttpService.list().then( (teasers) => {
      setTeasers(teasers);
    })
  }, []);
  
  const handleTeaserUpdate = (teaserId: number) => {
    friendTeaserHttpService.updateTeaserForAction(actionId, teaserId);
    onFeedbackClose();
  }

  if( teasers.length === 0 ){
    return <AppLoader />;
  }

  return <FeedbackFriendTeaser
    friendNames={friendNames}
    teasers={teasers}
    defaultSelectedTeaserId = {teasers[0].id}
    onTeaserUpdate = {handleTeaserUpdate}
  />
}