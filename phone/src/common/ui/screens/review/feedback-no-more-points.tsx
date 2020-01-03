import React, { Fragment } from 'react';
import {ButtonNormal} from '../../common/app-buttons';
import {FeedbackContainer} from './feedback-container';
import {View} from 'react-native';
import {TextNormal} from '../../common/app-texts';
import {feedbackStyle} from './feedback.style';

interface FeedbackNoMorePointsProps{
  forMode: string;
  onModeSwitch: (toMode: string) => void;
  onFeedbackClose: () => void;
}

export const FeedbackNoMorePoints: React.FC<FeedbackNoMorePointsProps> = ({
  forMode,
  onModeSwitch,
  onFeedbackClose,
}) => {
  
  return (
    <FeedbackContainer>
      <View style={feedbackStyle.center} >
        {forMode === 'none' &&
          <View>
            <TextNormal>
              Bạn không còn gì để học hay ôn tập, bạn cừ lắm!
            </TextNormal>
          </View>
        }
        {(forMode === 'reviewing' || forMode === 'reviewing_early') &&
          <Fragment> 
            <View style={feedbackStyle.section}>
              <TextNormal>
                Bạn không còn gì để ôn tập
              </TextNormal>
            </View>
            <View style={feedbackStyle.section} >
              <ButtonNormal onPress={() => onModeSwitch('none')} title='Học Bài Mới' />
            </View>
          </Fragment>
        }
        {forMode === 'learning' &&
          <Fragment>
            <View style={feedbackStyle.section} >
              <TextNormal>
                Bạn không còn gì mới để học
              </TextNormal>
            </View>
            <View style={feedbackStyle.section} >
              <ButtonNormal onPress={() => onModeSwitch('none')} title='Ôn Tập' />
            </View>
          </Fragment>
        }
      </View>
    </FeedbackContainer>
  );
}