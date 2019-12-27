import React, { Fragment, useState } from 'react'
import processingImage from '../../images/opportunity_processing.gif';
import {FeedbackContainer} from './feedback-container';
import {Opportunity} from '../../../models/opportunity';
import {ButtonBig} from '../../common/app-buttons';
import {StyleSheet, View, Image, Text} from 'react-native';
import {Colors} from '../../styles/colors';
import {TextNormal, TextSmall1} from '../../common/app-texts';
import {Picker} from 'react-native';
import { useEffect } from '@storybook/addons';
//import {feedbackOpportunityHoc} from '../../logic';

type Stage = 'processing' | 'init' | 'taking' | 'finished';

interface FeedbackOpportunityProps{
  opportunity: Opportunity;
  stage: Stage;
  starNumbers: number[];
  possibility: number;
  isWon: boolean;
  onNumberOfUsedLuckyStarsChange: (num: number) => void;
  onOpportunityIgnored: (opportunityId: number) => void;
  onOpportunityStartTaken: () => void;
  onOpportunityTaken: (opportunityId: number) => void;
  onFeedbackClose: () => void;
  onFeedbackButtonsSet: () => void;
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
  onFeedbackButtonsSet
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
        <View style={style.container}>
          <View style={style.opportunitySection} >
            <View>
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
            <View style={style.center}>
              <View>
                <Image source={badgeType.imageUrl} />
              </View>
              <View style={style.badgeName}  >
                <TextStrong>{badgeType.name}</TextStrong>
              </View>
            </View>
            {nextBadgeType &&
              <View>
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
        </View>
      }
      {stage === 'taking' &&
        <View style={style.container}>
          <View style={[style.center, style.opportunitySection]} >
            <View>
              <TextStrong>{badgeType.name}</TextStrong>
            </View>
            <View>
              <Image source={badgeType.imageUrl} />
            </View>
            <View>
              <TextNormal>
                Cơ hội trúng <TextNormal style={{color: Colors.secondary}}>{possibility}%</TextNormal>
              </TextNormal>
            </View>
            <View>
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
        </View>
      }
      {stage === 'finished' &&
        <View style={style.container}>
          <View style={style.opportunitySection}>
            <View>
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
            <View style={style.center}>
              <Image source={badgeType.imageUrl} />
              <View style={style.badgeName} >
                <TextStrong>{badgeType.name}</TextStrong>
              </View>
            </View>
          </View>
        </View>
      }
      {stage === 'processing' &&
        <View style={style.center} >
          <Image source={processingImage} />
        </View>
      }
    </FeedbackContainer>
  );
}

const TextStrong = ({children}) => {
  return <TextNormal style={{fontWeight: 'bold'}}>{children}</TextNormal>
}

const style = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: 'pink',
    padding: 20,
    borderRadius: 10,
    flexWrap: 'wrap',
    maxWidth: '98%'
  },
  feedbackButton: {
    marginLeft: 5
  },
  opportunitySection: {

  },
  TextStrongText: {
    //fontWeight: 'bold'
  },
  center: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 30
  },
  badgeName: {
    paddingTop: 10
  },
  starPicker: {
    width: 100,
    height: 40
  }
})