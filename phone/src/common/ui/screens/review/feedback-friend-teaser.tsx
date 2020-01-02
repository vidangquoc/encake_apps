import React, {useState} from 'react'
import {FeedbackContainer} from './feedback-container';
import {FriendTeaser} from '../../../models/friend-teaser';
import {View} from 'react-native';
import {ButtonBig} from '../../common/app-buttons';
import {TextNormal} from '../../common/app-texts';
import {feedbackStyle} from './feedback.style';
import {RadioButtons} from '../../common/app-radio-buttons';
//import {feedbackFriendTeaserHoc} from '../../logic';

interface FeedbackFriendTeaserProps{
  friendNames: string[];
  teasers: FriendTeaser[];
  defaultSelectedTeaserId: number;
  onTeaserUpdate: (teaserId: number) => void;
} 

export const FeedbackFriendTeaser:React.FC<FeedbackFriendTeaserProps> = ({
  friendNames,
  teasers,
  defaultSelectedTeaserId,
  onTeaserUpdate
}) => {
  
  const [selectedTeaserId, setSelectedTeaserId] = useState(defaultSelectedTeaserId);
  
  function handleTeaserChange(teaserId: number){
    setSelectedTeaserId(teaserId);
  }

  const renderTeasers = (teasers: FriendTeaser[]) => {
    const options = teasers.map( (teaser: FriendTeaser) => {
      return {
        title: teaser.teasingPhrase,
        value: teaser.id
      };
    }); 

    return <RadioButtons options={options} selectedValue={selectedTeaserId} onChange={handleTeaserChange} />
  }

  return (
    <FeedbackContainer 
      buttons={(
        <ButtonBig onPress={() => onTeaserUpdate(selectedTeaserId) } title='Chọc Quê' />
      )}
    >
      <View style={feedbackStyle.container}>
        <View style={feedbackStyle.section}>
          <TextNormal>Bạn vượt qua <TextStrong>{friendNames.join(', ')}</TextStrong>. Chọc quê bằng cách.</TextNormal>
        </View>
        <View style={feedbackStyle.section}>
          <View>
            {renderTeasers(teasers)}    
          </View>
        </View>
      </View>
    </FeedbackContainer>
  )
  
}

const TextStrong = ({children}) => {
  return <TextNormal style={{fontWeight: 'bold'}}>{children}</TextNormal>
}