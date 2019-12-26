import React from 'react'
import {FeedbackContainer} from './feedback-container';
import {Level} from '../../../models/level';
import {View, StyleSheet} from 'react-native';
import {TextNormal, TextBig3} from '../../common/app-texts';
import {ButtonBig} from '../../common/app-buttons';

interface FeedbackNewLevelProps{
  newLevel: Level;
  onFeedbackClose: () => void;
}

export const FeedbackNewLevel: React.FC<FeedbackNewLevelProps> = ({
  newLevel,
  onFeedbackClose
}) => {
  return( 
    <FeedbackContainer 
      buttons={
        <ButtonBig onPress={onFeedbackClose} title='Đóng' />
      } 
    >
      <View style={style.container}>
        <View style={style.title}>
          <TextNormal>Tuyệt! Bạn đã lên cấp</TextNormal>
        </View>
        <View style={style.body}>
          <TextBig3 style={{fontWeight: 'bold'}}>
            {newLevel.position}
          </TextBig3>
        </View>
      </View>
    </FeedbackContainer>
  )
}

const style = StyleSheet.create({
  container: {
    minWidth: 250,
    maxWidth: 600,
    borderWidth: 1,
    borderColor: 'pink',
    borderRadius: 5,
  },
  title: {
    padding: 10,
    borderBottomColor: 'pink',
    borderBottomWidth: 1
  },
  body: {
    minHeight: 80,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  }
})