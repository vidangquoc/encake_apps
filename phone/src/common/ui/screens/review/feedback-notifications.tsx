import React, {useState} from 'react'
import luckyStarImage from '../../images/lucky_star.png';
import {FeedbackContainer} from './feedback-container';
import {View, Image, StyleSheet, ImageURISource} from 'react-native';
import {ButtonBig} from '../../common/app-buttons';
import {feedbackStyle} from './feedback.style';
import {TextNormal} from '../../common/app-texts';
import { Colors } from '../../styles/colors';

interface FeedbackNotificationsProps{
  numberOfRewardedLuckyStars: number;
  scoreChange: number;
  onFeedbackClose: () => void, 
}

export const FeedbackNotifications: React.FC<FeedbackNotificationsProps> = ({
  numberOfRewardedLuckyStars,
  scoreChange,
  onFeedbackClose,
}) => {
  return (
    <FeedbackContainer
      buttons={(<ButtonBig onPress={onFeedbackClose} title='Đóng' />)}
    >
      <View style={feedbackStyle.container}>
        {!!numberOfRewardedLuckyStars && 
          <View style={[feedbackStyle.section, style.luckyStarContainer]} >
            <TextHighLight>+ {numberOfRewardedLuckyStars} ngôi sao may mắn </TextHighLight>
            <Image source={luckyStarImage as ImageURISource} />
          </View>
        }
        {!!scoreChange &&
          <View style={feedbackStyle.section} >
            <TextHighLight>+ {scoreChange} điểm kinh nghiệm</TextHighLight>
          </View>
        }
      </View>
    </FeedbackContainer>
  )
}

const TextHighLight = ({children}) => {
  return <TextNormal style={{color: Colors.secondary}}>{children}</TextNormal>
}

const style = StyleSheet.create({
  luckyStarContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline'
  }
})