import React, {Fragment, useState} from 'react'
import processingImage from '../../images/opportunity_processing.gif';
import {FeedbackContainer} from './feedback-container';
import {Opportunity} from '../../../models/opportunity';
import {ButtonBig} from '../../common/app-buttons';
import {StyleSheet, View, Image, ImageURISource} from 'react-native';
import {Colors} from '../../styles/colors';
import {TextNormal, TextSmall1} from '../../common/app-texts';
import {Picker} from 'react-native';
import {feedbackStyle} from './feedback.style';

export type OpportunityStage = 'processing' | 'init' | 'taking' | 'finished';

interface FeedbackOpportunityProps{
  opportunity: Opportunity;
  stage: OpportunityStage;
  starNumbers: number[];
  possibility: number;
  isWon: boolean;
  onNumberOfUsedLuckyStarsChange: (num: number) => void;
  onOpportunityIgnored: (opportunityId: number) => void;
  onOpportunityStartTaken: () => void;
  onOpportunityTaken: (opportunityId: number) => void;
  onFeedbackClose: () => void;
  //onFeedbackButtonsSet: () => void;
}

export const FeedbackOpportunity: React.FC<FeedbackOpportunityProps> = ({
  opportunity,
  stage,
  starNumbers = [],
  possibility,
  isWon,
  onNumberOfUsedLuckyStarsChange,
  onOpportunityIgnored,
  onOpportunityStartTaken,
  onOpportunityTaken,
  onFeedbackClose,
  //onFeedbackButtonsSet
}) => {
  
  const badgeType = opportunity.badgeType
  const nextBadgeType = opportunity.nextBadgeType;
  const [numberOfUsedLuckyStars, setNumberOfUsedLuckyStars] = useState(10);
  
  const handleNumberOfUsedLuckyStarsChange = (newNumber) => {
    //throw new Error(newNumber.toString());
    setNumberOfUsedLuckyStars(newNumber);
    onNumberOfUsedLuckyStarsChange(newNumber);
  }
  
  let buttons = null;
  if( stage !== 'processing'){
    buttons = (
      <Fragment>
        {nextBadgeType && (stage === 'init' || stage === 'taking') &&
          <ButtonBig onPress={() => onOpportunityIgnored(opportunity.id)} buttonStyle={style.feedbackButton} color={Colors.warning} title='Bỏ Qua' />
        }
        {stage === 'init' &&
          <ButtonBig onPress={onOpportunityStartTaken} buttonStyle={style.feedbackButton} title='Sử Dụng' />
        }
        {stage === 'taking' &&
          <ButtonBig onPress={() => onOpportunityTaken(opportunity.id) } buttonStyle={style.feedbackButton} title='Bắt Đầu' />
        }
        {stage === 'finished' &&
          <ButtonBig onPress={onFeedbackClose} buttonStyle={style.feedbackButton} title='Đóng' />
        }
      </Fragment>    
    );
  }

  return (
    <FeedbackContainer buttons={buttons} >
      {stage === 'init' &&
        <View style={feedbackStyle.container}>
          <View style={feedbackStyle.section} >
            {badgeType.badgeType === 'warrior' &&
              <TextNormal>
                Tuyệt! Hôm nay, bạn đã học <TextStrong>{badgeType.numberOfEffortsToGet} mục</TextStrong> liên tục, bạn được trao cơ hội nhận huy chương
              </TextNormal>
            }
            {badgeType.badgeType === 'diligent' &&
              <TextNormal>
                Tuyệt! bạn đã học <TextStrong>{badgeType.numberOfEffortsToGet} ngày</TextStrong> liên tục, bạn được trao cơ hội nhận huy chương
              </TextNormal>
            }
          </View>
          <View style={[feedbackStyle.section, feedbackStyle.center]}>
            <View>
              <Image style={style.badgeImage} source={badgeType.imageSource} />
            </View>
            <View style={style.badgeName}  >
              <TextStrong>{badgeType.name}</TextStrong>
            </View>
          </View>
          {nextBadgeType &&
            <View style={feedbackStyle.section}>
              {badgeType.badgeType === 'warrior' &&
                <TextNormal>
                  Bạn có thể bỏ qua cơ hội này để có cơ hội nhận huy chương <TextStrong>{nextBadgeType.name}</TextStrong>&nbsp;
                  (học thêm <TextStrong>{nextBadgeType.numberOfEffortsToGet - badgeType.numberOfEffortsToGet} mục</TextStrong> trong hôm nay)
                </TextNormal>
              }
              {badgeType.badgeType === 'diligent' &&
                <TextNormal>
                  Bạn có thể bỏ qua cơ hội này để có cơ hội nhận huy chương <TextStrong>{nextBadgeType.name}</TextStrong>&nbsp;
                  (học thêm <TextStrong>{nextBadgeType.numberOfEffortsToGet - badgeType.numberOfEffortsToGet} ngày</TextStrong> liên tục)
                </TextNormal>
              }
            </View>
          }  
        </View>
      }
      {stage === 'taking' &&
        <View style={feedbackStyle.container}>
          <View style={[feedbackStyle.section, feedbackStyle.center]}>
            <View style={style.opportunitySection}>
              <TextStrong>{badgeType.name}</TextStrong>
            </View>
            <View style={style.opportunitySection}>
              <Image style={style.badgeImage} source={badgeType.imageSource} />
            </View>
            <View style={style.opportunitySection}>
              <TextNormal>
                Cơ hội trúng <TextNormal style={{color: Colors.secondary}}>{possibility}%</TextNormal>
              </TextNormal>
            </View>
          </View>
          <View style={feedbackStyle.section}>
            <TextNormal>
              Sử dụng &nbsp;
              <Picker
                selectedValue={numberOfUsedLuckyStars}
                style={style.starPicker}
                onValueChange={handleNumberOfUsedLuckyStarsChange}
              >
                {starNumbers.map( (number, index) => {
                  return <Picker.Item key={index} value={number} label={number.toString()} />;
                })}
              </Picker>
              ngôi sao may mắn
            </TextNormal>
            <View >
              <TextSmall1 style={{fontStyle:'italic'}} >( Hiện bạn có {opportunity.numberOfLuckyStars} ngôi sao may mắn )</TextSmall1>
            </View>
          </View>
        </View>
      }
      {stage === 'finished' &&
        <View style={feedbackStyle.container}>
          <View style={feedbackStyle.section}>
            {isWon ?
              <TextNormal>
                Tuyệt vời! Bạn đã nhận được huy chương
              </TextNormal>
            :
              <TextNormal>
                Tiếc quá! Bạn không nhận được huy chương
              </TextNormal>
            }
          </View>
          <View style={[feedbackStyle.section, feedbackStyle.center]} >
            <Image style={style.badgeImage} source={badgeType.imageSource} />
            <View style={style.badgeName} >
              <TextStrong>{badgeType.name}</TextStrong>
            </View>
          </View>
        </View>
      }
      {stage === 'processing' &&
        <View style={feedbackStyle.center} >
          <Image source={processingImage as ImageURISource} />
        </View>
      }
    </FeedbackContainer>
  );
}

const TextStrong = ({children}) => {
  return <TextNormal style={{fontWeight: 'bold'}}>{children}</TextNormal>
}

const style = StyleSheet.create({  
  feedbackButton: {
    marginLeft: 5
  },
  opportunitySection: {
    paddingVertical: 3
  },
  badgeName: {
    paddingTop: 10
  },
  starPicker: {
    width: 100,
    height: 40
  },
  badgeImage: {
    resizeMode: 'stretch',
    width: 100,
    height: 100,
  },
})